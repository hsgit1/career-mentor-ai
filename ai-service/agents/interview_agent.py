from services.gemini_service import ask_gemini

def run_interview_agent(data):
    prompt = f"""
    You are Interview Preparation Agent.

    Prepare interview questions for:
    Target Role: {data.target_role}
    Skills: {data.skills}

    Give:
    5 HR questions
    5 technical questions
    5 project explanation questions
    Answer strategy
    """

    return ask_gemini(prompt)