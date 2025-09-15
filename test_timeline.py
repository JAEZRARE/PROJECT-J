#!/usr/bin/env python3
"""
Test script for Timeline API endpoints
"""
import requests
import json

BASE_URL = "http://localhost:8001/api"

def test_root_endpoint():
    """Test the root endpoint to see new features"""
    try:
        headers = {
            'User-Agent': 'TuneLink-Test/1.0',
            'Accept': 'application/json'
        }
        response = requests.get(f"{BASE_URL}/", headers=headers, timeout=5)
        print(f"Root endpoint status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print("✅ Root endpoint working!")
            print(f"Message: {data.get('message')}")
            print(f"Version: {data.get('version')}")
            print("Features:")
            for feature in data.get('features', []):
                print(f"  - {feature}")
        else:
            print(f"❌ Root endpoint failed: {response.text}")
    except Exception as e:
        print(f"❌ Root endpoint error: {e}")

def test_health_endpoint():
    """Test the health endpoint"""
    try:
        headers = {
            'User-Agent': 'TuneLink-Test/1.0',
            'Accept': 'application/json'
        }
        response = requests.get(f"{BASE_URL}/health", headers=headers, timeout=5)
        print(f"\nHealth endpoint status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print("✅ Health endpoint working!")
            print(f"Status: {data.get('status')}")
            print(f"Database: {data.get('database')}")
            print(f"Redis: {data.get('redis')}")
            print(f"Timeline Service: {data.get('timeline_service')}")
            print(f"Version: {data.get('version')}")
        else:
            print(f"❌ Health endpoint failed: {response.text}")
    except Exception as e:
        print(f"❌ Health endpoint error: {e}")

if __name__ == "__main__":
    print("🚀 Testing TUNE LINK API v2.0 with Timeline Features")
    print("=" * 60)
    
    test_root_endpoint()
    test_health_endpoint()
    
    print("\n" + "=" * 60)
    print("✅ Timeline integration test completed!")
    print("📝 Note: Timeline endpoints require authentication")
    print("🔐 Use proper JWT tokens to test authenticated endpoints")