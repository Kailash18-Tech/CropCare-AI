import { useState } from "react";
import api from "../../api/axiosConfig";

import SoilForm from "../../components/farmer/soil/SoilForm";
import SoilResult from "../../components/farmer/soil/SoilResult";
import SoilHistory from "../../components/farmer/soil/SoilHistory";

import "../../styles/farmer/SoilAdvice.css";

export default function SoilAdvice() {

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSoilSubmit = async (soilType) => {

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const response = await api.get(
        `/soil/crops/${soilType}`
      );

      setResult(response.data);

    } catch (error) {

      console.error("Error fetching crop recommendations:", error);

      setError(
        "Unable to get crop recommendations. Please try again."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="soil-advice-page">

      {/* Page Header */}

      <div className="soil-advice-header">

        <div>

          <span className="soil-advice-eyebrow">
            Soil & Crop Advice
          </span>

          <h2>
            Get suitable crops for your soil
          </h2>

          <p>
            Select your soil type to view suitable crops.
          </p>

        </div>

      </div>


      {/* Form + Result */}

      <div className="soil-advice-grid">

        {/* Soil Form */}

        <div className="soil-advice-card">

          <SoilForm
            onSubmit={handleSoilSubmit}
          />

        </div>


        {/* Result */}

        <div className="soil-advice-card">

          {loading ? (

            <div className="soil-result empty">

              <div className="soil-result-icon">
                ⏳
              </div>

              <div>

                <h3>
                  Getting crop recommendations...
                </h3>

                <p>
                  Please wait.
                </p>

              </div>

            </div>

          ) : error ? (

            <div className="soil-result empty">

              <div className="soil-result-icon">
                ⚠️
              </div>

              <div>

                <h3>
                  Unable to get recommendations
                </h3>

                <p>
                  {error}
                </p>

              </div>

            </div>

          ) : (

            <SoilResult
              result={result}
            />

          )}

        </div>

      </div>


      {/* History

      <div className="soil-history-card">

        <SoilHistory />

      </div> */}

    </div>

  );
}