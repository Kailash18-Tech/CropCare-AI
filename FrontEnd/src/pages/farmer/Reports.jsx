import React, { useMemo, useState, useEffect } from "react";
import "../../styles/farmer/Reports.css";
import axiosInstance from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

const Reports = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cropFilter, setCropFilter] = useState("");
  const [diseaseFilter, setDiseaseFilter] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      if (!user || !user.id) return;
      setLoading(true);
      setError(null);

      try {
        const farmerRes = await axiosInstance.get(`/farmers/user/${user.id}`);
        const farmerId = farmerRes.data.farmerId;

        const reportsRes = await axiosInstance.get(`/diseases/reports/farmer/${farmerId}`);
        const mappedReports = reportsRes.data.map(report => {
           const dateObj = new Date(report.detectedAt);
           const dateStr = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

           return {
              id: report.id,
              date: dateStr,
              crop: report.cropName || "Unknown",
              disease: report.diseaseName || "Healthy",
              confidence: report.confidence ? Math.round(report.confidence * 100) : 100, // assuming confidence is 0.0-1.0
              status: report.status || "Completed",
           };
        });

        setReports(mappedReports);
      } catch (err) {
        if (err.response && err.response.status === 404) {
             setReports([]);
        } else {
             console.error("Failed to fetch reports:", err);
             setError("Failed to load disease reports.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [user]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesCrop = !cropFilter || report.crop === cropFilter;
      const matchesDisease = !diseaseFilter || report.disease === diseaseFilter;
      return matchesCrop && matchesDisease;
    });
  }, [cropFilter, diseaseFilter, reports]);

  const cropOptions = [...new Set(reports.map((report) => report.crop))];
  const diseaseOptions = [...new Set(reports.map((report) => report.disease))];

  const handleViewReport = (report) => {
    console.log("View report:", report);
  };

  const handleClearFilters = () => {
    setCropFilter("");
    setDiseaseFilter("");
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <p className="reports-eyebrow">CROPCARE AI</p>
          <h1>Disease Reports</h1>
          <p className="reports-subtitle">View your previous crop disease detection reports and results.</p>
        </div>
        <div className="reports-summary">
          <span>🦠</span>
          <div>
            <strong>{reports.length}</strong>
            <small>Total Reports</small>
          </div>
        </div>
      </div>

      <div className="reports-info-banner">
        <div className="reports-info-icon">📋</div>
        <div>
          <h2>Disease Detection Reports</h2>
          <p>Review your previous disease detection results and monitor your crop health history.</p>
        </div>
      </div>

      <section className="reports-filter-section">
        <div className="reports-filter-header">
          <div>
            <h2>Filter Reports</h2>
            <p>Find a specific disease detection report.</p>
          </div>
          {(cropFilter || diseaseFilter) && (
            <button type="button" className="reports-clear-btn" onClick={handleClearFilters}>
              Clear Filters
            </button>
          )}
        </div>
        <div className="reports-filters">
          <div className="reports-filter-group">
            <label htmlFor="crop-filter">Crop</label>
            <select id="crop-filter" value={cropFilter} onChange={(e) => setCropFilter(e.target.value)}>
              <option value="">All Crops</option>
              {cropOptions.map((crop) => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
          </div>
          <div className="reports-filter-group">
            <label htmlFor="disease-filter">Disease</label>
            <select id="disease-filter" value={diseaseFilter} onChange={(e) => setDiseaseFilter(e.target.value)}>
              <option value="">All Diseases</option>
              {diseaseOptions.map((disease) => (
                <option key={disease} value={disease}>{disease}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="reports-section">
        <div className="reports-section-header">
          <div>
            <h2>Detection History</h2>
            <p>{filteredReports.length} report{filteredReports.length !== 1 ? "s" : ""} found</p>
          </div>
        </div>

        {loading ? (
             <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
        ) : error ? (
             <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
        ) : filteredReports.length > 0 ? (
          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Crop</th>
                  <th>Detected Disease</th>
                  <th>Confidence</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.date}</td>
                    <td>
                      <span className="reports-crop">🌱 {report.crop}</span>
                    </td>
                    <td>
                      <strong>{report.disease}</strong>
                    </td>
                    <td>
                      <span className="reports-confidence">{report.confidence}%</span>
                    </td>
                    <td>
                      <span className="reports-status">{report.status}</span>
                    </td>
                    <td>
                      <button type="button" className="reports-view-btn" onClick={() => handleViewReport(report)}>
                        View Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="reports-empty">
            <div className="reports-empty-icon">🔍</div>
            <h3>No Reports Found</h3>
            <p>Try changing the filters to find your reports.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Reports;