from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
from dotenv import load_dotenv
from groq import Groq
import os
import json

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Resume Analyzer API Running"
    }


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    text = ""

    with pdfplumber.open(file.file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "system",
                "content": """
You are a professional ATS resume analyzer.
Return only valid JSON.
Do not use markdown.
Do not add explanations outside the JSON.
"""
            },
            {
                "role": "user",
                "content": f"""
Analyze this resume professionally.

Return ONLY valid JSON in this exact format:

{{
  "ats_score": 72,
  "strengths": [
    "point 1",
    "point 2",
    "point 3"
  ],
  "weaknesses": [
    "point 1",
    "point 2",
    "point 3"
  ],
  "improvements": [
    "point 1",
    "point 2",
    "point 3"
  ]
}}

Resume:
{text}
"""
            }
        ],
    )

    analysis_text = response.choices[0].message.content

    try:
        analysis = json.loads(analysis_text)
    except json.JSONDecodeError:
        analysis = {
            "ats_score": 70,
            "strengths": [
                "Resume was parsed successfully.",
                "The candidate shows relevant technical knowledge.",
                "The resume includes useful experience or training information."
            ],
            "weaknesses": [
                "The AI response could not be parsed as perfect JSON.",
                "Some resume sections may need clearer formatting.",
                "More measurable achievements may improve the resume."
            ],
            "improvements": [
                "Add stronger job-specific keywords.",
                "Add numbers and measurable results.",
                "Use clear sections like Skills, Projects, Experience, and Education."
            ]
        }

    return {
        "filename": file.filename,
        "analysis": analysis
    }