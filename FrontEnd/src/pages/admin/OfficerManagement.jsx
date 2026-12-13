import React, { useState, useEffect } from "react";
import api from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

import AdminOfficerFilter from "../../components/admin/officer/AdminOfficerFilter";
import AdminOfficerTable from "../../components/admin/officer/AdminOfficerTable";
import AdminOfficerForm from "../../components/admin/officer/AdminOfficerForm";

import "../../styles/admin/OfficerManagement.css";

const OfficerManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [officers, setOfficers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOfficers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/users/officers");
      setOfficers(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch officers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOfficers();
  }, []);

  const handleDeleteOfficer = async (userId) => {
    if (!window.confirm("Are you sure you want to remove this officer?")) return;

    try {
      await api.delete(`/users/${userId}`);
      fetchOfficers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete officer.");
    }
  };


  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const handleAddOfficer = () => {
    setShowForm(false);
    fetchOfficers();
  };

  const filteredOfficers = officers.filter((officer) => {
    const search = searchTerm.toLowerCase();
    const name = officer.fullName || officer.name || "";
    const email = officer.email || "";
    const district = officer.district || "";

    return (
      name.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search) ||
      district.toLowerCase().includes(search)
    );
  });

  return (
    <div className="manage-officer-page">

      {showForm ? (

        /* =================================
           ADD OFFICER FORM
        ================================= */

        <AdminOfficerForm
          onAddOfficer={handleAddOfficer}
          onClose={() => setShowForm(false)}
        />

      ) : (

        /* =================================
           OFFICER MANAGEMENT PAGE
        ================================= */

        <>
          {/* PAGE HEADER */}
          <div className="manage-officer-header">
            <div className="manage-officer-title">
              <h1>Officer Management</h1>
              <p>Manage district officer accounts across the CropCare AI platform.</p>
            </div>

            {/* ADD OFFICER */}
            <button
              type="button"
              className="manage-officer-add-btn"
              onClick={() => setShowForm(true)}
            >
              + Add Officer
            </button>
          </div>

          {error && (
            <div style={{ color: "red", backgroundColor: "#ffe6e6", padding: "10px", borderRadius: "5px", marginBottom: "15px", border: "1px solid red" }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* SEARCH */}
          <AdminOfficerFilter
            searchTerm={searchTerm}
            onSearch={handleSearch}
          />

          {/* OFFICER TABLE */}
          {loading ? (
            <Loader message="Loading officers..." />
          ) : (
            <AdminOfficerTable
              officers={filteredOfficers}
              onDeleteOfficer={handleDeleteOfficer}
            />
          )}



        </>

      )}

    </div>
  );
};

export default OfficerManagement;