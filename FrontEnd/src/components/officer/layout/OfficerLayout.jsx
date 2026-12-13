import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import OfficerSidebar from "./OfficerSidebar";
import OfficerTopbar from "./OfficerTopbar";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axiosConfig";

import "../../../styles/officer/OfficerLayout.css";

export default function OfficerLayout() {
const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
const [mobileOpen, setMobileOpen] = useState(false);
const { user, updateUser } = useAuth();

useEffect(() => {
  const fetchUserName = async () => {
    if (user?.id && !user?.profileLoaded) {
      try {
        const res = await api.get(`/users/${user.id}`);
        updateUser({
          ...res.data,
          name: res.data.fullName,
          profileLoaded: true
        });
      } catch (err) {
        if (err.response?.status === 404) {
          // Profile genuinely does not exist yet.
          updateUser({ profileLoaded: true });
        } else {
          console.error("Failed to fetch officer profile", err);
        }
      }
    }
  };
  fetchUserName();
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
className={`officer-shell ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
>

  {/* Mobile overlay */}
  <div
    className={`officer-sidebar-scrim ${
      mobileOpen ? "show" : ""
    }`}
    onClick={closeMobileSidebar}
  />

  {/* Sidebar */}
  <OfficerSidebar
    collapsed={sidebarCollapsed}
    mobileOpen={mobileOpen}
    onToggle={toggleSidebar}
    onClose={closeMobileSidebar}
  />

  {/* Main area */}
  <div className="officer-main">

    {/* Topbar */}
    <OfficerTopbar
      onMobileMenu={openMobileSidebar}
    />

    {/* Page content */}
    <main className="officer-content">
      <Outlet />
    </main>

  </div>
</div>


);
}
