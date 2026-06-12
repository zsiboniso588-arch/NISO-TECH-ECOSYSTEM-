from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_home():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == { "name": "NISO Hub", "status": "running" }

def test_read_dashboard():
    response = client.get("/dashboard")
    assert response.status_code == 200
    assert response.json() == { "projects": 12, "files": 348, "apps": 7 }
