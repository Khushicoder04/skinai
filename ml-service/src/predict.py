
import sys
from pathlib import Path

import torch
import torch.nn as nn
from PIL import Image
from torchvision import models, transforms


BASE_DIR = Path(__file__).resolve().parents[1]
MODEL_PATH = BASE_DIR / "models" / "skinai_model.pth"

IMAGE_SIZE = 224
DEVICE = torch.device("cpu")

transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model not found: {MODEL_PATH}. Train the model first."
        )

    checkpoint = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    classes = checkpoint["classes"]

    model = models.mobilenet_v2(weights=None)
    model.classifier[1] = nn.Linear(
        model.last_channel,
        len(classes)
    )

    model.load_state_dict(checkpoint["model_state"])
    model.to(DEVICE)
    model.eval()

    return model, classes


model, classes = load_model()


def predict_image(image_path):
    image_path = Path(image_path)

    if not image_path.exists():
        raise FileNotFoundError(f"Image not found: {image_path}")

    image = Image.open(image_path).convert("RGB")
    image_tensor = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        outputs = model(image_tensor)
        probabilities = torch.softmax(outputs, dim=1)[0]

    predicted_index = probabilities.argmax().item()

    model_scores = {
        classes[i]: round(probabilities[i].item() * 100, 2)
        for i in range(len(classes))
    }

    return {
        "predicted_class": classes[predicted_index],
        "model_scores": model_scores,
        "disclaimer": (
            "Experimental model output only. "
            "This is not a medical diagnosis."
        )
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python -m src.predict <image_path>")
        sys.exit(1)

    result = predict_image(sys.argv[1])

    print("\nSkinAI Prediction Result")
    print("------------------------")
    print("Predicted class:", result["predicted_class"])
    print("\nModel scores:")

    for disease, score in result["model_scores"].items():
        print(f"{disease}: {score}%")

    print("\nDisclaimer:", result["disclaimer"])
