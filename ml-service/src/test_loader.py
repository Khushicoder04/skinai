
from data_loader import load_data

loader, classes = load_data()

print("Classes:", classes)

for images, labels in loader:
    print("Image batch:", images.shape)
    print("Label batch:", labels.shape)
    break
