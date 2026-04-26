from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .main import predict_claim, train_model, load_model

app = FastAPI(title="ANSHI_MINOR")

# Allow frontend requests (adjust origin if needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    age: float
    bmi: float
    smoker: int

@app.get("/")
def root():
    return {"message": "Backend running successfully 🚀"}

@app.post("/predict")
def predict(request: PredictionRequest):
    try:
        model = load_model()
        prediction = predict_claim(request.age, request.bmi, request.smoker, model)
        return {"predicted_claim": round(prediction, 2)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/train")
def train():
    try:
        model = train_model()
        return {"status": "Model trained successfully!", "coefficients": model.coef_.tolist()}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
