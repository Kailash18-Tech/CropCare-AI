# Real Dataset Final Report

## 1. Selected Datasets
- **Tomato:** PlantVillage Dataset (Kaggle)
- **Rice:** Rice Leaf Disease Images (Kaggle)
- **Wheat:** Wheat Plant Diseases Dataset (Kaggle)

## 2. Dataset Sources
- **Tomato:** [https://www.kaggle.com/datasets/emmarex/plantdisease](https://www.kaggle.com/datasets/emmarex/plantdisease)
- **Rice:** [https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images](https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images)
- **Wheat:** [https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases](https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases)

## 3. Licenses
- **Tomato (PlantVillage):** CC0 (Public Domain)
- **Rice:** CC0 (Public Domain)
- **Wheat:** CC0 (Public Domain)

## 4. Total images
`NOT VERIFIED` (Pending manual download)

## 5. Images per class
`NOT VERIFIED` (Pending manual download)

## 6. Original vs augmented image counts
`NOT VERIFIED` (Pending manual download)

## 7. Train/validation/test counts
`NOT VERIFIED` (Pending manual download)

## 8. Duplicate statistics
`NOT VERIFIED` (Pending manual download)

## 9. Data-quality statistics
`NOT VERIFIED` (Pending manual download)

## 10. Dataset leakage analysis
`NOT VERIFIED` (Pending manual download)

## 11. Class imbalance analysis
`NOT VERIFIED` (Pending manual download)

## 12. Dataset limitations
- Laboratory vs field backgrounds (PlantVillage relies on solid backgrounds).
- Potential for class imbalance across crops depending on the downloaded subsets.

## 13. CNN training readiness
`NEEDS DATA IMPROVEMENT` (Waiting for user to manually download the dataset to `dataset/raw/`)

## 14. Recommended next step
Follow the instructions in `dataset/DOWNLOAD_INSTRUCTIONS.md` to acquire the data manually.

## 15. Exact commands needed to train the model
Once the datasets are extracted into `dataset/raw/`, run:
```bash
source .venv/bin/activate
python training/data_prep.py
python training/train.py
```
