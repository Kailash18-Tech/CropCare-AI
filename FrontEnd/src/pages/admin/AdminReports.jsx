import React, { useState, useEffect } from "react";

import AdminReportFilter from "../../components/admin/AdminReports/AdminReportFilter";
import AdminReportTable from "../../components/admin/AdminReports/AdminReportTable";
import Loader from "../../components/common/Loader";
import api from "../../api/axiosConfig";

import "../../styles/admin/AdminReports.css";

export default function AdminReports() {
  /* =====================================================
     REPORT DATA
     ===================================================== */

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use the existing API /reports to fetch all reports
      const response = await api.get("/reports");

      // If it's paginated, response.data might be a Page object (content array)
      const data = response.data.content || response.data;

      const mapped = data.map((r) => ({
        id: r.id || r.reportId,
        title: r.title || `Report #${r.id || r.reportId}`,
        type: r.reportType || "General",
        district: r.district || "N/A",
        date: r.reportDate ? new Date(r.reportDate).toLocaleDateString() : "N/A",
        status: r.status || "Pending",
      }));
      setReports(mapped);
    } catch (err) {
      console.error("Failed to fetch reports", err);
      setError("Failed to load reports from server.");
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     FILTER STATE
     ===================================================== */

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  /* =====================================================
     FILTER REPORTS
     ===================================================== */

  const filteredReports = reports.filter((report) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      report.title.toLowerCase().includes(search) ||
      report.type.toLowerCase().includes(search) ||
      report.district.toLowerCase().includes(search);

    const matchesDistrict =
      selectedDistrict === "all" ||
      report.district === selectedDistrict;

    const matchesType =
      selectedType === "all" ||
      report.type === selectedType;

    return (
      matchesSearch &&
      matchesDistrict &&
      matchesType
    );
  });

  /* =====================================================
     REMOVE REPORT
     ===================================================== */

  const handleRemoveReport = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this report?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/reports/${id}`);
      setReports((currentReports) =>
        currentReports.filter(
          (report) => report.id !== id
        )
      );
    } catch (err) {
      console.error("Failed to delete report", err);
      alert("Failed to delete report.");
    }
  };

  /* =====================================================
     PAGE
     ===================================================== */

  return (
    <div className="admin-reports-page">

      {/* Page Header */}

      <div className="admin-reports-page-header">

        <div>
          <h1>
            Reports
          </h1>

          <p>
            View and manage reports generated
            in CropCare AI.
          </p>
        </div>

      </div>

      {/* Filter */}

      <AdminReportFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedDistrict={selectedDistrict}
        onDistrictChange={setSelectedDistrict}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
      />

      {/* Table */}

      {loading ? (
        <Loader />
      ) : error ? (
        <div style={{ color: "red", padding: "20px", textAlign: "center" }}>{error}</div>
      ) : (
        <AdminReportTable
          reports={filteredReports}
          onRemove={handleRemoveReport}
        />
      )}

    </div>
  );
}