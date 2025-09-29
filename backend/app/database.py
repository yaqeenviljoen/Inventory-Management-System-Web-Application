# BabyBaragins-IMS
# backend/app/database.py

'''
Creates a connection to MongoDB (db) using motor and asyncIO
enabling asynchronous operations on the database.
As opposed to traditional synchronous methods.
'''

from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URL = "mongodb://mongo:27017"  
DB_NAME = "babyBargainsDB"

client = AsyncIOMotorClient(MONGO_URL)  
db = client[DB_NAME]  
