
import React, { useState, useEffect } from "react";

import AdminStatCard from "../../components/admin/dashboard/AdminStatCard";
import AdminQuickActions from "../../components/admin/dashboard/AdminQuickActions";
import AdminFeatureOverview from "../../components/admin/dashboard/AdminFeatureOverview";
import AdminOverview from "../../components/admin/dashboard/AdminOverview";

import api from "../../api/axiosConfig";
import "../../styles/admin/AdminDashboard.css";

export default function AdminDashboard() {
  const [totalOfficers, setTotalOfficers] = useState(null);
  const [totalUsers, setTotalUsers] = useState(null);
  const [totalReports, setTotalReports] = useState(null);
  const [totalFarmers, setTotalFarmers] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        const [officersRes, usersRes, reportsRes, farmersRes] = await Promise.allSettled([
          api.get('/users/count/officers'),
          api.get('/users/count'),
          api.get('/reports/statistics'),
          api.get('/farmers')
        ]);

        if (officersRes.status === 'fulfilled') {
          setTotalOfficers(officersRes.value.data);
        } else {
          setTotalOfficers("Unavailable");
        }

        if (usersRes.status === 'fulfilled') {
          setTotalUsers(usersRes.value.data);
        } else {
          setTotalUsers("Unavailable");
        }

        if (reportsRes.status === 'fulfilled' && reportsRes.value.data) {
          setTotalReports(reportsRes.value.data.totalScanReports);
        } else {
          setTotalReports("Unavailable");
        }

        if (farmersRes.status === 'fulfilled' && Array.isArray(farmersRes.value.data)) {
          setTotalFarmers(farmersRes.value.data.length);
        } else {
          setTotalFarmers("Unavailable");
        }
      } catch (error) {
        console.error("Error fetching admin dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const stats = [
    {
      icon: "👔",
      title: "Total Officers",
      value: totalOfficers !== null ? totalOfficers : "Loading...",
      description: "Active system officers",
      trend: "-",
    },
    {
      icon: "👥",
      title: "Total Users",
      value: totalUsers !== null ? totalUsers : "Loading...",
      description: "Registered platform users",
      trend: "-",
    },
    {
      icon: "🩺",
      title: "Reports / Scans",
      value: totalReports !== null ? totalReports : "Loading...",
      description: "Total disease scans",
      trend: "-",
    },
    {
      icon: "🌾",
      title: "Total Farmers",
      value: totalFarmers !== null ? totalFarmers : "Loading...",
      description: "Registered farmers",
      trend: "-",
    },
  ];

  if (loading) {
    return <div className="admin-dashboard"><p style={{padding: '2rem'}}>Loading dashboard...</p></div>;
  }

  return (
    <div className="admin-dashboard">

      {/* =========================
          DASHBOARD HEADER
      ========================= */}

      <div className="admin-dashboard-header">
        <div>
          <span className="admin-dashboard-eyebrow">
            Admin Workspace
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Monitor and manage the CropCare AI platform.
          </p>
        </div>
      </div>

      {/* =========================
          STATISTICS
      ========================= */}

      <section className="admin-stats-grid">
        {stats.map((stat) => (
          <AdminStatCard
            key={stat.title}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            trend={stat.trend}
          />
        ))}
      </section>

      {/* =========================
          SYSTEM OVERVIEW
      ========================= */}

      <AdminOverview />

      {/* =========================
          QUICK ACTIONS
      ========================= */}

      <AdminQuickActions />

      {/* =========================
          CROPCARE AI FEATURES
      ========================= */}

      <AdminFeatureOverview />

    </div>
  );
}
