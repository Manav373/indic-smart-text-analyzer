# 🇮🇳 Multilingual Indian Language Smart Text Analyzer

> **MILSTA** — Analyze, Transliterate & Translate Indian languages with AI precision.

[![React](https://img.shields.io/badge/Frontend-React_19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)](https://python.org)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_v4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📸 Preview

> A premium dark-mode UI with glassmorphism effects, real-time NLP analysis, and animated results.

---

## ✨ Features

| Feature                     | Description                                                    |
| --------------------------- | -------------------------------------------------------------- |
| 🌐 **Language Detection**   | Auto-detects Hindi, Gujarati, Marathi, Sanskrit, Nepali & more |
| 💬 **Sentiment Analysis**   | Positive / Negative / Neutral with confidence score            |
| 🔑 **Keyword Extraction**   | TF-IDF based key entity extraction                             |
| 📝 **Summarization**        | Extractive text summarization                                  |
| 🔤 **Transliteration**      | Roman → Devanagari / Gujarati script                           |
| 🌍 **Translation**          | Semantic translation via Google (deep-translator)              |
| 📊 **Vocabulary Analytics** | Interactive word frequency bar chart                           |

---

## 🗂️ Project Structure

```
CILI/
├── backend/                  # FastAPI Python backend
│   ├── main.py               # API routes
│   ├── preprocessing.py      # Language detection & tokenization
│   ├── sentiment.py          # VADER sentiment analysis
│   ├── keyword_extractor.py  # TF-IDF keyword extraction
│   ├── summarizer.py         # Extractive summarization
│   ├── transliteration.py    # Roman → Indic script
│   ├── translator.py         # Google translation
│   └── requirements.txt      # Python dependencies
│
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx           # Main application component
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles (Tailwind v4)
│   ├── vite.config.js        # Vite + Tailwind config
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.10+
- **Node.js** 18+
- **npm** 9+

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CILI.git
cd CILI
```

---

### 2. Start the Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

✅ Backend runs at: `http://localhost:8000`  
📄 API Docs available at: `http://localhost:8000/docs`

---

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs at: `http://localhost:5173`

---

## 🌐 Supported Languages

| Code  | Language | Script     |
| ----- | -------- | ---------- |
| `hi`  | Hindi    | Devanagari |
| `mr`  | Marathi  | Devanagari |
| `sa`  | Sanskrit | Devanagari |
| `ne`  | Nepali   | Devanagari |
| `gom` | Konkani  | Devanagari |
| `bho` | Bhojpuri | Devanagari |
| `mai` | Maithili | Devanagari |
| `doi` | Dogri    | Devanagari |
| `sd`  | Sindhi   | Devanagari |
| `gu`  | Gujarati | Gujarati   |

---

## 🔌 API Endpoints

| Method | Endpoint         | Description          |
| ------ | ---------------- | -------------------- |
| `GET`  | `/`              | Health check         |
| `POST` | `/analyze`       | Full NLP analysis    |
| `POST` | `/transliterate` | Roman → Script       |
| `POST` | `/translate`     | Semantic translation |

**Example request:**

```json
POST /analyze
{
  "text": "Hello, how are you?"
}
```

---

## 🛠️ Tech Stack

**Backend:** Python · FastAPI · Uvicorn · NLTK · Langdetect · Indic-Transliteration · Deep-Translator · Scikit-learn

**Frontend:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · Recharts · Axios · Lucide React

---

## ☁️ Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Deploy `dist/` folder to Vercel
```

Or connect your GitHub repo directly to [vercel.com](https://vercel.com) and set:

- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Set environment variable:

```
VITE_API_URL=https://your-backend.railway.app
```

### Backend → Railway / Render

1. Create a new project on [railway.app](https://railway.app) or [render.com](https://render.com)
2. Connect your GitHub repo
3. Set **Root Directory** to `backend`
4. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

---

## 👥 Team

| Role             | Responsibility                               |
| ---------------- | -------------------------------------------- |
| **Backend Dev**  | Python NLP modules, FastAPI endpoints        |
| **Frontend Dev** | React UI, Framer Motion animations, Recharts |

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

<p align="center">Made with ❤️ for Indian Language NLP</p>
