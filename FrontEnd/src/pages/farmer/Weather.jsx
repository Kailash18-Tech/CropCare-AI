import React, { useState, useEffect } from "react";
import WeatherCard from "../../components/farmer/weather/WeatherCard";
import WeatherLocation from "../../components/farmer/weather/WeatherLocation";
import axiosInstance from "../../api/axiosConfig";
import "../../styles/farmer/Weather.css";

const Weather = () => {
  const [selectedLocation, setSelectedLocation] = useState("Avinashi");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        let response;
        if (typeof selectedLocation === 'object' && selectedLocation.lat && selectedLocation.lon) {
          response = await axiosInstance.get(`/weather?lat=${selectedLocation.lat}&lon=${selectedLocation.lon}`);
        } else {
          const locString = typeof selectedLocation === 'object' ? selectedLocation.name : selectedLocation;
          response = await axiosInstance.get(`/weather?location=${locString}`);
        }
        setWeatherData(response.data);
      } catch (err) {
        console.error("Error fetching weather:", err);
        setError("Failed to load weather data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [selectedLocation]);

  const locationName = typeof selectedLocation === 'object' ? selectedLocation.name : selectedLocation;

  if (loading) {
    return (
      <div className="weather-page">
        <div className="weather-header">
          <div>
            <p className="weather-eyebrow">CROPCARE AI</p>
            <h1>Weather</h1>
          </div>
        </div>
        <WeatherLocation selectedLocation={selectedLocation} onLocationChange={setSelectedLocation} />
        <div className="weather-loading" style={{ padding: "40px", textAlign: "center" }}>
          Loading weather data...
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div className="weather-page">
        <div className="weather-header">
          <div>
            <p className="weather-eyebrow">CROPCARE AI</p>
            <h1>Weather</h1>
          </div>
        </div>
        <WeatherLocation selectedLocation={selectedLocation} onLocationChange={setSelectedLocation} />
        <div className="weather-error" style={{ padding: "40px", textAlign: "center", color: "red" }}>
          {error || "No weather data available."}
        </div>
      </div>
    );
  }

  const current = weatherData.current;

  return (
    <div className="weather-page">
      {/* Header */}
      <div className="weather-header">
        <div>
          <p className="weather-eyebrow">CROPCARE AI</p>

          <h1>Weather</h1>

          <p className="weather-subtitle">
            Check weather conditions for your selected location
            and plan your farming activities accordingly.
          </p>
        </div>
      </div>

      {/* Location */}
      <WeatherLocation
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
      />

      {/* Current Weather */}
      <section className="current-weather">
        <div className="current-weather-main">
          <div className="current-weather-icon">
            {current.icon}
          </div>

          <div>
            <p className="current-weather-label">
              Current Weather — {weatherData.location || locationName}
            </p>

            <h2>{current.temperature}°C</h2>

            <p className="current-weather-condition">
              {current.condition}
            </p>
          </div>
        </div>

        <div className="current-weather-details">
          <div className="weather-detail">
            <span>🌡️</span>

            <div>
              <small>Feels Like</small>
              <strong>{current.feelsLike}°C</strong>
            </div>
          </div>

          <div className="weather-detail">
            <span>💧</span>

            <div>
              <small>Humidity</small>
              <strong>{current.humidity}%</strong>
            </div>
          </div>

          <div className="weather-detail">
            <span>💨</span>

            <div>
              <small>Wind</small>
              <strong>{current.wind} km/h</strong>
            </div>
          </div>

          <div className="weather-detail">
            <span>🌧️</span>

            <div>
              <small>Rain Chance</small>
              <strong>{current.rainChance}%</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Forecast */}
      <section className="weather-forecast-section">
        <div className="weather-section-header">
          <div>
            <h2>7-Day Forecast</h2>

            <p>
              Forecast for {weatherData.location || locationName} for the upcoming
              seven days.
            </p>
          </div>
        </div>

        <div className="weather-grid">
          {weatherData.forecast && weatherData.forecast.map((weather, index) => (
            <WeatherCard
              key={index}
              day={weather.day}
              date={weather.date}
              icon={weather.icon}
              condition={weather.condition}
              temperature={weather.temperature}
              high={weather.high}
              low={weather.low}
              rainChance={weather.rainChance}
            />
          ))}
        </div>
      </section>

      {/* Farming Advisory */}
      <section className="weather-advisory">
        <div className="weather-advisory-icon">🌱</div>

        <div>
          <h2>Farming Advisory</h2>

          <p>
            Weather conditions can affect irrigation, spraying,
            harvesting, and other field activities. Check the
            forecast regularly before planning important farming
            operations.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Weather;