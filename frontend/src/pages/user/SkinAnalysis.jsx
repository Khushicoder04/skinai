
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  Image as ImageIcon,
  X,
  ScanFace,
  ShieldCheck,
  FileImage,
  AlertCircle,
} from "lucide-react";

export default function SkinAnalysis() {
  const navigate = useNavigate();
  const fileInput = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only JPG, JPEG and PNG images are supported.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const removeImage = () => {
    setFile(null);
    setError("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="min-h-screen bg-[#080d19] p-5 text-white md:p-9">

      {/* Header */}
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate("/dashboard")}
          className="mb-8 flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-sm text-cyan-400">
            <ScanFace size={19} />
            AI SKIN SCREENING
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">
            Skin Image Analysis
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Upload a clear image of the skin area you want to examine.
            Our analysis system will help provide preliminary educational
            insights once the ML model is connected.
          </p>
        </div>

        {/* Upload section */}
        <div className="rounded-2xl border border-white/10 bg-[#101827] p-5 md:p-8">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Upload your image
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select a clear skin image for screening.
              </p>
            </div>

            <ImageIcon className="text-cyan-400" size={25} />
          </div>

          {!preview ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`flex min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                dragging
                  ? "border-cyan-400 bg-cyan-400/10"
                  : "border-white/15 bg-white/[0.02]"
              }`}
            >
              <div className="mb-5 rounded-2xl bg-cyan-400/10 p-5">
                <Upload size={32} className="text-cyan-400" />
              </div>

              <h3 className="text-lg font-semibold">
                Drop your image here
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                or browse files from your device
              </p>

              <button
                onClick={() => fileInput.current?.click()}
                className="mt-6 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
              >
                Browse Image
              </button>

              <p className="mt-5 text-xs text-slate-500">
                JPG, JPEG or PNG · Maximum 5 MB
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#0b1220] p-5">

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FileImage size={19} className="text-cyan-400" />
                  Image Preview
                </div>

                <button
                  onClick={removeImage}
                  className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"
                  aria-label="Remove image"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-xl bg-black/30">
                <img
                  src={preview}
                  alt="Selected skin image preview"
                  className="max-h-[420px] max-w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="break-all text-sm font-medium">
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <button
                  onClick={() => fileInput.current?.click()}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-cyan-400 hover:bg-white/5"
                >
                  Replace Image
                </button>
              </div>
            </div>
          )}

          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {error && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          <div className="mt-7 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
            <div className="flex gap-3">
              <ShieldCheck className="shrink-0 text-cyan-400" size={22} />
              <div>
                <h4 className="text-sm font-semibold">
                  Image Privacy
                </h4>
                <p className="mt-1 text-xs leading-6 text-slate-400">
                  Your selected image is currently previewed locally in
                  your browser. It is not uploaded to the server yet.
                </p>
              </div>
            </div>
          </div>

          <button
            disabled={!file}
            className="mt-7 w-full cursor-not-allowed rounded-xl bg-cyan-400/50 py-4 text-sm font-semibold text-slate-950 opacity-70"
            title="The ML prediction service is not connected yet"
          >
            ML Analysis Coming Next
          </button>

          <p className="mt-3 text-center text-xs text-slate-500">
            Predictions will only be displayed after the trained model
            is connected and evaluated.
          </p>
        </div>

        {/* Medical disclaimer */}
        <div className="mt-6 rounded-xl border border-amber-500/10 bg-amber-500/5 p-5">
          <h3 className="text-sm font-semibold text-amber-300">
            Medical Disclaimer
          </h3>
          <p className="mt-2 text-xs leading-6 text-slate-400">
            SkinAI is intended for preliminary educational screening only.
            It cannot diagnose skin conditions or replace professional
            medical evaluation. Consult a qualified dermatologist for
            medical concerns.
          </p>
        </div>

      </div>
    </div>
  );
}
