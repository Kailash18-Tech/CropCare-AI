import React, { useState, useEffect } from "react";
import AdminSeedLabFilter from "../../components/admin/seedlabs/AdminSeedLabFilter";
import AdminSeedLabTable from "../../components/admin/seedlabs/AdminSeedLabTable";
import AdminSeedLabForm from "../../components/admin/seedlabs/AdminSeedLabForm";
import Loader from "../../components/common/Loader";
import api from "../../api/axiosConfig";
import "../../styles/admin/SeedLabs.css";

export default function AdminSeedLabs() {
  const [showForm, setShowForm] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");

  const [seedLabs, setSeedLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSeedLabs();
  }, []);

  const fetchSeedLabs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/seed-labs");
      setSeedLabs(response.data);
    } catch (err) {
      console.error("Failed to load seed labs", err);
      setError("Failed to load seed labs.");
    } finally {
      setLoading(false);
    }
  };

  const filteredSeedLabs = seedLabs.filter((lab) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      lab.labName.toLowerCase().includes(search) ||
      lab.location.toLowerCase().includes(search);

    const matchesDistrict =
      selectedDistrict === "all" ||
      lab.district === selectedDistrict;

    return matchesSearch && matchesDistrict;
  });

  const handleAddLab = async (newLab) => {
    try {
      await api.post("/seed-labs", newLab);
      fetchSeedLabs();
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add seed lab", err);
      alert("Failed to add seed lab.");
    }
  };

  const handleDeleteSeedLab = async (id) => {
    const confirmed = window.confirm("Are you sure you want to remove this seed lab?");
    if (!confirmed) return;

    try {
      await api.delete(`/seed-labs/${id}`);
      setSeedLabs((prev) =>
        prev.filter((lab) => lab.id !== id)
      );
    } catch (err) {
      console.error("Failed to delete seed lab", err);
      alert("Failed to delete seed lab.");
    }
  };

  return (
    <div className="admin-seedlabs-page">

      {showForm ? (

        /* FORM PAGE */
        <AdminSeedLabForm
          onAddLab={handleAddLab}
          onClose={() => setShowForm(false)}
        />

      ) : (

        /* SEED LABS PAGE */
        <>
          <div className="admin-seedlabs-header">

            <div className="admin-seedlabs-title">
              <h1>Seed Testing Laboratories</h1>

              <p>
                Manage seed testing laboratories registered on CropCare AI.
              </p>
            </div>

            <button
              type="button"
              className="admin-seedlabs-add-btn"
              onClick={() => setShowForm(true)}
            >
              + Add Seed Lab
            </button>

          </div>

          <AdminSeedLabFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
          />

          {loading ? (
            <Loader />
          ) : error ? (
            <div style={{ color: "red", padding: "20px", textAlign: "center" }}>{error}</div>
          ) : (
            <AdminSeedLabTable
              seedLabs={filteredSeedLabs}
              onRemove={handleDeleteSeedLab}
            />
          )}
        </>

      )}

    </div>
  );
}