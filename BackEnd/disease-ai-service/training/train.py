import os
import json
from pathlib import Path
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models, applications, callbacks
from sklearn.metrics import classification_report, confusion_matrix
import matplotlib.pyplot as plt

# Constants
BASE_DIR = Path(__file__).resolve().parent.parent
PROCESSED_DIR = BASE_DIR / "dataset" / "processed"
EVALUATION_DIR = BASE_DIR / "evaluation"
MODELS_DIR = BASE_DIR / "models"
TRAIN_CONFIG = BASE_DIR / "config" / "training_config.json"

def load_json(filepath):
    with open(filepath, 'r') as f:
        return json.load(f)

def plot_history(history, save_path):
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15, 5))

    # Accuracy
    ax1.plot(history.history['accuracy'], label='Train')
    ax1.plot(history.history['val_accuracy'], label='Validation')
    ax1.set_title('Model Accuracy')
    ax1.set_ylabel('Accuracy')
    ax1.set_xlabel('Epoch')
    ax1.legend()

    # Loss
    ax2.plot(history.history['loss'], label='Train')
    ax2.plot(history.history['val_loss'], label='Validation')
    ax2.set_title('Model Loss')
    ax2.set_ylabel('Loss')
    ax2.set_xlabel('Epoch')
    ax2.legend()

    plt.tight_layout()
    plt.savefig(save_path)
    plt.close()

def plot_confusion_matrix(cm, classes, save_path):
    fig, ax = plt.subplots(figsize=(10, 8))
    im = ax.imshow(cm, interpolation='nearest', cmap=plt.cm.Blues)
    ax.figure.colorbar(im, ax=ax)

    ax.set(xticks=np.arange(cm.shape[1]),
           yticks=np.arange(cm.shape[0]),
           xticklabels=classes, yticklabels=classes,
           title='Confusion Matrix',
           ylabel='True label',
           xlabel='Predicted label')

    plt.setp(ax.get_xticklabels(), rotation=45, ha="right", rotation_mode="anchor")

    # Text annotations
    thresh = cm.max() / 2.
    for i in range(cm.shape[0]):
        for j in range(cm.shape[1]):
            ax.text(j, i, format(cm[i, j], 'd'),
                    ha="center", va="center",
                    color="white" if cm[i, j] > thresh else "black")

    fig.tight_layout()
    plt.savefig(save_path)
    plt.close()

