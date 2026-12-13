import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import "../../styles/officer/OfficerDashboard.css";

const OfficerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [mandiPrices, setMandiPrices] = useState(null);
  const [seedLabs, setSeedLabs] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [reports, setReports] = useState([]);
  const [farmerCount, setFarmerCount] = useState("N/A");
  const [loading, setLoading] = useState(true);

  const district = user?.district || "Tiruppur";

  useEffect(() => {
    if (!user) return;

    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [mandiRes, labsRes, alertsRes, reportsRes, farmersRes] = await Promise.allSettled([
          api.get('/mandi/prices/current?market=Avinashi Mandi'),
          api.get('/seed-labs/active'),
          api.get(`/diseases/alerts/district/${district}`),
          api.get(`/diseases/reports?district=${district}`),
          api.get('/farmers')
        ]);

        if (mandiRes.status === 'fulfilled') {
          setMandiPrices(mandiRes.value.data);
        } else {
          setMandiPrices({ error: true });
        }

        if (labsRes && labsRes.status === 'fulfilled') {
          setSeedLabs(labsRes.value.data || []);
        }

        if (alertsRes.status === 'fulfilled') {
          setAlerts(alertsRes.value.data || []);
        }

        if (reportsRes.status === 'fulfilled') {
          setReports(reportsRes.value.data || []);
        }

        if (farmersRes.status === 'fulfilled') {
          const allFarmers = farmersRes.value.data || [];
          setFarmerCount(allFarmers.length);
        }
      } catch (error) {
        console.error("Error fetching officer dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, district]);

  if (loading) {
    return <div className="officer-dashboard"><p style={{padding: '2rem'}}>Loading dashboard...</p></div>;
  }

  return (
    <div className="officer-dashboard">

      {/* =========================
          STATISTICS
      ========================= */}
      <div className="officer-stat-grid">

        {/* Total Labs Available */}
        <div className="officer-stat-card">
          <div className="officer-stat-top">
            <div className="officer-stat-icon officer-stat-warning">
              🧪
            </div>

            <span className="officer-stat-trend officer-trend-up">
              Active
            </span>
          </div>

          <div className="officer-stat-value">
            {seedLabs.length}
          </div>

          <div className="officer-stat-label">
            Total labs available
          </div>
        </div>


        {/* Active Disease Cases */}
        <div className="officer-stat-card">
          <div className="officer-stat-top">
            <div className="officer-stat-icon officer-stat-danger">
              🌾
            </div>

            <span className="officer-stat-trend officer-trend-down">
              In district
            </span>
          </div>

          <div className="officer-stat-value">
            {reports.filter(r => r.diseaseName && r.diseaseName !== "Healthy").length}
          </div>

          <div className="officer-stat-label">
            Active disease cases
          </div>
        </div>


        {/* Registered Farmers */}
        <div className="officer-stat-card">
          <div className="officer-stat-top">
            <div className="officer-stat-icon officer-stat-success">
              👨‍🌾
            </div>

            <span className="officer-stat-trend officer-trend-up">
              -
            </span>
          </div>

          <div className="officer-stat-value">
            {farmerCount}
          </div>

          <div className="officer-stat-label">
            Registered farmers
          </div>
        </div>


        {/* Recent Disease Scans */}
        <div className="officer-stat-card">
          <div className="officer-stat-top">
            <div className="officer-stat-icon officer-stat-info">
              🔍
            </div>

            <span className="officer-stat-trend officer-trend-up">
              In district
            </span>
          </div>

          <div className="officer-stat-value">
            {reports.filter(r => {
              if (!r.detectedAt) return false;
              const date = new Date(r.detectedAt);
              const now = new Date();
              return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
            }).length}
          </div>

          <div className="officer-stat-label">
            Disease scans this month
          </div>
        </div>

      </div>


      {/* =========================
          MAIN DASHBOARD GRID
      ========================= */}
      <div className="officer-dashboard-grid">

        {/* =========================
            LEFT COLUMN
        ========================= */}
        <div className="officer-dashboard-left">

          {/* =========================
              DISEASE HOTSPOT MAP
          ========================= */}
          <div className="officer-panel">

            <div className="officer-panel-header">
              <h3>
                Disease hotspot map — Tiruppur district
              </h3>

              <button
                type="button"
                className="officer-panel-link"
                onClick={() =>
                  navigate("/officer/diseasereports")
                }
              >
                Open full map
              </button>
            </div>

            <div className="officer-map-card">

              {alerts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '5rem', color: '#666' }}>No active disease alerts in {district}.</div>
              ) : (
                alerts.map((alert, idx) => {
                  const tops = ["40px", "110px", "70px", "160px", "190px"];
                  const lefts = ["80px", "180px", "280px", "340px", "120px"];
                  return (
                    <div
                      key={alert.id || idx}
                      className={`officer-map-pin officer-pin-${alert.severity === 'HIGH' ? 'danger' : 'warning'}`}
                      style={{
                        top: tops[idx % tops.length],
                        left: lefts[idx % lefts.length],
                      }}
                      title={alert.disease}
                    />
                  );
                })
              )}

              <div className="officer-map-legend">

                <div className="officer-legend-item">
                  <span className="officer-legend-dot officer-legend-danger" />
                  High severity
                </div>

                <div className="officer-legend-item">
                  <span className="officer-legend-dot officer-legend-warning" />
                  Moderate
                </div>

                <div className="officer-legend-item">
                  <span className="officer-legend-dot officer-legend-success" />
                  Low / resolved
                </div>

              </div>

            </div>

          </div>


          {/* =========================
              RECENT SCANS
          ========================= */}
          <div className="officer-panel">

            <div className="officer-panel-header">

              <h3>
                Recent scans — Tiruppur district
              </h3>

              {/* VIEW ALL SCANS */}
              <button
                type="button"
                className="officer-panel-link"
                onClick={() =>
                  navigate("/officer/diseasereports")
                }
              >
                View all scans
              </button>

            </div>


            <div className="officer-table-wrapper">

              <table className="officer-table">

                <thead>
                  <tr>
                    <th>Farmer</th>
                    <th>Village</th>
                    <th>Crop</th>
                    <th>Result</th>
                    <th>Scanned</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                        No recent scans found for {district}.
                      </td>
                    </tr>
                  ) : (
                    reports.slice(0, 4).map((report, idx) => (
                      <tr key={report.id || idx}>
                        <td>
                          <div className="officer-name-cell">
                            <div className="officer-avatar-small">
                              {(report.farmerName || "U")[0]}
                            </div>
                            {report.farmerName || "Unknown"}
                          </div>
                        </td>
                        <td>{report.district || district}</td>
                        <td>{report.cropName || report.crop || "Unknown"}</td>
                        <td>
                          <span className={`officer-status-badge officer-status-${report.diseaseName && report.diseaseName !== "Healthy" ? 'danger' : 'success'}`}>
                            {report.diseaseName || report.disease || "Healthy"}
                          </span>
                        </td>
                        <td>{report.detectedAt ? new Date(report.detectedAt).toLocaleDateString() : (report.createdAt ? new Date(report.createdAt).toLocaleDateString() : "Recently")}</td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>

            </div>

          </div>

        </div>


        {/* =========================
            RIGHT COLUMN
        ========================= */}
        <div className="officer-dashboard-right">


          {/* =========================
              MANDI INFORMATION
          ========================= */}
          <div
            className="officer-panel officer-mandi-card"
            onClick={() =>
              navigate("/officer/mandi")
            }
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {

              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                navigate("/officer/mandi");
              }

            }}
          >

            <div className="officer-panel-header">

              <h3>
                Mandi information
              </h3>

              <button
                type="button"
                className="officer-panel-link"
                onClick={(event) => {

                  event.stopPropagation();

                  navigate("/officer/mandi");

                }}
              >
                View mandi
              </button>

            </div>


            <div className="officer-mandi-content">
              {mandiPrices && mandiPrices.error ? (
                <div style={{ padding: '1rem', color: '#666', textAlign: 'center' }}>
                  Market data unavailable for Avinashi.
                </div>
              ) : (
                <>
                  <div className="officer-mandi-main">
                    <div className="officer-mandi-icon">📈</div>
                    <div>
                      <strong>Avinashi Mandi</strong>
                      <span>Tiruppur district</span>
                    </div>
                  </div>

                  {mandiPrices && mandiPrices.length > 0 && (
                    <div className="officer-mandi-price">
                      <span>{mandiPrices[0].crop}</span>
                      <strong>₹{mandiPrices[0].price}</strong>
                    </div>
                  )}
                </>
              )}
            </div>


            <div className="officer-mandi-summary">

              <div>

                <span>
                  Active markets
                </span>

                <strong>
                  8
                </strong>

              </div>


              <div>

                <span>
                  Today's arrivals
                </span>

                <strong>
                  2,840 Q
                </strong>

              </div>

            </div>

          </div>


          {/* =========================
              QUICK ACTIONS
          ========================= */}
          <div className="officer-panel">

            <div className="officer-panel-header">

              <h3>
                Quick actions
              </h3>

            </div>


            {/* SEND ALERT */}

            <button
              type="button"
              className="officer-quick-action"
              onClick={() =>
                navigate("/officer/sendalert")
              }
            >

              <div className="officer-quick-icon officer-quick-primary">
                📢
              </div>

              <span>
                Send district broadcast alert
              </span>

            </button>


            {/* VIEW SCHEMES */}

            <button
              type="button"
              className="officer-quick-action"
              onClick={() =>
                navigate("/officer/schemes")
              }
            >

              <div className="officer-quick-icon officer-quick-info">
                📋
              </div>

              <span>
                View all schemes
              </span>

            </button>

          </div>


          {/* =========================
              REPORTS
          ========================= */}
          <div className="officer-panel officer-reports-card">

            <div className="officer-panel-header">

              <div>
                <h3>
                  Reports
                </h3>

                <p className="officer-panel-description">
                  Review district reports and analytics.
                </p>
              </div>

            </div>

            <button
              type="button"
              className="officer-panel-link"
              onClick={() =>
                navigate("/officer/reports")
              }
            >
              View all reports
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OfficerDashboard;