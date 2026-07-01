from agents.career_guidance_agent import run_career_guidance_agent
from agents.study_roadmap_agent import run_study_roadmap_agent
from agents.quiz_agent import run_quiz_agent
from agents.resume_agent import run_resume_agent
from agents.interview_agent import run_interview_agent
from agents.job_recommendation_agent import run_job_recommendation_agent

def run_multi_agent_orchestrator(data):
    career_guidance = run_career_guidance_agent(data)
    study_roadmap = run_study_roadmap_agent(data)
    quiz = run_quiz_agent(data)
    resume_review = run_resume_agent(data)
    interview_prep = run_interview_agent(data)
    job_recommendation = run_job_recommendation_agent(data)

    return {
        "career_guidance": career_guidance,
        "study_roadmap": study_roadmap,
        "quiz": quiz,
        "resume_review": resume_review,
        "interview_prep": interview_prep,
        "job_recommendation": job_recommendation
    }