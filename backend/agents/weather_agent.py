from backend.tools.weather_tool import get_weather

def weather_agent(state):
    state["weather"] = get_weather(state["destination"])
    return state
