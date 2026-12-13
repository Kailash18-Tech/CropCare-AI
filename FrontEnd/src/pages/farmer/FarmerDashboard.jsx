import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import "../../styles/farmer/FarmerDashboard.css";

const quickActions = [
  {
    icon: "📷",
    title: "Scan a crop",
    path: "/farmer/disease",
    type: "primary",
  },
  {
    icon: "🧮",
    title: "Soil & crop advice",
    path: "/farmer/soil",
    type: "secondary",
  },
  {
    icon: "🧪",
    title: "Find a seed lab",
    path: "/farmer/seedlabs",
    type: "tertiary",
  },
];

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [mandiPrices, setMandiPrices] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [landsCount, setLandsCount] = useState(null);
  const [farmerProfile, setFarmerProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !user.id) return;

    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        let actualDistrict = null;
        let actualFarmerId = null;

        try {
          const fRes = await api.get(`/farmers/user/${user.id}`);
          actualDistrict = fRes.data.district;
          actualFarmerId = fRes.data.farmerId;
          setFarmerProfile(fRes.data);
        } catch (err) {
          console.warn("Farmer profile not found yet.");
        }

        const fetchMandiData = async () => {
          if (!actualDistrict) throw new Error("No district");
          const marketsRes = await api.get('/mandi/markets');

          // Case-insensitive lookup for district
          const normalizedDistrict = actualDistrict.toLowerCase();
          const locationKey = Object.keys(marketsRes.data).find(k => k.toLowerCase() === normalizedDistrict);

          const districtMarkets = locationKey ? marketsRes.data[locationKey] : null;

          if (districtMarkets && districtMarkets.length > 0) {
            const marketName = districtMarkets[0];
            const pricesRes = await api.get(`/mandi/prices/current?market=${encodeURIComponent(marketName)}`);
            return { data: pricesRes.data, marketName };
          }
          throw new Error("No market found");
        };

        const fetchLandsCount = async () => {
          if (!actualFarmerId) return 0;
          try {
            const lRes = await api.get(`/farmers/${actualFarmerId}/lands`);
            return lRes.data.length;
          } catch (e) {
            return 0;
          }
        };

        const promises = [
          actualFarmerId ? api.get(`/diseases/reports/farmer/${actualFarmerId}`) : Promise.resolve({ data: [] }),
          api.get('/schemes/active'),
          api.get('/notifications/farmer'),
          fetchMandiData(),
          fetchLandsCount()
        ];

        if (actualDistrict) {
          promises.push(api.get(`/weather?location=${encodeURIComponent(actualDistrict)}`));
        } else {
          promises.push(Promise.resolve(null));
        }

        const [reportsRes, schemesRes, notifRes, mandiRes, landsRes, weatherRes] = await Promise.allSettled(promises);

        if (reportsRes.status === 'fulfilled') {
          setReports(reportsRes.value.data);
        }
        if (schemesRes.status === 'fulfilled') {
          setSchemes(schemesRes.value.data);
        }
        if (notifRes.status === 'fulfilled') {
          setNotifications(notifRes.value.data);
        }
        if (mandiRes.status === 'fulfilled') {
          // fetchMandiData returns { data, marketName } directly (not nested in .data like axios)
          setMandiPrices(mandiRes.value);
        } else {
          setMandiPrices({ error: true });
        }
        if (landsRes.status === 'fulfilled') {
          setLandsCount(landsRes.value);
        }
        if (weatherRes.status === 'fulfilled' && weatherRes.value) {
          setWeatherData(weatherRes.value.data);
        } else if (weatherRes.status === 'rejected') {
          setWeatherData({ error: true });
        }
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const dynamicStats = [
    {
      icon: "🌾",
      value: landsCount !== null ? landsCount.toString() : "N/A",
      label: "Registered fields",
      trend: "-",
      type: "success",
    },
    {
      icon: "🩺",
      value: reports.length.toString(),
      label: "Total scans done",
      trend: "Recent scans",
      type: "success",
    },
    {
      icon: "🍅",
      value: mandiPrices && !mandiPrices.error && mandiPrices.data?.length > 0
        ? `₹${mandiPrices.data[0].price}`
        : "N/A",
      label: "Tomato price /qtl",
      trend: mandiPrices && mandiPrices.error ? "Unavailable" : mandiPrices?.marketName,
      type: mandiPrices && mandiPrices.error ? "danger" : "warning",
    },
    {
      icon: weatherData && !weatherData.error ? (weatherData.current?.icon || "⛅") : "☁️",
      value: !farmerProfile?.district
        ? "N/A"
        : weatherData && !weatherData.error && weatherData.current
          ? `${weatherData.current.temperature}°C`
          : "N/A",
      label: !farmerProfile?.district
        ? "Location unavailable"
        : weatherData && !weatherData.error && weatherData.current
          ? `${weatherData.current.condition} • 💧 ${weatherData.current.humidity}%`
          : "Weather unavailable",
      trend: weatherData && !weatherData.error ? weatherData.location : (farmerProfile?.district || "Unavailable"),
      type: weatherData && !weatherData.error ? "success" : "danger",
    },
  ];

  if (loading) {
    return <div className="farmer-dashboard"><p style={{padding: '2rem'}}>Loading dashboard...</p></div>;
  }

  return (
    <div className="farmer-dashboard">

      {/* =========================
          STATISTICS
      ========================= */}
      <div className="farmer-stat-grid">
        {dynamicStats.map((stat) => (
          <div className="farmer-stat-card" key={stat.label}>

            <div className="farmer-stat-top">
              <div className={`farmer-stat-icon ${stat.type}`}>
                {stat.icon}
              </div>

              <span className={`farmer-stat-trend ${stat.type}`}>
                {stat.trend}
              </span>
            </div>

            <div className="farmer-stat-value">
              {stat.value}
            </div>

            <div className="farmer-stat-label">
              {stat.label}
            </div>

          </div>
        ))}
      </div>

      {/* =========================
          QUICK ACTIONS
      ========================= */}
      <div className="farmer-quick-actions">

        {quickActions.map((action) => (
          <Link
            to={action.path}
            className="farmer-quick-card"
            key={action.title}
          >
            <div className={`farmer-quick-icon ${action.type}`}>
              {action.icon}
            </div>

            <span>{action.title}</span>
          </Link>
        ))}

      </div>

      {/* =========================
          MAIN DASHBOARD GRID
      ========================= */}
      <div className="farmer-dashboard-grid">

        {/* LEFT COLUMN */}
        <div className="farmer-dashboard-left">

          {/* Recent Diagnosis */}
          <div className="farmer-card">

            <div className="farmer-card-header">
              <h3>Recent diagnosis</h3>

              <Link to="/farmer/reports">
                View all reports
              </Link>
            </div>

            <div className="farmer-table-wrapper">

              <table className="farmer-table">

                <thead>
                  <tr>
                    <th>Crop</th>
                    <th>Field</th>
                    <th>Result</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '1rem' }}>No recent scans found.</td>
                    </tr>
                  ) : (
                    reports.slice(0, 3).map((item) => (
                      <tr key={item.id}>
                        <td>{item.cropName}</td>
                        <td>{item.district || "N/A"}</td>
                        <td>{item.diseaseName || "Pending"}</td>
                        <td>
                          <span
                            className={`farmer-status ${item.status === 'REVIEWED' ? 'success' : 'pending'}`}
                          >
                            {item.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>

            </div>

          </div>

          Mandi Price
          <div className="farmer-card">

            <div className="farmer-card-header">
              <h3>Mandi price trend — Tomato</h3>

              <Link to="/farmer/mandi">
                See all crops
              </Link>
            </div>

            <div className="farmer-chart">
              {mandiPrices && mandiPrices.error ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                  Market data unavailable for {farmerProfile?.district || "your location"}.
                </div>
              ) : (
                <svg
                  viewBox="0 0 560 160"
                  preserveAspectRatio="none"
                >
                  <polygon
                    points="
                      10,110
                      90,100
                      170,90
                      250,95
                      330,65
                      410,55
                      490,35
                      550,40
                      550,160
                      10,160
                    "
                    className="chart-area"
                  />

                  <polyline
                    points="
                      10,110
                      90,100
                      170,90
                      250,95
                      330,65
                      410,55
                      490,35
                      550,40
                    "
                    className="chart-line"
                  />
                </svg>
              )}
            </div>

            <div className="farmer-chart-label">
              Last 7 days
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="farmer-dashboard-right">

          {/* Government Schemes */}
          <div className="farmer-card">

            <div className="farmer-card-header">
              <h3>Government schemes</h3>

              <Link to="/farmer/schemes">
                View all
              </Link>
            </div>

            <div className="farmer-list">

              {schemes.length === 0 ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
                  No active schemes available.
                </div>
              ) : (
                schemes.slice(0, 3).map((scheme) => (
                  <Link
                    to="/farmer/schemes"
                    className="farmer-list-item"
                    key={scheme.schemeId || scheme.id || scheme.name}
                  >

                    <div className={`farmer-list-icon ${scheme.category === 'Financial Support' ? 'primary' : 'tertiary'}`}>
                      {scheme.icon || "🌱"}
                    </div>

                    <div>
                      <strong>{scheme.name || scheme.title}</strong>
                      <span>{scheme.benefit || scheme.deadline || "Available now"}</span>
                    </div>

                  </Link>
                ))
              )}

            </div>

          </div>

          {/* Notifications */}
          <div className="farmer-card">

            <div className="farmer-card-header">
              <h3>Notifications</h3>
            </div>

            <div className="farmer-list">

              {notifications.length === 0 ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
                  No new notifications.
                </div>
              ) : (
                notifications.slice(0, 3).map((notif, idx) => (
                  <div className="farmer-list-item" key={notif.id || idx}>
                    <div className={`farmer-list-icon ${notif.type === 'ALERT' ? 'danger' : 'tertiary'}`}>
                      {notif.type === 'ALERT' ? '⚠️' : 'ℹ️'}
                    </div>

                    <div>
                      <strong>{notif.title}</strong>
                      <span>{notif.message}</span>
                    </div>
                  </div>
                ))
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
