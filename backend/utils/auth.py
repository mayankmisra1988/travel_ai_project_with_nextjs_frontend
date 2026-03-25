from jose import jwt
from datetime import datetime, timedelta
from typing import Optional
import uuid


SECRET_KEY = "your-secret-key"   # move this to config.py later
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60


def create_refresh_token():
    return str(uuid.uuid4())

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """
    Generate JWT access token

    Args:
        data (dict): Payload data (e.g. {"sub": user.email})
        expires_delta (timedelta, optional): Custom expiry

    Returns:
        str: JWT token
    """
    to_encode = data.copy()

    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode.update({
        "exp": expire,
        "iat": datetime.utcnow()  # issued at
    })

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

    return encoded_jwt