# Dataset Sources for CropCare AI

This pipeline requires a dataset comprising the following 5 classes:
1. Tomato Early Blight
2. Tomato Late Blight
3. Rice Blast
4. Wheat Rust
5. Healthy

Because downloading large agricultural datasets programmatically can be unreliable, require authentication (e.g., Kaggle), or violate terms of service, this document explains how to manually acquire and place the datasets.

## Required Structure
Before running `python training/data_prep.py`, place your raw images inside `dataset/raw/` in subdirectories. The exact subdirectory names are flexible as they will be mapped via `config/class_mapping.json`.

Example:
```
dataset/raw/
├── Tomato___Early_blight/
├── Tomato___Late_blight/
├── Rice_Blast/
├── Wheat_Rust/
└── Healthy_Leaves/
```

## Recommended Sources

### 1. PlantVillage Dataset
- **URL**: [Kaggle - PlantVillage Dataset](https://www.kaggle.com/datasets/emmarex/plantdisease)
- **Classes Used**: `Tomato___Early_blight`, `Tomato___Late_blight`, `Tomato___healthy`
- **Licensing**: Public Domain / CC0
- **Instructions**: Download the dataset, extract it, and copy the relevant Tomato folders into `dataset/raw/`.

### 2. Rice Disease Dataset
- **URL**: [Kaggle - Rice Leaf Diseases](https://www.kaggle.com/datasets/vbookshelf/rice-leaf-diseases)
- **Classes Used**: `Leaf Blast` (Map this folder to `Rice Blast`)
- **Licensing**: CC0 (Check specific dataset on Kaggle)
- **Instructions**: Extract and copy the Blast folder to `dataset/raw/Rice_Blast/`.

### 3. Wheat Rust Dataset
- **URL**: [Kaggle - Wheat Rust Dataset](https://www.kaggle.com/datasets) (Search for Wheat Leaf Rust)
- **Classes Used**: `Wheat Rust`
- **Licensing**: CC BY 4.0 or similar
- **Instructions**: Extract and copy the Rust images to `dataset/raw/Wheat_Rust/`.

## Pipeline Execution
Once the raw folders are placed in `dataset/raw/`, the `data_prep.py` script will:
1. Recursively find all images.
2. Filter out corrupted or unsupported files.
3. Compute MD5 hashes to drop exact duplicates.
4. Apply the `class_mapping.json` to assign canonical names.
5. Perform a 70/15/15 train/val/test stratified split.
6. Copy the finalized dataset to `dataset/processed/`.
