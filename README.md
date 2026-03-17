# 🧠 AI Curriculum Gap Analyzer

> Bridge the gap between academia and industry using Google Gemini AI.

### 🌐 Live Demo → [ai-cirriculum-gap-analyser.vercel.app](https://ai-cirriculum-gap-analyser.vercel.app/)

Upload your university syllabus and job descriptions — Gemini Pro extracts, compares, and ranks skills to reveal exactly what you're missing.

---

## ✨ Features

- 📄 Upload a syllabus PDF or paste text directly
- 💼 Add multiple job descriptions for comparison
- 🤖 Gemini Pro extracts and normalizes skills from both
- 📊 Visual charts showing skill coverage and demand
- 🗺️ Personalized learning roadmap for your top gaps

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| HTTP | Axios |
| Backend | Node.js + Express |
| File Upload | Multer |
| PDF Parsing | pdf-parse |
| AI | Google Gemini Pro |

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- A [Gemini API Key](https://makersuite.google.com/app/apikey)

### 1. Clone the repo

```bash
git clone https://github.com/Naveen-174/Ai-Cirriculum-gap-analyser
cd Ai-Cirriculum-gap-analyser
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm install
npm run dev
# Runs at http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
# Create a .env file with:
# VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
# Runs at http://localhost:3000
```

---

## 🧠 How It Works

```
Upload PDF / Paste text
        ↓
Gemini Pro extracts skills (syllabus + job descriptions)
        ↓
Skills are normalized & deduplicated
        ↓
Missing  = Job Skills − Syllabus Skills
Matching = Intersection
Extra    = Syllabus Skills − Job Skills
        ↓
Gaps ranked by frequency → Personalized recommendations
```

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/upload-syllabus` | Upload PDF → returns extracted text |
| POST | `/api/analyze` | Full gap analysis with Gemini |

**POST `/api/analyze` — request body:**

```json
{
  "syllabusText": "CS101 - Introduction to Programming...",
  "jobDescriptions": [
    "We're looking for a Python developer...",
    "Full stack engineer with React..."
  ]
}
```

---

## 📁 Project Structure

```
├── backend/
│   ├── server.js                  # Express entry point
│   ├── routes/
│   │   ├── upload.js              # POST /api/upload-syllabus
│   │   └── analyze.js             # POST /api/analyze
│   ├── controllers/
│   │   ├── uploadController.js    # PDF parsing
│   │   └── analyzeController.js   # Gemini orchestration
│   └── utils/
│       ├── gemini.js              # Gemini Pro skill extraction
│       └── skillNormalizer.js     # Normalize & compare skills
│
└── frontend/
    └── src/
        ├── App.jsx
        └── components/
            ├── Header.jsx
            ├── HeroSection.jsx
            ├── UploadSection.jsx
            ├── AnalysisResults.jsx
            ├── SummaryCards.jsx
            ├── CoverageChart.jsx
            ├── DemandBarChart.jsx
            ├── SkillCards.jsx
            └── Recommendations.jsx
```

---

## 🔑 Environment Variables

**Backend (`backend/.env`):**
```
GEMINI_API_KEY=your_key_here
```

**Frontend (`frontend/.env`):**
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📄 License

MIT
