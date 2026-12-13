import { useState, useEffect } from "react";
import api from "../../../api/axiosConfig";

const initialSoilData = [
  {
    id: "black",
    soil: "Black Soil",
    icon: "🌱",
    description:
      "Moisture-retentive soil that is suitable for crops requiring longer moisture availability.",
    crops: [],
  },
  {
    id: "red",
    soil: "Red Soil",
    icon: "🌿",
    description:
      "Well-drained soil commonly suitable for crops adapted to moderate fertility.",
    crops: [],
  },
  {
    id: "loamy",
    soil: "Loamy Soil",
    icon: "🌾",
    description:
      "Balanced soil with good drainage, aeration, and nutrient availability.",
    crops: [],
  },
  {
    id: "sandy",
    soil: "Sandy Soil",
    icon: "🏜️",
    description:
      "Light and well-drained soil suitable for crops that require good drainage.",
    crops: [],
  },
  {
    id: "clay",
    soil: "Clay Soil",
    icon: "🌱",
    description:
      "Fine-textured soil with high water retention and moisture-holding capacity.",
    crops: [],
  },
];

export default function SoilRecommendationCard() {
  const [soilRecommendations, setSoilRecommendations] = useState(initialSoilData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        setLoading(true);
        const requests = initialSoilData.map(soil => api.get(`/soil/crops/${soil.id}`));
        const results = await Promise.allSettled(requests);

        const updatedData = initialSoilData.map((soil, index) => {
          const res = results[index];
          let fetchedCrops = [];
          if (res.status === "fulfilled" && res.value.data && res.value.data.suitableCrops) {
            fetchedCrops = res.value.data.suitableCrops;
          }
          return {
            ...soil,
            crops: fetchedCrops,
            error: res.status === "rejected"
          };
        });

        setSoilRecommendations(updatedData);
      } catch (err) {
        console.error("Error fetching soil recommendations", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCrops();
  }, []);

  return (
    <section className="soil-recommendations">

      <div className="soil-recommendations-header">
        <div>
          <h2>Recommended Crops by Soil Type</h2>

          <p>
            View crops recommended for different soil conditions.
          </p>
        </div>
      </div>

      <div className="soil-recommendation-grid">

        {soilRecommendations.map((item) => (
          <div
            className="soil-recommendation-card"
            key={item.id}
          >

            {/* Card Header */}
            <div className="soil-recommendation-card-header">

              <div className="soil-recommendation-icon">
                {item.icon}
              </div>

              <div>
                <h3>{item.soil}</h3>

                <span>
                  Recommended soil type
                </span>
              </div>

            </div>

            {/* Description */}
            <p className="soil-recommendation-description">
              {item.description}
            </p>

            {/* Crops */}
            <div className="soil-recommended-crops">

              <h4>Recommended Crops</h4>

              {loading ? (
                <div className="soil-crop-list">
                  <span className="soil-crop-tag loading">Loading...</span>
                </div>
              ) : item.error ? (
                <div className="soil-crop-list">
                  <span className="soil-crop-tag error">⚠️ Data unavailable</span>
                </div>
              ) : item.crops.length === 0 ? (
                <div className="soil-crop-list">
                  <span className="soil-crop-tag">No recommendations</span>
                </div>
              ) : (
                <div className="soil-crop-list">
                  {item.crops.map((crop) => (
                    <span
                      className="soil-crop-tag"
                      key={crop}
                    >
                      🌱 {crop}
                    </span>
                  ))}
                </div>
              )}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}