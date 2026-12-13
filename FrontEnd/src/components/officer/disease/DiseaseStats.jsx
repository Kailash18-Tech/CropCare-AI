export default function DiseaseStats({ diseaseCases = [], totalReports = 0 }) {
  const totalScans = totalReports;
  const activeCases = diseaseCases.filter(c => c.disease && c.disease !== "Healthy").length;

  // Calculate most detected disease
  const diseaseCounts = {};
  diseaseCases.forEach(c => {
    if (c.disease && c.disease !== "Healthy") {
      diseaseCounts[c.disease] = (diseaseCounts[c.disease] || 0) + 1;
    }
  });
  let mostDetected = "N/A";
  let maxCount = 0;
  for (const [disease, count] of Object.entries(diseaseCounts)) {
    if (count > maxCount) {
      maxCount = count;
      mostDetected = disease;
    }
  }

  // Calculate unique hotspot areas
  const uniqueAreas = new Set(diseaseCases.map(c => c.village).filter(Boolean));
  const hotspotCount = uniqueAreas.size;

  const diseaseStats = [
    {
      icon: "🔍",
      title: "Total Scans",
      value: totalScans.toString(),
      description: "Disease scans recorded",
    },
    {
      icon: "⚠️",
      title: "Active Cases",
      value: activeCases.toString(),
      description: "Cases under monitoring",
    },
    {
      icon: "🌿",
      title: "Most Detected Disease",
      value: mostDetected,
      description: "Most frequently detected",
    },
    {
      icon: "📍",
      title: "Hotspot Areas",
      value: hotspotCount.toString(),
      description: "Areas requiring attention",
    },
  ];

  return (
    <div className="disease-stats-grid">
      {diseaseStats.map((stat) => (
        <div
          className="disease-stat-card"
          key={stat.title}
        >
          <div className="disease-stat-icon">
            {stat.icon}
          </div>

          <div className="disease-stat-content">
            <p className="disease-stat-title">
              {stat.title}
            </p>

            <h3 className="disease-stat-value">
              {stat.value}
            </h3>

            <p className="disease-stat-description">
              {stat.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}