# BabyBargains-IMS
# backend/tests/test_Employee.py
# testing employee search

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.routes.routes import get_Employee_Service

# Fake implementations
async def fake_Find_Employee_Existing(filters):
    return {"emplID": "JHNALC002"}

async def fake_Find_Employee_Nonexistent(filters):
    return {"error": "Employee not found"}

@pytest.fixture
def client_Existing():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Employee_Service] = lambda: fake_Find_Employee_Existing
    return TestClient(app)

@pytest.fixture
def client_Nonexistent():
    app.dependency_overrides.clear()
    app.dependency_overrides[get_Employee_Service] = lambda: fake_Find_Employee_Nonexistent
    return TestClient(app)

def test_Get_Existing_Employee(client_Existing):
    response = client_Existing.get("/search/employee", params={"emplID": "JHNALC002"})
    assert response.status_code == 200
    assert response.json()["emplID"] == "JHNALC002"

def test_Get_Nonexistent_Employee(client_Nonexistent):
    response = client_Nonexistent.get("/search/employee", params={"emplID": "NONEXIST"})
    assert response.status_code == 200
    assert "error" in response.json()
