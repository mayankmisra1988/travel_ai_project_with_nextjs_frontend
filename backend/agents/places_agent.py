from backend.tools.search_places import search_places

def places_agent(state):
    state["places"] = search_places(state["destination"])
    return state