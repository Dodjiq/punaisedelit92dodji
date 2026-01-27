"""
Backend API Tests for Quote Request Endpoint
Tests the /api/quote-request endpoint for the pest control landing page
"""
import pytest
import requests
import os
from datetime import datetime

# Get backend URL from environment
BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Basic health check tests"""
    
    def test_api_root(self):
        """Test API root endpoint returns Hello World"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["message"] == "Hello World"
        print(f"✅ API root endpoint working: {data}")


class TestQuoteRequest:
    """Quote request endpoint tests"""
    
    def test_quote_request_success(self):
        """Test successful quote request submission"""
        payload = {
            "timestamp": datetime.now().isoformat(),
            "source": "quick-quote-form",
            "data": {
                "propertyType": "appartement",
                "infestationLevel": "modere",
                "city": "Boulogne-Billancourt",
                "phone": "0612345678",
                "firstName": "TEST_User"
            },
            "metadata": {
                "page": "/traitement-punaises-de-lit/boulogne-billancourt",
                "userAgent": "pytest-test-agent"
            }
        }
        
        response = requests.post(
            f"{BASE_URL}/api/quote-request",
            json=payload,
            headers={"Content-Type": "application/json"}
        )
        
        # Status code assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert data["success"] == True
        assert "id" in data
        assert data["message"] == "Quote request received"
        # webhook_sent should be False since N8N_WEBHOOK_URL is not configured
        assert "webhook_sent" in data
        print(f"✅ Quote request created with ID: {data['id']}")
    
    def test_quote_request_all_property_types(self):
        """Test quote request with different property types"""
        property_types = ["appartement", "maison", "local-pro"]
        
        for prop_type in property_types:
            payload = {
                "timestamp": datetime.now().isoformat(),
                "source": "quick-quote-form",
                "data": {
                    "propertyType": prop_type,
                    "infestationLevel": "faible",
                    "city": "Nanterre",
                    "phone": "0698765432",
                    "firstName": f"TEST_{prop_type}"
                },
                "metadata": {
                    "page": "/test-page",
                    "userAgent": "pytest"
                }
            }
            
            response = requests.post(
                f"{BASE_URL}/api/quote-request",
                json=payload
            )
            
            assert response.status_code == 200
            data = response.json()
            assert data["success"] == True
            print(f"✅ Property type '{prop_type}' accepted")
    
    def test_quote_request_all_infestation_levels(self):
        """Test quote request with different infestation levels"""
        levels = ["faible", "modere", "critique"]
        
        for level in levels:
            payload = {
                "timestamp": datetime.now().isoformat(),
                "source": "quick-quote-form",
                "data": {
                    "propertyType": "appartement",
                    "infestationLevel": level,
                    "city": "Colombes",
                    "phone": "0611223344",
                    "firstName": f"TEST_{level}"
                },
                "metadata": {
                    "page": "/test-page",
                    "userAgent": "pytest"
                }
            }
            
            response = requests.post(
                f"{BASE_URL}/api/quote-request",
                json=payload
            )
            
            assert response.status_code == 200
            data = response.json()
            assert data["success"] == True
            print(f"✅ Infestation level '{level}' accepted")
    
    def test_quote_request_missing_fields(self):
        """Test quote request with missing required fields"""
        # Missing data field
        payload = {
            "timestamp": datetime.now().isoformat(),
            "source": "quick-quote-form",
            "metadata": {
                "page": "/test-page",
                "userAgent": "pytest"
            }
        }
        
        response = requests.post(
            f"{BASE_URL}/api/quote-request",
            json=payload
        )
        
        # Should return 422 for validation error
        assert response.status_code == 422
        print("✅ Missing fields correctly rejected with 422")


class TestQuoteRequestsList:
    """Tests for retrieving quote requests"""
    
    def test_get_quote_requests(self):
        """Test retrieving all quote requests"""
        response = requests.get(f"{BASE_URL}/api/quote-requests")
        
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✅ Retrieved {len(data)} quote requests")


class TestStatusEndpoint:
    """Tests for status endpoint"""
    
    def test_create_status(self):
        """Test creating a status check"""
        payload = {"client_name": "TEST_pytest_client"}
        
        response = requests.post(
            f"{BASE_URL}/api/status",
            json=payload
        )
        
        assert response.status_code == 200
        data = response.json()
        assert "id" in data
        assert data["client_name"] == "TEST_pytest_client"
        print(f"✅ Status created with ID: {data['id']}")
    
    def test_get_status_list(self):
        """Test retrieving status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✅ Retrieved {len(data)} status checks")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
