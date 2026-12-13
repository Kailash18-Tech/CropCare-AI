import os
import json
import hashlib
from pathlib import Path
from PIL import Image
from sklearn.model_selection import train_test_split
import shutil
from tqdm import tqdm

# Constants
BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "dataset" / "raw"
PROCESSED_DIR = BASE_DIR / "dataset" / "processed"
EVALUATION_DIR = BASE_DIR / "dataset" / "evaluation"
CONFIG_FILE = BASE_DIR / "config" / "class_mapping.json"
TRAIN_CONFIG = BASE_DIR / "config" / "training_config.json"

SUPPORTED_FORMATS = {".jpg", ".jpeg", ".png"}

def load_json(filepath):
    with open(filepath, 'r') as f:
        return json.load(f)

def get_image_hash(filepath):
    hasher = hashlib.md5()
    with open(filepath, 'rb') as f:
        buf = f.read()
        hasher.update(buf)
    return hasher.hexdigest()

def is_valid_image(filepath):
    try:
        with Image.open(filepath) as img:
            img.verify()

        # Re-open to check mode
        with Image.open(filepath) as img:
            if img.mode not in ('RGB', 'RGBA'):
                # Try to convert, if it fails, reject
                img.convert('RGB')
        return True, None
    except Exception as e:
        return False, str(e)

def main():
    print("Starting Dataset Preparation Pipeline...")

    EVALUATION_DIR.mkdir(parents=True, exist_ok=True)

    if not RAW_DIR.exists():
        print(f"Warning: RAW_DIR {RAW_DIR} does not exist. Creating it.")
        RAW_DIR.mkdir(parents=True, exist_ok=True)

    class_mapping = load_json(CONFIG_FILE)
    config = load_json(TRAIN_CONFIG)

    report = {
        "total_files_scanned": 0,
        "valid_images": 0,
        "invalid_images": 0,
        "unsupported_files": 0,
        "unknown_classes": 0,
        "duplicates_dropped": 0,
        "per_class_counts": {},
        "rejected_files": [],
        "warnings": []
    }

    valid_records = []
    seen_hashes = set()

    # 1. Scan and Validate
    print("Scanning raw images...")
    for root, _, files in os.walk(RAW_DIR):
        folder_name = Path(root).name

        # Skip the root raw dir itself
        if Path(root) == RAW_DIR:
            continue

        canonical_class = class_mapping.get(folder_name)
        if not canonical_class:
            report["unknown_classes"] += len(files)
            report["warnings"].append(f"Folder '{folder_name}' has no mapping. Skipping {len(files)} files.")
            continue

        for file in tqdm(files, desc=f"Processing {folder_name}"):
            report["total_files_scanned"] += 1
            file_path = Path(root) / file

            if file_path.suffix.lower() not in SUPPORTED_FORMATS:
                report["unsupported_files"] += 1
                report["rejected_files"].append({"file": str(file_path), "reason": "unsupported format"})
                continue

            is_valid, err = is_valid_image(file_path)
            if not is_valid:
                report["invalid_images"] += 1
                report["rejected_files"].append({"file": str(file_path), "reason": f"corrupted: {err}"})
                continue

            img_hash = get_image_hash(file_path)
            if img_hash in seen_hashes:
                report["duplicates_dropped"] += 1
                continue

            seen_hashes.add(img_hash)

            valid_records.append({
                "path": file_path,
                "class": canonical_class
            })
            report["valid_images"] += 1
            report["per_class_counts"][canonical_class] = report["per_class_counts"].get(canonical_class, 0) + 1

    # Save Quality Report
    with open(EVALUATION_DIR / "dataset_quality_report.json", "w") as f:
        json.dump(report, f, indent=2)

    print(f"\nScan complete. Found {report['valid_images']} valid, unique images.")

    if not valid_records:
        print("No valid images found. Exiting.")
        return

    # 2. Stratified Split (70/15/15)
    print("Splitting dataset...")
    X = [r["path"] for r in valid_records]
    y = [r["class"] for r in valid_records]

    seed = config.get("seed", 42)

    # Check if we have enough samples for stratification
    min_class_count = min(report["per_class_counts"].values())
    stratify_y = y if min_class_count > 2 else None

    X_train_val, X_test, y_train_val, y_test = train_test_split(
        X, y, test_size=0.15, random_state=seed, stratify=stratify_y
    )

    stratify_train_val = y_train_val if min_class_count > 2 else None
    # val needs to be ~ 15/85 of train_val
    X_train, X_val, y_train, y_val = train_test_split(
        X_train_val, y_train_val, test_size=0.15/0.85, random_state=seed, stratify=stratify_train_val
    )

    # 3. Copy to Processed Dir
    print("Copying images to processed directory...")
    if PROCESSED_DIR.exists():
        shutil.rmtree(PROCESSED_DIR)

    splits = {
        "train": (X_train, y_train),
        "val": (X_val, y_val),
        "test": (X_test, y_test)
    }

    for split_name, (X_split, y_split) in splits.items():
        for file_path, cls in tqdm(zip(X_split, y_split), total=len(X_split), desc=f"Writing {split_name}"):
            dest_dir = PROCESSED_DIR / split_name / cls
            dest_dir.mkdir(parents=True, exist_ok=True)

            # Ensure unique filename
            dest_path = dest_dir / f"{get_image_hash(file_path)}{file_path.suffix.lower()}"
            shutil.copy2(file_path, dest_path)

    # Save Split Summary
    split_summary = {
        "total": len(X),
        "train": len(X_train),
        "val": len(X_val),
        "test": len(X_test),
        "classes": report["per_class_counts"]
    }

    with open(EVALUATION_DIR / "split_summary.json", "w") as f:
        json.dump(split_summary, f, indent=2)

    print("\nDataset Preparation Complete!")
    print(f"Train: {len(X_train)} | Val: {len(X_val)} | Test: {len(X_test)}")

if __name__ == "__main__":
    main()
