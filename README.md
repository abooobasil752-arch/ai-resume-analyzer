# AI Resume Analyzer 🚀

An AI-powered Resume Analyzer built with:

- Next.js
- FastAPI
- Groq AI
- TailwindCSS

The application analyzes resumes professionally and provides:

- ATS Score
- Strengths
- Weaknesses
- Improvement Suggestions

---

# Project Structure

```bash
ai-resume-analyzer/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── package.json
│
├── screenshots/
```

---

# Backend Setup

```bash
cd backend

python -m venv myvenv

source myvenv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# Environment Variables

Create `.env` inside backend folder:

```env
GROQ_API_KEY=your_api_key_here
```

---

# Features

- Upload PDF Resume
- AI Resume Analysis
- ATS Score Detection
- Beautiful UI
- Fast API Integration
- JSON Structured AI Output

---

# Screenshots

Screenshots are available in the `screenshots` folder.

---

# Author

Built by Abdulrahman 💙
