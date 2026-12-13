
import React from "react";

const features = [
  {
    icon: "🩺",
    title: "Disease Detection",
    description: "AI-powered crop disease identification",
  },
  {
    icon: "🌾",
    title: "Soil Advice",
    description: "Crop and soil recommendations",
  },
  {
    icon: "☁️",
    title: "Weather",
    description: "Weather information and alerts",
  },
  {
    icon: "📈",
    title: "Mandi Prices",
    description: "Market price information",
  },
  {
    icon: "🧪",
    title: "Seed Labs",
    description: "Seed laboratory information",
  },
  {
    icon: "📋",
    title: "Government Schemes",
    description: "Government agricultural schemes",
  }
];

export default function AdminFeatureOverview() {
  return (
    <section className="admin-dashboard-section">
      <div className="admin-section-header">
        <div>
          <h2>CropCare AI Features</h2>
          <p>
            Overview of major platform capabilities
          </p>
        </div>
      </div>

      <div className="admin-feature-grid">
        {features.map((feature) => (
          <div
            className="admin-feature-card"
            key={feature.title}
            style={{ paddingBottom: '1.5rem' }}
          >
            <div className="admin-feature-card-top">
              <div className="admin-feature-icon">
                {feature.icon}
              </div>

              <div className="admin-feature-info">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
