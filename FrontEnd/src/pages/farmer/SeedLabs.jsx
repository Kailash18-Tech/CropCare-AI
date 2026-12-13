import React, { useState, useEffect } from "react";
import SeedLabCard from "../../components/farmer/seedlabs/SeedLabCard";
import "../../styles/farmer/SeedLabs.css";
import axiosInstance from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const SeedLabs = () => {
  const [seedLabs, setSeedLabs] = useState([]);
  const [districts, setDistricts] = useState(["All Districts"]);
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSeedLabs = async () => {
      try {
        const response = await axiosInstance.get("/seed-labs");
        const mappedLabs = response.data.map(lab => ({
          id: lab.id,
          name: lab.labName,
          location: lab.location,
          district: lab.district,
          type: lab.labType,
          services: lab.services ? lab.services.split(',').map(s => s.trim()) : []
        }));

        setSeedLabs(mappedLabs);

        const uniqueDistricts = [...new Set(mappedLabs.map(lab => lab.district).filter(Boolean))].sort();
        setDistricts(["All Districts", ...uniqueDistricts]);
      } catch (err) {
        console.error("Failed to fetch seed labs:", err);
        setError("Failed to load seed testing laboratories.");
      } finally {
        setLoading(false);
      }
    };

    fetchSeedLabs();
  }, []);

  const filteredLabs =
    selectedDistrict === "All Districts"
      ? seedLabs
      : seedLabs.filter((lab) => lab.district === selectedDistrict);

  return (
    <div className="seedlabs-page">
      {/* HEADER */}
      <div className="seedlabs-header">
        <p className="seedlabs-eyebrow">CROPCARE AI</p>
        <h1>Seed Labs</h1>
        <p className="seedlabs-subtitle">
          Find trusted seed testing laboratories and get your seeds tested before planting.
        </p>
      </div>

      {/* INTRO CARD */}
      <div className="seedlabs-intro">
        <div className="seedlabs-intro-content">
          <div className="seedlabs-icon">🔬</div>
          <div>
            <h2>Test Your Seeds Before Planting</h2>
            <p>
              Check seed quality, germination potential, purity, and other important properties through certified seed testing laboratories.
            </p>
          </div>
        </div>
      </div>

      {/* LOCATION SELECTOR */}
      <div className="seedlabs-location-section">
        <div className="seedlabs-location-header">
          <div>
            <h2>Find a Seed Testing Laboratory</h2>
            <p>Select your district to view available seed testing laboratories.</p>
          </div>
          <div className="seedlabs-location-select-wrapper">
            <label htmlFor="seedlab-location">Select District</label>
            <select
              id="seedlab-location"
              value={selectedDistrict}
              onChange={(event) => setSelectedDistrict(event.target.value)}
              className="seedlabs-location-select"
            >
              {districts.map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* LAB SECTION */}
      <div className="seedlabs-section">
        <div className="seedlabs-section-header">
          <div>
            <h2>Available Seed Laboratories</h2>
            <p>
              {selectedDistrict === "All Districts"
                ? `Showing all ${filteredLabs.length} seed laboratories`
                : `Showing seed laboratories in ${selectedDistrict}`}
            </p>
          </div>
          <span className="seedlabs-result-count">
            {filteredLabs.length} {filteredLabs.length === 1 ? "Laboratory" : "Laboratories"}
          </span>
        </div>

        {/* LAB CARDS */}
        {loading ? (
           <Loader />
        ) : error ? (
           <div className="error-state" style={{ color: 'red', padding: '2rem', textAlign: 'center' }}>{error}</div>
        ) : filteredLabs.length > 0 ? (
          <div className="seedlabs-grid">
            {filteredLabs.map((lab) => (
              <SeedLabCard
                key={lab.id}
                name={lab.name}
                location={lab.location}
                type={lab.type}
                services={lab.services}
              />
            ))}
          </div>
        ) : (
          <EmptyState message="There are currently no seed testing laboratories available for this location." />
        )}
      </div>
    </div>
  );
};

export default SeedLabs;