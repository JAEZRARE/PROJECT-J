import os
import jwt
import bcrypt
import secrets
import hashlib
from datetime import datetime, timedelta, timezone
from typing import Optional, Dict, Any, List
from fastapi import HTTPException, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
import redis
import re
from email_validator import validate_email, EmailNotValidError

# Redis for session management and rate limiting
redis_client = None
try:
    redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
    redis_client.ping()
except Exception:
    redis_client = None

class SecurityConfig:
    SECRET_KEY = os.getenv('JWT_SECRET_KEY', secrets.token_urlsafe(64))
    ALGORITHM = 'HS256'
    ACCESS_TOKEN_EXPIRE_MINUTES = 30
    REFRESH_TOKEN_EXPIRE_DAYS = 30
    MAX_LOGIN_ATTEMPTS = 5
    LOCKOUT_DURATION_MINUTES = 15
    PASSWORD_RESET_EXPIRE_MINUTES = 15
    RATE_LIMIT_LOGIN = 10  # per minute
    RATE_LIMIT_REGISTER = 5  # per minute
    BCRYPT_ROUNDS = 12

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember_me: bool = False
    captcha_token: Optional[str] = None

class RegisterRequest(BaseModel):
    email: EmailStr
    username: str
    full_name: str
    password: str
    confirm_password: str
    user_type: str
    terms_accepted: bool
    privacy_accepted: bool

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int
    user_id: str
    user_type: str
    requires_2fa: bool = False

