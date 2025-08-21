from fastapi import FastAPI
from .routes import routes
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow react frint to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(routes.router)

@app.get("/")
async def root():
    return {"message": "BabyBargainsIMS | Backend is running"}
