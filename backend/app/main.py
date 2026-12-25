import os

from fastapi import FastAPI
from sqlalchemy import create_engine, text

app = FastAPI(title="StillForward API")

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