# BabyBargains-IMS
# backend/tests/test_Branch.py
# testing branch search

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.routes.routes import get_Branch_Service

# Fake implementations
async def fake_Find_Branch_Existing(filters):
    return {"branchID": "RND456"}

async def fake_Find_Branch_Nonexistent(filters):
    return {"error": "Branch not found"}

@pytest.fixture
def client_Existing():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Branch_Service] = lambda: fake_Find_Branch_Existing
    return TestClient(app)

@pytest.fixture
def client_Nonexistent():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Branch_Service] = lambda: fake_Find_Branch_Nonexistent
    return TestClient(app)

def test_Get_Existing_Branch(client_Existing):
    response = client_Existing.get("/search/branch", params={"branchID": "RND456"})
    assert response.status_code == 200
    assert response.json()["branchID"] == "RND456"

def test_Get_Nonexistent_Branch(client_Nonexistent):
    response = client_Nonexistent.get("/search/branch", params={"branchID": "NONEXIST"})
    assert response.status_code == 200
    assert "error" in response.json()
