import { useState } from "react";
import api from "../../../api/axiosConfig";

export default function DiseaseUpload({ onScanComplete }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [fileToUpload, setFileToUpload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setFileToUpload(file);
      setError("");
    }
  };

  const handleScan = async () => {
    if (!fileToUpload) return;
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("image", fileToUpload);

    try {
      // API Gateway injects X-User-Id, so we don't send farmerId in frontend
      const response = await api.post("/diseases/detect", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (onScanComplete) {
        onScanComplete(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to scan image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="disease-upload-card">

      <div className="disease-section-header">
        <div>
          <h2>Scan your crop</h2>
          <p>
            Upload a clear image of the affected crop leaf.
          </p>
        </div>
      </div>

      <label className="disease-upload-area">
        {selectedImage ? (
          <img
            src={selectedImage}
            alt="Selected crop"
            className="disease-image-preview"
          />
        ) : (
          <>
            <div className="disease-upload-icon">📷</div>
            <h3>Upload crop image</h3>
            <p>Click to browse or drag and drop an image here</p>
            <span>JPG, JPEG or PNG</span>
          </>
        )}
        <input
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handleImageChange}
          hidden
        />
      </label>

      {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}

      <button
        type="button"
        className="disease-scan-btn"
        disabled={!selectedImage || loading}
        onClick={handleScan}
      >
        {loading ? "Scanning..." : "🔍 Scan Crop"}
      </button>

    </div>
  );
}