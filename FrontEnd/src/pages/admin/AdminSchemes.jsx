import React, { useState, useEffect } from "react";
import AdminSchemeFilter from "../../components/admin/schemes/AdminSchemeFilter";
import AdminSchemeTable from "../../components/admin/schemes/AdminSchemeTable";
import AdminSchemeForm from "../../components/admin/schemes/AdminSchemeForm";
import "../../styles/admin/AdminSchemes.css";
import axiosInstance from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

export default function AdminSchemes() {
  const [showForm, setShowForm] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/schemes");
      const mapped = res.data.map(s => ({
        id: s.schemeId,
        name: s.name,
        category: s.category,
        eligibility: s.eligibility,
        status: s.status || "Active"
      }));
      setSchemes(mapped);
    } catch (err) {
      console.error("Failed to fetch schemes", err);
      setError("Failed to fetch schemes");
    } finally {
      setLoading(false);
    }
  };

  const filteredSchemes = schemes.filter((scheme) => {
    const search = searchTerm.toLowerCase().trim();
    const matchesSearch =
      (scheme.name && scheme.name.toLowerCase().includes(search)) ||
      (scheme.category && scheme.category.toLowerCase().includes(search)) ||
      (scheme.eligibility && scheme.eligibility.toLowerCase().includes(search));

    const matchesCategory =
      selectedCategory === "all" || scheme.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleAddScheme = async (newScheme) => {
    try {
      const payload = {
        name: newScheme.name,
        category: newScheme.category,
        eligibility: newScheme.eligibility,
        status: newScheme.status,
        icon: "🏛️",
        description: "Added by Admin",
        benefit: "Varies",
        department: "Agriculture",
        schemeType: "State",
        state: "Tamil Nadu",
        documentsRequired: "Aadhar, Land details",
        applicationProcess: "Apply online",
        applyUrl: "https://www.myscheme.gov.in"
      };
      await axiosInstance.post("/schemes", payload);
      fetchSchemes();
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add scheme", err);
      alert("Failed to add scheme");
    }
  };

  const handleRemoveScheme = async (id) => {
    const confirmed = window.confirm("Are you sure you want to remove this scheme?");
    if (!confirmed) return;
    try {
      await axiosInstance.delete(`/schemes/${id}`);
      setSchemes(currentSchemes => currentSchemes.filter(scheme => scheme.id !== id));
    } catch (err) {
      console.error("Failed to delete scheme", err);
      alert("Failed to delete scheme");
    }
  };

  return (
    <div className="admin-schemes-page">
      {showForm ? (
        <AdminSchemeForm onAddScheme={handleAddScheme} onClose={() => setShowForm(false)} />
      ) : (
        <>
          <div className="admin-schemes-page-header">
            <div>
              <h1>Government Schemes</h1>
              <p>Manage government agricultural schemes available for farmers.</p>
            </div>
            <button type="button" className="admin-scheme-add-btn" onClick={() => setShowForm(true)}>
              + Add Scheme
            </button>
          </div>
          <AdminSchemeFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          {loading ? (
             <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
          ) : error ? (
             <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
          ) : (
             <AdminSchemeTable schemes={filteredSchemes} onRemove={handleRemoveScheme} />
          )}
        </>
      )}
    </div>
  );
}