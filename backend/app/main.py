from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.interaction import router as interaction_router
from app.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI CRM HCP Module API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interaction_router)

@app.get("/")
def home():
    return {"message": "AI CRM HCP Backend is Running"}

@app.get("/health")
def health():
    return {"status": "healthy"}