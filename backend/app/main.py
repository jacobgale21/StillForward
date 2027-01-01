import os

from fastapi import FastAPI
from sqlalchemy import create_engine, text
from app.routers.personal_router import router as personal_router
from app.routers.auth_router import router as auth_router
from app.routers.symptom_router import router as symptom_router

app = FastAPI(title="StillForward API")

app.include_router(personal_router)
app.include_router(auth_router)
app.include_router(symptom_router)
url = os.environ["DATABASE_URL"].replace("postgresql://", "postgresql+psycopg://", 1)

engine = create_engine(
    url,
    pool_pre_ping=True
)
# Health Check Endpoint
@app.get("/api/health")
def health_check():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {
        "status": "healthy",
        "database": "connected"
    }
