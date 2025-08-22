import asyncio
import aiohttp
import json
from typing import Dict, Any, Optional, List
from datetime import datetime, timedelta
import redis
import logging
from pydantic import BaseModel

logger = logging.getLogger(__name__)

# Redis for session management and caching
redis_client = None
try:
    redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
    redis_client.ping()
except Exception:
    redis_client = None

class VPNServer(BaseModel):
    id: str
    name: str
    country: str
    city: str
    ip_address: str
    port: int
    protocol: str
    load_percentage: float
    ping_ms: int
    is_active: bool
    max_bandwidth_mbps: int
    score: float = 0.0  # Add score field for server ranking
    
    class Config:
        validate_assignment = True  # Allow field assignment after creation

class VPNConnection(BaseModel):
    user_id: str
    server_id: str
    connected_at: datetime
    bytes_transferred: int
    is_active: bool
    connection_quality: str  # excellent, good, fair, poor

class GeoLocation(BaseModel):
    country: str
    region: str
    city: str
    latitude: float
    longitude: float
    timezone: str
    isp: str

class VPNService:
    """Enterprise-grade VPN service for TUNE LINK users"""
    
    def __init__(self):
        self.vpn_servers = self._initialize_vpn_servers()
        self.geo_api_key = "your_geo_api_key"  # Use real service like IPGeolocation
        
    def _initialize_vpn_servers(self) -> List[VPNServer]:
        """Initialize available VPN servers worldwide"""
        return [
            # Americas
            VPNServer(
                id="us-east-1", name="New York", country="United States", city="New York",
                ip_address="192.168.1.100", port=1194, protocol="OpenVPN",
                load_percentage=25.5, ping_ms=45, is_active=True, max_bandwidth_mbps=1000
            ),
            VPNServer(
                id="us-west-1", name="Los Angeles", country="United States", city="Los Angeles", 
                ip_address="192.168.1.101", port=1194, protocol="OpenVPN",
                load_percentage=18.2, ping_ms=38, is_active=True, max_bandwidth_mbps=1000
            ),
            VPNServer(
                id="br-south-1", name="São Paulo", country="Brazil", city="São Paulo",
                ip_address="192.168.1.102", port=1194, protocol="OpenVPN", 
                load_percentage=42.1, ping_ms=12, is_active=True, max_bandwidth_mbps=500
            ),
            VPNServer(
                id="ca-central-1", name="Toronto", country="Canada", city="Toronto",
                ip_address="192.168.1.103", port=1194, protocol="OpenVPN",
                load_percentage=31.8, ping_ms=28, is_active=True, max_bandwidth_mbps=800
            ),
            
            # Europe
            VPNServer(
                id="uk-london-1", name="London", country="United Kingdom", city="London",
                ip_address="192.168.1.110", port=1194, protocol="OpenVPN",
                load_percentage=56.3, ping_ms=22, is_active=True, max_bandwidth_mbps=1200
            ),
            VPNServer(
                id="de-frankfurt-1", name="Frankfurt", country="Germany", city="Frankfurt",
                ip_address="192.168.1.111", port=1194, protocol="OpenVPN",
                load_percentage=33.7, ping_ms=18, is_active=True, max_bandwidth_mbps=1000
            ),
            VPNServer(
                id="fr-paris-1", name="Paris", country="France", city="Paris",
                ip_address="192.168.1.112", port=1194, protocol="OpenVPN",
                load_percentage=29.4, ping_ms=25, is_active=True, max_bandwidth_mbps=900
            ),
            VPNServer(
                id="nl-amsterdam-1", name="Amsterdam", country="Netherlands", city="Amsterdam",
                ip_address="192.168.1.113", port=1194, protocol="OpenVPN",
                load_percentage=41.2, ping_ms=20, is_active=True, max_bandwidth_mbps=1100
            ),
            
            # Asia Pacific
            VPNServer(
                id="jp-tokyo-1", name="Tokyo", country="Japan", city="Tokyo",
                ip_address="192.168.1.120", port=1194, protocol="OpenVPN",
                load_percentage=38.9, ping_ms=15, is_active=True, max_bandwidth_mbps=800
            ),
            VPNServer(
                id="sg-singapore-1", name="Singapore", country="Singapore", city="Singapore",
                ip_address="192.168.1.121", port=1194, protocol="OpenVPN",
                load_percentage=45.6, ping_ms=35, is_active=True, max_bandwidth_mbps=700
            ),
            VPNServer(
                id="au-sydney-1", name="Sydney", country="Australia", city="Sydney",
                ip_address="192.168.1.122", port=1194, protocol="OpenVPN",
                load_percentage=22.1, ping_ms=48, is_active=True, max_bandwidth_mbps=600
            ),
            VPNServer(
                id="kr-seoul-1", name="Seoul", country="South Korea", city="Seoul",
                ip_address="192.168.1.123", port=1194, protocol="OpenVPN",
                load_percentage=51.3, ping_ms=19, is_active=True, max_bandwidth_mbps=900
            )
        ]
    
    async def get_user_location(self, user_ip: str) -> Optional[GeoLocation]:
        """Get user's geographic location from IP"""
        try:
            # Check cache first (only if Redis is available)
            if redis_client:
                try:
                    cache_key = f"geo_location:{user_ip}"
                    cached = redis_client.get(cache_key)
                    if cached:
                        return GeoLocation(**json.loads(cached))
                except Exception:
                    pass  # Continue without cache if Redis fails
            
            # Use IP geolocation service
            async with aiohttp.ClientSession() as session:
                url = f"http://ip-api.com/json/{user_ip}"
                async with session.get(url) as response:
                    if response.status == 200:
                        data = await response.json()
                        
                        location = GeoLocation(
                            country=data.get('country', 'Unknown'),
                            region=data.get('regionName', 'Unknown'),
                            city=data.get('city', 'Unknown'),
                            latitude=data.get('lat', 0.0),
                            longitude=data.get('lon', 0.0),
                            timezone=data.get('timezone', 'UTC'),
                            isp=data.get('isp', 'Unknown')
                        )
                        
                        # Cache for 1 hour (only if Redis is available)
                        if redis_client:
                            try:
                                redis_client.setex(cache_key, 3600, location.json())
                            except Exception:
                                pass  # Continue without caching if Redis fails
                        
                        return location
                        
        except Exception as e:
            logger.error(f"Error getting user location: {str(e)}")
            
        return None
    
    async def get_optimal_servers(self, user_ip: str, preferred_countries: List[str] = None) -> List[VPNServer]:
        """Get optimal VPN servers for user based on location and preferences"""
        user_location = await self.get_user_location(user_ip)
        
        # Filter active servers
        active_servers = [s for s in self.vpn_servers if s.is_active and s.load_percentage < 80]
        
        # Prioritize by preferred countries
        if preferred_countries:
            preferred_servers = [s for s in active_servers if s.country in preferred_countries]
            other_servers = [s for s in active_servers if s.country not in preferred_countries]
            active_servers = preferred_servers + other_servers
        
        # Calculate scores based on ping, load, and bandwidth
        for server in active_servers:
            score = 100
            score -= server.load_percentage * 0.5  # Lower load is better
            score -= server.ping_ms * 0.3  # Lower ping is better
            score += server.max_bandwidth_mbps * 0.01  # Higher bandwidth is better
            server.score = max(0, score)
        
        # Sort by score (descending)
        active_servers.sort(key=lambda x: x.score, reverse=True)
        
        return active_servers[:10]  # Return top 10 servers
    
    async def connect_to_vpn(self, user_id: str, server_id: str) -> Dict[str, Any]:
        """Connect user to VPN server"""
        try:
            # Find server
            server = next((s for s in self.vpn_servers if s.id == server_id), None)
            if not server:
                return {"success": False, "error": "Server not found"}
            
            if not server.is_active:
                return {"success": False, "error": "Server is not active"}
            
            if server.load_percentage >= 95:
                return {"success": False, "error": "Server is at capacity"}
            
            # Disconnect from any existing connection
            await self.disconnect_vpn(user_id)
            
            # Create VPN connection record
            connection = VPNConnection(
                user_id=user_id,
                server_id=server_id,
                connected_at=datetime.utcnow(),
                bytes_transferred=0,
                is_active=True,
                connection_quality="excellent"
            )
            
            # Store connection in Redis (only if Redis is available)
            if redis_client:
                try:
                    connection_key = f"vpn_connection:{user_id}"
                    redis_client.setex(connection_key, timedelta(hours=24), connection.json())
                except Exception:
                    pass  # Continue without storing if Redis fails
            
            # Update server load (simplified)
            server.load_percentage = min(95, server.load_percentage + 1)
            
            # Generate VPN configuration
            vpn_config = await self._generate_vpn_config(user_id, server)
            
            logger.info(f"User {user_id} connected to VPN server {server_id}")
            
            return {
                "success": True,
                "server": server.dict(),
                "connection": connection.dict(),
                "config": vpn_config,
                "status": "connected"
            }
            
        except Exception as e:
            logger.error(f"Error connecting to VPN: {str(e)}")
            return {"success": False, "error": "Connection failed"}
    
    async def disconnect_vpn(self, user_id: str) -> Dict[str, Any]:
        """Disconnect user from VPN"""
        try:
            if redis_client:
                try:
                    connection_key = f"vpn_connection:{user_id}"
                    connection_data = redis_client.get(connection_key)
                    
                    if connection_data:
                        connection = VPNConnection(**json.loads(connection_data))
                        
                        # Update server load
                        server = next((s for s in self.vpn_servers if s.id == connection.server_id), None)
                        if server:
                            server.load_percentage = max(0, server.load_percentage - 1)
                        
                        # Remove connection
                        redis_client.delete(connection_key)
                        
                        logger.info(f"User {user_id} disconnected from VPN")
                        
                        return {"success": True, "status": "disconnected"}
                except Exception:
                    pass  # Continue if Redis operations fail
            
            return {"success": True, "status": "not_connected"}
            
        except Exception as e:
            logger.error(f"Error disconnecting VPN: {str(e)}")
            return {"success": False, "error": "Disconnection failed"}
    
    async def get_connection_status(self, user_id: str) -> Dict[str, Any]:
        """Get user's current VPN connection status"""
        connection_key = f"vpn_connection:{user_id}"
        connection_data = redis_client.get(connection_key)
        
        if not connection_data:
            return {"connected": False, "status": "not_connected"}
        
        connection = VPNConnection(**json.loads(connection_data))
        server = next((s for s in self.vpn_servers if s.id == connection.server_id), None)
        
        # Update connection quality based on usage
        quality = await self._assess_connection_quality(connection)
        
        return {
            "connected": True,
            "status": "connected",
            "server": server.dict() if server else None,
            "connection": connection.dict(),
            "quality": quality,
            "duration": (datetime.utcnow() - connection.connected_at).total_seconds()
        }
    
    async def _generate_vpn_config(self, user_id: str, server: VPNServer) -> Dict[str, Any]:
        """Generate OpenVPN configuration for user"""
        config = {
            "client_config": f"""
client
dev tun
proto udp
remote {server.ip_address} {server.port}
resolv-retry infinite
nobind
persist-key
persist-tun
ca ca.crt
cert client-{user_id}.crt
key client-{user_id}.key
remote-cert-tls server
cipher AES-256-CBC
auth SHA256
comp-lzo
verb 3
            """.strip(),
            "server_info": {
                "name": server.name,
                "location": f"{server.city}, {server.country}",
                "ip": server.ip_address,
                "port": server.port,
                "protocol": server.protocol
            },
            "dns_servers": ["1.1.1.1", "1.0.0.1", "8.8.8.8", "8.8.4.4"],
            "killswitch_enabled": True,
            "auto_reconnect": True
        }
        
        return config
    
    async def _assess_connection_quality(self, connection: VPNConnection) -> str:
        """Assess VPN connection quality"""
        # Simplified quality assessment
        duration_hours = (datetime.utcnow() - connection.connected_at).total_seconds() / 3600
        
        if duration_hours < 0.5:
            return "excellent"
        elif duration_hours < 2:
            return "good"
        elif duration_hours < 6:
            return "fair"
        else:
            return "poor"
    
    async def get_server_stats(self) -> Dict[str, Any]:
        """Get comprehensive server statistics"""
        total_servers = len(self.vpn_servers)
        active_servers = len([s for s in self.vpn_servers if s.is_active])
        
        # Get active connections
        pattern = "vpn_connection:*"
        connection_keys = redis_client.keys(pattern)
        active_connections = len(connection_keys)
        
        # Calculate average load
        active_server_loads = [s.load_percentage for s in self.vpn_servers if s.is_active]
        avg_load = sum(active_server_loads) / len(active_server_loads) if active_server_loads else 0
        
        # Group servers by region
        regions = {}
        for server in self.vpn_servers:
            region = self._get_region(server.country)
            if region not in regions:
                regions[region] = {"servers": [], "avg_load": 0, "active_count": 0}
            regions[region]["servers"].append(server)
            if server.is_active:
                regions[region]["active_count"] += 1
        
        # Calculate regional averages
        for region_data in regions.values():
            active_servers_in_region = [s for s in region_data["servers"] if s.is_active]
            if active_servers_in_region:
                region_data["avg_load"] = sum(s.load_percentage for s in active_servers_in_region) / len(active_servers_in_region)
        
        return {
            "total_servers": total_servers,
            "active_servers": active_servers,
            "active_connections": active_connections,
            "average_load": round(avg_load, 1),
            "regions": regions,
            "status": "operational"
        }
    
    def _get_region(self, country: str) -> str:
        """Get region from country"""
        regions = {
            "Americas": ["United States", "Canada", "Brazil", "Mexico", "Argentina"],
            "Europe": ["United Kingdom", "Germany", "France", "Netherlands", "Italy", "Spain"],
            "Asia Pacific": ["Japan", "Singapore", "Australia", "South Korea", "India", "Hong Kong"],
            "Middle East & Africa": ["UAE", "South Africa", "Israel", "Turkey"]
        }
        
        for region, countries in regions.items():
            if country in countries:
                return region
        
        return "Other"
    
    async def enable_kill_switch(self, user_id: str) -> Dict[str, Any]:
        """Enable VPN kill switch for user"""
        try:
            # Store kill switch preference
            redis_client.setex(f"killswitch:{user_id}", timedelta(days=30), "enabled")
            
            return {"success": True, "status": "enabled"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    async def get_bandwidth_usage(self, user_id: str, period_days: int = 7) -> Dict[str, Any]:
        """Get user's VPN bandwidth usage"""
        # This would typically query from a time-series database
        # For now, return mock data
        
        usage_data = {
            "period_days": period_days,
            "total_bytes": 1024 * 1024 * 1024 * 2.5,  # 2.5 GB
            "daily_average": 1024 * 1024 * 357,  # ~357 MB per day
            "peak_usage": 1024 * 1024 * 892,  # ~892 MB peak day
            "usage_by_day": [
                {"date": "2024-01-01", "bytes": 1024 * 1024 * 234},
                {"date": "2024-01-02", "bytes": 1024 * 1024 * 567},
                # ... more days
            ]
        }
        
        return usage_data

# Initialize VPN service
vpn_service = VPNService()