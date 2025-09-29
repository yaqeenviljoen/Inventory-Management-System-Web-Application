# BabyBargains-IMS
# backend/tests/test_Transfer.py
# testing transfer search

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.routes.routes import get_Transfer_Service

# Fake implementations
async def fake_Find_Transfer_Existing(filters):
    return {"transferNum": "T-000001"}

async def fake_Find_Transfer_Nonexistent(filters):
    return {"error": "Transfer not found"}

@pytest.fixture
def client_Existing():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Transfer_Service] = lambda: fake_Find_Transfer_Existing
    return TestClient(app)

@pytest.fixture
def client_Nonexistent():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Transfer_Service] = lambda: fake_Find_Transfer_Nonexistent
    return TestClient(app)

def test_Get_Existing_Transfer(client_Existing):
    response = client_Existing.get("/search/transfer", params={"transferNum": "T-000001"})
    assert response.status_code == 200
    assert response.json()["transferNum"] == "T-000001"

def test_Get_Nonexistent_Transfer(client_Nonexistent):
    response = client_Nonexistent.get("/search/transfer", params={"transferNum": "NONEXIST"})
    assert response.status_code == 200
    assert "error" in response.json()
