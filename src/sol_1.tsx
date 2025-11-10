import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import type { IWeatherResponse } from './types/solution';
import { WEATHER_API_URL } from './constants';

function App() {
  const [weatherData, setWeatherData] = useState<IWeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const response = await axios.get<IWeatherResponse>(WEATHER_API_URL);
        setWeatherData(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching weather data: ", err);
        setError('Failed to fetch weather data. Please check the API key and network connection.');
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return <div className="weather-container">Loading weather data...</div>;
  }

  if (error) {
    return <div className="weather-container error">{error}</div>;
  }

  if (!weatherData) {
    return <div className="weather-container">No weather data available.</div>;
  }

  const { location, current } = weatherData;
  const aqiUsEpaIndex = current.air_quality['us-epa-index'];
  const aqiGbDefraIndex = current.air_quality['gb-defra-index'];

  return (
    <div className="weather-container">
      <header className="weather-header">
        <h1>{location.name}, {location.country}</h1>
        <p className="last-updated">Last Updated: {current.last_updated.substring(11)}</p>
      </header>

      <section className="weather-main">
        <div className="temperature-display">
          <img
            src={`https:${current.condition.icon}`}
            alt={current.condition.text}
            className="weather-icon"
          />
          <div className="temp-values">
            <span className="current-temp">{current.temp_c}°C</span>
            <span className="condition-text">{current.condition.text}</span>
          </div>
        </div>
        <p className="feels-like">Feels like: {current.feelslike_c}°C</p>
      </section>

      <section className="weather-details">
        <div className="detail-item">
          <strong>Wind:</strong> <span>{current.wind_kph} kph ({current.wind_dir})</span>
        </div>
        <div className="detail-item">
          <strong>Humidity:</strong> <span>{current.humidity}%</span>
        </div>
        <div className="detail-item">
          <strong>Pressure:</strong> <span>{current.pressure_mb} mb</span>
        </div>
        <div className="detail-item">
          <strong>Precipitation:</strong> <span>{current.precip_mm} mm</span>
        </div>
      </section>

      <section className="air-quality">
        <h3>Air Quality Index (AQI)</h3>
        <div className="aqi-scores">
          <div className="aqi-item">
            <strong>US-EPA:</strong>
            <span className={`aqi-index aqi-${aqiUsEpaIndex}`}>{aqiUsEpaIndex}</span>
          </div>
          <div className="aqi-item">
            <strong>GB-DEFRA:</strong>
            <span className={`aqi-index aqi-${aqiGbDefraIndex}`}>{aqiGbDefraIndex}</span>
          </div>
        </div>
        <p className="aqi-components">
          PM2.5: {current.air_quality.pm2_5} |
          O3: {current.air_quality.o3} |
          CO: {current.air_quality.co}
        </p>
      </section>
    </div>
  );
}

export default App;