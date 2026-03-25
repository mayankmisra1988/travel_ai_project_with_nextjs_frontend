from backend.tools.hotel_tool import find_hotels

def hotel_agent(state):
    state["hotels"] = find_hotels(state["destination"])
    return state