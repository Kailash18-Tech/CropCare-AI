import os
import json
import io
import numpy as np
import tensorflow as tf
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from PIL import Image

# Configuration
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "models")
MODEL_PATH = os.path.join(MODELS_DIR, "model.keras")
METADATA_PATH = os.path.join(MODELS_DIR, "model_metadata.json")

# Global state
app_state = {
    "model": None,
    "metadata": None,
    "class_names": [],
    "input_size": (224, 224)
}

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Loading CNN Model from:", MODEL_PATH)
    if not os.path.exists(MODEL_PATH) or not os.path.exists(METADATA_PATH):
        print("CRITICAL: Model or metadata not found!")
    else:
        with open(METADATA_PATH, 'r') as f:
            app_state["metadata"] = json.load(f)

        app_state["class_names"] = app_state["metadata"].get("classNames", [])
        size = app_state["metadata"].get("inputSize", "224x224").split('x')
        app_state["input_size"] = (int(size[0]), int(size[1]))

        # Load the model
        app_state["model"] = tf.keras.models.load_model(MODEL_PATH)
        print(f"Model loaded successfully. Classes: {app_state['class_names']}")

    yield
    # Shutdown (cleanup if necessary)
    print("Shutting down AI service.")

app = FastAPI(lifespan=lifespan, title="CropCare AI Inference API")

@app.get("/health")
async def health_check():
    loaded = app_state["model"] is not None
    version = app_state["metadata"].get("modelVersion", "unknown") if loaded else "unknown"
    return {
        "status": "UP" if loaded else "DOWN",
        "modelLoaded": loaded,
        "modelVersion": version
    }

@app.post("/api/ai/predict")
async def predict(file: UploadFile = File(...)):
    if app_state["model"] is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    if not file.filename:
        raise HTTPException(status_code=400, detail="Empty filename")

    # Read image
    try:
        content = await file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Empty file")

        img = Image.open(io.BytesIO(content))

        # Convert to RGB (handles RGBA, grayscale, etc)
        if img.mode != 'RGB':
            img = img.convert('RGB')

        # Resize according to training dimensions (224x224)
        img = img.resize(app_state["input_size"])

        # Preprocess for EfficientNetB0
        # EfficientNetB0 model.fit used standard tf.keras.preprocessing which scales from 0-255
        # and standard EfficientNet layers expect 0-255 inputs internally.
        img_array = np.array(img)
        img_array = np.expand_dims(img_array, axis=0) # Add batch dimension

        # Predict
        predictions = app_state["model"].predict(img_array, verbose=0)

        predicted_class_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][predicted_class_idx]) * 100
        predicted_class_name = app_state["class_names"][predicted_class_idx]

        return JSONResponse(content={
            "prediction": predicted_class_name,
            "confidence": round(confidence, 2),
            "status": "SUCCESS",
            "modelVersion": app_state["metadata"].get("modelVersion", "unknown")
        })

    except Exception as e:
        print(f"Prediction Error: {e}")
        raise HTTPException(status_code=400, detail="Invalid image format or processing error")
