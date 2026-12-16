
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
  LoaderCircle,
  Activity,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_ML_API_URL || "http://127.0.0.1:8001"}/predict`;
const BACKEND_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/predictions`;

export default function SkinAnalysis() {
  const navigate = useNavigate();
  const fileInput = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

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
    setResult(null);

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
    setResult(null);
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

  const handleAnalysis = async () => {
    if (!file) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Image analysis failed.");
      }

      setResult(data);

      const token = localStorage.getItem("token");

      if (!token) {
        setError(
          "Analysis completed, but please log in again to save your history."
        );
        return;
      }

      const historyResponse = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          prediction: data.prediction,
          model_scores: data.model_scores,
          fileName: file.name,
        }),
      });

      const historyData = await historyResponse.json();

      if (!historyResponse.ok) {
        setError(
          historyData.message ||
            "Analysis completed, but history could not be saved."
        );
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to SkinAI service. Please check your internet connection."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setFile(null);
    setResult(null);
    setError("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  return (
    <>
      <style>{`
        .skin-analysis-page {
          background: #080d19;
          color: #f8fafc;
          min-height: 100vh;
        }

        .skin-card {
          background: #101827;
          border: 1px solid rgba(255,255,255,.10);
          color: #f8fafc;
        }

        .skin-preview-card {
          background: #0b1220;
          border: 1px solid rgba(255,255,255,.10);
        }

        .skin-heading { color: #f8fafc; }
        .skin-muted { color: #94a3b8; }
        .skin-subtle { color: #64748b; }

        .skin-dropzone {
          background: rgba(255,255,255,.02);
          border-color: rgba(255,255,255,.15);
        }

        .skin-divider { border-color: rgba(255,255,255,.12); }

        html[data-theme="light"] .skin-analysis-page {
          background: #f5f8fc;
          color: #172033;
        }

        html[data-theme="light"] .skin-card {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #172033;
          box-shadow: 0 3px 12px rgba(15,23,42,.035);
        }

        html[data-theme="light"] .skin-preview-card {
          background: #f8fafc;
          border-color: #e2e8f0;
        }

        html[data-theme="light"] .skin-heading { color: #172033; }
        html[data-theme="light"] .skin-muted { color: #475569; }
        html[data-theme="light"] .skin-subtle { color: #64748b; }

        html[data-theme="light"] .skin-dropzone {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        html[data-theme="light"] .skin-divider { border-color: #e2e8f0; }

        html[data-theme="light"] .skin-analysis-page .skin-accent {
          color: #0891b2;
        }

        html[data-theme="light"] .skin-analysis-page .skin-accent-bg {
          background: #e0f7fc;
          border-color: #bae6fd;
        }

        html[data-theme="light"] .skin-analysis-page .skin-progress-bg {
          background: #e2e8f0;
        }

        html[data-theme="light"] .skin-analysis-page .skin-preview-image {
          background: #e2e8f0;
        }

        html[data-theme="light"] .skin-analysis-page .skin-medical {
          background: #fffbeb;
          border-color: #fcd34d;
        }

        html[data-theme="light"] .skin-analysis-page .skin-medical-title {
          color: #a16207;
        }

        html[data-theme="light"] .skin-analysis-page .skin-medical-text {
          color: #475569;
        }
      `}</style>

      <div className="skin-analysis-page min-h-screen p-5 md:p-9">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <button
            onClick={() => navigate("/dashboard")}
            className="skin-muted mb-8 flex items-center gap-2 text-sm transition hover:text-cyan-500"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <div className="mb-9">
            <div className="skin-accent mb-3 flex items-center gap-2 text-sm text-cyan-400">
              <ScanFace size={19} />
              AI SKIN SCREENING
            </div>

            <h1 className="skin-heading text-3xl font-bold md:text-4xl">
              Skin Image Analysis
            </h1>

            <p className="skin-muted mt-3 max-w-2xl text-sm leading-7">
              Upload a clear image of the skin area you want to examine.
              SkinAI will process the image using its experimental
              machine-learning classification model.
            </p>
          </div>

          {/* Upload Section */}
          <div className="skin-card rounded-2xl p-5 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="skin-heading text-lg font-semibold">
                  Upload your image
                </h2>
                <p className="skin-muted mt-1 text-sm">
                  Select a clear skin image for screening.
                </p>
              </div>

              <ImageIcon className="skin-accent text-cyan-400" size={25} />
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
                    : "skin-dropzone"
                }`}
              >
                <div className="skin-accent-bg mb-5 rounded-2xl bg-cyan-400/10 p-5">
                  <Upload className="skin-accent text-cyan-400" size={32} />
                </div>

                <h3 className="skin-heading text-lg font-semibold">
                  Drop your image here
                </h3>

                <p className="skin-muted mt-2 text-sm">
                  or browse files from your device
                </p>

                <button
                  onClick={() => fileInput.current?.click()}
                  className="mt-6 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Browse Image
                </button>

                <p className="skin-subtle mt-5 text-xs">
                  JPG, JPEG or PNG · Maximum 5 MB
                </p>
              </div>
            ) : (
              <div className="skin-preview-card rounded-2xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="skin-heading flex items-center gap-2 text-sm font-medium">
                    <FileImage className="skin-accent text-cyan-400" size={19} />
                    Image Preview
                  </div>

                  <button
                    onClick={removeImage}
                    disabled={loading}
                    className="rounded-lg p-2 text-red-500 hover:bg-red-400/10 disabled:opacity-40"
                    aria-label="Remove image"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="skin-preview-image flex min-h-64 items-center justify-center overflow-hidden rounded-xl bg-black/30">
                  <img
                    src={preview}
                    alt="Selected skin image preview"
                    className="max-h-[420px] max-w-full object-contain"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="skin-heading break-all text-sm font-medium">
                      {file.name}
                    </p>
                    <p className="skin-subtle mt-1 text-xs">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                  <button
                    onClick={() => fileInput.current?.click()}
                    disabled={loading}
                    className="skin-accent rounded-lg border border-white/10 px-4 py-2 text-sm text-cyan-400 hover:bg-white/5 disabled:opacity-40"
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

            {/* Error Message */}
            {error && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
                <AlertCircle size={19} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Privacy Information */}
            <div className="skin-accent-bg mt-7 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              <div className="flex gap-3">
                <ShieldCheck
                  className="skin-accent shrink-0 text-cyan-400"
                  size={22}
                />

                <div>
                  <h4 className="skin-heading text-sm font-semibold">
                    Image Privacy
                  </h4>

                  <p className="skin-muted mt-1 text-xs leading-6">
                    Your image is sent to the local SkinAI ML service
                    for processing when you start analysis. This version
                    does not permanently save uploaded images.
                  </p>
                </div>
              </div>
            </div>

            {/* Analysis Button */}
            <button
              onClick={handleAnalysis}
              disabled={!file || loading}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Analyzing Image...
                </>
              ) : (
                <>
                  <ScanFace size={19} />
                  Analyze Skin Image
                </>
              )}
            </button>

            <p className="skin-subtle mt-3 text-center text-xs">
              Analysis is experimental and is not a medical diagnosis.
            </p>
          </div>

          {/* Prediction Results */}
          {result && (
            <div className="skin-card mt-7 rounded-2xl border border-cyan-400/20 p-5 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="skin-accent-bg rounded-xl bg-cyan-400/10 p-3">
                  <CheckCircle2 className="skin-accent text-cyan-400" size={25} />
                </div>

                <div>
                  <h2 className="skin-heading text-xl font-bold">
                    Analysis Results
                  </h2>
                  <p className="skin-muted mt-1 text-xs">
                    Experimental ML model output
                  </p>
                </div>
              </div>

              <div className="skin-accent-bg rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                <p className="skin-muted text-xs font-medium uppercase tracking-wider">
                  Predicted Class
                </p>

                <h3 className="skin-accent mt-2 text-2xl font-bold capitalize text-cyan-400">
                  {result.prediction.replaceAll("_", " ")}
                </h3>
              </div>

              <div className="mt-6">
                <div className="mb-4 flex items-center gap-2">
                  <Activity className="skin-accent text-cyan-400" size={19} />
                  <h3 className="skin-heading font-semibold">
                    Model Scores
                  </h3>
                </div>

                <div className="space-y-5">
                  {Object.entries(result.model_scores)
                    .sort((a, b) => b[1] - a[1])
                    .map(([disease, score]) => (
                      <div key={disease}>
                        <div className="mb-2 flex justify-between gap-3 text-sm">
                          <span className="skin-muted capitalize">
                            {disease.replaceAll("_", " ")}
                          </span>

                          <span className="skin-accent font-semibold text-cyan-400">
                            {Number(score).toFixed(2)}%
                          </span>
                        </div>

                        <div className="skin-progress-bg h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-cyan-400 transition-all duration-700"
                            style={{
                              width: `${Math.min(
                                Math.max(Number(score), 0),
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="skin-medical mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <h4 className="skin-medical-title text-sm font-semibold text-amber-300">
                  Important Medical Disclaimer
                </h4>

                <p className="skin-medical-text skin-muted mt-2 text-xs leading-6">
                  {result.disclaimer} Model scores are experimental and must not be
                  interpreted as medically reliable confidence values.
                  Consult a qualified dermatologist for medical concerns.
                </p>
              </div>

              <button
                onClick={handleNewAnalysis}
                className="skin-accent mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-cyan-400 hover:bg-white/5"
              >
                <RefreshCw size={17} />
                Start New Analysis
              </button>
            </div>
          )}

          {/* Medical Disclaimer */}
          <div className="skin-medical mt-6 rounded-xl border border-amber-500/10 bg-amber-500/5 p-5">
            <h3 className="skin-medical-title text-sm font-semibold text-amber-300">
              Medical Disclaimer
            </h3>

            <p className="skin-medical-text skin-muted mt-2 text-xs leading-6">
              SkinAI is intended for preliminary educational screening only.
              It cannot diagnose skin conditions or replace professional
              medical evaluation. Consult a qualified dermatologist for
              medical concerns.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
