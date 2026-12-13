import { useState } from "react";

export default function SoilForm({ onSubmit }) {
  const [soilType, setSoilType] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!soilType) {
      return;
    }

    onSubmit(soilType);
  };

  return (
    <div className="soil-form">
      <div className="soil-section-header">
        <div>
          <h2>Soil & Crop Information</h2>

          <p>
            Select your soil type to get suitable crop recommendations.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="soil-form-group">

          <label htmlFor="soilType">
            Soil Type
          </label>

          <select
            id="soilType"
            value={soilType}
            onChange={(event) => setSoilType(event.target.value)}
          >
            <option value="">
              Select soil type
            </option>

            <option value="loamy">
              Loamy
            </option>

            <option value="clay">
              Clay
            </option>

            <option value="sandy">
              Sandy
            </option>

            <option value="red">
              Red Soil
            </option>

            <option value="black">
              Black Soil
            </option>
          </select>

        </div>

        <button
          type="submit"
          className="soil-advice-btn"
          disabled={!soilType}
        >
          🌱 Get Crop Advice
        </button>

      </form>
    </div>
  );
}