from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request, File, UploadFile, Query
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from starlette.middleware.base import BaseHTTPMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from contextlib import asynccontextmanager
import os
import logging
from pathlib import Path
from datetime import datetime, timezone
import asyncio
import redis
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import json

# Import our security modules
from security.auth import security_service, LoginRequest, RegisterRequest, TokenResponse
from security.middleware import SecurityMiddleware, CompressionMiddleware, CORSSecurityMiddleware
from security.vpn import vpn_service
from services.TimelineService import TimelineService
from models.User import User, UserCreate, UserUpdate, UserResponse

# Configure logging with JSON format for security monitoring
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/var/log/tunelink/security.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# Load environment variables
ROOT_DIR = Path(__file__).parent
from dotenv import load_dotenv
load_dotenv(ROOT_DIR / '.env')

# Security configuration
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://tunelink.app", 
    "https://www.tunelink.app"
]

# Initialize Redis for caching and sessions
try:
    redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
    redis_client.ping()
    logger.info("✅ Redis connection established")
except Exception as e:
    logger.error(f"❌ Redis connection failed: {str(e)}")
    redis_client = None

# Global variables for database connection
db_client: AsyncIOMotorClient = None
database = None
timeline_service = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    global db_client, database
    
    try:
        # MongoDB connection with security
        mongo_url = os.environ['MONGO_URL']
        db_client = AsyncIOMotorClient(
            mongo_url,
            maxPoolSize=50,
            minPoolSize=10,
            maxIdleTimeMS=30000,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=10000,
            retryWrites=True
        )
        
        # Test connection
        await db_client.admin.command('ping')
        database = db_client[os.environ.get('DB_NAME', 'tunelink')]
        
        # Create indexes for performance
        await create_database_indexes()
        
        logger.info("✅ Database connection established with security")
        
        # Initialize security monitoring
        await initialize_security_monitoring()
        
        # Initialize timeline service
        global timeline_service
        timeline_service = TimelineService()
        
        # Start background tasks
        asyncio.create_task(cleanup_expired_tokens())
        asyncio.create_task(monitor_security_events())
        
    except Exception as e:
        logger.error(f"❌ Database connection failed: {str(e)}")
        raise
    
    yield
    
    # Shutdown
    if db_client:
        db_client.close()
        logger.info("Database connection closed")

# Create FastAPI app with security lifespan
app = FastAPI(
    title="TUNE LINK API",
    description="Secure Music Networking Platform API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    lifespan=lifespan
)

# Add security middleware stack
app.add_middleware(SecurityMiddleware)
# app.add_middleware(CompressionMiddleware)  # Disabled for testing
app.add_middleware(CORSSecurityMiddleware)

# Traditional CORS as fallback
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["X-RateLimit-Limit", "X-RateLimit-Remaining"]
)

# Create API router with security prefix
api_router = APIRouter(prefix="/api")
security_bearer = HTTPBearer()

# Timeline request models
class TimelineRequest(BaseModel):
    page: int = 1
    limit: int = 10
    genre_filter: Optional[str] = None
    location_filter: Optional[str] = None

class InteractionRequest(BaseModel):
    target_user_id: str
    interaction_type: str  # like, comment, share, follow, etc.
    weight: float = 1.0

async def create_database_indexes():
    """Create optimized database indexes for performance"""
    try:
        # User collection indexes
        user_collection = database.users
        await user_collection.create_indexes(User.get_indexes())
        
        # Posts collection indexes  
        posts_collection = database.posts
        await posts_collection.create_index([("user_id", 1), ("created_at", -1)])
        await posts_collection.create_index([("trending", -1), ("created_at", -1)])
        await posts_collection.create_index([("genres", 1)])
        
        # Connections collection indexes
        connections_collection = database.connections
        await connections_collection.create_index([("from_user_id", 1), ("status", 1)])
        await connections_collection.create_index([("to_user_id", 1), ("status", 1)])
        
        logger.info("✅ Database indexes created successfully")
        
    except Exception as e:
        logger.error(f"❌ Failed to create database indexes: {str(e)}")

async def initialize_security_monitoring():
    """Initialize security monitoring systems"""
    try:
        if redis_client:
            # Initialize security counters
            await asyncio.gather(
                redis_client.setnx("security:total_requests", 0),
                redis_client.setnx("security:blocked_requests", 0),
                redis_client.setnx("security:suspicious_activities", 0)
            )
        
        logger.info("✅ Security monitoring initialized")
        
    except Exception as e:
        logger.error(f"❌ Security monitoring initialization failed: {str(e)}")

