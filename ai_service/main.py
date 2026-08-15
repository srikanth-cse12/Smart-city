from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import os

app = FastAPI(title="SmartCity AI Classification Service")

class ComplaintRequest(BaseModel):
    title: str
    description: str

class ClassificationResponse(BaseModel):
    category: str
    priority: str
    confidence: float
    suggested_department: str

# Simple Keyword-based Classifier Logic (Expandable to ML Models)
CATEGORIES = {
    "Roads & Transport": ["pothole", "pavement", "road", "traffic", "street"],
    "Water & Sewage": ["leak", "water", "pipe", "sewage", "drain"],
    "Electricity & Lighting": ["light", "power", "electricity", "outage", "lamp"],
    "Waste Management": ["garbage", "trash", "waste", "dumping", "litter"],
    "Public Safety": ["fire", "crime", "safety", "emergency", "danger"]
}

PRIORITY_KEYWORDS = {
    "CRITICAL": ["emergency", "danger", "burst", "fire", "accident", "death"],
    "HIGH": ["broken", "blocked", "outage", "severe"],
    "MEDIUM": ["flicker", "slow", "leak"],
    "LOW": ["dirty", "paint", "request"]
}

def classify_complaint(text: str):
    text = text.lower()
    
    # Predict Category
    predicted_cat = "Other"
    for cat, keywords in CATEGORIES.items():
        if any(kw in text for kw in keywords):
            predicted_cat = cat
            break
            
    # Predict Priority
    predicted_pri = "MEDIUM"
    for pri, keywords in PRIORITY_KEYWORDS.items():
        if any(kw in text for kw in keywords):
            predicted_pri = pri
            break
            
    return predicted_cat, predicted_pri

@app.post("/classify", response_model=ClassificationResponse)
async def classify(request: ComplaintRequest):
    combined_text = f"{request.title} {request.description}"
    category, priority = classify_complaint(combined_text)
    
    return ClassificationResponse.model_validate({
        "category": category,
        "priority": priority,
        "confidence": 0.85,
        "suggested_department": f"Dept of {category}"
    })

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
