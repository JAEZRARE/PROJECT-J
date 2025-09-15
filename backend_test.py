#!/usr/bin/env python3
"""
TUNE LINK Backend Comprehensive Testing Suite
Tests all backend functionality for production readiness
"""

import asyncio
import aiohttp
import json
import time
import os
from datetime import datetime
from typing import Dict, Any, Optional

# Test Configuration
BASE_URL = "https://artist-connect-6.preview.emergentagent.com/api"
TEST_USER_DATA = {
    "email": "maria.silva@musictest.com",
    "username": "mariasilva_music",
    "full_name": "Maria Silva",
    "password": "MusicTest2024!",
    "confirm_password": "MusicTest2024!",
    "user_type": "artist",
    "terms_accepted": True,
    "privacy_accepted": True
}

TEST_LOGIN_DATA = {
    "email": "maria.silva@musictest.com",
    "password": "MusicTest2024!"
}

class TuneLinkTester:
    def __init__(self):
        self.session = None
        self.access_token = None
        self.user_id = None
        self.test_results = {
            "total_tests": 0,
            "passed": 0,
            "failed": 0,
            "errors": [],
            "details": {}
        }
    
    async def setup(self):
        """Initialize test session"""
        self.session = aiohttp.ClientSession(
            timeout=aiohttp.ClientTimeout(total=30),
            headers={
                "Content-Type": "application/json",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
            }
        )
        print("🔧 Test session initialized")
    
    async def cleanup(self):
        """Cleanup test session"""
        if self.session:
            await self.session.close()
        print("🧹 Test session cleaned up")
    
    def log_test(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test result"""
        self.test_results["total_tests"] += 1
        if success:
            self.test_results["passed"] += 1
            status = "✅ PASS"
        else:
            self.test_results["failed"] += 1
            status = "❌ FAIL"
            self.test_results["errors"].append(f"{test_name}: {details}")
        
        self.test_results["details"][test_name] = {
            "status": "PASS" if success else "FAIL",
            "details": details,
            "response": response_data
        }
        
        print(f"{status} {test_name}: {details}")
    
    async def test_api_root(self):
        """Test API root endpoint"""
        try:
            async with self.session.get(f"{BASE_URL}/") as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "TUNE LINK Secure API" in data.get("message", "") and
                    "features" in data and
                    len(data["features"]) > 0
                )
                
                self.log_test(
                    "API Root Endpoint",
                    success,
                    f"Status: {response.status}, Features: {len(data.get('features', []))}",
                    data
                )
                
        except Exception as e:
            self.log_test("API Root Endpoint", False, f"Exception: {str(e)}")
    
    async def test_health_check(self):
        """Test health check endpoint"""
        try:
            async with self.session.get(f"{BASE_URL}/health") as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    data.get("status") in ["healthy", "degraded"] and
                    "database" in data and
                    "redis" in data
                )
                
                self.log_test(
                    "Health Check",
                    success,
                    f"Status: {data.get('status')}, DB: {data.get('database')}, Redis: {data.get('redis')}",
                    data
                )
                
        except Exception as e:
            self.log_test("Health Check", False, f"Exception: {str(e)}")
    
    async def test_user_registration(self):
        """Test user registration with comprehensive validation"""
        try:
            async with self.session.post(f"{BASE_URL}/auth/register", json=TEST_USER_DATA) as response:
                data = await response.json()
                
                if response.status == 200:
                    success = (
                        "access_token" in data and
                        "refresh_token" in data and
                        "user_id" in data and
                        data.get("token_type") == "bearer"
                    )
                    
                    if success:
                        self.access_token = data["access_token"]
                        self.user_id = data["user_id"]
                    
                    self.log_test(
                        "User Registration",
                        success,
                        f"Status: {response.status}, Token received: {bool(self.access_token)}",
                        {"status": response.status, "has_token": bool(self.access_token)}
                    )
                    
                elif response.status == 400:
                    # User might already exist, try login instead
                    await self.test_user_login()
                    return
                else:
                    self.log_test(
                        "User Registration",
                        False,
                        f"Status: {response.status}, Error: {data.get('detail', 'Unknown error')}",
                        data
                    )
                    
        except Exception as e:
            self.log_test("User Registration", False, f"Exception: {str(e)}")
    
    async def test_user_login(self):
        """Test user login with JWT authentication"""
        try:
            async with self.session.post(f"{BASE_URL}/auth/login", json=TEST_LOGIN_DATA) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "access_token" in data and
                    "refresh_token" in data and
                    "user_id" in data
                )
                
                if success:
                    self.access_token = data["access_token"]
                    self.user_id = data["user_id"]
                
                self.log_test(
                    "User Login",
                    success,
                    f"Status: {response.status}, Token received: {bool(self.access_token)}",
                    {"status": response.status, "has_token": bool(self.access_token)}
                )
                
        except Exception as e:
            self.log_test("User Login", False, f"Exception: {str(e)}")
    
    async def test_password_validation(self):
        """Test password strength validation"""
        weak_passwords = [
            "123456",
            "password",
            "abc123",
            "Password",
            "Password123"
        ]
        
        for weak_password in weak_passwords:
            try:
                test_data = TEST_USER_DATA.copy()
                test_data["email"] = f"test_{int(time.time())}@test.com"
                test_data["username"] = f"test_{int(time.time())}"
                test_data["password"] = weak_password
                test_data["confirm_password"] = weak_password
                
                async with self.session.post(f"{BASE_URL}/auth/register", json=test_data) as response:
                    success = response.status == 400  # Should reject weak passwords
                    
                    self.log_test(
                        f"Password Validation - {weak_password}",
                        success,
                        f"Status: {response.status} (should be 400 for weak password)",
                        {"password": weak_password, "status": response.status}
                    )
                    
            except Exception as e:
                self.log_test(f"Password Validation - {weak_password}", False, f"Exception: {str(e)}")
    
    async def test_rate_limiting(self):
        """Test rate limiting functionality"""
        try:
            # Make rapid requests to trigger rate limiting
            responses = []
            for i in range(15):  # Exceed the typical rate limit
                async with self.session.post(f"{BASE_URL}/auth/login", json={
                    "email": "nonexistent@test.com",
                    "password": "wrongpassword"
                }) as response:
                    responses.append(response.status)
            
            # Check if any requests were rate limited (429 status)
            rate_limited = any(status == 429 for status in responses)
            
            self.log_test(
                "Rate Limiting",
                rate_limited,
                f"Rate limiting triggered: {rate_limited}, Responses: {responses[-5:]}",
                {"responses": responses}
            )
            
        except Exception as e:
            self.log_test("Rate Limiting", False, f"Exception: {str(e)}")
    
    async def test_authenticated_endpoints(self):
        """Test endpoints that require authentication"""
        if not self.access_token:
            self.log_test("Authenticated Endpoints", False, "No access token available")
            return
        
        headers = {"Authorization": f"Bearer {self.access_token}"}
        
        # Test user profile endpoint
        try:
            async with self.session.get(f"{BASE_URL}/users/profile", headers=headers) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "id" in data and
                    "email" in data and
                    "username" in data
                )
                
                self.log_test(
                    "Get User Profile",
                    success,
                    f"Status: {response.status}, User ID: {data.get('id', 'N/A')}",
                    {"status": response.status, "user_id": data.get('id')}
                )
                
        except Exception as e:
            self.log_test("Get User Profile", False, f"Exception: {str(e)}")
    
    async def test_profile_update(self):
        """Test user profile update functionality"""
        if not self.access_token:
            self.log_test("Profile Update", False, "No access token available")
            return
        
        headers = {"Authorization": f"Bearer {self.access_token}"}
        update_data = {
            "bio": "Artista musical apaixonada por eletrônica e pop",
            "location": "São Paulo, Brasil",
            "genres": ["Eletrônica", "Pop", "House"]
        }
        
        try:
            async with self.session.put(f"{BASE_URL}/users/profile", headers=headers, json=update_data) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    data.get("bio") == update_data["bio"] and
                    data.get("location") == update_data["location"]
                )
                
                self.log_test(
                    "Profile Update",
                    success,
                    f"Status: {response.status}, Bio updated: {bool(data.get('bio'))}",
                    {"status": response.status, "updated_fields": list(update_data.keys())}
                )
                
        except Exception as e:
            self.log_test("Profile Update", False, f"Exception: {str(e)}")
    
    async def test_vpn_endpoints(self):
        """Test VPN service endpoints"""
        if not self.access_token:
            self.log_test("VPN Endpoints", False, "No access token available")
            return
        
        headers = {"Authorization": f"Bearer {self.access_token}"}
        
        # Test get VPN servers
        try:
            async with self.session.get(f"{BASE_URL}/vpn/servers", headers=headers) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "servers" in data and
                    len(data["servers"]) > 0
                )
                
                self.log_test(
                    "Get VPN Servers",
                    success,
                    f"Status: {response.status}, Servers available: {len(data.get('servers', []))}",
                    {"status": response.status, "server_count": len(data.get('servers', []))}
                )
                
                # Test VPN connection if servers are available
                if success and data["servers"]:
                    await self.test_vpn_connection(headers, data["servers"][0]["id"])
                
        except Exception as e:
            self.log_test("Get VPN Servers", False, f"Exception: {str(e)}")
    
    async def test_vpn_connection(self, headers: Dict[str, str], server_id: str):
        """Test VPN connection functionality"""
        try:
            # Test VPN connect
            async with self.session.post(f"{BASE_URL}/vpn/connect", headers=headers, json={"server_id": server_id}) as response:
                data = await response.json()
                
                connect_success = (
                    response.status == 200 and
                    data.get("success") == True and
                    "server" in data
                )
                
                self.log_test(
                    "VPN Connect",
                    connect_success,
                    f"Status: {response.status}, Connected: {data.get('success', False)}",
                    {"status": response.status, "success": data.get('success')}
                )
                
                # Test VPN status
                async with self.session.get(f"{BASE_URL}/vpn/status", headers=headers) as status_response:
                    status_data = await status_response.json()
                    
                    status_success = (
                        status_response.status == 200 and
                        "connected" in status_data
                    )
                    
                    self.log_test(
                        "VPN Status",
                        status_success,
                        f"Status: {status_response.status}, Connected: {status_data.get('connected', False)}",
                        {"status": status_response.status, "connected": status_data.get('connected')}
                    )
                
                # Test VPN disconnect
                async with self.session.post(f"{BASE_URL}/vpn/disconnect", headers=headers) as disconnect_response:
                    disconnect_data = await disconnect_response.json()
                    
                    disconnect_success = (
                        disconnect_response.status == 200 and
                        disconnect_data.get("success") == True
                    )
                    
                    self.log_test(
                        "VPN Disconnect",
                        disconnect_success,
                        f"Status: {disconnect_response.status}, Disconnected: {disconnect_data.get('success', False)}",
                        {"status": disconnect_response.status, "success": disconnect_data.get('success')}
                    )
                
        except Exception as e:
            self.log_test("VPN Connection", False, f"Exception: {str(e)}")
    
    async def test_security_endpoints(self):
        """Test security monitoring endpoints"""
        if not self.access_token:
            self.log_test("Security Endpoints", False, "No access token available")
            return
        
        headers = {"Authorization": f"Bearer {self.access_token}"}
        
        try:
            async with self.session.get(f"{BASE_URL}/security/status", headers=headers) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "status" in data and
                    "metrics" in data and
                    "vpn_available" in data
                )
                
                self.log_test(
                    "Security Status",
                    success,
                    f"Status: {response.status}, Security Status: {data.get('status', 'N/A')}",
                    {"status": response.status, "security_status": data.get('status')}
                )
                
        except Exception as e:
            self.log_test("Security Status", False, f"Exception: {str(e)}")
    
    async def test_token_refresh(self):
        """Test JWT token refresh functionality"""
        if not self.access_token:
            self.log_test("Token Refresh", False, "No access token available")
            return
        
        # This would require a refresh token from login/register
        # For now, just test that the endpoint exists and responds appropriately
        try:
            async with self.session.post(f"{BASE_URL}/auth/refresh", json={"refresh_token": "invalid_token"}) as response:
                # Should return 401 for invalid token
                success = response.status == 401
                
                self.log_test(
                    "Token Refresh",
                    success,
                    f"Status: {response.status} (should be 401 for invalid token)",
                    {"status": response.status}
                )
                
        except Exception as e:
            self.log_test("Token Refresh", False, f"Exception: {str(e)}")
    
    async def test_logout(self):
        """Test user logout functionality"""
        if not self.access_token:
            self.log_test("User Logout", False, "No access token available")
            return
        
        headers = {"Authorization": f"Bearer {self.access_token}"}
        
        try:
            async with self.session.post(f"{BASE_URL}/auth/logout", headers=headers) as response:
                data = await response.json()
                
                success = (
                    response.status == 200 and
                    "message" in data
                )
                
                self.log_test(
                    "User Logout",
                    success,
                    f"Status: {response.status}, Message: {data.get('message', 'N/A')}",
                    {"status": response.status, "message": data.get('message')}
                )
                
        except Exception as e:
            self.log_test("User Logout", False, f"Exception: {str(e)}")
    
    async def test_error_handling(self):
        """Test API error handling"""
        test_cases = [
            {
                "name": "Invalid Endpoint",
                "url": f"{BASE_URL}/invalid/endpoint",
                "method": "GET",
                "expected_status": 404
            },
            {
                "name": "Unauthorized Access",
                "url": f"{BASE_URL}/users/profile",
                "method": "GET",
                "expected_status": 401
            },
            {
                "name": "Invalid JSON",
                "url": f"{BASE_URL}/auth/login",
                "method": "POST",
                "data": "invalid json",
                "expected_status": 422
            }
        ]
        
        for test_case in test_cases:
            try:
                if test_case["method"] == "GET":
                    async with self.session.get(test_case["url"]) as response:
                        success = response.status == test_case["expected_status"]
                elif test_case["method"] == "POST":
                    data = test_case.get("data", {})
                    if isinstance(data, str):
                        # Send invalid JSON
                        async with self.session.post(test_case["url"], data=data) as response:
                            success = response.status in [400, 422]
                    else:
                        async with self.session.post(test_case["url"], json=data) as response:
                            success = response.status == test_case["expected_status"]
                
                self.log_test(
                    f"Error Handling - {test_case['name']}",
                    success,
                    f"Status: {response.status}, Expected: {test_case['expected_status']}",
                    {"status": response.status, "expected": test_case["expected_status"]}
                )
                
            except Exception as e:
                self.log_test(f"Error Handling - {test_case['name']}", False, f"Exception: {str(e)}")
    
    async def test_security_headers(self):
        """Test security headers in responses"""
        try:
            async with self.session.get(f"{BASE_URL}/") as response:
                headers = response.headers
                
                security_headers = [
                    "X-XSS-Protection",
                    "X-Content-Type-Options",
                    "X-Frame-Options",
                    "Content-Security-Policy"
                ]
                
                present_headers = [h for h in security_headers if h in headers]
                success = len(present_headers) >= 3  # At least 3 security headers
                
                self.log_test(
                    "Security Headers",
                    success,
                    f"Security headers present: {len(present_headers)}/4 - {present_headers}",
                    {"headers_present": present_headers, "total_security_headers": len(present_headers)}
                )
                
        except Exception as e:
            self.log_test("Security Headers", False, f"Exception: {str(e)}")
    
    def print_summary(self):
        """Print comprehensive test summary"""
        print("\n" + "="*80)
        print("🎵 TUNE LINK BACKEND TEST SUMMARY")
        print("="*80)
        print(f"📊 Total Tests: {self.test_results['total_tests']}")
        print(f"✅ Passed: {self.test_results['passed']}")
        print(f"❌ Failed: {self.test_results['failed']}")
        
        if self.test_results['total_tests'] > 0:
            success_rate = (self.test_results['passed'] / self.test_results['total_tests']) * 100
            print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if self.test_results['errors']:
            print(f"\n🚨 FAILED TESTS:")
            for error in self.test_results['errors']:
                print(f"   • {error}")
        
        print("\n" + "="*80)
        
        # Determine overall status
        if self.test_results['failed'] == 0:
            print("🎉 ALL TESTS PASSED - READY FOR PRODUCTION!")
        elif self.test_results['failed'] <= 2:
            print("⚠️  MINOR ISSUES DETECTED - REVIEW RECOMMENDED")
        else:
            print("🚨 CRITICAL ISSUES DETECTED - FIXES REQUIRED")
        
        print("="*80)
    
    async def run_all_tests(self):
        """Run comprehensive test suite"""
        print("🚀 Starting TUNE LINK Backend Comprehensive Tests")
        print("="*80)
        
        await self.setup()
        
        # Core API Tests
        await self.test_api_root()
        await self.test_health_check()
        
        # Authentication Tests
        await self.test_user_registration()
        await self.test_user_login()
        await self.test_password_validation()
        
        # Security Tests
        await self.test_rate_limiting()
        await self.test_security_headers()
        
        # Authenticated Functionality Tests
        await self.test_authenticated_endpoints()
        await self.test_profile_update()
        await self.test_vpn_endpoints()
        await self.test_security_endpoints()
        
        # Token Management Tests
        await self.test_token_refresh()
        await self.test_logout()
        
        # Error Handling Tests
        await self.test_error_handling()
        
        await self.cleanup()
        
        self.print_summary()
        return self.test_results

async def main():
    """Main test execution"""
    tester = TuneLinkTester()
    results = await tester.run_all_tests()
    
    # Save results to file
    with open('/app/test_results_backend.json', 'w') as f:
        json.dump(results, f, indent=2, default=str)
    
    return results

if __name__ == "__main__":
    asyncio.run(main())