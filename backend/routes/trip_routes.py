from fastapi import APIRouter,Depends,HTTPException
from backend.schemas.trip_schema import TripCreate,TripResponse
from backend.services.trip_service import generate_trip
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.trip_model import Trip
from typing import List

router = APIRouter(prefix="/trip")


@router.post("/plan/{user_id}")
def create_trip_user(user_id:int,trip:TripCreate,db:Session=Depends(get_db)):
    # Step 1: Generate AI trip
    result = generate_trip(trip)
    # Step 2: Save to DB
    new_trip = Trip(
        destination=trip.destination,
        days=trip.days,
        budget=trip.budget,
        travel_type=trip.travel_type,
        start_date=trip.start_date.isoformat() if trip.start_date else None,
        end_date=trip.end_date.isoformat() if trip.end_date else None,
        itinerary=dict(result),  # store AI output
        owner_id=user_id   # ⚠️ TEMP: replace with actual user later
    )
    db.add(new_trip)
    db.commit()
    db.refresh(new_trip)
    return new_trip


@router.get("/user/{user_id}", response_model=List[TripResponse])
def get_user_trips(user_id: int, db: Session = Depends(get_db)):
    trips = db.query(Trip).filter(Trip.owner_id == user_id).all()
    if not trips:
        raise HTTPException(status_code=404, detail="No trips found for this user")
    return trips





# GET all trips for a specific user
# @router.get("/user/{user_id}")
# def get_user_trips(user_id: int, db: Session = Depends(get_db)):
#     trips = db.query(Trip).filter(Trip.owner_id == user_id).all()
#     if not trips:
#         raise HTTPException(status_code=404, detail="No trips found for this user")
#     return trips







# Optional: GET a single trip by trip ID
@router.get("/{trip_id}")
def get_trip(trip_id: int, db: Session = Depends(get_db)):
    trip = db.query(Trip).filter(Trip.id == trip_id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip

# Optional: GET all trips in the system
@router.get("/")
def get_all_trips(db: Session = Depends(get_db)):
    trips = db.query(Trip).all()
    return trips