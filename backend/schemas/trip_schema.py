from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Dict, Any

class TripBase(BaseModel):
    destination: str
    days: int
    budget: int
    travel_type: str
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None

class TripCreate(TripBase):
    itinerary: Optional[Dict[str, Any]] = None  #  add itinerary for creation

class Trip(TripBase):
    id: int
    owner_id: int
    itinerary: Optional[Dict[str, Any]] = None  # add itinerary
    model_config = {
        "from_attributes": True 
    }

class TripResponse(TripBase):
    id: int
    owner_id: int
    itinerary: Dict[str, Any]  # must match the dict type from DB
    model_config = {
        "from_attributes": True
    }