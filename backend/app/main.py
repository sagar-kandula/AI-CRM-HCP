from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.interaction import router as interaction_router
from app.database import Base, engine

# Create Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI CRM HCP Module API",
    version="1.0.0"
)

# ==========================
# CORS Configuration
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "https://ai-crm-hcp-kappa.vercel.app",
        "https://ai-crm-aiyxlmddu-krupasagar.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# Routes
# ==========================
app.include_router(interaction_router)

# ==========================
# Home Route
# ==========================
@app.get("/")
def home():
    return {
        "message": "AI CRM HCP Backend is Running"
    }

# ==========================
# Health Check
# ==========================
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }