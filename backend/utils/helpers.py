import uuid
from datetime import datetime

def generate_id():
    """
    Generate a unique ID for trips or users
    """
    return str(uuid.uuid4())

def current_timestamp():
    """
    Return current timestamp
    """
    return datetime.utcnow().isoformat()


def format_response(data=None, message="success", status=True):
    """
    Standard API response format
    """
    return {
        "status": status,
        "message": message,
        "data": data,
        "timestamp": current_timestamp()
    }


def clean_text(text: str):
    """
    Basic text cleaning for user input
    """
    if not text:
        return ""
    return text.strip()


def validate_budget(budget: int):
    """
    Validate budget input
    """
    if budget <= 0:
        raise ValueError("Budget must be greater than zero")
    return budget