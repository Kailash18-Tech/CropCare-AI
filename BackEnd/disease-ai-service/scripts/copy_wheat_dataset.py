import os
import shutil
from pathlib import Path

SRC_BASE = Path(os.environ.get("CROPCARE_WHEAT_SRC_DIR") or (Path.home() / "Downloads" / "data"))
DEST_BASE = Path(__file__).resolve().parent.parent / "dataset" / "raw" / "wheat"

# Source folders mapping to destination folder names
folders_to_copy = {
    "train/Brown Rust": "Wheat Rust",
    "train/Black Rust": "Wheat Rust",
    "train/Yellow Rust": "Wheat Rust",
    "train/Healthy": "Healthy",
    "valid/brown_rust_valid": "Wheat Rust",
    "valid/black_rust_valid": "Wheat Rust",
    "valid/yellow_rust_valid": "Wheat Rust",
    "valid/healthy_valid": "Healthy"
}

def copy_images():
    DEST_BASE.mkdir(parents=True, exist_ok=True)

    counts = {
        "Brown Rust": 0,
        "Black Rust": 0,
        "Yellow Rust": 0,
        "Healthy": 0,
        "Combined Wheat Rust": 0
    }

    for src_rel_path, dest_folder in folders_to_copy.items():
        src_dir = SRC_BASE / src_rel_path
        dest_dir = DEST_BASE / dest_folder
        dest_dir.mkdir(parents=True, exist_ok=True)

        if not src_dir.exists():
            print(f"Warning: {src_dir} does not exist.")
            continue

        split, folder_name = src_rel_path.split("/")

        for filename in os.listdir(src_dir):
            if filename.startswith('.'):
                continue

            src_file = src_dir / filename
            base_dest_filename = f"{split}_{folder_name.replace(' ', '_')}_{filename}"
            dest_file = dest_dir / base_dest_filename

            counter = 1
            while dest_file.exists():
                name, ext = os.path.splitext(base_dest_filename)
                dest_file = dest_dir / f"{name}_{counter}{ext}"
                counter += 1

            shutil.copy2(src_file, dest_file)

            # Update counts
            if "Brown" in folder_name or "brown" in folder_name:
                counts["Brown Rust"] += 1
                counts["Combined Wheat Rust"] += 1
            elif "Black" in folder_name or "black" in folder_name:
                counts["Black Rust"] += 1
                counts["Combined Wheat Rust"] += 1
            elif "Yellow" in folder_name or "yellow" in folder_name:
                counts["Yellow Rust"] += 1
                counts["Combined Wheat Rust"] += 1
            elif "Healthy" in folder_name or "healthy" in folder_name:
                counts["Healthy"] += 1

    print("Copying Complete.")
    print(f"Brown Rust: {counts['Brown Rust']}")
    print(f"Black Rust: {counts['Black Rust']}")
    print(f"Yellow Rust: {counts['Yellow Rust']}")
    print(f"Combined Wheat Rust: {counts['Combined Wheat Rust']}")
    print(f"Healthy: {counts['Healthy']}")
    print(f"Total: {counts['Combined Wheat Rust'] + counts['Healthy']}")

if __name__ == "__main__":
    copy_images()
