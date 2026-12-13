import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/farmer/Profile.css";
import axiosInstance from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [farmerId, setFarmerId] = useState(null);

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
    village: "",
    district: "",
    state: "",
  });

  const [lands, setLands] = useState([]);
  const [landsToDelete, setLandsToDelete] = useState([]);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user || !user.id) return;
      setLoading(true);

      try {
        let currentFarmerId = null;
        let fetchedName = user.name || "Farmer";



        try {
          const farmerRes = await axiosInstance.get(`/farmers/user/${user.id}`);
          const f = farmerRes.data;
          currentFarmerId = f.farmerId;
          setFarmerId(f.farmerId);
          setProfile({
            name: fetchedName,
            phone: f.phone || "",
            email: user.email || "",
            village: f.village || "",
            district: f.district || "",
            state: f.state || "",
          });
        } catch (err) {
          if (err.response && err.response.status === 404) {
             // New farmer profile
             setProfile({
                name: fetchedName,
                phone: "",
                email: user.email || "",
                village: "",
                district: "",
                state: "",
             });
          } else {
             throw err;
          }
        }

        if (currentFarmerId) {
          const landsRes = await axiosInstance.get(`/farmers/${currentFarmerId}/lands`);
          const mappedLands = landsRes.data.map(l => ({
            id: l.landId,
            isNew: false,
            location: l.location || "",
            landSize: l.area && l.areaUnit ? `${l.area} ${l.areaUnit}` : "",
            landType: "Owned",
            mainCrops: "",
            irrigationType: l.irrigationType || "",
            farmingType: "Conventional Farming",
            soilType: l.soilType || "",
          }));
          setLands(mappedLands);
        }
      } catch (err) {
        console.error("Failed to fetch profile data:", err);
        setError("Failed to load profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [user]);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleLandChange = (landId, event) => {
    const { name, value } = event.target;
    setLands((current) =>
      current.map((land) =>
        land.id === landId
          ? { ...land, [name]: value }
          : land
      )
    );
  };

  const handleAddLand = () => {
    const newLand = {
      id: Date.now(),
      isNew: true,
      location: "",
      landSize: "",
      landType: "Owned",
      mainCrops: "",
      irrigationType: "Drip Irrigation",
      farmingType: "Conventional Farming",
      soilType: "Red Soil",
    };
    setLands((current) => [...current, newLand]);
  };

  const handleRemoveLand = (landId) => {
    const landToRemove = lands.find(l => l.id === landId);
    if (landToRemove && !landToRemove.isNew) {
        setLandsToDelete(current => [...current, landId]);
    }
    setLands((current) => current.filter((land) => land.id !== landId));
  };

  const handleSave = async () => {
    if (!user || !user.id) return;
    setLoading(true);
    try {
        // Update user name in user-service
        try {
            await axiosInstance.put(`/users/${user.id}`, {
                fullName: profile.name || "Farmer",
                phone: profile.phone || "0000000000"
            });
            updateUser({ name: profile.name });
        } catch (err) {
            if (err.response && err.response.status === 404) {
                // Profile genuinely doesn't exist, try creating it via POST
                try {
                    await axiosInstance.post(`/users`, {
                        userId: user.id,
                        fullName: profile.name || "Farmer",
                        email: user.email || "",
                        role: user.role || "FARMER"
                    });
                    updateUser({ name: profile.name });
                } catch (postErr) {
                    throw new Error("Failed to create new user profile.");
                }
            } else {
                throw new Error("Failed to update user profile.");
            }
        }
        let currentFarmerId = farmerId;
        const farmerPayload = {
            userId: user.id,
            farmerCode: `FC-${user.id}`,
            phone: profile.phone,
            village: profile.village,
            district: profile.district,
            state: profile.state
        };

        if (currentFarmerId) {
            await axiosInstance.put(`/farmers/${currentFarmerId}`, farmerPayload);
        } else {
            const res = await axiosInstance.post(`/farmers`, farmerPayload);
            currentFarmerId = res.data.farmerId;
            setFarmerId(currentFarmerId);
        }

        // Handle lands
        for (const landId of landsToDelete) {
            await axiosInstance.delete(`/lands/${landId}`);
        }
        setLandsToDelete([]);

        for (const land of lands) {
            let area = 0.0;
            let areaUnit = "Acres";
            if (land.landSize) {
                const parts = land.landSize.split(" ");
                if (parts.length > 0) area = parseFloat(parts[0]) || 0.0;
                if (parts.length > 1) areaUnit = parts[1];
            }

            const landPayload = {
                location: land.location,
                area: area > 0 ? area : 1.0, // Backend requires @Positive area
                areaUnit: areaUnit || "Acres",
                soilType: land.soilType,
                irrigationType: land.irrigationType,
                surveyNumber: land.surveyNumber || `SN-${Math.floor(Math.random() * 10000)}`
            };

            if (land.isNew) {
                await axiosInstance.post(`/farmers/${currentFarmerId}/lands`, landPayload);
            } else {
                await axiosInstance.put(`/lands/${land.id}`, landPayload);
            }
        }

        // Reload fresh data to get proper IDs for new lands
        const landsRes = await axiosInstance.get(`/farmers/${currentFarmerId}/lands`);
        const mappedLands = landsRes.data.map(l => ({
            id: l.landId,
            isNew: false,
            location: l.location || "",
            landSize: l.area && l.areaUnit ? `${l.area} ${l.areaUnit}` : "",
            landType: "Owned",
            mainCrops: "",
            irrigationType: l.irrigationType || "",
            farmingType: "Conventional Farming",
            soilType: l.soilType || "",
        }));
        setLands(mappedLands);
        setIsEditing(false);
        alert("Profile updated successfully!");
    } catch (err) {
        console.error("Failed to save profile:", err);
        alert(err.message || "Failed to save profile changes.");
    } finally {
        setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading && !isEditing) {
      return <Loader />;
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <p className="profile-eyebrow">CROPCARE AI</p>
          <h1>My Profile</h1>
          <p className="profile-subtitle">Manage your personal information and agricultural land details.</p>
        </div>
        <div className="profile-header-actions">
          {!isEditing ? (
            <button type="button" className="profile-edit-btn" onClick={() => setIsEditing(true)}>
              ✏️ Edit Profile
            </button>
          ) : (
            <>
              <button type="button" className="profile-cancel-btn" onClick={handleCancel}>Cancel</button>
              <button type="button" className="profile-save-btn" onClick={handleSave}>Save Changes</button>
            </>
          )}
          <button type="button" className="profile-logout-btn" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </div>

      {error && <div className="error-state" style={{ color: 'red', padding: '1rem', textAlign: 'center' }}>{error}</div>}

      <section className="profile-card">
        <div className="profile-identity">
          <div className="profile-avatar">{profile.name ? profile.name.charAt(0).toUpperCase() : "F"}</div>
          <div>
            <h2>{profile.name}</h2>
            <p>Farmer</p>
          </div>
        </div>
        <div className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h3>Personal Information</h3>
              <p>Your basic personal and contact information.</p>
            </div>
          </div>
          <div className="profile-grid">
            <div className="profile-field">
              <label htmlFor="name">Full Name</label>
              {isEditing ? (
                <input id="name" type="text" name="name" value={profile.name} onChange={handleProfileChange} />
              ) : (
                <div className="profile-value">{profile.name}</div>
              )}
            </div>
            <div className="profile-field">
              <label htmlFor="phone">Phone Number</label>
              {isEditing ? (
                <input id="phone" type="tel" name="phone" value={profile.phone} onChange={handleProfileChange} />
              ) : (
                <div className="profile-value">{profile.phone || "Not provided"}</div>
              )}
            </div>
            <div className="profile-field">
              <label htmlFor="email">Email Address</label>
              {isEditing ? (
                <input id="email" type="email" name="email" value={profile.email} onChange={handleProfileChange} disabled />
              ) : (
                <div className="profile-value">{profile.email}</div>
              )}
            </div>
            <div className="profile-field">
              <label htmlFor="village">Village</label>
              {isEditing ? (
                <input id="village" type="text" name="village" value={profile.village} onChange={handleProfileChange} />
              ) : (
                <div className="profile-value">{profile.village || "Not provided"}</div>
              )}
            </div>
            <div className="profile-field">
              <label htmlFor="district">District</label>
              {isEditing ? (
                <input id="district" type="text" name="district" value={profile.district} onChange={handleProfileChange} />
              ) : (
                <div className="profile-value">{profile.district || "Not provided"}</div>
              )}
            </div>
            <div className="profile-field">
              <label htmlFor="state">State</label>
              {isEditing ? (
                <input id="state" type="text" name="state" value={profile.state} onChange={handleProfileChange} />
              ) : (
                <div className="profile-value">{profile.state || "Not provided"}</div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="profile-section profile-agriculture-section">
        <div className="profile-section-heading">
          <div>
            <h3>Agricultural Information</h3>
            <p>Manage information about your agricultural lands.</p>
          </div>
          {isEditing && (
            <button type="button" className="profile-add-land-btn" onClick={handleAddLand}>+ Add New Land</button>
          )}
        </div>
        <div className="profile-lands">
          {lands.map((land, index) => (
            <div className="profile-land-card" key={land.id}>
              <div className="profile-land-header">
                <div className="profile-land-title">
                  <div className="profile-land-icon">🌱</div>
                  <div>
                    <h4>Land {index + 1}</h4>
                    <p>{land.location || "Location not added"}</p>
                  </div>
                </div>
                {isEditing && (
                  <button type="button" className="profile-remove-land-btn" onClick={() => handleRemoveLand(land.id)}>Remove</button>
                )}
              </div>
              <div className="profile-grid">
                <div className="profile-field">
                  <label>Land Location</label>
                  {isEditing ? (
                    <input type="text" name="location" value={land.location} onChange={(event) => handleLandChange(land.id, event)} placeholder="Example: Avinashi" />
                  ) : (
                    <div className="profile-value">{land.location || "Not provided"}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Land Size</label>
                  {isEditing ? (
                    <input type="text" name="landSize" value={land.landSize} onChange={(event) => handleLandChange(land.id, event)} placeholder="Example: 3.5 Acres" />
                  ) : (
                    <div className="profile-value">{land.landSize || "Not provided"}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Land Type</label>
                  {isEditing ? (
                    <select name="landType" value={land.landType} onChange={(event) => handleLandChange(land.id, event)}>
                      <option value="Owned">Owned</option>
                      <option value="Leased">Leased</option>
                      <option value="Shared">Shared</option>
                    </select>
                  ) : (
                    <div className="profile-value">{land.landType}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Main Crops</label>
                  {isEditing ? (
                    <input type="text" name="mainCrops" value={land.mainCrops} onChange={(event) => handleLandChange(land.id, event)} placeholder="Example: Tomato, Rice" />
                  ) : (
                    <div className="profile-value">{land.mainCrops || "Not provided"}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Irrigation Type</label>
                  {isEditing ? (
                    <select name="irrigationType" value={land.irrigationType} onChange={(event) => handleLandChange(land.id, event)}>
                      <option value="Drip Irrigation">Drip Irrigation</option>
                      <option value="Sprinkler Irrigation">Sprinkler Irrigation</option>
                      <option value="Canal Irrigation">Canal Irrigation</option>
                      <option value="Borewell">Borewell</option>
                      <option value="Rainfed">Rainfed</option>
                    </select>
                  ) : (
                    <div className="profile-value">{land.irrigationType}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Farming Type</label>
                  {isEditing ? (
                    <select name="farmingType" value={land.farmingType} onChange={(event) => handleLandChange(land.id, event)}>
                      <option value="Conventional Farming">Conventional Farming</option>
                      <option value="Organic Farming">Organic Farming</option>
                      <option value="Natural Farming">Natural Farming</option>
                      <option value="Mixed Farming">Mixed Farming</option>
                    </select>
                  ) : (
                    <div className="profile-value">{land.farmingType}</div>
                  )}
                </div>
                <div className="profile-field">
                  <label>Soil Type</label>
                  {isEditing ? (
                    <select name="soilType" value={land.soilType} onChange={(event) => handleLandChange(land.id, event)}>
                      <option value="Red Soil">Red Soil</option>
                      <option value="Black Soil">Black Soil</option>
                      <option value="Alluvial Soil">Alluvial Soil</option>
                      <option value="Sandy Soil">Sandy Soil</option>
                      <option value="Clay Soil">Clay Soil</option>
                      <option value="Loamy Soil">Loamy Soil</option>
                    </select>
                  ) : (
                    <div className="profile-value">{land.soilType}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {isEditing && (
          <button type="button" className="profile-add-land-bottom-btn" onClick={handleAddLand}>+ Add Another Land</button>
        )}
      </section>

      <section className="profile-account-card">
        <div className="profile-account-icon">🔐</div>
        <div>
          <h3>Account Information</h3>
          <p>Your account and authentication details are securely managed.</p>
        </div>
      </section>
    </div>
  );
};

export default Profile;