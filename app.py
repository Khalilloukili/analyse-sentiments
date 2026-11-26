from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import re
import numpy as np

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (customize for production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# charger modèle
model = pickle.load(open("model.pkl", "rb"))
tfidf = pickle.load(open("tfidf.pkl", "rb"))

# nettoyage
def clean_text(text):
    text = text.lower()
    text = re.sub(r"http\S+", "", text)
    text = re.sub(r"@\w+", "", text)
    text = re.sub(r"#\w+", "", text)
    text = re.sub(r"[^a-zA-Z\s]", "", text)
    return text

# modèle de requête JSON
class TextRequest(BaseModel):
    text: str

@app.get("/")
def home():
    return {"message": "API Sentiment Analysis"}

@app.post("/predict")
def predict(request: TextRequest):
    text = clean_text(request.text)
    vector = tfidf.transform([text])
    pred = model.predict(vector)[0]

    sentiment = "Positive" if pred == 1 else "Negative"

    confidence = None
    if hasattr(model, "predict_proba"):
        probs = model.predict_proba(vector)[0]
        confidence = float(max(probs) * 100)
    elif hasattr(model, "decision_function"):
        scores = np.asarray(model.decision_function(vector)).flatten()
        if scores.size == 1:
            prob = 1.0 / (1.0 + np.exp(-scores[0]))
            confidence = float(prob * 100)
        else:
            probs = np.exp(scores) / np.sum(np.exp(scores))
            confidence = float(max(probs) * 100)

    if confidence is not None:
        confidence = round(confidence, 2)

    return {
        "sentiment": sentiment,
        "confidence": confidence,
    }