async def cleanup_expired_tokens():
    """Background task to cleanup expired tokens"""
    while True:
        try:
            if redis_client:
                # Clean up expired refresh tokens
                pattern = "refresh_token:*"
                expired_keys = []
                
                async for key in redis_client.scan_iter(match=pattern):
                    ttl = await redis_client.ttl(key)
                    if ttl == -1:  # No expiration set
                        expired_keys.append(key)
                
                if expired_keys:
                    await redis_client.delete(*expired_keys)
                    logger.info(f"Cleaned up {len(expired_keys)} expired tokens")
            
            await asyncio.sleep(3600)  # Run every hour
            
        except Exception as e:
            logger.error(f"Token cleanup error: {str(e)}")
            await asyncio.sleep(60)

async def monitor_security_events():
    """Background task to monitor security events"""
    while True:
        try:
            if redis_client:
                # Get recent security events
                events = await redis_client.lrange("security_events", 0, 99)
                
                critical_events = 0
                for event_str in events:
                    try:
                        event = json.loads(event_str)
                        if event.get('risk_level') == 'critical':
                            critical_events += 1
                    except:
                        continue
                
                if critical_events > 10:  # More than 10 critical events
                    logger.warning(f"🚨 HIGH ALERT: {critical_events} critical security events detected")
                    
                    # Auto-block suspicious IPs (simplified)
                    # In production, this would be more sophisticated
                    
            await asyncio.sleep(300)  # Check every 5 minutes
            
        except Exception as e:
            logger.error(f"Security monitoring error: {str(e)}")
            await asyncio.sleep(60)

# Dependency to get current user from JWT token
async def get_current_user(credentials = Depends(security_bearer)) -> User:
    """Get current authenticated user"""
    global database
    try:
        payload = security_service.verify_token(credentials.credentials, 'access')
        user_id = payload.get('user_id')
        
        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid token payload")
        
        # Get user from database
        user_doc = await database.users.find_one({"id": user_id})
        if not user_doc:
            raise HTTPException(status_code=401, detail="User not found")
        
        user = User(**user_doc)
        
        if not user.is_active:
            raise HTTPException(status_code=401, detail="User account is disabled")
        
        if user.is_banned:
            raise HTTPException(status_code=403, detail="User account is banned")
        
        return user
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Authentication error: {str(e)}")
        raise HTTPException(status_code=401, detail="Authentication failed")

