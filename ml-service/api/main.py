
import os
import io

from pathlib import Path
from tempfile import NamedTemporaryFile

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError

from src.predict import predict_image


app = FastAPI(
    title="SkinAI Prediction API",
    description="Experimental skin image classification API",
    version="1.0.0"
)


FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list({
        "http://localhost:5173",
        FRONTEND_URL.rstrip("/")
    }),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "SkinAI API is running successfully"
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    allowed_types = ["image/jpeg", "image/png"]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, JPEG and PNG images are allowed."
        )

    image_bytes = await file.read()

    if len(image_bytes) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Image size must not exceed 5MB."
        )

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    try:
        image = Image.open(io.BytesIO(image_bytes))
        image.verify()

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image."
        )

    suffix = Path(file.filename or "").suffix.lower()

    if suffix not in [".jpg", ".jpeg", ".png"]:
        suffix = ".jpg" if file.content_type == "image/jpeg" else ".png"

    temp_path = None

    try:
        with NamedTemporaryFile(
            suffix=suffix,
            delete=False
        ) as temp_file:
            temp_file.write(image_bytes)
            temp_path = temp_file.name

        result = predict_image(temp_path)

        return {
            "success": True,
            "filename": file.filename,
            "prediction": result["predicted_class"],
            "model_scores": result["model_scores"],
            "disclaimer": result["disclaimer"]
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
