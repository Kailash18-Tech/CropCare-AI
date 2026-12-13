import { useState, useEffect } from "react";
import api from "../../api/axiosConfig";

import MandiDistrictSelect from "../../components/officer/mandi/MandiDistrictSelect";
import MandiStats from "../../components/officer/mandi/MandiStats";
import MandiTable from "../../components/officer/mandi/MandiTable";
import MandiCard from "../../components/officer/mandi/MandiCard";

import "../../styles/officer/MandiMonitoring.css";

export default function AdminMandiMonitoring() {
  const [selectedDistrict, setSelectedDistrict] = useState("Tiruppur");
  const [marketMap, setMarketMap] = useState({});
  const [selectedMandiData, setSelectedMandiData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all markets initially
  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const res = await api.get('/mandi/markets');
        setMarketMap(res.data || {});
      } catch (err) {
        console.error("Error fetching markets:", err);
      }
    };
    fetchMarkets();
  }, []);

  // Fetch prices when district or marketMap changes
  useEffect(() => {
    const fetchPrices = async () => {
      const marketsInDistrict = marketMap[selectedDistrict];
      if (!marketsInDistrict || marketsInDistrict.length === 0) {
        setSelectedMandiData([]);
        return;
      }

      setLoading(true);
      try {
        const pricePromises = marketsInDistrict.map(market =>
          api.get(`/mandi/prices/current?market=${encodeURIComponent(market)}`)
             .then(res => res.data.map(item => ({
               mandi: market,
               crop: item.crop,
               price: item.price,
               date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
             })))
             .catch(err => {
               console.error(`Error fetching prices for ${market}:`, err);
               return [];
             })
        );

        const results = await Promise.all(pricePromises);
        const combinedPrices = results.flat();
        setSelectedMandiData(combinedPrices);
      } catch (err) {
        console.error("Error aggregating mandi prices:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, [selectedDistrict, marketMap]);

  return (
    <div className="mandi-monitoring-page">

      {/* Page Header */}
      <div className="mandi-page-header">
        <div>
          <p className="mandi-page-label">
            Admin Dashboard
          </p>

          <h1>Mandi Monitoring</h1>

          <p className="mandi-page-description">
            Monitor mandi markets and crop prices
            across districts.
          </p>
        </div>
      </div>

      {/* Mandi Content */}
      <div className="mandi-content">

        {/* District Selection */}
        <div className="mandi-district-wrapper">
          <MandiDistrictSelect
            onDistrictChange={setSelectedDistrict}
          />
        </div>

        {/* Statistics */}
        <div className="mandi-stats-wrapper">
         <MandiStats
  mandiData={selectedMandiData}
/>
        </div>

        {/* Mandi Price Table */}
        <div className="mandi-table-wrapper-section">
          <MandiTable
            mandiData={selectedMandiData}
            selectedDistrict={selectedDistrict}
          />
        </div>

        {/* Mobile Mandi Cards */}
        <div className="mandi-cards-section">

          <div className="mandi-cards-header">
            <h2>Mandi Details</h2>

            <p>
              Prices in {selectedDistrict} district
            </p>
          </div>

          <div className="mandi-cards-grid">
            {selectedMandiData.map((item, index) => (
              <MandiCard
                key={`${item.mandi}-${item.crop}-${index}`}
                mandi={item.mandi}
                crop={item.crop}
                price={item.price}
                date={item.date}
              />
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}