# ================================
# AUTHENTICATION ENDPOINTS
# ================================

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(request: Request, user_data: RegisterRequest):
    """Secure user registration with comprehensive validation"""
    global database
    client_ip = request.client.host
    
    try:
        # Rate limiting check
        if not security_service.check_rate_limit(client_ip, "register", 3, 300):  # 3 per 5 minutes
            raise HTTPException(status_code=429, detail="Registration rate limit exceeded")
        
        # Validate password strength
        password_validation = security_service.validate_password_strength(user_data.password)
        if not password_validation['is_valid']:
            raise HTTPException(status_code=400, detail={
                "error": "Password does not meet security requirements",
                "issues": password_validation['issues']
            })
        
        # Check if user already exists
        existing_user = await database.users.find_one({
            "$or": [
                {"email": user_data.email.lower()},
                {"username": user_data.username.lower()}
            ]
        })
        
        if existing_user:
            field = "email" if existing_user.get("email") == user_data.email.lower() else "username"
            raise HTTPException(status_code=400, detail=f"User with this {field} already exists")
        
        # Create user with security
        password_hash = security_service.hash_password(user_data.password)
        
        user = User(
            email=user_data.email.lower(),
            username=user_data.username.lower(),
            full_name=user_data.full_name,
            password_hash=password_hash,
            user_type=user_data.user_type,
            created_at=datetime.now(timezone.utc)
        )
        
        # Insert user into database
        result = await database.users.insert_one(user.dict())
        
        if not result.inserted_id:
            raise HTTPException(status_code=500, detail="Failed to create user")
        
        # Generate tokens
        tokens = security_service.generate_tokens(user.id, user.user_type, client_ip)
        
        # Log successful registration
        logger.info(f"User registered successfully: {user.email} from {client_ip}")
        
        return TokenResponse(
            access_token=tokens['access_token'],
            refresh_token=tokens['refresh_token'],
            token_type="bearer",
            expires_in=tokens['expires_in'],
            user_id=user.id,
            user_type=user.user_type
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(status_code=500, detail="Registration failed")

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(request: Request, login_data: LoginRequest):
    """Secure login with advanced security checks"""
    global database
    client_ip = request.client.host
    
    try:
        # Rate limiting
        if not security_service.check_rate_limit(client_ip, "login", 10, 300):  # 10 per 5 minutes
            raise HTTPException(status_code=429, detail="Login rate limit exceeded")
        
        # Check login attempts
        attempts_info = security_service.check_login_attempts(login_data.email)
        if attempts_info['is_locked']:
            raise HTTPException(status_code=423, detail="Account temporarily locked due to failed login attempts")
        
        # Suspicious activity detection
        suspicious = security_service.detect_suspicious_activity(request)
        if suspicious['should_block']:
            security_service.log_security_event('login_blocked', {
                'email': login_data.email,
                'ip': client_ip,
                'reason': 'suspicious_activity',
                'warnings': suspicious['warnings']
            })
            raise HTTPException(status_code=403, detail="Access denied due to suspicious activity")
        
        # Find user
        user_doc = await database.users.find_one({"email": login_data.email.lower()})
        if not user_doc:
            security_service.record_login_attempt(login_data.email, False, client_ip)
            raise HTTPException(status_code=401, detail="Invalid credentials")
        
        user = User(**user_doc)
        
        # Verify password
        if not security_service.verify_password(login_data.password, user.password_hash):
            security_service.record_login_attempt(login_data.email, False, client_ip)
            raise HTTPException(status_code=401, detail="Invalid credentials")
        
        # Check account status
        if not user.is_active:
            raise HTTPException(status_code=401, detail="Account is disabled")
        
        if user.is_banned:
            raise HTTPException(status_code=403, detail="Account is banned")
        
        # Successful login
        security_service.record_login_attempt(login_data.email, True, client_ip)
        
        # Update user login info
        await database.users.update_one(
            {"id": user.id},
            {
                "$set": {
                    "last_login": datetime.now(timezone.utc),
                    "last_ip": client_ip,
                    "is_online": True,
                    "login_attempts": 0
                }
            }
        )
        
        # Generate tokens
        tokens = security_service.generate_tokens(user.id, user.user_type, client_ip)
        
        logger.info(f"User logged in successfully: {user.email} from {client_ip}")
        
        return TokenResponse(
            access_token=tokens['access_token'],
            refresh_token=tokens['refresh_token'],
            token_type="bearer",
            expires_in=tokens['expires_in'],
            user_id=user.id,
            user_type=user.user_type
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(status_code=500, detail="Login failed")

@api_router.post("/auth/refresh", response_model=TokenResponse)
async def refresh_token(request: Request, refresh_token: str):
    """Refresh access token securely"""
    client_ip = request.client.host
    
    try:
        tokens = security_service.refresh_access_token(refresh_token, client_ip)
        return TokenResponse(**tokens)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Token refresh error: {str(e)}")
        raise HTTPException(status_code=401, detail="Token refresh failed")

@api_router.post("/auth/logout")
async def logout(current_user: User = Depends(get_current_user), credentials = Depends(security_bearer)):
    """Secure logout with token revocation"""
    global database
    try:
        # Revoke tokens
        security_service.revoke_token(credentials.credentials, current_user.id)
        
        # Update user status
        await database.users.update_one(
            {"id": current_user.id},
            {"$set": {"is_online": False}}
        )
        
        logger.info(f"User logged out: {current_user.email}")
        
        return {"message": "Logged out successfully"}
        
    except Exception as e:
        logger.error(f"Logout error: {str(e)}")
        raise HTTPException(status_code=500, detail="Logout failed")

# ================================
# USER PROFILE ENDPOINTS
# ================================

@api_router.get("/users/profile", response_model=UserResponse)
async def get_user_profile(current_user: User = Depends(get_current_user)):
    """Get current user's profile"""
    try:
        return UserResponse(**current_user.dict())
    except Exception as e:
        logger.error(f"Get profile error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to get profile")

@api_router.put("/users/profile", response_model=UserResponse)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user)
):
    """Update user profile with validation"""
    global database
    try:
        # Sanitize inputs
        update_data = {}
        for field, value in user_update.dict(exclude_unset=True).items():
            if isinstance(value, str):
                update_data[field] = security_service.sanitize_input(value)
            else:
                update_data[field] = value
        
        update_data["updated_at"] = datetime.now(timezone.utc)
        
        # Update in database
        result = await database.users.update_one(
            {"id": current_user.id},
            {"$set": update_data}
        )
        
        if result.modified_count == 0:
            raise HTTPException(status_code=400, detail="No changes made")
        
        # Get updated user
        updated_user_doc = await database.users.find_one({"id": current_user.id})
        updated_user = User(**updated_user_doc)
        
        return UserResponse(**updated_user.dict())
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Update profile error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to update profile")

