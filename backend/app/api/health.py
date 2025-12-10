from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
import redis
from app.db.session import get_db
from app.core.config import settings

router = APIRouter()

@router.get("/")
async def health_check():
    return {"status": "healthy"}

@router.get("/ready")
async def readiness_check(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        redis_client = redis.from_url(settings.REDIS_URL)
        redis_client.ping()
        return {"status": "ready", "database": "ok", "redis": "ok"}
    except Exception as e:
        return {"status": "not ready", "error": str(e)}
