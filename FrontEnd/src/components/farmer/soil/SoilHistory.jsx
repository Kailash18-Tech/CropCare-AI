import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosConfig";
import { useAuth } from "../../../context/AuthContext";
import Loader from "../../common/Loader";

export default function SoilHistory() {
  const { user } = useAuth();
  const [soilHistory, setSoilHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSoilHistory = async () => {
      if (!user || !user.id) return;
      setLoading(true);
      setError(null);

      try {
        const farmerRes = await axiosInstance.get(`/farmers/user/${user.id}`);
        const farmerId = farmerRes.data.farmerId;

        const soilRes = await axiosInstance.get(`/soil/farmer/${farmerId}`);
        const mappedHistory = soilRes.data.map(test => {
           const dateObj = test.testDate ? new Date(test.testDate) : new Date();
           const dateStr = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

           return {
              id: test.soilId,
              date: dateStr,
              nitrogen: test.nitrogen || 0,
              phosphorus: test.phosphorus || 0,
              potassium: test.potassium || 0,
              ph: test.phValue || 0,
              suitableCrops: test.cropName ? test.cropName.split(',').map(c => c.trim()) : [],
           };
        });

        setSoilHistory(mappedHistory);
      } catch (err) {
        if (err.response && err.response.status === 404) {
             setSoilHistory([]);
        } else {
             console.error("Failed to fetch soil history:", err);
             setError("Failed to load soil test history.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSoilHistory();
  }, [user]);

  return (
    <section className="soil-history-section">
      <div className="soil-history-header">
        <div>
          <h2>Soil Test History</h2>
          <p>View your previous soil analysis and suitable crops.</p>
        </div>
      </div>

      {loading ? (
         <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
      ) : error ? (
         <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
      ) : soilHistory.length === 0 ? (
        <div className="empty-history">
          <div className="empty-history-icon">🌱</div>
          <h3>No Soil Tests Yet</h3>
          <p>Your previous soil analysis results will appear here.</p>
        </div>
      ) : (
        <div className="soil-history-table-wrapper">
          <table className="soil-history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Nitrogen</th>
                <th>Phosphorus</th>
                <th>Potassium</th>
                <th>pH</th>
                <th>Suitable Crops</th>
              </tr>
            </thead>
            <tbody>
              {soilHistory.map((test) => (
                <tr key={test.id}>
                  <td>{test.date}</td>
                  <td>{test.nitrogen} kg/ha</td>
                  <td>{test.phosphorus} kg/ha</td>
                  <td>{test.potassium} kg/ha</td>
                  <td>{test.ph}</td>
                  <td>
                    <div className="soil-history-crops">
                      {test.suitableCrops.map((crop) => (
                        <span key={crop} className="soil-crop-tag">
                          🌱 {crop}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}