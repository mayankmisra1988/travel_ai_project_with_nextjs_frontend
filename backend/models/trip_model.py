from sqlalchemy import Column, Integer, String,ForeignKey,JSON
from backend.database import Base
from sqlalchemy.orm import relationship

class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True)
    destination = Column(String)
    days = Column(Integer)
    budget = Column(Integer)
    travel_type = Column(String)
    itinerary = Column(JSON)  # Store itinerary as JSON
    start_date = Column(String)  # Store as string for simplicity
    end_date = Column(String)    # Store as string for simplicity

    owner_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="trips")