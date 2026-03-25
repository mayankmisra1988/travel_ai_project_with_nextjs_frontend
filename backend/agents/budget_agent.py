from backend.tools.budget_calculator import calculate_budget
from backend.utils.helpers import validate_budget

def budget_agent(state):
    if not validate_budget(state["budget"]):
        raise ValueError("Invalid budget provided")
    state["budget_info"] = calculate_budget(state["days"], state["budget"])
    return state
