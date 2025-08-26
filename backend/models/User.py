from datetime import datetime, timezone
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, validator, EmailStr
from pymongo import IndexModel, TEXT
import uuid

class PersonalityType(BaseModel):
    type: str = Field(..., pattern="^(ROQUEIRO|RASTAFARI|FUNKEIRO|SAMBISTA|PAGODEIRO|SERTANEJO|TRAPEIRO|MPBISTA|JAZZISTA|ELETRÔNICO)$")
    score: float = Field(..., ge=0, le=100)

class Achievement(BaseModel):
    id: str
    title: str
    description: str
    icon: str
    earned_at: datetime
    category: str

class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=500)
    type: str = Field(..., pattern="^(track|album|single|beat|remix|collaboration)$")
    genre: str
    file_url: Optional[str] = None
    image_url: Optional[str] = None
    duration: Optional[str] = None
    plays: int = Field(default=0, ge=0)
    likes: int = Field(default=0, ge=0)
    rating: float = Field(default=0.0, ge=0, le=5)
    collaborators: List[str] = Field(default_factory=list)
    tags: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_featured: bool = Field(default=False)
    is_public: bool = Field(default=True)

class SecurityLog(BaseModel):
    event_type: str
    ip_address: str
    user_agent: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    details: Dict[str, Any] = Field(default_factory=dict)
    risk_level: str = Field(default="low", pattern="^(low|medium|high|critical)$")

class ConnectionRequest(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    from_user_id: str
    to_user_id: str
    status: str = Field(default="pending", pattern="^(pending|accepted|rejected|blocked)$")
    message: Optional[str] = Field(None, max_length=500)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserPreferences(BaseModel):
    theme: str = Field(default="light", pattern="^(light|dark|auto)$")
    language: str = Field(default="pt", pattern="^(pt|en|es|fr|de)$")
    notifications: Dict[str, bool] = Field(default_factory=lambda: {
        "email": True,
        "push": True,
        "messages": True,
        "connections": True,
        "likes": False,
        "comments": True
    })
    privacy: Dict[str, str] = Field(default_factory=lambda: {
        "profile_visibility": "public",
        "location_sharing": "connections_only",
        "online_status": "visible"
    })
    vpn_enabled: bool = Field(default=False)
    proxy_region: Optional[str] = None

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=30, pattern="^[a-zA-Z0-9_]+$")
    full_name: str = Field(..., min_length=1, max_length=100)
    password_hash: str
    
    # Profile Information
    bio: Optional[str] = Field(None, max_length=500)
    avatar_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    location: Optional[str] = Field(None, max_length=100)
    website: Optional[str] = None
    
    # User Type & Role
    user_type: str = Field(..., pattern="^(artist|producer|label|composer|dj|band|vocalist|instrumentalist)$")
    is_verified: bool = Field(default=False)
    is_premium: bool = Field(default=False)
    is_active: bool = Field(default=True)
    is_banned: bool = Field(default=False)
    
    # Musical Profile
    genres: List[str] = Field(default_factory=list, max_items=10)
    instruments: List[str] = Field(default_factory=list, max_items=15)
    software: List[str] = Field(default_factory=list, max_items=10)
    influences: List[str] = Field(default_factory=list, max_items=20)
    
    # Personality & Interests
    personality_types: List[PersonalityType] = Field(default_factory=list, max_items=4)
    hobbies: List[str] = Field(default_factory=list, max_items=20)
    
    # Gamification
    level: int = Field(default=1, ge=1, le=100)
    xp: int = Field(default=0, ge=0)
    streak_days: int = Field(default=0, ge=0)
    achievements: List[Achievement] = Field(default_factory=list)
    badges: List[str] = Field(default_factory=list)
    
    # Social Stats
    connections_count: int = Field(default=0, ge=0)
    followers_count: int = Field(default=0, ge=0)
    following_count: int = Field(default=0, ge=0)
    portfolio_count: int = Field(default=0, ge=0)
    total_plays: int = Field(default=0, ge=0)
    total_likes: int = Field(default=0, ge=0)
    
    # Portfolio
    portfolio: List[Portfolio] = Field(default_factory=list)
    
    # Security & Privacy
    last_login: Optional[datetime] = None
    last_ip: Optional[str] = None
    login_attempts: int = Field(default=0, ge=0)
    is_online: bool = Field(default=False)
    security_logs: List[SecurityLog] = Field(default_factory=list, max_items=100)
    blocked_users: List[str] = Field(default_factory=list)
    
    # Settings
    preferences: UserPreferences = Field(default_factory=UserPreferences)
    
    # Timestamps
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    email_verified_at: Optional[datetime] = None
    premium_expires_at: Optional[datetime] = None
    
    @validator('email')
    def validate_email(cls, v):
        if not v or '@' not in v:
            raise ValueError('Invalid email format')
        return v.lower()
    
    @validator('username')
    def validate_username(cls, v):
        if not v or len(v) < 3:
            raise ValueError('Username must be at least 3 characters')
        forbidden = ['admin', 'root', 'api', 'www', 'null', 'undefined']
        if v.lower() in forbidden:
            raise ValueError('Username not allowed')
        return v.lower()
    
    @validator('genres')
    def validate_genres(cls, v):
        allowed_genres = [
            'Eletrônica', 'House', 'Techno', 'Dubstep', 'Trap', 'EDM', 'Synthwave',
            'Hip-Hop', 'Rap', 'R&B', 'Soul', 'Funk', 'Pop', 'Indie Pop', 'K-Pop',
            'Rock', 'Metal', 'Punk', 'Alternative', 'MPB', 'Bossa Nova', 'Samba',
            'Reggae', 'Reggaeton', 'Jazz', 'Blues', 'Classical', 'Folk', 'Country'
        ]
        for genre in v:
            if genre not in allowed_genres:
                raise ValueError(f'Invalid genre: {genre}')
        return v
    
    class Config:
        use_enum_values = True
        validate_assignment = True
        
    # MongoDB Indexes for Performance
    @classmethod
    def get_indexes(cls):
        return [
            IndexModel([("email", 1)], unique=True),
            IndexModel([("username", 1)], unique=True),
            IndexModel([("user_type", 1)]),
            IndexModel([("genres", 1)]),
            IndexModel([("location", 1)]),
            IndexModel([("is_online", 1)]),
            IndexModel([("level", -1)]),
            IndexModel([("created_at", -1)]),
            IndexModel([("last_login", -1)]),
            # Text search index
            IndexModel([
                ("full_name", TEXT),
                ("username", TEXT),
                ("bio", TEXT),
                ("genres", TEXT)
            ], name="user_search"),
            # Compound indexes for complex queries
            IndexModel([("user_type", 1), ("genres", 1), ("location", 1)]),
            IndexModel([("is_online", 1), ("level", -1)]),
        ]

