from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Dict, Any

class ItineraryCreate(BaseModel):
    from_city: str
    destination: str
    start_date: datetime
    end_date: datetime
    budget: Optional[float] = None
    preferences: Optional[Dict[str, Any]] = {}

class ItineraryResponse(BaseModel):
    id: int
    user_id: str
    from_city: str
    destination: str
    start_date: datetime
    end_date: datetime
    budget: Optional[float]
    preferences: Optional[Dict[str, Any]]
    itinerary_data: Optional[Dict[str, Any]]
    created_at: datetime
    
    class Config:
        from_attributes = True
