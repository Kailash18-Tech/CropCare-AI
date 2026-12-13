# CropCare AI - CNN Training Environment

This project contains the complete CNN training and dataset-preparation pipeline for CropCare AI's crop disease detection model.

## Environment Setup
The project uses a Python 3.9 environment to remain compatible with standard TensorFlow distributions.

1. **Create Virtual Environment:**
   ```bash
   python3 -m venv .venv
   ```

2. **Activate Environment:**
   ```bash
   source .venv/bin/activate
   ```

3. **Install Dependencies:**
   ```bash
   pip install --upgrade pip
   pip install -r requirements.txt
   ```

## Dataset Preparation
This pipeline is configured for 5 canonical classes:
- Tomato Early Blight
- Tomato Late Blight
- Rice Blast
- Wheat Rust
- Healthy

1. Place your raw dataset directories into `dataset/raw/`.
   - Note: If automatic dataset downloads are unavailable, see `dataset/DATASET_SOURCES.md` for manual acquisition instructions.
2. Run the dataset preparation script:
   ```bash
   python training/data_prep.py
   ```
   This will validate images, drop exact duplicates, assign canonical classes (via `config/class_mapping.json`), and split the data into 70/15/15 train/val/test folders under `dataset/processed/`.

## Training the CNN
The architecture uses **EfficientNetB0** (pretrained on ImageNet) with a custom classification head. Training happens in two phases (head only, then fine-tuning upper backbone layers).

1. Edit `config/training_config.json` if needed (epochs, batch size, learning rate).
2. Run the training script:
   ```bash
   python training/train.py
   ```
   This will train the model, save the best weights to `models/model.keras`, and generate evaluation artifacts (confusion matrix, classification report, training history) in the `evaluation/` directory.

## Testing Prediction Locally
You can test the trained model on a local image:
```bash
python scripts/predict.py path/to/image.jpg
```
This returns a JSON payload containing the prediction and confidence score.

## Known Limitations
- The accuracy is heavily dependent on the quality of the dataset placed in `dataset/raw/`.
- Ensure that the classes are relatively balanced. If not, the dataset may need manual curation before running `data_prep.py`.

## Future Integration
In a future phase, this trained model will be served via a Python FastAPI inference service and queried by the existing Spring Boot `disease-service`.
