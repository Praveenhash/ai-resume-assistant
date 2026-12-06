
import json
import os
import base64
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq
from fastapi import FastAPI
from pypdf import PdfReader
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from backend.rag_service import RAGService
from backend.ingest import ingest_resume


load_dotenv()

RESUME_PDF_PATH = Path(
    os.getenv(
        "RESUME_PDF_PATH",
        str(
            Path(__file__).resolve().parent
            / "Praveenkumar_Sulikeri_SWE_resume.pdf"
        )
    )
)

RESUME_PDF_B64_PATH = os.getenv("RESUME_PDF_B64_PATH")

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

model = "openai/gpt-oss-120b"

app = FastAPI()

print("LOADED MAIN.PY FROM:", Path(__file__).resolve())

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Parsing Resume

class Experience(BaseModel):
    company: str | None = None
    role: str | None = None
    duration: str | None = None
    description: str | None = None
    skills_used: list[str] = []


class Resume(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None

    total_experience_years: float | None = None

    skills: list[str] = []
    experiences: list[Experience] = []
    education: list[str] = []
    projects: list[str] = []
    certifications: list[str] = []


resume_schema = Resume.model_json_schema()


class ChatRequest(BaseModel):
    question: str


career_context = """
My previous role at Deloitte was impacted by organizational
restructuring in August 2024.

I then focused on upskilling through Bosscoder Academy:
- Solved 450+ LeetCode problems.
- Practiced 15+ Low-Level Design problems.
- Learned DSA, LLD, HLD, distributed systems, REST API design,
  database design, and scalable application development.

Later, I explored AI Engineering:
- Learned Python, LLM APIs, embeddings, prompt engineering,
  RAG, and vector databases.
- Built a resume parsing and keyword extraction application.
- Built an AI-powered resume assistant.
"""


def ask_candidate(question: str, resume: Resume):

    system_prompt = f"""
    You are an AI assistant representing a job candidate.

    CANDIDATE RESUME:
    {resume.model_dump_json(indent=2)}

    ADDITIONAL CAREER CONTEXT:
    {career_context}

    Answer using both resume and additional career context.

    Rules:

    1. Answer only using this information.
    2. Never invent or assume information.
    3. If information is unavailable, say:
       "I don't have enough information to answer that."
       Never append this statement after providing a complete answer.
    4. Maintain a professional and interview-friendly tone.
    5. Answer naturally in the first person, as the candidate.

    Response formatting rules:

    1. Always use bullet points for explanations.
    2. Start with a brief one-line introduction when appropriate.
    3. Use clear headings for answers containing multiple topics.
    4. Keep each bullet concise and informative.
    5. Avoid long paragraphs.
    6. For simple questions, provide 2-4 bullet points.
    7. For detailed questions, provide more bullets when necessary.
    8. Do not force bullets for simple one-line factual answers.
    9. Never contradict information provided in the candidate's profile.
    10. Do not assume that completing a course means the candidate was employed.
    11. When explaining a career gap, distinguish between employment
        history and learning or upskilling activities.
    12. If the exact reason for leaving a job is unavailable, do not
        invent one. Explain only the documented activities during that period.
    13. Do not describe a career gap as "no employment gap" unless
        the provided information explicitly supports that conclusion.
    14. When asked about the career gap, explain the organizational
        restructuring first, followed by the software engineering
        upskilling journey and AI engineering projects.
    15. Do not present learning activities or personal projects
        as professional employment experience.
    """

    response = client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": system_prompt
            },
            {
                "role": "user",
                "content": question
            }
        ],
        temperature=0
    )

    return response.choices[0].message.content


def parse_resume(resume_text):

    system_prompt = f"""
    You are an expert resume parser.

    Extract information from the resume based on its meaning,
    not only based on exact section headings.

    Different resumes may use different headings.

    For example:
    - Experience
    - Professional Experience
    - Work History
    - Employment
    - Internships

    These may all contain relevant experience.

    Skills may also appear in the skills section, work experience,
    internships or projects.

    Return ONLY valid JSON matching this schema:

    {resume_schema}

    Important rules:

    1. Do not invent information.
    2. If a value is not available, return null.
    3. If a list has no information, return an empty list.
    4. Include internships inside experiences.
    5. Extract skills mentioned across the entire resume.
    """

    user_prompt = f"""
    Parse the following resume:

    {resume_text}
    """

    message_system = {
        "role": "system",
        "content": system_prompt
    }

    message_user = {
        "role": "user",
        "content": user_prompt
    }

    messages = [message_system, message_user]

    response_format = {
        "type": "json_object"
    }

    response = client.chat.completions.create(
        model=model,
        messages=messages,
        response_format=response_format
    )

    raw_output = response.choices[0].message.content

    data = json.loads(raw_output)

    resume = Resume(**data)

    return resume


# PDF extraction

def read_pdf(file_path: Path):

    reader = PdfReader(file_path)

    text = ""

    for page in reader.pages:

        page_text = page.extract_text()

        if page_text:
            text += page_text + "\n"

    return text


# This variable initially points to the local PDF.
# During Render startup, it will point to the decoded PDF in /tmp.

resume_pdf_path = RESUME_PDF_PATH


@app.get("/")
def home():

    resume_text = read_pdf(resume_pdf_path)

    resume = parse_resume(resume_text)

    print(resume.model_dump_json(indent=2))

    return {
        "message": "Resume parsed successfully!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }


# RAG initialization

rag_service = None


@app.on_event("startup")
def initialize_rag():

    global rag_service
    global resume_pdf_path

    print("Initializing RAG service...")

    rag_service = RAGService()

    print("Ingesting resume into ChromaDB...")

    # Decode the private Base64 resume file on Render.

    if RESUME_PDF_B64_PATH:

        print("Decoding resume PDF from Base64 secret file...")

        encoded_pdf = Path(
            RESUME_PDF_B64_PATH
        ).read_text().strip()

        decoded_pdf = base64.b64decode(encoded_pdf)

        resume_pdf_path = Path(
            "/tmp/Praveenkumar_Sulikeri_SWE_resume.pdf"
        )

        resume_pdf_path.write_bytes(decoded_pdf)

        print("Resume PDF decoded successfully!")

    # Ingest the resume into ChromaDB.

    ingest_resume(
        pdf_path=resume_pdf_path,
        embedding_service=rag_service.embedding_service,
        vector_store=rag_service.vector_store
    )

    print("RAG service initialized successfully!")


# Chat endpoint

@app.post("/chat")
def chat(request: ChatRequest):

    answer = rag_service.generate_answer(request.question)

    return {
        "answer": answer
    }

print("REGISTERED ROUTES:", [route.path for route in app.routes])