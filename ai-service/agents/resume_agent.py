from services.gemini_service import ask_gemini

def run_resume_agent(data):
    prompt = f"""
    You are Resume Review Agent.

    Review this student's profile:
    Education: {data.education}
    Skills: {data.skills}
    Target Role: {data.target_role}
    Weak Areas: {data.weak_areas}

    Give:
    ATS improvement tips
    Missing skills
    Project suggestions
    Resume summary suggestion
    Strong bullet points
    """

    return ask_gemini(prompt)