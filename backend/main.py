from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional

# Import local modules
from preprocessing import detect_language, preprocess_text
from sentiment import get_sentiment
from transliteration import transliterate_roman_to_indic
from keyword_extractor import extract_keywords
from summarizer import summarize_text
from translator import translate_text

app = FastAPI(title="Multilingual NLP API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str
    target_lang: Optional[str] = None # 'hi', 'gu', 'mr'

@app.get("/")
def read_root():
    return {"message": "Welcome to the Multilingual NLP API"}

@app.post("/analyze")
async def analyze(request: TextRequest):
    if not request.text:
        raise HTTPException(status_code=400, detail="Text is required")
        
    lang = detect_language(request.text)
    tokens, cleaned_text = preprocess_text(request.text, lang)
    sentiment_label, sentiment_score = get_sentiment(request.text, lang)
    keywords = extract_keywords(cleaned_text)
    summary = summarize_text(request.text)
    
    return {
        "language": lang,
        "sentiment": {
            "label": sentiment_label,
            "score": round(sentiment_score, 2)
        },
        "keywords": keywords,
        "summary": summary,
        "tokens": tokens[:20] 
    }

@app.post("/transliterate")
async def transliterate_endpoint(request: TextRequest):
    if not request.text or not request.target_lang:
        raise HTTPException(status_code=400, detail="Text and target_lang are required")
    
    result = transliterate_roman_to_indic(request.text, request.target_lang)
    return {"result": result}

@app.post("/translate")
async def translate_endpoint(request: TextRequest):
    if not request.text or not request.target_lang:
        raise HTTPException(status_code=400, detail="Text and target_lang are required")
    
    result = translate_text(request.text, request.target_lang)
    return {"result": result}
