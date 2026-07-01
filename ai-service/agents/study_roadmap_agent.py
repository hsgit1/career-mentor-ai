from services.gemini_service import ask_gemini

def run_study_roadmap_agent(data):
    prompt = f"""
    You are Study Roadmap Agent.

    Create a 30-day study plan for:
    Target Role: {data.target_role}
    Current Skills: {data.skills}
    Weak Areas: {data.weak_areas}

    Output:
    Week 1 plan
    Week 2 plan
    Week 3 plan
    Week 4 plan
    Daily tasks
    Mini-project suggestions
    """

    return ask_gemini(prompt)