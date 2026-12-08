
from pathlib import Path
from torchvision import datasets, transforms
from torch.utils.data import DataLoader

DATA_DIR = Path("datasets/sample")
IMAGE_SIZE = 224
BATCH_SIZE = 4

transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

def load_data():
    dataset = datasets.ImageFolder(
        root=DATA_DIR,
        transform=transform
    )

    loader = DataLoader(
        dataset,
        batch_size=BATCH_SIZE,
        shuffle=True,
        num_workers=0
    )

    return loader, dataset.classes
