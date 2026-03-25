from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.services.user_service import create_user,authenticate_user
from backend.schemas.user_schema import UserCreate,UserLogin,LoginResponse
from backend.database import get_db
from backend.models.user_model import User
from typing import List
from backend.models.refresh_token_model import RefreshToken
from backend.utils.auth import create_access_token
from datetime import datetime
from backend.models.refresh_token_model import RefreshToken
from backend.utils.auth import create_access_token, create_refresh_token


router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/register")
def create_user_end_point(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    user_existing = db.query(User).filter(User.email == user.email).first()
    if user_existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    new_user = create_user(db, user)
    return {
        "message": "User created successfully",
        "data": new_user
    }
@router.post("/login", response_model=LoginResponse)
def login(user: UserLogin,db:Session=Depends(get_db)):
    user=authenticate_user(db,user.email,user.password)

    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    access_token = create_access_token({"sub": user.email,"user_id": user.id})
    refresh_token = create_refresh_token()

    db_token = RefreshToken(
        token=refresh_token,
        user_id=user.id,
        expires_at=RefreshToken.create_expiry()
    )
    db.add(db_token)
    db.commit()
    return {
        "message": "Login successful",
        "id": user.id,
        "user": user,  # or UserOut.from_orm(user)
        "token": access_token,
        "refresh_token": refresh_token
    }

@router.get("/")
def get_all_users(db: Session = Depends(get_db)):
    users = db.query(User).all()  # Fetch all users from DB
    return users


@router.post("/refresh")
def refresh_token(refresh_token: str):
    db = SessionLocal()

    token_entry = db.query(RefreshToken).filter(
        RefreshToken.token == refresh_token
    ).first()

    if not token_entry:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    if token_entry.expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="Refresh token expired")

    user = token_entry.user

    new_access_token = create_access_token({"sub": user.email})

    return {
        "token": new_access_token
    }


@router.post("/logout")
def logout(refresh_token: str):
    db = SessionLocal()

    db.query(RefreshToken).filter(
        RefreshToken.token == refresh_token
    ).delete()

    db.commit()

    return {"message": "Logged out"}