export default function DiseaseResult({ result }) {
  if (!result) return null;

  return (
    <div className="disease-result-card">

      <div className="disease-section-header">
        <div>
          <h2>Detection result</h2>
          <p>
            Result from your latest crop scan.
          </p>
        </div>

        <span className="disease-result-status">
          Reviewed
        </span>
      </div>

      <div className="disease-result-content">

        <div className="disease-result-image">
          🌿
        </div>

        <div className="disease-result-info">

          <div className="disease-result-item">
            <span>Crop</span>
            <strong>{result.cropName || "Unknown"}</strong>
          </div>

          <div className="disease-result-item">
            <span>Detected disease</span>
            <strong>{result.diseaseName || "Unknown"}</strong>
          </div>

          <div className="disease-result-item">
            <span>Confidence</span>
            <strong>{result.confidence ? `${result.confidence}%` : "N/A"}</strong>
          </div>

          <div className="disease-result-item">
            <span>Severity</span>
            <strong className="disease-severity">
              {result.severity || "Unknown"}
            </strong>
          </div>

        </div>

      </div>

      <div className="disease-recommendation">

        <h3>Recommended action</h3>

        <p>
          {result.recommendations ||
           "Monitor the crop regularly for further spread."}
        </p>

      </div>

    </div>
  );
}