def main():
    print("Starting CNN Training Pipeline...")

    EVALUATION_DIR.mkdir(parents=True, exist_ok=True)
    MODELS_DIR.mkdir(parents=True, exist_ok=True)

    config = load_json(TRAIN_CONFIG)
    img_size = tuple(config["image_size"])
    batch_size = config["batch_size"]
    seed = config["seed"]

    # Set seed for reproducibility
    tf.random.set_seed(seed)
    np.random.seed(seed)

    # 1. Load Datasets
    print("Loading datasets...")
    train_dir = PROCESSED_DIR / "train"
    val_dir = PROCESSED_DIR / "val"
    test_dir = PROCESSED_DIR / "test"

    if not train_dir.exists() or not any(train_dir.iterdir()):
        print("Error: Processed training data not found. Run data_prep.py first.")
        return

    train_ds = tf.keras.preprocessing.image_dataset_from_directory(
        train_dir, seed=seed, image_size=img_size, batch_size=batch_size, label_mode='categorical'
    )
    val_ds = tf.keras.preprocessing.image_dataset_from_directory(
        val_dir, seed=seed, image_size=img_size, batch_size=batch_size, label_mode='categorical'
    )
    test_ds = tf.keras.preprocessing.image_dataset_from_directory(
        test_dir, seed=seed, image_size=img_size, batch_size=batch_size, label_mode='categorical', shuffle=False
    )

    class_names = train_ds.class_names
    print(f"Classes found: {class_names}")

    # Configure dataset for performance
    AUTOTUNE = tf.data.AUTOTUNE
    train_ds = train_ds.cache().prefetch(buffer_size=AUTOTUNE)
    val_ds = val_ds.cache().prefetch(buffer_size=AUTOTUNE)
    test_ds = test_ds.cache().prefetch(buffer_size=AUTOTUNE)

    # 2. Model Architecture (EfficientNetB0)
    print("Building model...")
    data_augmentation = tf.keras.Sequential([
        layers.RandomFlip("horizontal_and_vertical"),
        layers.RandomRotation(0.2),
        layers.RandomZoom(0.2)
    ], name="data_augmentation")

    # EfficientNetB0 expects [-1, 1] input, but the application.applications.EfficientNetB0
    # handles its own preprocessing if we don't pass it, but since we use standard inputs (0-255)
    # The Keras EfficientNet layer automatically applies scaling if we don't.
    base_model = applications.EfficientNetB0(
        include_top=False, weights='imagenet', input_shape=img_size + (3,)
    )

    # Freeze base model for Phase 1
    base_model.trainable = False

    inputs = tf.keras.Input(shape=img_size + (3,))
    x = data_augmentation(inputs)
    x = base_model(x, training=False) # Keep BatchNorm in inference mode
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(config["dropout"])(x)
    outputs = layers.Dense(config["num_classes"], activation='softmax')(x)

    model = tf.keras.Model(inputs, outputs)

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=config["learning_rate"]),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.summary()

    # Callbacks
    early_stop = callbacks.EarlyStopping(monitor='val_loss', patience=3, restore_best_weights=True)
    reduce_lr = callbacks.ReduceLROnPlateau(monitor='val_loss', factor=0.2, patience=2, min_lr=1e-6)
    checkpoint_path = str(MODELS_DIR / "model.keras")
    model_checkpoint = callbacks.ModelCheckpoint(checkpoint_path, save_best_only=True, monitor='val_loss')

    from sklearn.utils import class_weight

    print("\nCalculating class weights...")
    # Extract labels from train_ds for class weight calculation
    train_labels = np.concatenate([np.argmax(y, axis=1) for x, y in train_ds], axis=0)
    cw_arr = class_weight.compute_class_weight(
        class_weight='balanced',
        classes=np.unique(train_labels),
        y=train_labels
    )
    cw_dict = {i: w for i, w in enumerate(cw_arr)}
    print(f"Class Weights: {cw_dict}")

    # 3. Phase 1 Training
    print("\n--- PHASE 1: Training Classification Head ---")
    history1 = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=config["phase1_epochs"],
        callbacks=[early_stop, reduce_lr, model_checkpoint],
        class_weight=cw_dict
    )

    # 4. Phase 2 Training (Fine-tuning)
    print("\n--- PHASE 2: Fine-tuning Upper Backbone Layers ---")
    # Unfreeze the top 20 layers
    base_model.trainable = True
    for layer in base_model.layers[:-20]:
        layer.trainable = False

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=config["fine_tune_learning_rate"]),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    history2 = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=config["phase2_epochs"],
        callbacks=[early_stop, reduce_lr, model_checkpoint],
        class_weight=cw_dict
    )

    # Combine histories for plotting
    combined_history = type('', (), {})()
    combined_history.history = {}
    for k in history1.history.keys():
        combined_history.history[k] = history1.history[k] + history2.history[k]

    plot_history(combined_history, EVALUATION_DIR / "training_history.png")

    # Save combined history json
    with open(EVALUATION_DIR / "training_history.json", "w") as f:
        json.dump(combined_history.history, f, indent=2)

    # 5. Evaluation
    print("\n--- Evaluating on Test Set ---")
    model.load_weights(checkpoint_path) # Ensure best weights

    test_loss, test_acc = model.evaluate(test_ds)
    print(f"Test Accuracy: {test_acc:.4f}, Test Loss: {test_loss:.4f}")

    # Predictions for metrics
    y_pred_probs = model.predict(test_ds)
    y_pred = np.argmax(y_pred_probs, axis=1)

    # Extract true labels
    y_true = np.concatenate([y for x, y in test_ds], axis=0)
    y_true = np.argmax(y_true, axis=1)

    cm = confusion_matrix(y_true, y_pred)
    plot_confusion_matrix(cm, class_names, EVALUATION_DIR / "confusion_matrix.png")

    cls_report_dict = classification_report(y_true, y_pred, target_names=class_names, output_dict=True)
    cls_report_text = classification_report(y_true, y_pred, target_names=class_names)

    with open(EVALUATION_DIR / "classification_report.txt", "w") as f:
        f.write(cls_report_text)

    # Find Weak Classes
    weak_threshold = config.get("weak_class_f1_threshold", 0.8)
    weak_classes = []
    strong_classes = []
    for cls_name in class_names:
        if cls_report_dict[cls_name]['f1-score'] < weak_threshold:
            weak_classes.append(cls_name)
        else:
            strong_classes.append(cls_name)

    eval_summary = f"""# Evaluation Summary

**Test Accuracy:** {test_acc:.4f}
**Test Loss:** {test_loss:.4f}
**Macro F1:** {cls_report_dict['macro avg']['f1-score']:.4f}

## Class Performance
**Strong Classes (F1 >= {weak_threshold}):**
{', '.join(strong_classes) if strong_classes else 'None'}

**Weak Classes (F1 < {weak_threshold}):**
{', '.join(weak_classes) if weak_classes else 'None'}

Please see `classification_report.txt` and `confusion_matrix.png` for detailed metrics.
"""
    with open(EVALUATION_DIR / "evaluation_summary.md", "w") as f:
        f.write(eval_summary)

    import platform
    import datetime

    # Calculate best epoch and validation metric
    val_loss_hist = combined_history.history['val_loss']
    best_epoch = int(np.argmin(val_loss_hist) + 1)
    best_val_metric = float(np.min(val_loss_hist))
    epochs_completed = len(val_loss_hist)

    # 6. Save Metadata
    metadata = {
        "modelVersion": "1.0.0",
        "timestamp": datetime.datetime.now().isoformat(),
        "architecture": "EfficientNetB0",
        "inputSize": "224x224",
        "classes": len(class_names),
        "classNames": class_names,
        "classIndexMapping": {i: name for i, name in enumerate(class_names)},
        "framework": f"TensorFlow {tf.__version__}",
        "pythonVersion": platform.python_version(),
        "trainingSeed": seed,
        "classWeights": {class_names[i]: float(w) for i, w in cw_dict.items()},
        "trainingConfig": config,
        "epochsCompleted": epochs_completed,
        "bestEpoch": best_epoch,
        "bestValidationLoss": best_val_metric,
        "testAccuracy": float(test_acc),
        "testLoss": float(test_loss),
        "macroF1": float(cls_report_dict['macro avg']['f1-score']),
        "macroPrecision": float(cls_report_dict['macro avg']['precision']),
        "macroRecall": float(cls_report_dict['macro avg']['recall']),
        "weightedF1": float(cls_report_dict['weighted avg']['f1-score']),
        "perClassMetrics": {cls: {k: float(v) for k, v in cls_report_dict[cls].items()} for cls in class_names}
    }

    with open(MODELS_DIR / "model_metadata.json", "w") as f:
        json.dump(metadata, f, indent=2)

    # Save final model explicitly to ensure it works without custom objects if possible
    model.save(MODELS_DIR / "model.keras")
    print("Training Complete! Artifacts saved to models/ and evaluation/")

if __name__ == "__main__":
    main()
