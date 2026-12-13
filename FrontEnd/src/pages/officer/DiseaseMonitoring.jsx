import { useState, useEffect } from "react";
import api from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";

import DiseaseStats from "../../components/officer/disease/DiseaseStats";
import DiseaseSearch from "../../components/officer/disease/DiseaseSearch";
import DiseaseCard from "../../components/officer/disease/DiseaseCard";
import DiseaseTable from "../../components/officer/disease/DiseaseTable";

import "../../styles/officer/DiseaseMonitoring.css";

// Disease cases will be fetched from API

export default function DiseaseMonitoring() {
  const { user } = useAuth();
  const district = user?.district || "Tiruppur";

  const [diseaseCases, setDiseaseCases] = useState([]);
  const [totalReports, setTotalReports] = useState(0);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [diseaseFilter, setDiseaseFilter] = useState("All");
  const [villageFilter, setVillageFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  useEffect(() => {
    const fetchDiseaseReports = async () => {
      try {
        setLoading(true);

        const url = `/diseases/reports?district=${district}`;
        const res = await api.get(url);

        const reports = Array.isArray(res.data) ? res.data : [];
        setTotalReports(reports.length);

        // Map backend report DTO to UI expected format
        const mapped = reports
          .filter(r => r.diseaseName != null) // Only disease reports
          .map(r => ({
            id: r.id,
            farmer: r.farmerName || "Unknown",
            crop: r.cropName || "Unknown",
            disease: r.diseaseName,
            village: r.district || "Unknown",
            severity: r.severity === "CRITICAL" || r.severity === "HIGH" ? "High" :
                      r.severity === "MODERATE" || r.severity === "MEDIUM" ? "Medium" : "Low",
            date: r.detectedAt ? new Date(r.detectedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "Recently",
          }));

        setDiseaseCases(mapped);
      } catch (err) {
        console.error("Error fetching disease reports:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDiseaseReports();
  }, [district]);

  /* =========================================================
     FILTER DISEASE CASES
     ========================================================= */

  const filteredCases = diseaseCases.filter((item) => {

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      item.farmer.toLowerCase().includes(search) ||
      item.crop.toLowerCase().includes(search) ||
      item.disease.toLowerCase().includes(search) ||
      item.village.toLowerCase().includes(search);

    const matchesDisease =
      diseaseFilter === "All" ||
      item.disease === diseaseFilter;

    const matchesVillage =
      villageFilter === "All" ||
      item.village === villageFilter;

    const matchesSeverity =
      severityFilter === "All" ||
      item.severity === severityFilter;

    return (
      matchesSearch &&
      matchesDisease &&
      matchesVillage &&
      matchesSeverity
    );
  });

  return (
    <div className="disease-monitoring-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="disease-monitoring-header">
        <div>
          <h1>Disease Monitoring</h1>

          <p>
            Monitor crop disease reports and identify disease
            trends across your district.
          </p>
        </div>
      </div>


      {/* =====================================================
          STATISTICS
          ===================================================== */}

      <DiseaseStats
        diseaseCases={filteredCases}
        totalReports={totalReports}
      />


      {/* =====================================================
          SEARCH & FILTER
          ===================================================== */}

      <DiseaseSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        diseaseFilter={diseaseFilter}
        setDiseaseFilter={setDiseaseFilter}
        villageFilter={villageFilter}
        setVillageFilter={setVillageFilter}
        severityFilter={severityFilter}
        setSeverityFilter={setSeverityFilter}
      />


      {/* =====================================================
          DISEASE CASE CARDS
          ===================================================== */}

      <DiseaseCard diseaseCases={filteredCases} />


      {/* =====================================================
          DISEASE TABLE
          ===================================================== */}

      <DiseaseTable diseaseCases={filteredCases} />

    </div>
  );
}