# CropCare AI Dataset Download Instructions

To prepare the dataset for the CNN, you must manually download the selected datasets from Kaggle. Kaggle requires a registered user account to download files.

## 1. Tomato Dataset (PlantVillage)
*   **Dataset Name:** PlantVillage
*   **Official Page:** [https://www.kaggle.com/datasets/emmarex/plantdisease](https://www.kaggle.com/datasets/emmarex/plantdisease)
*   **Account Required:** Yes (Kaggle)
*   **License:** CC0
*   **Format:** `.zip`
*   **Download Method:** Click "Download" on the Kaggle page.
*   **Extraction Instructions:**
    *   Extract the `.zip` archive.
    *   Locate the following folders inside `PlantVillage/`:
        *   `Tomato___Early_blight`
        *   `Tomato___Late_blight`
        *   `Tomato___healthy`
    *   Copy these three folders exactly as they are into: `BackEnd/disease-ai-service/dataset/raw/tomato/`

## 2. Rice Dataset (Rice Leaf Disease Images)
*   **Dataset Name:** Rice Leaf Disease Images
*   **Official Page:** [https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images](https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images)
*   **Account Required:** Yes (Kaggle)
*   **License:** CC0
*   **Format:** `.zip`
*   **Download Method:** Click "Download" on the Kaggle page.
*   **Extraction Instructions:**
    *   Extract the archive.
    *   Locate the folder corresponding to `Leaf Blast` or `Blast`.
    *   Locate the folder corresponding to `Healthy` (if present).
    *   Copy the `Leaf Blast` folder into: `BackEnd/disease-ai-service/dataset/raw/rice/Leaf Blast/`
    *   Copy the `Healthy` folder (if present) into: `BackEnd/disease-ai-service/dataset/raw/rice/Healthy/`

## 3. Wheat Dataset (Wheat Plant Diseases)
*   **Dataset Name:** Wheat Plant Diseases Dataset
*   **Official Page:** [https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases](https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases)
*   **Account Required:** Yes (Kaggle)
*   **License:** CC0
*   **Format:** `.zip`
*   **Download Method:** Click "Download" on the Kaggle page.
*   **Extraction Instructions:**
    *   Extract the archive.
    *   Locate the `Leaf Rust` or `Brown Rust` folder.
    *   Locate the `Healthy` wheat folder.
    *   Copy the rust folder into: `BackEnd/disease-ai-service/dataset/raw/wheat/Wheat Rust/`
    *   Copy the healthy folder into: `BackEnd/disease-ai-service/dataset/raw/wheat/Healthy/`

---

## Final Expected Directory Structure

Before running the pipeline, your directory must look exactly like this:

```text
BackEnd/disease-ai-service/dataset/raw/
├── tomato/
│   ├── Tomato___Early_blight/
│   ├── Tomato___Late_blight/
│   └── Tomato___healthy/
├── rice/
│   ├── Leaf Blast/
│   └── Healthy/
└── wheat/
    ├── Wheat Rust/
    └── Healthy/
```

Once this structure is in place, you can run the preparation pipeline:
```bash
python training/data_prep.py
```