class SecurityService:
    def __init__(self):
        self.config = SecurityConfig()
        self.security_bearer = HTTPBearer()
    
    def hash_password(self, password: str) -> str:
        """Hash password with bcrypt and salt"""
        salt = bcrypt.gensalt(rounds=self.config.BCRYPT_ROUNDS)
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')
    
    def verify_password(self, password: str, hashed: str) -> bool:
        """Verify password against hash"""
        try:
            return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))
        except Exception:
            return False
    
    def validate_password_strength(self, password: str) -> Dict[str, Any]:
        """Validate password strength with detailed feedback"""
        issues = []
        score = 0
        
        if len(password) < 8:
            issues.append("Deve ter pelo menos 8 caracteres")
        else:
            score += 1
            
        if len(password) >= 12:
            score += 1
            
        if not re.search(r'[A-Z]', password):
            issues.append("Deve conter pelo menos uma letra maiúscula")
        else:
            score += 1
            
        if not re.search(r'[a-z]', password):
            issues.append("Deve conter pelo menos uma letra minúscula")
        else:
            score += 1
            
        if not re.search(r'\d', password):
            issues.append("Deve conter pelo menos um número")
        else:
            score += 1
            
        if not re.search(r'[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]', password):
            issues.append("Deve conter pelo menos um caractere especial")
        else:
            score += 1
            
        # Check for common patterns
        common_patterns = ['123', 'abc', 'password', 'qwerty', '000', '111']
        if any(pattern in password.lower() for pattern in common_patterns):
            issues.append("Não deve conter padrões comuns")
            score -= 1
        
        strength = "weak"
        if score >= 5:
            strength = "strong"
        elif score >= 3:
            strength = "medium"
            
        return {
            "is_valid": len(issues) == 0,
            "score": max(0, score),
            "strength": strength,
            "issues": issues
        }
    
    def generate_tokens(self, user_id: str, user_type: str, ip_address: str) -> Dict[str, Any]:
        """Generate access and refresh tokens"""
        now = datetime.now(timezone.utc)
        
        # Access token payload
        access_payload = {
            'user_id': user_id,
            'user_type': user_type,
            'type': 'access',
            'iat': now,
            'exp': now + timedelta(minutes=self.config.ACCESS_TOKEN_EXPIRE_MINUTES),
            'ip': hashlib.sha256(ip_address.encode()).hexdigest()[:16]  # IP hash for binding
        }
        
        # Refresh token payload
        refresh_payload = {
            'user_id': user_id,
            'type': 'refresh',
            'iat': now,
            'exp': now + timedelta(days=self.config.REFRESH_TOKEN_EXPIRE_DAYS),
            'ip': hashlib.sha256(ip_address.encode()).hexdigest()[:16]
        }
        
        access_token = jwt.encode(access_payload, self.config.SECRET_KEY, algorithm=self.config.ALGORITHM)
        refresh_token = jwt.encode(refresh_payload, self.config.SECRET_KEY, algorithm=self.config.ALGORITHM)
        
        # Store refresh token in Redis with expiration (if Redis is available)
        if redis_client:
            try:
                refresh_key = f"refresh_token:{user_id}:{hashlib.sha256(refresh_token.encode()).hexdigest()[:16]}"
                redis_client.setex(refresh_key, timedelta(days=self.config.REFRESH_TOKEN_EXPIRE_DAYS), refresh_token)
            except Exception:
                pass  # Fail silently if Redis operations fail
        
        return {
            'access_token': access_token,
            'refresh_token': refresh_token,
            'expires_in': self.config.ACCESS_TOKEN_EXPIRE_MINUTES * 60
        }
    
    def verify_token(self, token: str, token_type: str = 'access') -> Dict[str, Any]:
        """Verify and decode JWT token"""
        try:
            payload = jwt.decode(token, self.config.SECRET_KEY, algorithms=[self.config.ALGORITHM])
            
            if payload.get('type') != token_type:
                raise HTTPException(status_code=401, detail="Invalid token type")
            
            # Check if token is blacklisted (only if Redis is available)
            if redis_client:
                try:
                    token_hash = hashlib.sha256(token.encode()).hexdigest()[:16]
                    if redis_client.get(f"blacklist:{token_hash}"):
                        raise HTTPException(status_code=401, detail="Token has been revoked")
                except Exception:
                    pass  # Fail silently if Redis operations fail
            
            return payload
            
        except jwt.ExpiredSignatureError:
            raise HTTPException(status_code=401, detail="Token has expired")
        except jwt.JWTError:
            raise HTTPException(status_code=401, detail="Invalid token")
    
    def refresh_access_token(self, refresh_token: str, ip_address: str) -> Dict[str, Any]:
        """Generate new access token from refresh token"""
        payload = self.verify_token(refresh_token, 'refresh')
        user_id = payload['user_id']
        
        # Verify refresh token exists in Redis
        token_hash = hashlib.sha256(refresh_token.encode()).hexdigest()[:16]
        refresh_key = f"refresh_token:{user_id}:{token_hash}"
        
        if not redis_client.get(refresh_key):
            raise HTTPException(status_code=401, detail="Refresh token not found or expired")
        
        # Check IP binding
        ip_hash = hashlib.sha256(ip_address.encode()).hexdigest()[:16]
        if payload.get('ip') != ip_hash:
            # Log suspicious activity
            self.log_security_event('ip_mismatch', {
                'user_id': user_id,
                'expected_ip_hash': payload.get('ip'),
                'actual_ip_hash': ip_hash
            })
            raise HTTPException(status_code=401, detail="IP address mismatch")
        
        # Generate new access token
        return self.generate_tokens(user_id, payload.get('user_type', 'user'), ip_address)
    
    def revoke_token(self, token: str, user_id: str):
        """Add token to blacklist"""
        token_hash = hashlib.sha256(token.encode()).hexdigest()[:16]
        redis_client.setex(f"blacklist:{token_hash}", timedelta(hours=24), "revoked")
        
        # Remove all refresh tokens for user
        pattern = f"refresh_token:{user_id}:*"
        for key in redis_client.scan_iter(match=pattern):
            redis_client.delete(key)
    
    def check_rate_limit(self, identifier: str, action: str, limit: int, window: int = 60) -> bool:
        """Check if action is rate limited"""
        if not redis_client:
            return True  # Allow if Redis not available
            
        try:
            key = f"rate_limit:{action}:{identifier}"
            current = redis_client.get(key)
            
            if current is None:
                redis_client.setex(key, window, 1)
                return True
            
            if int(current) >= limit:
                return False
            
            redis_client.incr(key)
            return True
        except Exception:
            return True  # Allow if Redis fails
    
    def check_login_attempts(self, email: str) -> Dict[str, Any]:
        """Check and manage login attempts"""
        if not redis_client:
            return {
                'attempts': 0,
                'is_locked': False,
                'remaining_attempts': self.config.MAX_LOGIN_ATTEMPTS
            }
            
        try:
            key = f"login_attempts:{email}"
            attempts = redis_client.get(key)
            attempts = int(attempts) if attempts else 0
            
            lockout_key = f"lockout:{email}"
            is_locked = redis_client.get(lockout_key)
            
            return {
                'attempts': attempts,
                'is_locked': bool(is_locked),
                'remaining_attempts': max(0, self.config.MAX_LOGIN_ATTEMPTS - attempts)
            }
        except Exception:
            return {
                'attempts': 0,
                'is_locked': False,
                'remaining_attempts': self.config.MAX_LOGIN_ATTEMPTS
            }
    
    def record_login_attempt(self, email: str, success: bool, ip_address: str):
        """Record login attempt"""
        if not redis_client:
            return  # Skip if Redis not available
            
        try:
            if success:
                # Clear login attempts on success
                redis_client.delete(f"login_attempts:{email}")
                redis_client.delete(f"lockout:{email}")
            else:
                # Increment failed attempts
                key = f"login_attempts:{email}"
                attempts = redis_client.incr(key)
                redis_client.expire(key, self.config.LOCKOUT_DURATION_MINUTES * 60)
                
                if attempts >= self.config.MAX_LOGIN_ATTEMPTS:
                    # Lock account
                    lockout_key = f"lockout:{email}"
                    redis_client.setex(lockout_key, self.config.LOCKOUT_DURATION_MINUTES * 60, "locked")
                    
                    # Log security event
                    self.log_security_event('account_locked', {
                        'email': email,
                        'ip_address': ip_address,
                        'attempts': attempts
                    })
        except Exception:
            pass  # Fail silently if Redis operations fail
    
    def detect_suspicious_activity(self, request: Request, user_id: str = None) -> Dict[str, Any]:
        """Detect potentially suspicious activity"""
        warnings = []
        risk_score = 0
        
        if not redis_client:
            return {
                'risk_score': 0,
                'risk_level': 'low',
                'warnings': [],
                'should_block': False
            }
        
        try:
            # Check for rapid requests
            ip = request.client.host
            rapid_requests = redis_client.get(f"rapid_requests:{ip}")
            if rapid_requests and int(rapid_requests) > 100:  # 100 requests per minute
                warnings.append("Rapid requests detected")
                risk_score += 3
            
            # Check User-Agent
            user_agent = request.headers.get('user-agent', '')
            suspicious_agents = ['curl', 'wget', 'python-requests', 'bot', 'crawler']
            if any(agent in user_agent.lower() for agent in suspicious_agents):
                warnings.append("Suspicious user agent")
                risk_score += 2
            
            # Check for known malicious IPs (simplified)
            malicious_ips = redis_client.smembers("malicious_ips")
            if ip in malicious_ips:
                warnings.append("IP in blacklist")
                risk_score += 5
            
            # Geographic anomaly detection (simplified)
            if user_id:
                last_location = redis_client.get(f"last_location:{user_id}")
                current_location = self.get_ip_location(ip)
                if last_location and current_location != last_location:
                    warnings.append("Geographic anomaly detected")
                    risk_score += 1
            
            risk_level = "low"
            if risk_score >= 5:
                risk_level = "critical"
            elif risk_score >= 3:
                risk_level = "high"
            elif risk_score >= 1:
                risk_level = "medium"
            
            return {
                'risk_score': risk_score,
                'risk_level': risk_level,
                'warnings': warnings,
                'should_block': risk_score >= 5
            }
        except Exception:
            return {
                'risk_score': 0,
                'risk_level': 'low',
                'warnings': [],
                'should_block': False
            }
    
    def log_security_event(self, event_type: str, details: Dict[str, Any]):
        """Log security event to Redis and database"""
        event = {
            'event_type': event_type,
            'timestamp': datetime.now(timezone.utc).isoformat(),
            'details': details
        }
        
        if redis_client:
            try:
                # Store in Redis for real-time monitoring
                redis_client.lpush("security_events", str(event))
                redis_client.ltrim("security_events", 0, 999)  # Keep last 1000 events
            except Exception:
                pass  # Fail silently if Redis operations fail
        
        # TODO: Also store in database for permanent record
    
    def get_ip_location(self, ip: str) -> str:
        """Get location from IP address (simplified)"""
        # In production, use a service like MaxMind GeoIP
        return "Unknown"
    
    def generate_2fa_secret(self, user_id: str) -> str:
        """Generate 2FA secret for user"""
        import pyotp
        secret = pyotp.random_base32()
        redis_client.setex(f"2fa_secret:{user_id}", timedelta(minutes=10), secret)
        return secret
    
    def verify_2fa_token(self, user_id: str, token: str) -> bool:
        """Verify 2FA token"""
        import pyotp
        secret = redis_client.get(f"2fa_secret:{user_id}")
        if not secret:
            return False
        
        totp = pyotp.TOTP(secret)
        return totp.verify(token, valid_window=1)
    
    def sanitize_input(self, data: str) -> str:
        """Sanitize user input to prevent XSS"""
        import html
        # Basic HTML escaping
        data = html.escape(data)
        
        # Remove potential script tags
        script_pattern = re.compile(r'<script[^>]*>.*?</script>', re.IGNORECASE | re.DOTALL)
        data = script_pattern.sub('', data)
        
        # Remove javascript: links
        js_pattern = re.compile(r'javascript:', re.IGNORECASE)
        data = js_pattern.sub('', data)
        
        return data
    
    def validate_file_upload(self, file_content: bytes, allowed_types: List[str]) -> Dict[str, Any]:
        """Validate uploaded file for security"""
        import magic
        
        # Check file type
        mime_type = magic.from_buffer(file_content, mime=True)
        if mime_type not in allowed_types:
            return {"valid": False, "error": "File type not allowed"}
        
        # Check file size
        max_size = 10 * 1024 * 1024  # 10MB
        if len(file_content) > max_size:
            return {"valid": False, "error": "File too large"}
        
        # Basic malware scanning (simplified)
        malware_signatures = [b'\x4D\x5A', b'\x50\x4B']  # PE and ZIP headers
        for signature in malware_signatures:
            if signature in file_content[:100]:
                return {"valid": False, "error": "Potentially malicious file"}
        
        return {"valid": True}

# Initialize security service
security_service = SecurityService()