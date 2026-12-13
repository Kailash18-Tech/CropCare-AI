import { useState, useEffect } from "react";
import SchemeTable from "../../components/officer/schemes/SchemeTable";
import "../../styles/officer/GovernmentSchemes.css";
import axiosInstance from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

export default function GovernmentSchemes() {
  const [showForm, setShowForm] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    eligibility: "",
    status: "Active",
  });

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    setLoading(true);
    setError(null);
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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const payload = {
        name: formData.name,
        category: formData.category,
        eligibility: formData.eligibility,
        status: formData.status,
        icon: "🏛️",
        description: "Added by Officer",
        benefit: "Varies",
        department: "Agriculture",
        schemeType: "State",
        state: "Tamil Nadu",
        documentsRequired: "Aadhar, Land details",
        applicationProcess: "Apply online",
        applyUrl: "https://www.myscheme.gov.in"
      };

      await axiosInstance.post("/schemes", payload);

      setFormData({
        name: "",
        category: "",
        eligibility: "",
        status: "Active",
      });
      setShowForm(false);
      fetchSchemes();
    } catch (err) {
      console.error("Failed to add scheme", err);
      alert("Failed to add scheme");
    }
  };

  if (showForm) {
    return (
      <div className="government-schemes-page">
        <button type="button" className="scheme-back-button" onClick={() => setShowForm(false)}>
          ← Back to Farmer Welfare Schemes
        </button>

        <div className="government-schemes-header">
          <p className="government-schemes-label">Officer Dashboard</p>
          <h1>Add Farmer Welfare Scheme</h1>
          <p className="government-schemes-description">
            Add a new government welfare scheme for farmers.
          </p>
        </div>

        <div className="scheme-form-card">
          <form onSubmit={handleSubmit}>
            <div className="scheme-form-group">
              <label htmlFor="name">Scheme Name</label>
              <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Enter scheme name" required />
            </div>

            <div className="scheme-form-group">
              <label htmlFor="category">Category</label>
              <input id="category" name="category" type="text" value={formData.category} onChange={handleChange} placeholder="Enter scheme category" required />
            </div>

            <div className="scheme-form-group">
              <label htmlFor="eligibility">Eligibility</label>
              <textarea id="eligibility" name="eligibility" value={formData.eligibility} onChange={handleChange} placeholder="Enter eligibility details" rows="3" required />
            </div>

            <div className="scheme-form-group">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" value={formData.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="scheme-form-actions">
              <button type="button" className="scheme-cancel-button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="scheme-submit-button">
                Submit Scheme
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="government-schemes-page">
      <div className="government-schemes-header">
        <div className="government-schemes-header-content">
          <div>
            <p className="government-schemes-label">Officer Dashboard</p>
            <h1>🏛️ Farmer Welfare Schemes</h1>
            <p className="government-schemes-description">
              Manage government welfare schemes available for farmers.
            </p>
          </div>
          <button type="button" className="add-scheme-button" onClick={() => setShowForm(true)}>
            + Add Scheme
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
      ) : error ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
      ) : (
        <SchemeTable schemes={schemes} />
      )}
    </div>
  );
}