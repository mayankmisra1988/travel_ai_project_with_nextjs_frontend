from sqlalchemy import Column, Integer, String
from backend.database import Base

class TripHistory(Base):
    __tablename__ = "trip_history"

    id = Column(Integer, primary_key=True)
    destination = Column(String)
    itinerary = Column(String)