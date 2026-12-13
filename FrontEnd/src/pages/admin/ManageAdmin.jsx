import React, { useState, useEffect } from "react";
import "../../styles/admin/ManageAdmin.css";

import ManageAdminFilter from "../../components/admin/manageadmin/ManageAdminFilter";
import ManageAdminTable from "../../components/admin/manageadmin/ManageAdminTable";
import ManageAdminForm from "../../components/admin/manageadmin/ManageAdminForm";
import api from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

const ManageAdmin = () => {
  /* =====================================================
     PAGE STATES
  ===================================================== */

  const [showForm, setShowForm] = useState(false);
  const [admins, setAdmins] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* =====================================================
     FETCH ADMINS
  ===================================================== */

  const fetchAdmins = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/users/admins");
      setAdmins(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch admins.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  /* =====================================================
     SEARCH
  ===================================================== */

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  /* =====================================================
     ADD ADMIN
  ===================================================== */

  const handleAddAdmin = () => {
    setShowForm(false);
    fetchAdmins();
  };

  /* =====================================================
     DELETE ADMIN
  ===================================================== */

  const handleDeleteAdmin = async (userId) => {
    if (!window.confirm("Are you sure you want to remove this administrator?")) return;

    try {
      await api.delete(`/users/${userId}`);
      fetchAdmins();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete administrator.");
    }
  };

  /* =====================================================
     FILTER ADMINS
  ===================================================== */

  const filteredAdmins = admins.filter((admin) => {
    const search = searchTerm.toLowerCase();
    const name = admin.fullName || admin.name || "";
    const email = admin.email || "";
    const role = admin.role || "";
    const phone = admin.phone || "";

    return (
      name.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search) ||
      role.toLowerCase().includes(search) ||
      phone.toLowerCase().includes(search)
    );
  });

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="manage-admin-page">
      {showForm ? (
        /* =================================================
           ADD ADMIN FORM
        ================================================= */
        <ManageAdminForm
          onAddAdmin={handleAddAdmin}
          onClose={() => setShowForm(false)}
        />
      ) : (
        /* =================================================
           MANAGE ADMINS PAGE
        ================================================= */
        <>
          {/* PAGE HEADER */}
          <div className="manage-admin-header">
            <div className="manage-admin-title">
              <h1>Manage Admins</h1>
              <p>
                Manage administrator accounts and access across the CropCare
                AI platform.
              </p>
            </div>

            <button
              type="button"
              className="manage-admin-add-btn"
              onClick={() => setShowForm(true)}
            >
              + Add Admin
            </button>
          </div>

          {error && (
            <div style={{ color: "red", backgroundColor: "#ffe6e6", padding: "10px", borderRadius: "5px", marginBottom: "15px", border: "1px solid red" }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* SEARCH FILTER */}
          <ManageAdminFilter
            searchTerm={searchTerm}
            onSearch={handleSearch}
          />

          {/* ADMIN TABLE */}
          {loading ? (
            <Loader message="Loading admins..." />
          ) : (
            <ManageAdminTable
              admins={filteredAdmins}
              onDeleteAdmin={handleDeleteAdmin}
            />
          )}
        </>
      )}
    </div>
  );
};

export default ManageAdmin;