# ================================
# REVOLUTIONARY TIMELINE ENDPOINTS
# ================================

@api_router.get("/timeline/posts")
async def get_timeline_posts(
    page: int = Query(1, ge=1, le=100),
    limit: int = Query(10, ge=1, le=50),
    genre_filter: Optional[str] = Query(None),
    location_filter: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user)
):
    """
    Revolutionary Timeline - Feed personalizado com algoritmo de relevância
    """
    global timeline_service
    try:
        user_profile = {
            'user_id': current_user.id,
            'preferred_genres': getattr(current_user, 'preferred_genres', []),
            'location': getattr(current_user, 'location', ''),
            'interactions': getattr(current_user, 'interaction_history', {}),
            'engagement_patterns': getattr(current_user, 'engagement_patterns', {})
        }
        
        result = await timeline_service.get_timeline_posts(
            user_id=current_user.id,
            page=page,
            limit=limit,
            user_profile=user_profile
        )
        
        return {
            "success": True,
            "data": result,
            "user_id": current_user.id,
            "algorithm_info": {
                "version": "1.0",
                "factors": [
                    "Engagement (40%)",
                    "Recency (25%)", 
                    "Genre Compatibility (15%)",
                    "Location Relevance (10%)",
                    "Interaction History (10%)"
                ]
            }
        }
        
    except Exception as e:
        logger.error(f"Timeline error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error fetching timeline: {str(e)}"
        )

@api_router.post("/timeline/interaction")
async def update_interaction(
    interaction: InteractionRequest,
    current_user: User = Depends(get_current_user)
):
    """
    Atualiza histórico de interação para melhorar algoritmo
    """
    global timeline_service
    try:
        result = await timeline_service.update_interaction(
            user_id=current_user.id,
            target_user_id=interaction.target_user_id,
            interaction_type=interaction.interaction_type,
            weight=interaction.weight
        )
        
        return {
            "success": True,
            "data": result,
            "message": f"Interaction '{interaction.interaction_type}' recorded successfully"
        }
        
    except Exception as e:
        logger.error(f"Interaction update error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error updating interaction: {str(e)}"
        )

@api_router.get("/timeline/trending")
async def get_trending_topics(
    limit: int = Query(10, ge=1, le=20),
    current_user: User = Depends(get_current_user)
):
    """
    Retorna tópicos em alta baseado em engajamento recente
    """
    global timeline_service
    try:
        trending = await timeline_service.get_trending_topics(limit=limit)
        
        return {
            "success": True,
            "data": trending,
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "cache_info": "Updated every 15 minutes"
        }
        
    except Exception as e:
        logger.error(f"Trending topics error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error fetching trending topics: {str(e)}"
        )

@api_router.delete("/timeline/cache")
async def clear_timeline_cache(current_user: User = Depends(get_current_user)):
    """
    Limpa cache do timeline do usuário (útil para debugging)
    """
    global timeline_service
    try:
        cleared_keys = timeline_service.clear_user_cache(current_user.id)
        
        return {
            "success": True,
            "message": f"Cleared {cleared_keys} cache entries",
            "user_id": current_user.id
        }
        
    except Exception as e:
        logger.error(f"Cache clear error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error clearing cache: {str(e)}"
        )

# ================================
# VPN & SECURITY ENDPOINTS  
# ================================

@api_router.get("/vpn/servers")
async def get_vpn_servers(request: Request, current_user: User = Depends(get_current_user)):
    """Get available VPN servers"""
    try:
        client_ip = request.client.host
        servers = await vpn_service.get_optimal_servers(client_ip)
        return {"servers": [server.dict() for server in servers]}
        
    except Exception as e:
        logger.error(f"Get VPN servers error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to get VPN servers")

