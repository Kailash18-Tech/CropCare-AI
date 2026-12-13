export default function SoilResult({ result }) {
  if (!result) {
    return (
      <div className="soil-result empty">

        <div className="soil-result-icon">
          🌱
        </div>

        <div>
          <h3>Crop recommendations will appear here</h3>

          <p>
            Select a soil type and click "Get Crop Advice"
            to view suitable crops.
          </p>
        </div>

      </div>
    );
  }

  return (
    <div className="soil-result">

      {/* Result Header */}
      <div className="soil-result-header">

        <div>
          <span className="soil-result-label">
            Analysis Result
          </span>

          <h3>
            Suitable Crops
          </h3>
        </div>

        <div className="soil-result-icon">
          🌾
        </div>

      </div>


      {/* Soil Type */}
      <div className="soil-result-summary">

        <div className="soil-result-item">

          <span>
            Soil Type
          </span>

          <strong>
            {result.soilType}
          </strong>

        </div>

      </div>


      {/* Crop Recommendation */}
      <div className="soil-advice-section">

        <h4>
          🌱 Recommended Crops
        </h4>

        <div className="soil-crop-list">

          {result.suitableCrops &&
            result.suitableCrops.map((crop) => (

              <div
                key={crop}
                className="soil-crop-item"
              >
                🌱 {crop}
              </div>

            ))}

        </div>

      </div>

    </div>
  );
}