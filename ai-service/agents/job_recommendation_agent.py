from services.gemini_service import ask_gemini

def run_job_recommendation_agent(data):
    prompt = f"""
    You are Job Recommendation Agent.

    Student skills: {data.skills}
    Education: {data.education}
    Target Role: {data.target_role}
    Weak Areas: {data.weak_areas}

    Recommend:
    Suitable job roles
    Beginner-friendly roles
    Skills needed
    Portfolio improvements
    Job search keywords
    """
    return ask_gemini(prompt)