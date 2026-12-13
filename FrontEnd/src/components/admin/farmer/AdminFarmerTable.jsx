import React, { useState, useEffect } from "react";
import api from "../../../api/axiosConfig";

export default function AdminFarmerTable({ selectedDistrict }) {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFarmers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/farmers');
        if (Array.isArray(response.data)) {
          setFarmers(response.data);
        } else {
          setFarmers([]);
        }
      } catch (err) {
        console.error("Error fetching farmers:", err);
        setError("Unable to load farmers");
      } finally {
        setLoading(false);
      }
    };
    fetchFarmers();
  }, []);

  const filteredFarmers =
    selectedDistrict === "All Districts"
      ? farmers
      : farmers.filter(
          (farmer) => farmer.district && farmer.district.toLowerCase() === selectedDistrict.toLowerCase()
        );

  const handleRemove = async (farmerId) => {
    const farmer = farmers.find(
      (item) => item.farmerId === farmerId
    );

    if (!farmer) return;

    const confirmed = window.confirm(
      `Are you sure you want to remove Farmer ${farmer.farmerCode || farmer.farmerId}?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/farmers/${farmerId}`);
      setFarmers((currentFarmers) =>
        currentFarmers.filter(
          (item) => item.farmerId !== farmerId
        )
      );
    } catch (err) {
      console.error("Error deleting farmer:", err);
      alert("Failed to delete farmer");
    }
  };

  if (loading) {
    return (
      <div className="admin-farmer-table-wrapper">
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading farmers...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-farmer-table-wrapper">
        <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
          {error}
          <br/>
          <button onClick={() => window.location.reload()} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-farmer-table-wrapper">

      <table className="admin-farmer-table">

        <thead>
          <tr>
            <th>Farmer Code</th>
            <th>User ID</th>
            <th>District</th>
            <th>Village</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredFarmers.length > 0 ? (
            filteredFarmers.map((farmer) => (
              <tr key={farmer.farmerId}>

                <td>
                  <div className="admin-farmer-name">
                    <div className="admin-farmer-avatar">
                      {(farmer.farmerCode ? farmer.farmerCode.charAt(0) : "F")}
                    </div>
                    <span>
                      {farmer.farmerCode || `F-${farmer.farmerId}`}
                    </span>
                  </div>
                </td>

                <td>
                  {farmer.userId || "N/A"}
                </td>

                <td>
                  <span className="admin-farmer-district">
                    {farmer.district || "N/A"}
                  </span>
                </td>

                <td>
                  {farmer.village || "N/A"}
                </td>

                <td>
                  {farmer.phone || "N/A"}
                </td>

                <td>
                  <span
                    className={`admin-farmer-status ${(farmer.status || "").toLowerCase()}`}
                  >
                    {farmer.status || "UNKNOWN"}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="admin-farmer-remove-btn"
                    onClick={() =>
                      handleRemove(farmer.farmerId)
                    }
                  >
                    Remove
                  </button>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="admin-farmer-empty"
                style={{ textAlign: 'center', padding: '2rem' }}
              >
                No farmers found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}