# BabyBargains-IMS
# backend/tests/test_Items.py
# testing items search

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.routes.routes import get_Item_Service

# Fake implementations
async def fake_Find_Item_Existing(filters):
    return {"itemCode": "I-ff0001"}

async def fake_Find_Item_Nonexistent(filters):
    return {"error": "Item not found"}

@pytest.fixture
def client_Existing():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Item_Service] = lambda: fake_Find_Item_Existing
    return TestClient(app)

@pytest.fixture
def client_Nonexistent():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Item_Service] = lambda: fake_Find_Item_Nonexistent
    return TestClient(app)

def test_Get_Existing_Item(client_Existing):
    response = client_Existing.get("/search/item", params={"itemCode": "I-ff0001"})
    assert response.status_code == 200
    assert response.json()["itemCode"] == "I-ff0001"

def test_Get_Nonexistent_Item(client_Nonexistent):
    response = client_Nonexistent.get("/search/item", params={"itemCode": "NONEXIST"})
    assert response.status_code == 200
    assert "error" in response.json()
