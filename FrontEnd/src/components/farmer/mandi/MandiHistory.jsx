import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosConfig";

export default function MandiHistory({
  selectedMarket,
  selectedCrop,
}) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selectedMarket || !selectedCrop) return;

    const fetchHistory = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get(`/mandi/prices/history?market=${encodeURIComponent(selectedMarket)}&crop=${encodeURIComponent(selectedCrop)}`);
        setHistory(response.data);
      } catch (err) {
        console.error("Failed to fetch history:", err);
        setError("Failed to load history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [selectedMarket, selectedCrop]);

  return (
    <section className="mandi-card">
      <div className="mandi-card-header">
        <div>
          <h3>Price History</h3>
          <p>
            Historical prices for your selected crop
            and market.
          </p>
        </div>
      </div>

      {/* SELECTED CROP INFO */}
      <div className="mandi-history-selection">
        <div>
          <span>Selected market</span>
          <strong>{selectedMarket || "-"}</strong>
        </div>
        <div>
          <span>Selected crop</span>
          <strong>{selectedCrop || "-"}</strong>
        </div>
      </div>

      {/* HISTORY TABLE */}
      <div className="mandi-table-wrapper">
        {error && <div className="mandi-error" style={{color: 'red', padding: '1rem'}}>{error}</div>}
        {loading && !error ? (
            <div style={{padding: '1rem'}}>Loading history...</div>
        ) : (
        <table className="mandi-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Crop</th>
              <th>Market</th>
              <th>Price</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>
                  <strong>{selectedCrop}</strong>
                </td>
                <td>{selectedMarket}</td>
                <td>
                  <strong>{item.price}</strong>
                  <span className="mandi-unit">/qtl</span>
                </td>
                <td>
                  <span className={`mandi-change ${item.changeType}`}>
                    {item.change}
                  </span>
                </td>
              </tr>
            ))}
            {history.length === 0 && !error && (
                <tr>
                    <td colSpan="5" style={{textAlign: 'center', padding: '1rem'}}>No historical data available.</td>
                </tr>
            )}
          </tbody>
        </table>
        )}
      </div>
    </section>
  );
}