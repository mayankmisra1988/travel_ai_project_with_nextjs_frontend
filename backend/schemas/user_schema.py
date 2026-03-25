from pydantic import BaseModel, EmailStr, Field
from typing import List
from backend.schemas.trip_schema import TripCreate as Trip

class UserBase(BaseModel):
    name: str
    email: EmailStr


class UserCreate(UserBase):
    password: str


class User(UserBase):
    id: int
    is_active: bool
    trips: List[Trip] = Field(default_factory=list)

    model_config = {
        "from_attributes": True
    }

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr

    model_config = {
        "from_attributes": True
    }


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    message: str
    user: UserOut
    token: str
    refresh_token: str


