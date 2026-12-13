import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SchemeCard from "../../components/farmer/schemes/SchemeCard";
import "../../styles/farmer/GovernmentSchemes.css";
import axiosInstance from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const GovernmentSchemes = () => {
  const { user } = useAuth();
  const [schemes, setSchemes] = useState([]);
  const [bookmarkedSchemes, setBookmarkedSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchemesAndBookmarks = async () => {
      setLoading(true);
      setError(null);
      try {
        const schemesRes = await axiosInstance.get("/schemes");

        let bookmarksData = [];
        if (user && user.id) {
          const bookmarksRes = await axiosInstance.get(`/schemes/bookmarks/${user.id}`);
          bookmarksData = bookmarksRes.data || [];
        }

        const mappedSchemes = schemesRes.data.map(s => ({ ...s, id: s.schemeId }));
        setSchemes(mappedSchemes);
        setBookmarkedSchemes(bookmarksData.map(b => b.schemeId));
      } catch (err) {
        console.error("Failed to fetch schemes:", err);
        setError("Failed to load schemes.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchemesAndBookmarks();
  }, [user]);

  const handleBookmark = async (schemeId) => {
    if (!user || !user.id) return;

    const isBookmarked = bookmarkedSchemes.includes(schemeId);
    try {
      if (isBookmarked) {
        await axiosInstance.delete(`/schemes/bookmarks/${user.id}/${schemeId}`);
        setBookmarkedSchemes((current) => current.filter((id) => id !== schemeId));
      } else {
        await axiosInstance.post("/schemes/bookmarks", {
          farmerId: user.id,
          schemeId: schemeId
        });
        setBookmarkedSchemes((current) => [...current, schemeId]);
      }
    } catch (err) {
      console.error("Failed to update bookmark:", err);
      alert("Failed to update bookmark. Please try again.");
    }
  };

  const handleApply = (scheme) => {
    if (!scheme.applyUrl) {
      return;
    }
    window.open(
      scheme.applyUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="government-schemes-page">
      {/* Page Header */}
      <div className="schemes-header">
        <div>
          <p className="schemes-eyebrow">CROPCARE AI</p>
          <h1>Government Schemes</h1>
          <p className="schemes-subtitle">Explore government schemes and support programs available for farmers.</p>
        </div>

        <Link to="/farmer/savedschemes" className="schemes-saved-count" aria-label="Open saved schemes">
          <span>🔖</span>
          <div>
            <strong>{bookmarkedSchemes.length}</strong>
            <small>Saved Schemes</small>
          </div>
        </Link>
      </div>

      <div className="schemes-info-banner">
        <div className="schemes-info-icon">🏛️</div>
        <div>
          <h2>Farmer Welfare Schemes</h2>
          <p>Find financial assistance, crop insurance, irrigation support, agricultural credit, and other government benefits in one place.</p>
        </div>
      </div>

      <section className="schemes-section">
        <div className="schemes-section-header">
          <div>
            <h2>Available Schemes</h2>
            <p>Browse schemes and save the ones you may need later.</p>
          </div>
          <span className="schemes-count">{schemes.length} Schemes</span>
        </div>

        {loading ? (
           <Loader />
        ) : error ? (
           <div className="error-state" style={{ color: 'red', padding: '2rem' }}>{error}</div>
        ) : schemes.length === 0 ? (
           <EmptyState message="No schemes available at the moment." />
        ) : (
          <div className="schemes-grid">
            {schemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isBookmarked={bookmarkedSchemes.includes(scheme.id)}
                onBookmark={handleBookmark}
                onApply={handleApply}
              />
            ))}
          </div>
        )}
      </section>

      <div className="schemes-portal-notice">
        <span>ℹ️</span>
        <p>Applications are completed through the respective official government portals. CropCare AI does not submit applications on your behalf.</p>
      </div>
    </div>
  );
};

export default GovernmentSchemes;