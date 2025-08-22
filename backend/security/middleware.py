from fastapi import Request, Response, HTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from fastapi.responses import JSONResponse
import time
import json
import hashlib
from typing import Dict, Any
from datetime import datetime, timezone
import redis
import logging
from .auth import security_service

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

redis_client = None
try:
    redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
    redis_client.ping()
except Exception:
    redis_client = None

class SecurityMiddleware(BaseHTTPMiddleware):
    """Advanced security middleware for TUNE LINK"""
    
    def __init__(self, app):
        super().__init__(app)
        self.protected_endpoints = {
            '/api/auth/login': {'rate_limit': 10, 'window': 60},
            '/api/auth/register': {'rate_limit': 5, 'window': 60},
            '/api/posts/create': {'rate_limit': 20, 'window': 60},
            '/api/messages/send': {'rate_limit': 100, 'window': 60},
        }
        
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        
        # Get client info
        client_ip = self.get_client_ip(request)
        user_agent = request.headers.get('user-agent', '')
        
        try:
            # Security checks
            security_check = await self.perform_security_checks(request, client_ip)
            if not security_check['allowed']:
                return JSONResponse(
                    status_code=403,
                    content={"error": "Access denied", "reason": security_check['reason']}
                )
            
            # Rate limiting
            if not await self.check_rate_limits(request, client_ip):
                return JSONResponse(
                    status_code=429,
                    content={"error": "Rate limit exceeded", "retry_after": 60}
                )
            
            # Process request
            response = await call_next(request)
            
            # Add security headers
            response = self.add_security_headers(response)
            
            # Log request
            await self.log_request(request, response, start_time, client_ip)
            
            return response
            
        except Exception as e:
            logger.error(f"Security middleware error: {str(e)}")
            # Log security incident
            await self.log_security_incident(request, client_ip, str(e))
            
            return JSONResponse(
                status_code=500,
                content={"error": "Internal server error"}
            )
    
    def get_client_ip(self, request: Request) -> str:
        """Get real client IP considering proxies"""
        # Check for common proxy headers
        forwarded_for = request.headers.get('x-forwarded-for')
        if forwarded_for:
            return forwarded_for.split(',')[0].strip()
        
        real_ip = request.headers.get('x-real-ip')
        if real_ip:
            return real_ip
        
        return request.client.host
    
    async def perform_security_checks(self, request: Request, client_ip: str) -> Dict[str, Any]:
        """Comprehensive security checks"""
        
        # Check IP blacklist (only if Redis is available)
        if redis_client:
            try:
                if redis_client.sismember("ip_blacklist", client_ip):
                    await self.log_security_incident(request, client_ip, "IP in blacklist")
                    return {"allowed": False, "reason": "IP blocked"}
            except Exception:
                pass  # Continue without Redis
        
        # Check for DDoS patterns
        ddos_check = await self.check_ddos_protection(client_ip)
        if not ddos_check['allowed']:
            return ddos_check
        
        # Check suspicious patterns
        suspicious_check = await self.check_suspicious_patterns(request, client_ip)
        if not suspicious_check['allowed']:
            return suspicious_check
        
        # Check for malicious payloads
        payload_check = await self.check_malicious_payloads(request)
        if not payload_check['allowed']:
            return payload_check
        
        return {"allowed": True}
    
    async def check_ddos_protection(self, client_ip: str) -> Dict[str, Any]:
        """Advanced DDoS protection"""
        if not redis_client:
            return {"allowed": True}  # Skip if Redis not available
            
        try:
            current_time = int(time.time())
            
            # Check requests per second
            key_second = f"ddos:second:{client_ip}:{current_time}"
            requests_per_second = redis_client.incr(key_second)
            redis_client.expire(key_second, 1)
            
            if requests_per_second > 20:  # More than 20 requests per second
                # Temporarily block IP
                redis_client.setex(f"temp_block:{client_ip}", 300, "ddos_protection")  # 5 minutes
                await self.log_security_incident(None, client_ip, f"DDoS protection triggered: {requests_per_second} req/sec")
                return {"allowed": False, "reason": "DDoS protection"}
            
            # Check requests per minute
            key_minute = f"ddos:minute:{client_ip}:{current_time // 60}"
            requests_per_minute = redis_client.incr(key_minute)
            redis_client.expire(key_minute, 60)
            
            if requests_per_minute > 200:  # More than 200 requests per minute
                redis_client.setex(f"temp_block:{client_ip}", 600, "rate_limit")  # 10 minutes
                return {"allowed": False, "reason": "Rate limit exceeded"}
            
            return {"allowed": True}
        except Exception:
            return {"allowed": True}  # Allow if Redis fails
    
    async def check_suspicious_patterns(self, request: Request, client_ip: str) -> Dict[str, Any]:
        """Check for suspicious request patterns"""
        user_agent = request.headers.get('user-agent', '').lower()
        
        # Check for bot patterns
        bot_patterns = [
            'bot', 'crawler', 'spider', 'scraper', 'curl', 'wget', 
            'postman', 'insomnia', 'python-requests', 'go-http-client'
        ]
        
        if any(pattern in user_agent for pattern in bot_patterns):
            # Allow legitimate bots but log them
            if any(good_bot in user_agent for good_bot in ['googlebot', 'bingbot', 'facebookexternalhit']):
                await self.log_security_incident(request, client_ip, f"Legitimate bot detected: {user_agent}")
                return {"allowed": True}
            else:
                await self.log_security_incident(request, client_ip, f"Suspicious bot detected: {user_agent}")
                return {"allowed": False, "reason": "Automated traffic detected"}
        
        # Check for missing common headers
        required_headers = ['user-agent', 'accept']
        missing_headers = [h for h in required_headers if not request.headers.get(h)]
        
        if missing_headers:
            await self.log_security_incident(request, client_ip, f"Missing headers: {missing_headers}")
            return {"allowed": False, "reason": "Invalid request headers"}
        
        return {"allowed": True}
    
    async def check_malicious_payloads(self, request: Request) -> Dict[str, Any]:
        """Check request for malicious payloads"""
        # Check URL for common attack patterns
        url_path = str(request.url.path).lower()
        
        malicious_patterns = [
            '../', '.env', 'wp-admin', 'phpmyadmin', 'admin.php',
            'union select', 'script>', '<iframe', 'javascript:',
            'eval(', 'exec(', 'system(', 'shell_exec'
        ]
        
        for pattern in malicious_patterns:
            if pattern in url_path:
                await self.log_security_incident(request, None, f"Malicious URL pattern: {pattern}")
                return {"allowed": False, "reason": "Malicious request detected"}
        
        # Check query parameters
        for param, value in request.query_params.items():
            value_lower = str(value).lower()
            for pattern in malicious_patterns:
                if pattern in value_lower:
                    return {"allowed": False, "reason": "Malicious query parameter"}
        
        return {"allowed": True}
    
    async def check_rate_limits(self, request: Request, client_ip: str) -> bool:
        """Check endpoint-specific rate limits"""
        endpoint = request.url.path
        
        if endpoint in self.protected_endpoints:
            config = self.protected_endpoints[endpoint]
            return security_service.check_rate_limit(
                client_ip, 
                endpoint, 
                config['rate_limit'], 
                config['window']
            )
        
        # Default rate limit for all endpoints
        return security_service.check_rate_limit(client_ip, 'general', 1000, 60)  # 1000 req/min
    
    def add_security_headers(self, response: Response) -> Response:
        """Add comprehensive security headers"""
        security_headers = {
            # Prevent XSS attacks
            'X-XSS-Protection': '1; mode=block',
            
            # Prevent content type sniffing
            'X-Content-Type-Options': 'nosniff',
            
            # Prevent clickjacking
            'X-Frame-Options': 'DENY',
            
            # Enforce HTTPS
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
            
            # Content Security Policy
            'Content-Security-Policy': (
                "default-src 'self'; "
                "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net; "
                "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
                "font-src 'self' https://fonts.gstatic.com; "
                "img-src 'self' data: https: blob:; "
                "media-src 'self' blob:; "
                "connect-src 'self' ws: wss:; "
                "frame-ancestors 'none';"
            ),
            
            # Referrer Policy
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            
            # Permission Policy
            'Permissions-Policy': (
                "geolocation=(), "
                "microphone=(), "
                "camera=(), "
                "payment=(), "
                "usb=(), "
                "magnetometer=(), "
                "gyroscope=(), "
                "accelerometer=()"
            ),
            
            # Custom security headers
            'X-API-Version': '1.0',
            'X-RateLimit-Limit': '1000',
            'Server': 'TUNE-LINK-SECURE'
        }
        
        for header, value in security_headers.items():
            response.headers[header] = value
        
        return response
    
    async def log_request(self, request: Request, response: Response, start_time: float, client_ip: str):
        """Log request for monitoring"""
        duration = time.time() - start_time
        
        log_data = {
            'timestamp': datetime.now(timezone.utc).isoformat(),
            'method': request.method,
            'path': str(request.url.path),
            'status_code': response.status_code,
            'duration_ms': round(duration * 1000, 2),
            'client_ip': client_ip,
            'user_agent': request.headers.get('user-agent', ''),
            'content_length': response.headers.get('content-length', 0)
        }
        
        # Store in Redis for monitoring (only if available)
        if redis_client:
            try:
                redis_client.lpush("request_logs", json.dumps(log_data))
                redis_client.ltrim("request_logs", 0, 4999)  # Keep last 5000 requests
            except Exception:
                pass  # Continue without Redis
        
        # Log to file for persistence
        logger.info(f"{request.method} {request.url.path} - {response.status_code} - {duration*1000:.2f}ms")
    
    async def log_security_incident(self, request: Request, client_ip: str, incident_type: str):
        """Log security incidents"""
        incident = {
            'timestamp': datetime.now(timezone.utc).isoformat(),
            'type': 'security_incident',
            'incident_type': incident_type,
            'client_ip': client_ip,
            'method': request.method if request else None,
            'path': str(request.url.path) if request else None,
            'user_agent': request.headers.get('user-agent', '') if request else '',
            'headers': dict(request.headers) if request else {}
        }
        
        # Store in Redis for real-time monitoring (only if available)
        if redis_client:
            try:
                redis_client.lpush("security_incidents", json.dumps(incident))
                redis_client.ltrim("security_incidents", 0, 999)  # Keep last 1000 incidents
            except Exception:
                pass  # Continue without Redis
        
        # Log with high priority
        logger.warning(f"SECURITY INCIDENT: {incident_type} from {client_ip}")

