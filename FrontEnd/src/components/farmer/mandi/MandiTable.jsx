import React, { useState, useEffect } from "react";
import axiosInstance from "../../../api/axiosConfig";

export default function MandiTable({
  location,
  setLocation,
  selectedMarket,
  setSelectedMarket,
  selectedCrop,
  setSelectedCrop,
}) {
  const [marketsByLocation, setMarketsByLocation] = useState({});
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const response = await axiosInstance.get("/mandi/markets");
        setMarketsByLocation(response.data);

        // If the current location doesn't have markets, default to the first one available
        const locations = Object.keys(response.data);
        if (locations.length > 0 && !response.data[location]) {
            setLocation(locations[0]);
        }
      } catch (err) {
        console.error("Failed to fetch markets:", err);
        setError("Failed to load markets.");
      }
    };
    fetchMarkets();
  }, []);

  useEffect(() => {
    if (!selectedMarket) return;

    const fetchPrices = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get(`/mandi/prices/current?market=${encodeURIComponent(selectedMarket)}`);
        setPrices(response.data);

        // Auto-select the first crop if none is selected or if current selection is not in the new market
        if (response.data.length > 0) {
            const cropExists = response.data.some(p => p.crop === selectedCrop);
            if (!cropExists) {
                setSelectedCrop(response.data[0].crop);
            }
        }
      } catch (err) {
        console.error("Failed to fetch prices:", err);
        setError("Failed to load prices.");
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, [selectedMarket]);

  // Initial selection when markets load
  useEffect(() => {
      if (Object.keys(marketsByLocation).length > 0 && location) {
          const markets = marketsByLocation[location];
          if (markets && markets.length > 0 && !markets.includes(selectedMarket)) {
              setSelectedMarket(markets[0]);
          }
      }
  }, [location, marketsByLocation]);

  const handleLocationChange = (e) => {
    const newLocation = e.target.value;
    setLocation(newLocation);
    const firstMarket = marketsByLocation[newLocation]?.[0];
    if (firstMarket) {
        setSelectedMarket(firstMarket);
    }
  };

  const handleMarketChange = (e) => {
    setSelectedMarket(e.target.value);
  };

  const availableLocations = Object.keys(marketsByLocation);
  const availableMarkets = marketsByLocation[location] || [];

  return (
    <section className="mandi-card">

      {/* HEADER */}
      <div className="mandi-card-header">
        <div>
          <h3>Current Mandi Prices</h3>
          <p>Latest crop prices from your selected market.</p>
        </div>
        <span className="mandi-updated">Updated today</span>
      </div>

      {/* LOCATION + MARKET */}
      <div className="mandi-selection">
        <div className="mandi-form-group">
          <label htmlFor="location">📍 Your Location</label>
          <select
            id="location"
            value={location}
            onChange={handleLocationChange}
            disabled={availableLocations.length === 0}
          >
            {availableLocations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="mandi-location-btn"
          onClick={() => {
              if (availableLocations.includes("Tiruppur")) {
                  setLocation("Tiruppur");
              }
          }}
        >
          📍 Use My Location
        </button>

        <div className="mandi-form-group">
          <label htmlFor="market">🏪 Nearby Market</label>
          <select
            id="market"
            value={selectedMarket}
            onChange={handleMarketChange}
            disabled={availableMarkets.length === 0}
          >
            {availableMarkets.map((market) => (
                <option key={market} value={market}>
                  {market}
                </option>
            ))}
          </select>
        </div>
      </div>

      {/* SELECTED MARKET */}
      <div className="mandi-selected-market">
        <div>
          <h4>{selectedMarket || "Select a market"}</h4>
          <p>Showing current prices for this market.</p>
        </div>
      </div>

      {/* PRICE TABLE */}
      <div className="mandi-table-wrapper">
        {error && <div className="mandi-error" style={{color: 'red', padding: '1rem'}}>{error}</div>}
        {loading && !error ? (
           <div style={{padding: '1rem'}}>Loading prices...</div>
        ) : (
        <table className="mandi-table">
          <thead>
            <tr>
              <th>Crop</th>
              <th>Price</th>
              <th>Change</th>
              <th>History</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.crop}</strong>
                </td>
                <td>
                  <strong>{item.price}</strong>
                  <span className="mandi-unit">/qtl</span>
                </td>
                <td>
                  <span className={`mandi-change ${item.changeType}`}>
                    {item.change}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`mandi-crop-btn ${
                      selectedCrop === item.crop ? "selected" : ""
                    }`}
                    onClick={() => setSelectedCrop(item.crop)}
                  >
                    View History
                  </button>
                </td>
              </tr>
            ))}
            {prices.length === 0 && !error && (
                <tr>
                    <td colSpan="4" style={{textAlign: 'center', padding: '1rem'}}>No prices available for this market.</td>
                </tr>
            )}
          </tbody>
        </table>
        )}
      </div>
    </section>
  );
}