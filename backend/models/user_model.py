from sqlalchemy import Column, Integer, String,Boolean,ForeignKey
from backend.database import Base
from sqlalchemy.orm import relationship
from backend.models.trip_model import Trip

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String)
    is_active = Column(Boolean, default=True)

    trips = relationship("Trip", back_populates="owner")
    refresh_tokens = relationship("RefreshToken", back_populates="user")


