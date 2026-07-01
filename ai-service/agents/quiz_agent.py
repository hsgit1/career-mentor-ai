from services.gemini_service import ask_gemini

def run_quiz_agent(data):
    prompt = f"""
    You are Quiz Generation Agent.

    Create 10 quiz questions for:
    Target Role: {data.target_role}
    Skills: {data.skills}
    Weak Areas: {data.weak_areas}

    Include:
    MCQs
    Correct answers
    Short explanation
    """

    return ask_gemini(prompt)   