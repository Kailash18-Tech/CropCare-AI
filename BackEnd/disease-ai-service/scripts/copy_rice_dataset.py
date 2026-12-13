import os
import shutil
from pathlib import Path

# Paths
SRC_BASE = Path(os.environ.get("CROPCARE_RICE_SRC_DIR") or (Path.home() / "Downloads" / "RiceLeafsDisease"))
DEST_BASE = Path(__file__).resolve().parent.parent / "dataset" / "raw" / "rice"

classes_to_copy = ["leaf_blast", "healthy"]
splits = ["train", "validation"]

def copy_images():
    DEST_BASE.mkdir(parents=True, exist_ok=True)

    for cls in classes_to_copy:
        dest_cls_dir = DEST_BASE / cls
        dest_cls_dir.mkdir(parents=True, exist_ok=True)

        count = 0
        for split in splits:
            src_cls_dir = SRC_BASE / split / cls
            if not src_cls_dir.exists():
                print(f"Warning: {src_cls_dir} does not exist.")
                continue

            for filename in os.listdir(src_cls_dir):
                if filename.startswith('.'):
                    continue # Skip hidden files

                src_file = src_cls_dir / filename

                # To prevent collisions, prefix the filename with the split name
                # If there are still collisions, append a counter
                base_dest_filename = f"{split}_{filename}"
                dest_file = dest_cls_dir / base_dest_filename

                counter = 1
                while dest_file.exists():
                    name, ext = os.path.splitext(base_dest_filename)
                    dest_file = dest_cls_dir / f"{name}_{counter}{ext}"
                    counter += 1

                shutil.copy2(src_file, dest_file)
                count += 1

        print(f"Copied {count} images to {dest_cls_dir}")

if __name__ == "__main__":
    copy_images()