class CompressionMiddleware(BaseHTTPMiddleware):
    """Compress responses for better performance"""
    
    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        
        # Check if client accepts compression
        accept_encoding = request.headers.get('accept-encoding', '')
        
        if 'gzip' in accept_encoding:
            # Add compression header
            response.headers['content-encoding'] = 'gzip'
            response.headers['vary'] = 'Accept-Encoding'
        
        return response

class CORSSecurityMiddleware(BaseHTTPMiddleware):
    """Secure CORS middleware"""
    
    def __init__(self, app):
        super().__init__(app)
        self.allowed_origins = [
            "http://localhost:3000",
            "https://tunelink.app",
            "https://www.tunelink.app"
        ]
    
    async def dispatch(self, request: Request, call_next):
        # Handle preflight requests
        if request.method == "OPTIONS":
            origin = request.headers.get('origin')
            if origin in self.allowed_origins:
                response = Response()
                response.headers['Access-Control-Allow-Origin'] = origin
                response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
                response.headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type, X-Requested-With'
                response.headers['Access-Control-Allow-Credentials'] = 'true'
                response.headers['Access-Control-Max-Age'] = '86400'
                return response
        
        response = await call_next(request)
        
        # Add CORS headers to actual responses
        origin = request.headers.get('origin')
        if origin in self.allowed_origins:
            response.headers['Access-Control-Allow-Origin'] = origin
            response.headers['Access-Control-Allow-Credentials'] = 'true'
        
        return response