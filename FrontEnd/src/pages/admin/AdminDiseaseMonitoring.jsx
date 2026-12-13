import { useState, useEffect } from "react";

import DiseaseSearch from "../../components/officer/disease/DiseaseSearch";
import Loader from "../../components/common/Loader";
import api from "../../api/axiosConfig";

import "../../styles/admin/DiseaseMonitoring.css";

/**
 * Admin Disease Monitoring
 *
 * Data Sources (real backend APIs):
 *   1. GET /api/diseases/alerts   → Active disease alerts (district-level warnings)
 *   2. GET /api/diseases/reports  → All CNN scan reports (when model is connected)
 *
 * CNN Integration Path (future):
 *   Farmer → Upload Image → POST /api/diseases/detect → CNN Model
 *   → DiseaseReport saved → appears in GET /api/diseases/reports
 *   → Stats computed by Admin frontend from real report data
 *
 * IMPORTANT:
 *   - NO mock data is used here.
 *   - Stats are derived from real API data only.
 *   - If no data is returned, "N/A" or empty state is shown.
 *   - This page is CNN-ready but no CNN is implemented yet.
 */
export default function AdminDiseaseMonitoring() {
  // ─── Disease Alerts (active warnings) ──────────────────────────────────────
  const [alerts, setAlerts] = useState([]);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [alertsError, setAlertsError] = useState(null);

  // ─── CNN Scan Reports (real detections when model is connected) ─────────────
  const [scanReports, setScanReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [reportsError, setReportsError] = useState(null);

  // ─── Filter state (applied to both views) ──────────────────────────────────
  const [searchTerm, setSearchTerm] = useState("");
  const [diseaseFilter, setDiseaseFilter] = useState("All");
  const [villageFilter, setVillageFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  useEffect(() => {
    fetchAlerts();
    fetchScanReports();
  }, []);

  // ─── Fetch active disease alerts ────────────────────────────────────────────
  const fetchAlerts = async () => {
    setAlertsLoading(true);
    setAlertsError(null);
    try {
      const response = await api.get("/diseases/alerts");
      setAlerts(response.data || []);
    } catch (err) {
      console.error("Failed to load disease alerts:", err);
      setAlertsError("Unable to load disease alerts. Please try again later.");
    } finally {
      setAlertsLoading(false);
    }
  };

  // ─── Fetch all CNN scan reports (empty until CNN is connected) ───────────────
  const fetchScanReports = async () => {
    setReportsLoading(true);
    setReportsError(null);
    try {
      const response = await api.get("/diseases/reports");
      setScanReports(response.data || []);
    } catch (err) {
      console.error("Failed to load disease reports:", err);
      setReportsError("Unable to load disease scan reports. Please try again later.");
    } finally {
      setReportsLoading(false);
    }
  };

  // ─── Derive stats from real alert data ─────────────────────────────────────
  // NOTE: These stats will become richer when CNN reports arrive.
  //       Total Scans, Healthy/Diseased will come from scanReports then.
  const totalScans = scanReports.length > 0 ? scanReports.length : null;

  const diseasedCount = scanReports.filter(
    (r) => r.diseaseName && r.diseaseName.toLowerCase() !== "healthy"
  ).length;
  const healthyCount = scanReports.filter(
    (r) => r.diseaseName && r.diseaseName.toLowerCase() === "healthy"
  ).length;

  // Most detected disease from real scan reports
  const diseaseCounts = {};
  scanReports.forEach((r) => {
    if (r.diseaseName) {
      diseaseCounts[r.diseaseName] = (diseaseCounts[r.diseaseName] || 0) + 1;
    }
  });
  let mostDetectedDisease = null;
  let maxCount = 0;
  for (const [disease, count] of Object.entries(diseaseCounts)) {
    if (count > maxCount) {
      maxCount = count;
      mostDetectedDisease = disease;
    }
  }

  // Unique hotspot districts from real alert data
  const hotspotDistricts = new Set(alerts.map((a) => a.district).filter(Boolean));

  // ─── Map alerts to the shared case shape ────────────────────────────────────
  // "farmer" is labeled as "System Alert" since alerts are system-generated,
  // not tied to a specific farmer scan. This will change when CNN is active.
  const alertCases = alerts.map((alert) => ({
    id: alert.id,
    farmer: "System Alert",
    crop: alert.cropName || "Unknown",
    disease: alert.diseaseName || "Unknown",
    village: alert.district || "Unknown",
    severity: alert.severity
      ? alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1).toLowerCase()
      : "Medium",
    date: alert.createdAt
      ? new Date(alert.createdAt).toLocaleDateString()
      : "N/A",
    // Future CNN fields (not yet available from alerts):
    confidence: null,
    farmerId: null,
    prediction: null,
  }));

  // ─── Apply filters to alert cases ──────────────────────────────────────────
  const filteredAlerts = alertCases.filter((item) => {
    const search = searchTerm.toLowerCase().trim();
    const matchesSearch =
      item.farmer.toLowerCase().includes(search) ||
      item.crop.toLowerCase().includes(search) ||
      item.disease.toLowerCase().includes(search) ||
      item.village.toLowerCase().includes(search);

    const matchesDisease =
      diseaseFilter === "All" || item.disease === diseaseFilter;

    const matchesVillage =
      villageFilter === "All" || item.village === villageFilter;

    const matchesSeverity =
      severityFilter === "All" || item.severity === severityFilter;

    return matchesSearch && matchesDisease && matchesVillage && matchesSeverity;
  });

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="disease-monitoring">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────── */}
      <div className="disease-monitoring-header">
        <div>
          <h1>Disease Monitoring</h1>
          <p>
            Monitor crop disease alerts and CNN scan reports across all districts.
          </p>
        </div>
      </div>

      {/* ── OVERVIEW STATS ──────────────────────────────────────────────── */}
      {/*
        Stats are derived from real backend data only.
        - Total Scans, Diseased, Healthy: come from GET /api/diseases/reports (CNN reports)
        - Hotspot Areas: come from GET /api/diseases/alerts
        When no scan reports exist yet (CNN not connected), scan-based stats show N/A.
      */}
      <div className="disease-stats-grid">

        {/* Total Scans */}
        <div className="disease-stat-card">
          <div className="disease-stat-icon">🔍</div>
          <div className="disease-stat-content">
            <p className="disease-stat-title">Total Scans</p>
            <h3 className="disease-stat-value">
              {totalScans !== null ? totalScans : "N/A"}
            </h3>
            <p className="disease-stat-description">
              {totalScans !== null
                ? "CNN scan reports recorded"
                : "CNN not connected yet"}
            </p>
          </div>
        </div>

        {/* Diseased Crops */}
        <div className="disease-stat-card">
          <div className="disease-stat-icon">⚠️</div>
          <div className="disease-stat-content">
            <p className="disease-stat-title">Diseased Crops</p>
            <h3 className="disease-stat-value">
              {totalScans !== null ? diseasedCount : "N/A"}
            </h3>
            <p className="disease-stat-description">
              {totalScans !== null
                ? "Positive disease detections"
                : "Awaiting CNN integration"}
            </p>
          </div>
        </div>

        {/* Most Detected Disease */}
        <div className="disease-stat-card">
          <div className="disease-stat-icon">🌿</div>
          <div className="disease-stat-content">
            <p className="disease-stat-title">Most Detected Disease</p>
            <h3
              className="disease-stat-value"
              style={{ fontSize: mostDetectedDisease ? "var(--fs-base)" : undefined }}
            >
              {mostDetectedDisease || "N/A"}
            </h3>
            <p className="disease-stat-description">
              {mostDetectedDisease
                ? `${maxCount} detection${maxCount !== 1 ? "s" : ""}`
                : "No scan data yet"}
            </p>
          </div>
        </div>

        {/* Hotspot Areas (from alerts) */}
        <div className="disease-stat-card">
          <div className="disease-stat-icon">📍</div>
          <div className="disease-stat-content">
            <p className="disease-stat-title">Hotspot Areas</p>
            <h3 className="disease-stat-value">
              {hotspotDistricts.size > 0 ? hotspotDistricts.size : "N/A"}
            </h3>
            <p className="disease-stat-description">
              {hotspotDistricts.size > 0
                ? "Districts with active alerts"
                : "No active alerts"}
            </p>
          </div>
        </div>

      </div>

      {/* ── DISEASE ALERTS SECTION ──────────────────────────────────────── */}
      {/*
        Source: GET /api/diseases/alerts
        These are manually-created or system-generated district-level warnings.
        Separate from CNN scan reports.
      */}
      <div className="disease-search-section">
        <div className="disease-search-header">
          <div>
            <h2>Active Disease Alerts</h2>
            <p>
              District-level disease warnings currently active in CropCare AI.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter for alerts */}
      <DiseaseSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        diseaseFilter={diseaseFilter}
        setDiseaseFilter={setDiseaseFilter}
        villageFilter={villageFilter}
        setVillageFilter={setVillageFilter}
        severityFilter={severityFilter}
        setSeverityFilter={setSeverityFilter}
      />

      {alertsLoading ? (
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <Loader />
        </div>
      ) : alertsError ? (
        <div className="disease-no-results" style={{ color: "#c0392b" }}>
          {alertsError}
        </div>
      ) : filteredAlerts.length === 0 ? (
        <div className="disease-no-results">
          No active disease alerts found.
        </div>
      ) : (
        <>
          {/* Alert Cards (mobile-friendly) */}
          <div className="disease-cards-grid">
            {filteredAlerts.map((item) => (
              <div className="disease-case-card" key={item.id}>
                <div className="disease-card-header">
                  <div>
                    <h3>{item.disease}</h3>
                    <p>{item.village}</p>
                  </div>
                  <span className={`disease-severity-badge ${item.severity.toLowerCase()}`}>
                    {item.severity}
                  </span>
                </div>
                <div className="disease-card-details">
                  <div className="disease-card-detail">
                    <span>Crop</span>
                    <strong>{item.crop}</strong>
                  </div>
                  <div className="disease-card-detail">
                    <span>District</span>
                    <strong>{item.village}</strong>
                  </div>
                  <div className="disease-card-detail">
                    <span>Date</span>
                    <strong>{item.date}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Alert Table */}
          <div className="disease-table-section">
            <div className="disease-table-header">
              <div>
                <h2>Disease Alert Details</h2>
                <p>All active disease alerts across all districts.</p>
              </div>
              <span className="disease-case-count">
                {filteredAlerts.length} Alert{filteredAlerts.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="disease-table-wrapper">
              <table className="disease-table">
                <thead>
                  <tr>
                    <th>Disease</th>
                    <th>Crop</th>
                    <th>District</th>
                    <th>Severity</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAlerts.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong className="disease-farmer-name">{item.disease}</strong>
                      </td>
                      <td>{item.crop}</td>
                      <td>{item.village}</td>
                      <td>
                        <span className={`disease-severity-badge ${item.severity.toLowerCase()}`}>
                          {item.severity}
                        </span>
                      </td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ── CNN SCAN REPORTS SECTION ─────────────────────────────────────── */}
      {/*
        Source: GET /api/diseases/reports (admin all-reports endpoint)
        These are reports generated by the disease detection pipeline.
        Currently uses MockPredictionProvider (backend placeholder).
        When the real CNN is connected, this section will show:
          - farmerId, crop, diseaseName, confidence, severity, detectedAt
        Until then: shows an empty state if no reports exist.

        Future CNN fields that will be populated:
          - confidence (Double 0–100)
          - prediction (DISEASED / HEALTHY)
          - imageUrl (file reference)
          - district (via farmer lookup)
      */}
      <div
        className="disease-search-section"
        style={{ marginTop: "var(--space-xl)" }}
      >
        <div className="disease-search-header">
          <div>
            <h2>CNN Scan Reports</h2>
            <p>
              Crop disease detection reports from image analysis. Populated when
              the CNN model is connected to the detection pipeline.
            </p>
          </div>
        </div>
      </div>

      {reportsLoading ? (
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <Loader />
        </div>
      ) : reportsError ? (
        <div className="disease-no-results" style={{ color: "#c0392b" }}>
          {reportsError}
        </div>
      ) : scanReports.length === 0 ? (
        <div className="disease-no-results">
          No disease scan reports available.
          <br />
          <span style={{ fontSize: "var(--fs-xs)", marginTop: "8px", display: "block" }}>
            Reports will appear here once farmers submit crop images for disease detection.
          </span>
        </div>
      ) : (
        <div className="disease-table-section">
          <div className="disease-table-header">
            <div>
              <h2>Scan Report Details</h2>
              <p>
                Disease detection results. Confidence and prediction fields
                will be populated by the CNN model.
              </p>
            </div>
            <span className="disease-case-count">
              {scanReports.length} Report{scanReports.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="disease-table-wrapper">
            <table className="disease-table">
              <thead>
                <tr>
                  {/* Fields available now */}
                  <th>Farmer ID</th>
                  <th>Crop</th>
                  <th>Disease</th>
                  <th>Severity</th>
                  {/* CNN fields — shown now; populated when CNN is connected */}
                  <th>Confidence</th>
                  <th>Status</th>
                  <th>Detected At</th>
                </tr>
              </thead>
              <tbody>
                {scanReports.map((report) => (
                  <tr key={report.id}>
                    <td>#{report.farmerId ?? "—"}</td>
                    <td>{report.cropName || "—"}</td>
                    <td>
                      <strong className="disease-farmer-name">
                        {report.diseaseName || "—"}
                      </strong>
                    </td>
                    <td>
                      {report.severity ? (
                        <span
                          className={`disease-severity-badge ${report.severity.toLowerCase()}`}
                        >
                          {report.severity}
                        </span>
                      ) : "—"}
                    </td>
                    {/* Confidence: real value from CNN when connected */}
                    <td>
                      {report.confidence != null
                        ? `${report.confidence.toFixed(1)}%`
                        : "—"}
                    </td>
                    <td>{report.status || "—"}</td>
                    <td>
                      {report.detectedAt
                        ? new Date(report.detectedAt).toLocaleString()
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}