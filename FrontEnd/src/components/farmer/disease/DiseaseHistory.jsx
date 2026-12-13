import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosConfig";
import { useAuth } from "../../../context/AuthContext";
import Loader from "../../common/Loader";

export default function DiseaseHistory({ refreshTrigger }) {
  const { user } = useAuth();
  const [scanHistory, setScanHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user || !user.id) return;
      setLoading(true);
      setError(null);

      try {
        // First get the farmer ID
        const farmerRes = await axiosInstance.get(`/farmers/user/${user.id}`);
        const farmerId = farmerRes.data.farmerId;

        // Then get the disease reports
        const reportsRes = await axiosInstance.get(`/diseases/reports/farmer/${farmerId}`);
        const mappedHistory = reportsRes.data.map(report => {
           const dateObj = new Date(report.detectedAt);
           const dateStr = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

           return {
              id: report.id,
              crop: report.cropName || "Unknown",
              field: "Not Specified",
              result: report.diseaseName || "Healthy",
              date: dateStr,
              status: report.status || "Pending"
           };
        });

        setScanHistory(mappedHistory);
      } catch (err) {
        if (err.response && err.response.status === 404) {
             // Farmer not found or no reports, perfectly fine.
             setScanHistory([]);
        } else {
             console.error("Failed to fetch disease history:", err);
             setError("Failed to load scan history.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user, refreshTrigger]);

  return (
    <div className="disease-history-card">
      <div className="disease-section-header">
        <div>
          <h2>Scan history</h2>
          <p>View your previous crop disease scans.</p>
        </div>
      </div>

      <div className="disease-history-wrapper">
        {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
        ) : error ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
        ) : scanHistory.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>No scan history available.</div>
        ) : (
            <table className="disease-history-table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Field</th>
                  <th>Result</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {scanHistory.map((scan) => (
                  <tr key={scan.id || `${scan.crop}-${scan.date}`}>
                    <td>{scan.crop}</td>
                    <td>{scan.field}</td>
                    <td>{scan.result}</td>
                    <td>{scan.date}</td>
                    <td>
                      <span
                        className={`disease-history-status ${
                          scan.status === "Reviewed" || scan.status === "Completed"
                            ? "reviewed"
                            : "pending"
                        }`}
                      >
                        {scan.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        )}
      </div>
    </div>
  );
}