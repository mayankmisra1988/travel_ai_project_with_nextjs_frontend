from backend.llm.groq_client import client

def itinerary_agent(state):

    prompt = f"""
    Create a {state['days']} day itinerary for {state['destination']}.
    Include places to visit.
    """

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}]
    )

    state["itinerary"] = response.choices[0].message.content
    return state
