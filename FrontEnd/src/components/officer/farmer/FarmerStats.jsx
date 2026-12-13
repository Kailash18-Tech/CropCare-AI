export default function FarmerStats({ farmers, reports }) {
  const totalFarmers = farmers ? farmers.length : 0;
  const activeFarmers = farmers ? farmers.filter(f => f.status === 'Active' || f.status === 'ACTIVE').length : 0;

  const recentScans = reports ? reports.filter(r => {
    if (!r.createdAt) return false;
    const reportDate = new Date(r.createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return reportDate >= sevenDaysAgo;
  }).length : 0;

  const farmerStats = [
    {
      icon: "👨‍🌾",
      title: "Total Farmers",
      value: farmers ? totalFarmers : "N/A",
      description: "Registered in district",
    },
    {
      icon: "✓",
      title: "Active Farmers",
      value: farmers ? activeFarmers : "N/A",
      description: "Active status",
    },
    {
      icon: "🔍",
      title: "Scans – Last 7 Days",
      value: recentScans,
      description: "Crop scans performed",
    },
    {
      icon: "⚠️",
      title: "At Risk",
      value: "N/A", // Backend does not provide an aggregated farmer risk profile API
      description: "Require attention",
    },
  ];

  return (
    <div className="farmer-stats-grid">
      {farmerStats.map((stat) => (
        <div className="farmer-stat-card" key={stat.title}>
          <div className="farmer-stat-icon">
            {stat.icon}
          </div>
          <div className="farmer-stat-content">
            <p className="farmer-stat-title">
              {stat.title}
            </p>
            <h3 className="farmer-stat-value">
              {stat.value}
            </h3>
            <p className="farmer-stat-description">
              {stat.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}