
from pathlib import Path

dataset = Path("datasets/sample")

total = 0

for folder in sorted(dataset.iterdir()):
    if folder.is_dir():
        images = [
            f for f in folder.iterdir()
            if f.suffix.lower() in [".jpg", ".jpeg", ".png"]
        ]

        print(f"{folder.name}: {len(images)} images")
        total += len(images)

print("\nTotal images:", total)
