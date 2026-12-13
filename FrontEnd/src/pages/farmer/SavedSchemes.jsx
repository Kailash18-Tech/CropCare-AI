import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SchemeCard from "../../components/farmer/schemes/SchemeCard";
import "../../styles/farmer/SavedSchemes.css";
import axiosInstance from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

const SavedSchemes = () => {
  const { user } = useAuth();
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSavedSchemes = async () => {
      if (!user || !user.id) return;

      setLoading(true);
      setError(null);
      try {
        const bookmarksRes = await axiosInstance.get(`/schemes/bookmarks/${user.id}`);
        const bookmarkIds = bookmarksRes.data.map(b => b.schemeId);

        if (bookmarkIds.length > 0) {
            // Fetch all schemes to match details, or fetch them individually. Fetching all is simpler.
            const schemesRes = await axiosInstance.get("/schemes");
            const mappedSchemes = schemesRes.data.map(s => ({ ...s, id: s.schemeId }));

            const filtered = mappedSchemes.filter(scheme => bookmarkIds.includes(scheme.id));
            setSavedSchemes(filtered);
        } else {
            setSavedSchemes([]);
        }
      } catch (err) {
        console.error("Failed to fetch saved schemes:", err);
        setError("Failed to load saved schemes.");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedSchemes();
  }, [user]);

  const handleBookmark = async (schemeId) => {
    if (!user || !user.id) return;

    try {
      await axiosInstance.delete(`/schemes/bookmarks/${user.id}/${schemeId}`);
      setSavedSchemes(current => current.filter(s => s.id !== schemeId));
    } catch (err) {
      console.error("Failed to remove bookmark:", err);
      alert("Failed to remove bookmark. Please try again.");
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
    <div className="saved-schemes-page">
      {/* Header */}
      <div className="saved-schemes-header">
        <div>
          <p className="saved-schemes-eyebrow">CROPCARE AI</p>
          <h1>Saved Schemes</h1>
          <p className="saved-schemes-subtitle">Quickly access the government schemes you have bookmarked.</p>
        </div>
        <div className="saved-schemes-count">
          🔖 {savedSchemes.length} Saved
        </div>
      </div>

      {/* Back Button */}
      <Link to="/farmer/schemes" className="saved-schemes-back-btn">
        ← Back to Government Schemes
      </Link>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="error-state" style={{ color: 'red', padding: '2rem', textAlign: 'center' }}>{error}</div>
      ) : savedSchemes.length > 0 ? (
        <section className="saved-schemes-section">
          <div className="saved-schemes-grid">
            {savedSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isBookmarked={true}
                onBookmark={handleBookmark}
                onApply={handleApply}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="saved-schemes-empty">
          <div className="saved-schemes-empty-icon">🔖</div>
          <h2>No Saved Schemes</h2>
          <p>You haven't bookmarked any government schemes yet.</p>
          <p>Go to Government Schemes and click the bookmark icon to save a scheme here.</p>
        </section>
      )}
    </div>
  );
};

export default SavedSchemes;