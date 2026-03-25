from sqlalchemy.orm import Session
from backend.models.user_model import User
from backend.schemas.user_schema import UserCreate
from backend.schemas.trip_schema import TripCreate
from passlib.context import CryptContext
import bcrypt
from backend.models.refresh_token_model import RefreshToken
from backend.utils.auth import create_access_token, create_refresh_token
from datetime import datetime


pwd_context = CryptContext(schemes=["sha256_crypt","bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    # Truncate to 72 bytes
    password_bytes = password.encode('utf-8')[:72]
    hashed = bcrypt.hashpw(password_bytes, bcrypt.gensalt())
    return hashed.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    password_bytes = plain_password.encode('utf-8')[:72]
    return bcrypt.checkpw(password_bytes, hashed_password.encode('utf-8'))


def create_user(db: Session, user: UserCreate) -> User:
    hashed_password = hash_password(user.password)
    # Create a new user instance
    new_user = User(name=user.name, email=user.email,password=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)  # Refresh to get the ID assigned by DB
    return new_user

def authenticate_user(db: Session, email: str, password: str):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.password):
        return None
    return user

def create_user_trip(db:Session,trip:TripCreate,user_id=int):
    db_trip=models.trip(**trip.dict(),user_id=user_id)
    db.add(db_trip)
    db.commit()
    db.refresh(db_trip)
    return db_trip
