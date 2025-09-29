# BabyBargains-IMS
# backend/conftest.py

"""Returns a TestClient for the FastAPI app."""

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

@pytest.fixture
def client_existing():
    with TestClient(app) as client:
        yield client