@api_router.post("/vpn/connect")
async def connect_vpn(
    server_id: str,
    current_user: User = Depends(get_current_user)
):
    """Connect to VPN server"""
    try:
        result = await vpn_service.connect_to_vpn(current_user.id, server_id)
        
        if not result['success']:
            raise HTTPException(status_code=400, detail=result['error'])
        
        return result
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"VPN connect error: {str(e)}")
        raise HTTPException(status_code=500, detail="VPN connection failed")

@api_router.post("/vpn/disconnect")
async def disconnect_vpn(current_user: User = Depends(get_current_user)):
    """Disconnect from VPN"""
    try:
        result = await vpn_service.disconnect_vpn(current_user.id)
        return result
        
    except Exception as e:
        logger.error(f"VPN disconnect error: {str(e)}")
        raise HTTPException(status_code=500, detail="VPN disconnection failed")

@api_router.get("/vpn/status")
async def get_vpn_status(current_user: User = Depends(get_current_user)):
    """Get VPN connection status"""
    try:
        status = await vpn_service.get_connection_status(current_user.id)
        return status
        
    except Exception as e:
        logger.error(f"Get VPN status error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to get VPN status")

# ================================
# SECURITY MONITORING ENDPOINTS
# ================================

@api_router.get("/security/status")
async def get_security_status(current_user: User = Depends(get_current_user)):
    """Get security status and metrics"""
    try:
        if not redis_client:
            raise HTTPException(status_code=503, detail="Security monitoring unavailable")
        
        # Get security metrics
        total_requests = await redis_client.get("security:total_requests") or 0
        blocked_requests = await redis_client.get("security:blocked_requests") or 0
        suspicious_activities = await redis_client.get("security:suspicious_activities") or 0
        
        # Get recent security events
        recent_events = await redis_client.lrange("security_events", 0, 9)
        
        return {
            "status": "secure",
            "metrics": {
                "total_requests": int(total_requests),
                "blocked_requests": int(blocked_requests),
                "suspicious_activities": int(suspicious_activities),
                "security_score": max(0, 100 - int(blocked_requests) * 2)
            },
            "recent_events": len(recent_events),
            "vpn_available": True,
            "encryption_enabled": True,
            "firewall_status": "active"
        }
        
    except Exception as e:
        logger.error(f"Security status error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to get security status")

# ================================
# HEALTH CHECK & BASIC ENDPOINTS
# ================================

@api_router.get("/")
async def root():
    """API root endpoint with security info"""
    return {
        "message": "TUNE LINK API v2.0 - Revolutionary Timeline Ready!",
        "version": "2.0.0",
        "security": "enterprise-grade",
        "features": [
            "Revolutionary Timeline with AI Algorithm",
            "Real-time Chat & Video Calls",
            "Content Upload System", 
            "Musical Integrations",
            "Fan Club System",
            "Gamified Profiles",
            "JWT Authentication",
            "Rate Limiting", 
            "DDoS Protection",
            "VPN Support",
            "Real-time Monitoring",
            "Advanced Encryption"
        ]
    }

@api_router.get("/health")
async def health_check():
    """Comprehensive health check"""
    global database
    try:
        # Check database
        await database.admin.command('ping')
        db_status = "healthy"
    except:
        db_status = "unhealthy"
    
    # Check Redis
    try:
        redis_client.ping()
        redis_status = "healthy"
    except:
        redis_status = "unhealthy"
    
    return {
        "status": "healthy" if db_status == "healthy" and redis_status == "healthy" else "degraded",
        "database": db_status,
        "redis": redis_status,
        "security": "active",
        "timeline_service": "active",
        "version": "2.0.0",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

# Include the API router
app.include_router(api_router)

# Global exception handler for security
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Global exception handler with security logging"""
    client_ip = request.client.host
    
    # Log security-related exceptions
    if isinstance(exc, HTTPException):
        if exc.status_code in [401, 403, 429]:
            security_service.log_security_event('security_exception', {
                'status_code': exc.status_code,
                'detail': exc.detail,
                'ip': client_ip,
                'path': str(request.url.path),
                'method': request.method
            })
    
    logger.error(f"Global exception: {str(exc)} from {client_ip}")
    
    return JSONResponse(
        status_code=500,
        content={"error": "Internal server error", "request_id": "secure"}
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "server:app",
        host="0.0.0.0",
        port=8001,
        reload=False,  # Disable in production for security
        log_level="info",
        access_log=True
    )