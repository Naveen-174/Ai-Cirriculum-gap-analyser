# 🧠 AI Curriculum Gap Analyzer

> Bridge the gap between academia and industry using Google Gemini AI.

Upload your university syllabus and job descriptions — Gemini Pro extracts, compares, and ranks skills to reveal exactly what you're missing.

---

## 🚀 Quick Start

### 1. Clone & Setup

```bash
git clone <your-repo>
cd ai-curriculum-gap-analyzer
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm install
npm run dev
# Server runs at http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:3000
```

---

## 🔑 Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **Create API Key**
3. Copy it into `backend/.env`:

```
GEMINI_API_KEY=your_key_here
```

---

## 🏗 Architecture

```
ai-curriculum-gap-analyzer/
├── backend/
│   ├── server.js                  # Express entry point (ES Modules)
│   ├── routes/
│   │   ├── upload.js              # POST /api/upload-syllabus
│   │   └── analyze.js             # POST /api/analyze
│   ├── controllers/
│   │   ├── uploadController.js    # PDF parsing via pdf-parse
│   │   └── analyzeController.js   # Gemini orchestration + gap logic
│   ├── utils/
│   │   ├── gemini.js              # Gemini Pro skill extraction
│   │   └── skillNormalizer.js     # Normalize, deduplicate, compare
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.jsx                # Root component + state management
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── UploadSection.jsx  # PDF upload + job description inputs
    │   │   ├── LoadingOverlay.jsx # AI loading state
    │   │   ├── AnalysisResults.jsx
    │   │   ├── SummaryCards.jsx   # KPI metrics
    │   │   ├── CoverageChart.jsx  # Recharts PieChart
    │   │   ├── DemandBarChart.jsx # Recharts BarChart
    │   │   ├── SkillCards.jsx     # Missing/Matching/Extra pills
    │   │   └── Recommendations.jsx# Learning roadmap
    │   ├── index.css              # Global styles + glassmorphism
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## 🧠 How It Works

1. **Upload** — PDF is parsed via `pdf-parse` → text extracted
2. **Extract** — Gemini Pro prompt extracts structured JSON skills from both syllabus and job descriptions
3. **Normalize** — Skills are lowercased, deduplicated, and abbreviations are expanded (`ML → Machine Learning`)
4. **Compare**:
   - **Missing** = Job Skills − Syllabus Skills
   - **Matching** = Intersection
   - **Extra** = Syllabus Skills − Job Skills
5. **Rank** — Missing skills sorted by frequency across job postings
6. **Recommend** — Personalized action items for top gaps

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/upload-syllabus` | Upload PDF → returns extracted text |
| POST | `/api/analyze` | Full gap analysis with Gemini |

### POST /api/analyze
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

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS + Glassmorphism |
| Charts | Recharts |
| HTTP | Axios |
| Backend | Node.js + Express (ES Modules) |
| File Upload | Multer |
| PDF Parsing | pdf-parse |
| AI | Google Gemini Pro (`@google/generative-ai`) |
| Config | dotenv |
