import { useState, useEffect } from "react";
import api from "../../api/axiosConfig";

import OfficerReportStats from "../../components/officer/reports/OfficerReportStats";
import OfficerReportFilters from "../../components/officer/reports/OfficerReportFilters";
import OfficerReportTable from "../../components/officer/reports/OfficerReportTable";

import "../../styles/officer/OfficerReports.css";

export default function OfficerReports() {
  const [filters, setFilters] = useState({
    district: "All Districts",
    date: "All Dates",
  });
  const [reportsData, setReportsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const res = await api.get("/reports?size=100");
        const reports = res.data.content || [];

        const mapped = reports.map(r => ({
          id: r.id,
          crop: r.crop || "N/A",
          disease: r.disease || "N/A",
          district: r.district || "Unknown",
          farmer: r.farmerName || "Unknown",
          date: r.reportDate ? new Date(r.reportDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "N/A",
          rawDate: r.reportDate ? new Date(r.reportDate) : null,
          status: r.status === "GENERATED" || !r.status ? "Generated" : r.status
        }));

        setReportsData(mapped);
      } catch (err) {
        console.error("Error fetching reports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="officer-reports-page">

      {/* Page Header */}
      <div className="officer-reports-header">
        <p className="officer-reports-label">
          Officer Dashboard
        </p>

        <h1>Reports & Analytics</h1>

        <p className="officer-reports-description">
          View reports generated from crop disease scans
          submitted by farmers.
        </p>
      </div>

      {/* Statistics
      <section className="officer-reports-section">
        <OfficerReportStats />
      </section> */}

      {/* Filters */}
      <section className="officer-reports-section">
        <OfficerReportFilters
          onFilterChange={setFilters}
        />
      </section>

      {/* Reports Table */}
      <section className="officer-reports-section">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Loading reports...</div>
        ) : (
          <OfficerReportTable
            reportsData={reportsData}
            filters={filters}
          />
        )}
      </section>

    </div>
  );
}