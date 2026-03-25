from langgraph.graph import StateGraph, END
from backend.agents.state import TravelState

from backend.agents.weather_agent import weather_agent
from backend.agents.hotel_agent import hotel_agent
from backend.agents.flight_agent import flight_agent
from backend.agents.places_agent import places_agent
from backend.agents.itinerary_agent import itinerary_agent

workflow = StateGraph(TravelState)

workflow.add_node("weather", weather_agent)
workflow.add_node("hotel", hotel_agent)
workflow.add_node("flight", flight_agent)
workflow.add_node("places", places_agent)
workflow.add_node("itinerary", itinerary_agent)

workflow.set_entry_point("weather")

workflow.add_edge("weather", "hotel")
workflow.add_edge("hotel", "flight")
workflow.add_edge("flight", "places")
workflow.add_edge("places", "itinerary")
workflow.add_edge("itinerary", END)

graph = workflow.compile()