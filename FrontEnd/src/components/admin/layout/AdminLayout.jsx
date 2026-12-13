import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axiosConfig";

import "../../../styles/admin/AdminLayout.css";

export default function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, updateUser } = useAuth();

  // Hydrate the authenticated admin's profile from user-service on first load.
  // Step 1: GET /api/users/{user.id}  — fast path (id from JWT matches user-service)
  // Step 2: GET /api/users/email/{user.email}  — fallback when Step 1 returns 404.
  //          This happens when the admin account was deleted+recreated, giving a new
  //          userId in auth-service while the JWT still carries the old id.
  //          We correct user.id in AuthContext so all subsequent PUT calls use the
  //          real canonical userId that user-service actually recognizes.
  useEffect(() => {
    const fetchAdminProfile = async () => {
      if (user?.id && !user?.profileLoaded) {
        try {
          // --- Step 1: lookup by userId (fast path) ---
          const res = await api.get(`/users/${user.id}`);
          updateUser({
            ...res.data,
            name: res.data.fullName,
            profileLoaded: true,
          });
        } catch (err) {
          if (err.response?.status === 404) {
            // Step 1 failed. The JWT userId does not match any profile row.
            // This is the "stale ID" scenario: account was deleted and recreated.
            // Fall back to email lookup — email is the stable login identity.
            if (user?.email) {
              try {
                const emailRes = await api.get(
                  `/users/email/${encodeURIComponent(user.email)}`
                );
                // Found the profile under a different userId.
                // Patch AuthContext so user.id is the real userId user-service knows.
                updateUser({
                  ...emailRes.data,
                  id: emailRes.data.userId,       // correct the stale id
                  userId: emailRes.data.userId,   // keep userId in sync
                  name: emailRes.data.fullName,
                  profileLoaded: true,
                });
              } catch (emailErr) {
                if (emailErr.response?.status === 404) {
                  // Genuinely no profile row for this admin yet — blank form.
                  updateUser({ profileLoaded: true });
                } else {
                  console.error("Failed to fetch admin profile by email:", emailErr);
                  updateUser({ profileLoaded: true });
                }
              }
            } else {
              // No email available — cannot do fallback lookup.
              updateUser({ profileLoaded: true });
            }
          } else {
            console.error("Failed to fetch admin profile:", err);
            updateUser({ profileLoaded: true });
          }
        }
      }
    };
    fetchAdminProfile();
  }, [user?.id, user?.profileLoaded]);



  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const openMobileSidebar = () => {
    setMobileOpen(true);
  };

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <div
      className={`admin-shell ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      {/* =========================
          MOBILE OVERLAY
      ========================= */}

      <div
        className={`admin-sidebar-scrim ${
          mobileOpen ? "show" : ""
        }`}
        onClick={closeMobileSidebar}
      />

      {/* =========================
          SIDEBAR
      ========================= */}

      <AdminSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onToggle={toggleSidebar}
        onClose={closeMobileSidebar}
      />

      {/* =========================
          MAIN AREA
      ========================= */}

      <div className="admin-main">

        {/* Topbar */}

        <AdminTopbar
          onMobileMenu={openMobileSidebar}
        />

        {/* Page Content */}

        <main className="admin-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}