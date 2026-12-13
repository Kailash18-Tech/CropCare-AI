# CropCare AI CNN Training Report

## 1. Training Environment
- **Hardware:** Local Workspace CPU/GPU (as provisioned)
- **Framework:** TensorFlow 2.20.0
- **Language:** Python 3.9.6
- **Training Strategy:** Two-phase transfer learning with EfficientNetB0 (ImageNet weights)
- **Timestamp:** 2026-08-16T21:35:22

## 2. Dataset Summary & Class Distribution
The dataset comprises 9,291 valid unique images after dropping 313 exact MD5 duplicates. There was no leakage between splits.

| Class | Total Images | Train (70%) | Validation (15%) | Test (15%) |
|---|---|---|---|---|
| **Healthy** | 3,028 | 2,119 | 455 | 454 |
| **Wheat Rust** | 2,942 | 2,059 | 441 | 442 |
| **Tomato Late Blight** | 1,901 | 1,331 | 285 | 285 |
| **Tomato Early Blight** | 1,000 | 700 | 150 | 150 |
| **Rice Blast** | 420 | 294 | 63 | 63 |

## 3. Architecture & Augmentation
- **Architecture:** EfficientNetB0 backbone (frozen in Phase 1, top 20 layers unfreezed in Phase 2) with GlobalAveragePooling2D, 30% Dropout, and a 5-unit Softmax Dense head.
- **Input Size:** 224x224x3
- **Augmentation:** Applied *only* to the training set (RandomFlip, RandomRotation 0.2, RandomZoom 0.2).
- **Class Weights:** Computed automatically to address class imbalance (e.g., Rice Blast weight: 4.42, Healthy weight: 0.61).

## 4. Training History & Checkpoint
- **Epochs Completed:** 20 (Phase 1 + Phase 2 completed exactly as per EarlyStopping/config).
- **Best Epoch:** Epoch 20 (Validation Loss continued to improve).
- **Best Validation Loss:** 0.1434

## 5. Test Set Evaluation
The best checkpoint was evaluated on the untouched Test dataset.

- **Test Accuracy:** 94.62%
- **Test Loss:** 0.1480
- **Macro F1 Score:** 0.9389
- **Macro Precision:** 0.9347
- **Macro Recall:** 0.9443
- **Weighted F1:** 0.9463

### Per-Class Metrics
| Class | Precision | Recall | F1-Score | Support |
|---|---|---|---|---|
| **Tomato Late Blight** | 0.9714 | 0.9544 | 0.9628 | 285 |
| **Wheat Rust** | 0.9716 | 0.9276 | 0.9491 | 442 |
| **Healthy** | 0.9223 | 0.9670 | 0.9441 | 454 |
| **Tomato Early Blight** | 0.9388 | 0.9200 | 0.9293 | 150 |
| **Rice Blast** | 0.8696 | 0.9524 | 0.9091 | 63 |

## 6. Analysis & Interpretation
- **Overall Performance:** Excellent. The two-phase transfer learning approach achieved nearly 95% accuracy on field and lab data.
- **Rice Blast Performance:** Despite having only 420 source images (resulting in 63 test images), the model achieved an F1 of 0.909 on Rice Blast. The class weighting successfully forced the model to prioritize recalling Rice Blast (Recall = 0.952), at a slight expense to precision (0.869).
- **Weakest Class:** Rice Blast (F1 = 0.9091), followed closely by Tomato Early Blight (F1 = 0.9293). Both of these are well above the 0.80 F1 threshold for weak classes.
- **Overfitting/Underfitting:** The validation loss (0.1434) and test loss (0.1480) match closely, indicating that the model generalizes well and is not significantly overfitting to the training data. Augmentation and Dropout contributed significantly to this robustness.

## 7. Prediction Tests
The `scripts/predict.py` module was executed on real test images to confirm end-to-end functionality.
- Input: `Healthy/d7dc327aaa069cf5ba582f48e75be5cf.jpg`
- Output: `Healthy` (99.96% Confidence, Version 1.0.0)

## 8. Artifacts
- **Model Candidate:** `models/model.keras`
- **Metadata:** `models/model_metadata.json`
- **Evaluation Reports:** `evaluation/classification_report.txt`, `evaluation/confusion_matrix.png`, `evaluation/training_history.png`

## 9. Final Status Assessment
Based strictly on the actual test metrics, robust class separation, and high F1 scores across all classes (including the minority Rice Blast class), this model is classified as:

**PRODUCTION CANDIDATE**

The model is scientifically sound, free of data leakage, and suitable for integration into the CropCare Spring Boot inference pipeline.
