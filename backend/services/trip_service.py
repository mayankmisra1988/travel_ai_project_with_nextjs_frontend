from sqlalchemy.orm import Session
from backend.agents.graph import graph
from backend.utils.helpers import generate_id, validate_budget
from backend.schemas.trip_schema import TripCreate
from backend.models.trip_model import Trip


def generate_trip(data):
    trip_id = generate_id()
    budget = validate_budget(data.budget)
    trip_data = {
        "id": trip_id,
        "destination": data.destination,
        "days": data.days,
        "budget": budget
    }
    result = graph.invoke(trip_data)
    return result
