import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from models import User, Report, Parameter
from seed import seed_database
from routers import upload, reports, trends

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="MedExplain AI",
    description="AI-powered medical report explanation engine",
    version="1.0.0"
)

# CORS for the Next.js frontend. Set FRONTEND_ORIGIN to the Railway frontend URL.
allowed_origins = [
    origin.strip()
    for origin in os.getenv("FRONTEND_ORIGIN", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(upload.router)
app.include_router(reports.router)
app.include_router(trends.router)


@app.on_event("startup")
def on_startup():
    """Seed database with demo data on startup."""
    seed_database()


@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": "MedExplain AI"}
