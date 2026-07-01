from services.gemini_service import ask_gemini

def run_career_guidance_agent(data):
    prompt = f"""
    You are Career Guidance Agent for Career Mentor AI.

    Student:
    Name: {data.name}
    Education: {data.education}
    Skills: {data.skills}
    Target Role: {data.target_role}
    Weak Areas: {data.weak_areas}

    Give practical guidance:
    1. Career direction
    2. Skill gap
    3. 30-day roadmap
    4. Project ideas
    5. Interview plan
    6. Resume advice
    """

    return ask_gemini(prompt)