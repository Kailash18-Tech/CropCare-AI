import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import "../../styles/admin/AdminProfile.css";

/**
 * Admin Profile — mirrors OfficerProfile architecture exactly.
 *
 * Data flow:
 *   1. AdminLayout fetches GET /api/users/{user.id} on mount, sets profileLoaded=true
 *   2. This page reads from user.profileLoaded (no duplicate API call)
 *   3. Save: PUT /api/users/{user.id}  with only fields accepted by UpdateUserRequest
 *      { fullName, phone, district, state }
 *      phone sanitized to 10 digits (backend @Pattern: ^[0-9]{10}$)
 *   4. On 404 during save: POST /api/users to create profile
 *   5. After save: updateUser() immediately updates AuthContext + localStorage
 *      → Topbar re-renders with new name without page reload
 *
 * PUT payload matches UpdateUserRequest exactly:
 *   fullName  — @NotBlank, @Size(2,100)
 *   phone     — @Pattern(^[0-9]{10}$)   ← must strip +91, spaces, etc.
 *   district  — String (optional)
 *   state     — String (optional)
 *
 * Fields NOT sent in PUT (unsupported by UpdateUserRequest):
 *   email, role, roleId, gender, dateOfBirth
 */
const AdminProfile = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
    district: "",
    state: "",
    designation: "System Administrator",
    department: "Department of Agriculture",
  });

  // ── Hydrate profile from AuthContext (set by AdminLayout) ─────────────────
  // AdminLayout already fetched GET /api/users/{user.id} and merged the result
  // into AuthContext via updateUser(). We read it here — no duplicate API call.
  useEffect(() => {
    if (user?.profileLoaded) {
      setProfile(prev => ({
        ...prev,
        name: user.fullName || user.name || "",
        phone: user.phone || "",
        email: user.email || "",
        district: user.district || "",
        state: user.state || "Tamil Nadu",
      }));
    }
  }, [user?.profileLoaded, user?.fullName, user?.name, user?.phone, user?.district]);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile(current => ({ ...current, [name]: value }));
  };

  const handleSave = async () => {
    if (!user?.id) return;

    setSaving(true);
    try {
      // Sanitize phone to exactly 10 digits — backend requires ^[0-9]{10}$
      const sanitizedPhone = profile.phone.replace(/[^0-9]/g, "").slice(-10);

      // Exact UpdateUserRequest fields only — nothing else
      const updateData = {
        fullName: profile.name,
        phone: sanitizedPhone || undefined,
        district: profile.district || undefined,
        state: profile.state || undefined,
      };

      try {
        await api.put(`/users/${user.id}`, updateData);
      } catch (err) {
        if (err.response?.status === 404) {
          // Profile row doesn't exist yet — create it
          await api.post("/users", {
            userId: user.id,
            email: user.email,
            role: user.role || "ADMIN",
            fullName: profile.name,
            phone: sanitizedPhone || undefined,
            district: profile.district || undefined,
            state: profile.state || undefined,
          });
        } else {
          throw err;
        }
      }

      // Immediately update AuthContext so Topbar reflects new name
      if (updateUser) {
        updateUser({
          name: profile.name,
          fullName: profile.name,
          phone: sanitizedPhone,
          district: profile.district,
          state: profile.state,
        });
      }

      setIsEditing(false);
      alert("Profile updated successfully.");
    } catch (err) {
      console.error("Failed to save admin profile:", err);
      const detail = err.response?.data?.message || err.response?.data || "";
      alert(`Unable to save profile. Please try again.\n${detail}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => setIsEditing(false);

  const handleLogout = () => navigate("/login");

  // Show loading spinner until AdminLayout hydrates the profile
  if (!user?.profileLoaded) {
    return (
      <div className="admin-profile-page">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="admin-profile-page">

      {/* =================================
          PAGE HEADER
      ================================== */}

      <div className="admin-profile-header">

        <div>
          <p className="admin-profile-eyebrow">
            CROPCARE AI
          </p>

          <h1>Admin Profile</h1>

          <p className="admin-profile-subtitle">
            Manage your administrator profile and system account information.
          </p>
        </div>

        <div className="admin-profile-header-actions">

          {!isEditing ? (
            <button
              type="button"
              className="admin-profile-edit-btn"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit Profile
            </button>
          ) : (
            <>
              <button
                type="button"
                className="admin-profile-cancel-btn"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="admin-profile-save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </>
          )}

          <button
            type="button"
            className="admin-profile-logout-btn"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>

        </div>

      </div>


      {/* =================================
          MAIN PROFILE CARD
      ================================== */}

      <section className="admin-profile-card">

        {/* Admin Identity */}

        <div className="admin-profile-identity">

          <div className="admin-profile-avatar">
            {profile.name ? profile.name.charAt(0).toUpperCase() : "A"}
          </div>

          <div className="admin-profile-identity-content">

            <div className="admin-profile-name-row">

              <h2>{profile.name || "Admin User"}</h2>

              <span className="admin-profile-status">
                Active
              </span>

            </div>

            <p>
              {profile.designation}
            </p>

            {profile.district && (
              <span>
                Employee ID: {profile.district}
              </span>
            )}

          </div>

        </div>


        {/* =================================
            PERSONAL INFORMATION
        ================================== */}

        <div className="admin-profile-section">

          <div className="admin-profile-section-heading">
            <div>
              <h3>Personal Information</h3>
              <p>Your basic personal and contact information.</p>
            </div>
          </div>

          <div className="admin-profile-grid">

            {/* Full Name */}
            <div className="admin-profile-field">
              <label htmlFor="admin-name">Full Name</label>
              {isEditing ? (
                <input
                  id="admin-name"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                />
              ) : (
                <div className="admin-profile-value">
                  {profile.name || "—"}
                </div>
              )}
            </div>

            {/* Phone */}
            <div className="admin-profile-field">
              <label htmlFor="admin-phone">Phone Number</label>
              {isEditing ? (
                <input
                  id="admin-phone"
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="10-digit number"
                />
              ) : (
                <div className="admin-profile-value">
                  {profile.phone || "—"}
                </div>
              )}
            </div>

            {/* Email — permanently read-only, never editable */}
            <div className="admin-profile-field">
              <label htmlFor="admin-email">Email Address</label>
              {/*
                Email is the authentication identity.
                It must NEVER be editable — not during view, not during edit.
              */}
              <div className="admin-profile-value admin-profile-readonly">
                {profile.email || user?.email || "—"}
              </div>
            </div>

            {/* District */}
            <div className="admin-profile-field">
              <label htmlFor="admin-district">District</label>
              {isEditing ? (
                <input
                  id="admin-district"
                  type="text"
                  name="district"
                  value={profile.district}
                  onChange={handleProfileChange}
                />
              ) : (
                <div className="admin-profile-value">
                  {profile.district || "—"}
                </div>
              )}
            </div>

          </div>

        </div>


        {/* =================================
            ADMINISTRATION INFORMATION
        ================================== */}

        <div className="admin-profile-section">

          <div className="admin-profile-section-heading">
            <div>
              <h3>Administration Information</h3>
              <p>Your administrative role and organizational details.</p>
            </div>
          </div>

          <div className="admin-profile-grid">

            {/* Designation */}
            <div className="admin-profile-field">
              <label htmlFor="admin-designation">Designation</label>
              <div className="admin-profile-value admin-profile-readonly">
                {profile.designation}
              </div>
            </div>

            {/* Department */}
            <div className="admin-profile-field">
              <label htmlFor="admin-department">Department</label>
              <div className="admin-profile-value admin-profile-readonly">
                {profile.department}
              </div>
            </div>

            {/* Organization */}
            <div className="admin-profile-field">
              <label htmlFor="admin-organization">Organization</label>
              <div className="admin-profile-value admin-profile-readonly">
                CropCare AI
              </div>
            </div>

            {/* System Role */}
            <div className="admin-profile-field">
              <label htmlFor="admin-role">System Role</label>
              <div className="admin-profile-value admin-profile-readonly">
                {user?.role || "ADMIN"}
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* =================================
          SYSTEM ACCESS
      ================================== */}

      <section className="admin-profile-access-card">

        <div className="admin-profile-access-icon">
          🛡️
        </div>

        <div className="admin-profile-access-content">

          <div className="admin-profile-access-heading">

            <div>
              <h3>System Access</h3>
              <p>
                Your administrator account has system-wide management privileges.
              </p>
            </div>

            <span className="admin-profile-access-badge">
              Super Administrator
            </span>

          </div>


          <div className="admin-profile-permissions">
            <span>✓ User Management</span>
            <span>✓ Officer Management</span>
            <span>✓ Farmer Management</span>
            <span>✓ Notifications</span>
            <span>✓ Reports &amp; Analytics</span>
            <span>✓ System Settings</span>
          </div>

        </div>

      </section>


      {/* =================================
          ACCOUNT INFORMATION
      ================================== */}

      <section className="admin-profile-account-card">

        <div className="admin-profile-account-icon">
          🔐
        </div>

        <div className="admin-profile-account-content">

          <h3>Account Information</h3>

          <p>
            Your authentication credentials are securely managed by the
            CropCare AI authentication service.
          </p>

          <div className="admin-profile-account-status">
            <span className="admin-profile-account-dot"></span>
            Account is active and secure
          </div>

        </div>

      </section>

    </div>
  );
};

export default AdminProfile;
