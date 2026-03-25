from backend.utils.helpers import current_timestamp,format_response
def travel_planner_agent(state):
    state["timestamp"] = current_timestamp()
    state["response"] = format_response(state)
    return state
