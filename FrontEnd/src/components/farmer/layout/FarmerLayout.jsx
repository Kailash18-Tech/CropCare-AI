import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import FarmerSidebar from "./FarmerSidebar";
import FarmerTopbar from "./FarmerTopbar";
import { useAuth } from "../../../context/AuthContext";
import axiosInstance from "../../../api/axiosConfig";

import "../../../styles/farmer/FarmerLayout.css";
export default function FarmerLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, updateUser } = useAuth();

  useEffect(() => {
    const fetchUserName = async () => {
      if (user?.id && !user?.name) {
        try {
          const res = await axiosInstance.get(`/users/${user.id}`);
          updateUser({ name: res.data.fullName });
        } catch (err) {
          console.error("Failed to fetch user profile", err);
        }
      }
    };
    fetchUserName();
  }, [user?.id, user?.name]);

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
      className={`farmer-shell ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      {/* Mobile overlay */}
      <div
        className={`farmer-sidebar-scrim ${
          mobileOpen ? "show" : ""
        }`}
        onClick={closeMobileSidebar}
      />

      {/* Sidebar */}
      <FarmerSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onToggle={toggleSidebar}
        onClose={closeMobileSidebar}
      />

      {/* Main area */}
      <div className="farmer-main">

        {/* Topbar */}
        <FarmerTopbar
          onMobileMenu={openMobileSidebar}
          farmerName={user?.name}
        />

        {/* Page content */}
        <main className="farmer-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}