import { useMemo, useState, useEffect } from "react";

import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";

import FarmerStats from "../../components/officer/farmer/FarmerStats";
import FarmerSearch from "../../components/officer/farmer/FarmerSearch";
import FarmerTable from "../../components/officer/farmer/FarmerTable";
import FarmerCard from "../../components/officer/farmer/FarmerCard";

import "../../styles/officer/FarmerManagement.css";


/* =========================================================
   FARMER DATA
========================================================= */

// Fetching farmers from API directly.


/* =========================================================
   PAGE
========================================================= */

export default function FarmerManagement() {
  const { user } = useAuth();
  const district = user?.district || "Tiruppur";

  const [farmers, setFarmers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [farmersRes, reportsRes] = await Promise.allSettled([
          api.get('/farmers'),
          api.get('/reports')
        ]);

        if (farmersRes.status === 'fulfilled') {
          const allFarmers = farmersRes.value.data || [];
          const mapped = allFarmers.map(f => ({
            id: f.farmerCode || `FC-${f.farmerId}`,
            name: f.fatherName || `Farmer ${f.farmerCode || f.farmerId}`,
            phone: f.phone || "N/A",
            village: f.village || "Unknown",
            crops: "N/A",
            status: f.status === 'ACTIVE' ? 'Active' : (f.status || 'Pending'),
            joined: f.createdAt ? new Date(f.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "N/A",
            district: f.district
          }));
          setFarmers(mapped);
        }

        if (reportsRes.status === 'fulfilled') {
          setReports(reportsRes.value.data.content || []);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  /* =======================================================
     SEARCH & FILTER STATE
  ======================================================= */

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [villageFilter, setVillageFilter] = useState("All");


  /* =======================================================
     FILTER FARMERS
  ======================================================= */

  const filteredFarmers = useMemo(() => {

    return farmers.filter((farmer) => {

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        search === "" ||
        farmer.name.toLowerCase().includes(search) ||
        farmer.id.toLowerCase().includes(search) ||
        farmer.phone.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        farmer.status === statusFilter;

      const matchesVillage =
        villageFilter === "All" ||
        farmer.village === villageFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesVillage
      );
    });

  }, [
    farmers,
    searchTerm,
    statusFilter,
    villageFilter,
  ]);


  /* =======================================================
     VIEW FARMER
  ======================================================= */

  const handleViewFarmer = (farmer) => {

    console.log("Selected farmer:", farmer);

    alert(
      `Farmer: ${farmer.name}\n` +
      `Farmer ID: ${farmer.id}\n` +
      `Village: ${farmer.village}\n` +
      `Status: ${farmer.status}`
    );
  };


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="farmer-management-page">

      {/* ===================================================
          PAGE INTRODUCTION
      =================================================== */}

      <div className="farmer-management-intro">

        <div>
          <h1>Farmer Management</h1>

          <p>
            Manage and monitor registered farmers
            in your district.
          </p>
        </div>

      </div>


      {/* ===================================================
          STATISTICS
      =================================================== */}

      <FarmerStats farmers={farmers} reports={reports} />


      {/* ===================================================
          FARMER DIRECTORY
      =================================================== */}

      <section className="farmer-directory">

        {/* Section Header */}

        <div className="farmer-directory-header">

          <div>
            <h2>Farmer Directory</h2>

            <p>
              View, search and manage farmers
              registered in your district.
            </p>
          </div>

          <span className="farmer-count">
            {filteredFarmers.length} Farmers
          </span>

        </div>


        {/* =================================================
            SEARCH & FILTER
        ================================================= */}

        <FarmerSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          villageFilter={villageFilter}
          setVillageFilter={setVillageFilter}
        />


        {/* =================================================
            DESKTOP TABLE
        ================================================= */}

        <div className="farmer-desktop-view">

          <FarmerTable
            farmers={filteredFarmers}
            onView={handleViewFarmer}
          />

        </div>


        {/* =================================================
            MOBILE CARDS
        ================================================= */}

        <div className="farmer-mobile-view">

          {filteredFarmers.length > 0 ? (

            filteredFarmers.map((farmer) => (

              <FarmerCard
                key={farmer.id}
                farmer={farmer}
                onView={handleViewFarmer}
              />

            ))

          ) : (

            <div className="farmer-mobile-empty">
              No farmers found.
            </div>

          )}

        </div>

      </section>

    </div>
  );
}