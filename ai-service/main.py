from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
import os
from agents.multi_agent_orchestrator import run_multi_agent_orchestrator
from agents.career_guidance_agent import run_career_guidance_agent
from agents.study_roadmap_agent import run_study_roadmap_agent
from agents.quiz_agent import run_quiz_agent
from agents.resume_agent import run_resume_agent
from agents.interview_agent import run_interview_agent
from agents.job_recommendation_agent import run_job_recommendation_agent

app = FastAPI()

class CareerRequest(BaseModel):
    name: str
    education: str
    skills: str
    target_role: str
    weak_areas: str

@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Career Mentor AI Service is running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

@app.post("/career-guidance")
def career_guidance(request: CareerRequest):
    result = run_career_guidance_agent(request)
    return {
        "status": "success",
        "agent": "Career Guidance Agent",
        "response": result
    }

@app.post("/study-roadmap")
def study_roadmap(request: CareerRequest):
    result = run_study_roadmap_agent(request)
    return {
        "status": "success",
        "agent": "Study Roadmap Agent",
        "response": result
    }

@app.post("/quiz")
def quiz(request: CareerRequest):
    result = run_quiz_agent(request)
    return {
        "status": "success",
        "agent": "Quiz Generation Agent",
        "response": result
    }

@app.post("/resume-review")
def resume_review(request: CareerRequest):
    result = run_resume_agent(request)
    return {
        "status": "success",
        "agent": "Resume Review Agent",
        "response": result
    }

@app.post("/interview-prep")
def interview_prep(request: CareerRequest):
    result = run_interview_agent(request)
    return {
        "status": "success",
        "agent": "Interview Agent",
        "response": result
    }

@app.post("/job-recommendation")
def job_recommendation(request: CareerRequest):
    result = run_job_recommendation_agent(request)
    return {
        "status": "success",
        "agent": "Job Recommendation Agent",
        "response": result
    }

@app.post("/full-career-report")
def full_career_report(request: CareerRequest):
    result = run_multi_agent_orchestrator(request)
    return {
        "status": "success",
        "agent": "Multi-Agent Career Mentor Orchestrator",
        "message": "Full AI career report generated successfully",
        "response": result
    }