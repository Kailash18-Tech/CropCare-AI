# Dataset Selection Report

## 1. Tomato Dataset Candidate

*   **Dataset name:** PlantVillage (Tomato subset)
*   **Source:** PlantVillage Project / Kaggle
*   **URL:** [https://www.kaggle.com/datasets/emmarex/plantdisease](https://www.kaggle.com/datasets/emmarex/plantdisease) (Note: Several variants exist; this is a widely-used cleaned version).
*   **Publisher/research group:** Penn State University (originally collected by Hughes & Salathe).
*   **Number of original images:** ~16,000+ tomato images across 10 classes.
*   **Number of augmented images:** None in the core raw version (some Kaggle variants add augmentations, but the raw version is preferred).
*   **Relevant target classes:** `Tomato___Early_blight`, `Tomato___Late_blight`, `Tomato___healthy`.
*   **Image format:** `.jpg`
*   **Approximate image resolution:** 256x256
*   **Collection environment:** Laboratory (leaves photographed on a solid gray/black background).
*   **Field vs laboratory images:** Laboratory.
*   **Annotation quality:** Expert/credible.
*   **License:** Public Domain / CC0.
*   **Commercial use allowed:** Yes.
*   **Academic/research use allowed:** Yes.
*   **Known limitations:** Laboratory backgrounds may cause the model to overfit to the background color rather than recognizing diseases in real field conditions with complex backgrounds (soil, other leaves).
*   **Duplicate/overlap risks:** Moderate (some images in Kaggle datasets are duplicated or augmented versions. Duplicate detection is required).
*   **Suitability score:** 8/10 (Industry standard, but lacks field background diversity).

## 2. Rice Dataset Candidate

*   **Dataset name:** Rice Leaf Disease Images
*   **Source:** Kaggle
*   **URL:** [https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images](https://www.kaggle.com/datasets/smaranjitghose/rice-leaf-disease-images)
*   **Publisher/research group:** Smaranjit Ghose
*   **Number of original images:** ~5,932
*   **Number of augmented images:** Unknown (may contain augmented images; visual inspection required).
*   **Relevant target classes:** `Leaf Blast`, `Healthy` (can be combined with other healthy sets).
*   **Image format:** `.jpg`
*   **Approximate image resolution:** Varies (often downscaled to 224x224 or 256x256).
*   **Collection environment:** Field and laboratory mix.
*   **Field vs laboratory images:** Predominantly field/natural backgrounds.
*   **Annotation quality:** Community validated.
*   **License:** CC0 (Public Domain).
*   **Commercial use allowed:** Yes.
*   **Academic/research use allowed:** Yes.
*   **Known limitations:** Class imbalance can be an issue. Some Kaggle datasets contain heavy augmentation (rotation/noise) already applied.
*   **Duplicate/overlap risks:** High (frequent augmentation leakage in Kaggle sets).
*   **Suitability score:** 7/10.

## 3. Wheat Dataset Candidate

*   **Dataset name:** Wheat Plant Diseases Dataset
*   **Source:** Kaggle
*   **URL:** [https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases](https://www.kaggle.com/datasets/kushagra3204/wheat-plant-diseases)
*   **Publisher/research group:** Kushagra (Kaggle Community)
*   **Number of original images:** ~14,000 total across many diseases.
*   **Number of augmented images:** Contains augmented variants in some subfolders.
*   **Relevant target classes:** `Leaf Rust` / `Brown Rust`, `Healthy`.
*   **Image format:** `.jpg`
*   **Approximate image resolution:** Varies.
*   **Collection environment:** Field images.
*   **Field vs laboratory images:** Mostly field.
*   **Annotation quality:** Community/Researcher validated.
*   **License:** CC0 (Public Domain).
*   **Commercial use allowed:** Yes.
*   **Academic/research use allowed:** Yes.
*   **Known limitations:** Potential overlap between "Leaf Rust" and "Stem Rust" depending on the folder.
*   **Duplicate/overlap risks:** High (requires strict MD5 filtering).
*   **Suitability score:** 8/10.

## Selection Rationale

These three datasets represent the most accessible, highest-quality, open-source image collections for the specific 5 canonical classes required by CropCare AI. While the PlantVillage dataset lacks field background diversity, it provides an excellent foundational baseline for Tomato diseases. The Rice and Wheat datasets provide necessary field diversity for those crops.

Because we do not have an internal proprietary dataset, combining these three datasets is the most scientifically sound approach to building a working V1 prototype of the disease classifier.
