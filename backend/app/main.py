# BabyBaragins-IMS
# backend/app/main.py

'''
Creates the instance of the FastAPI app (app).
Enables CORS (Cross-Origin-Resouce-Sharing) Middleware.
This is a sercurity layer over the ports allowing only
the frontend (3000) and db (27017) to connect to the backend.
'''

from fastapi import FastAPI
from .routes import routes
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = ["http://localhost:3000", "http://localhost:27017"]

# Allow react frint to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(routes.router)

@app.get("/")
async def root():
    return {"message": "BabyBargainsIMS | Backend is running"}
