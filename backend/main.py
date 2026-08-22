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

# CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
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
