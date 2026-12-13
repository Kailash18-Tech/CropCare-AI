import os
import json
import argparse
from pathlib import Path
import numpy as np
import tensorflow as tf

# Constants
BASE_DIR = Path(__file__).resolve().parent.parent
MODELS_DIR = BASE_DIR / "models"
MODEL_PATH = MODELS_DIR / "model.keras"
METADATA_PATH = MODELS_DIR / "model_metadata.json"

def main():
    parser = argparse.ArgumentParser(description="CropCare AI Prediction Script")
    parser.add_argument("image_path", type=str, help="Path to the image to classify")
    args = parser.parse_args()

    img_path = Path(args.image_path)
    if not img_path.exists():
        print(f"Error: Image '{img_path}' not found.")
        return

    if not MODEL_PATH.exists() or not METADATA_PATH.exists():
        print(f"Error: Model or metadata not found in {MODELS_DIR}. Please run training first.")
        return

    # Load metadata
    with open(METADATA_PATH, 'r') as f:
        metadata = json.load(f)

    class_names = metadata["classNames"]
    img_size = tuple(map(int, metadata["inputSize"].split('x')))

    # Suppress verbose TF logs
    os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

    # Load Model
    model = tf.keras.models.load_model(str(MODEL_PATH))

    # Preprocess Image
    img = tf.keras.preprocessing.image.load_img(img_path, target_size=img_size)
    img_array = tf.keras.preprocessing.image.img_to_array(img)
    img_array = tf.expand_dims(img_array, 0) # Create a batch

    # Predict
    predictions = model.predict(img_array, verbose=0)

    # Process results
    scores = tf.nn.softmax(predictions[0]) if not np.isclose(np.sum(predictions[0]), 1.0) else predictions[0]

    # Get top 3
    top_indices = np.argsort(scores)[-3:][::-1]

    top_predictions = []
    for i in top_indices:
        top_predictions.append({
            "class": class_names[i],
            "confidence": round(float(scores[i] * 100), 2)
        })

    result = {
        "prediction": top_predictions[0]["class"],
        "confidence": top_predictions[0]["confidence"],
        "top_predictions": top_predictions,
        "modelVersion": metadata["modelVersion"]
    }

    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    main()
