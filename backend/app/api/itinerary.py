from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import get_db
from app.models.itinerary import Itinerary
from app.schemas.itinerary import ItineraryCreate, ItineraryResponse
from app.services.ai_service import AIService

router = APIRouter()

@router.post("/", response_model=ItineraryResponse)
async def create_itinerary(
    itinerary: ItineraryCreate,
    db: Session = Depends(get_db)
):
    ai_itinerary = await AIService.generate_itinerary(
        from_city=itinerary.from_city,
        destination=itinerary.destination,
        start_date=itinerary.start_date,
        end_date=itinerary.end_date,
        budget=itinerary.budget,
        preferences=itinerary.preferences
    )
    
    db_itinerary = Itinerary(
        user_id="default_user",
        from_city=itinerary.from_city,
        destination=itinerary.destination,
        start_date=itinerary.start_date,
        end_date=itinerary.end_date,
        budget=itinerary.budget,
        preferences=itinerary.preferences,
        itinerary_data=ai_itinerary
    )
    
    db.add(db_itinerary)
    db.commit()
    db.refresh(db_itinerary)
    
    return db_itinerary

@router.get("/{itinerary_id}", response_model=ItineraryResponse)
async def get_itinerary(itinerary_id: int, db: Session = Depends(get_db)):
    itinerary = db.query(Itinerary).filter(Itinerary.id == itinerary_id).first()
    if not itinerary:
        raise HTTPException(status_code=404, detail="Itinerary not found")
    return itinerary

@router.get("/", response_model=List[ItineraryResponse])
async def list_itineraries(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return db.query(Itinerary).offset(skip).limit(limit).all()
