import os
import random
from PIL import Image
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "dataset" / "raw"

classes = [
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Rice_Blast",
    "Wheat_Rust",
    "Healthy"
]

def create_mock_images():
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    num_images_per_class = 20

    for cls in classes:
        cls_dir = RAW_DIR / cls
        cls_dir.mkdir(parents=True, exist_ok=True)

        for i in range(num_images_per_class):
            # Give slightly different colors to avoid MD5 hash collisions
            color = (random.randint(0,255), random.randint(0,255), random.randint(0,255))
            img = Image.new('RGB', (224, 224), color=color)
            img.save(cls_dir / f"mock_{i}.jpg")

    print("Mock dataset created successfully.")

if __name__ == "__main__":
    create_mock_images()
