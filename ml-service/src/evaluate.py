
import torch
from sklearn.metrics import classification_report
from torch.utils.data import DataLoader, random_split
from torchvision import datasets

from data_loader import transform
from torchvision import models
import torch.nn as nn

dataset = datasets.ImageFolder("datasets/sample", transform=transform)

train_size = int(0.8 * len(dataset))
test_size = len(dataset) - train_size

_, test_data = random_split(
    dataset,
    [train_size, test_size],
    generator=torch.Generator().manual_seed(42)
)

test_loader = DataLoader(test_data, batch_size=4)

checkpoint = torch.load(
    "models/skinai_model.pth",
    map_location="cpu",
    weights_only=True
)

classes = checkpoint["classes"]

model = models.mobilenet_v2(weights=None)
model.classifier[1] = nn.Linear(model.last_channel, len(classes))
model.load_state_dict(checkpoint["model_state"])
model.eval()

actual, predicted = [], []

with torch.no_grad():
    for images, labels in test_loader:
        outputs = model(images)
        predictions = outputs.argmax(dim=1)

        actual.extend(labels.tolist())
        predicted.extend(predictions.tolist())

print(classification_report(
    actual,
    predicted,
    labels=list(range(len(classes))),
    target_names=classes,
    zero_division=0
))
