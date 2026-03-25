from backend.tools.flight_tool import find_flights

def flight_agent(state):
    state["flights"] = find_flights(state["destination"])
    return state