# Create User for registration/updates
class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=30)
    full_name: str = Field(..., min_length=1, max_length=100)
    password: str = Field(..., min_length=8, max_length=128)
    user_type: str
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters')
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        if not any(c in '!@#$%^&*()_+-=[]{}|;:,.<>?' for c in v):
            raise ValueError('Password must contain at least one special character')
        return v

class UserUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=1, max_length=100)
    bio: Optional[str] = Field(None, max_length=500)
    location: Optional[str] = Field(None, max_length=100)
    website: Optional[str] = None
    genres: Optional[List[str]] = Field(None, max_items=10)
    instruments: Optional[List[str]] = Field(None, max_items=15)
    software: Optional[List[str]] = Field(None, max_items=10)
    influences: Optional[List[str]] = Field(None, max_items=20)
    hobbies: Optional[List[str]] = Field(None, max_items=20)

class UserResponse(BaseModel):
    id: str
    email: str
    username: str
    full_name: str
    bio: Optional[str]
    avatar_url: Optional[str]
    cover_image_url: Optional[str]
    location: Optional[str]
    user_type: str
    is_verified: bool
    is_premium: bool
    level: int
    xp: int
    streak_days: int
    connections_count: int
    followers_count: int
    portfolio_count: int
    genres: List[str]
    personality_types: List[PersonalityType]
    badges: List[str]
    is_online: bool
    created_at: datetime
    last_login: Optional[datetime]