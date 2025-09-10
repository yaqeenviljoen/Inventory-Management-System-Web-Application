# backend/app/database.py
from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URL = "mongodb://mongo:27017"  
DB_NAME = "babyBargainsDB"

client = AsyncIOMotorClient(MONGO_URL)  
db = client[DB_NAME]  
