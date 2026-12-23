import React, { useState, useEffect, useRef } from "react";
const useWeather = (city) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!city) return;
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");
        const API_KEY = "YOUR_API_KEY"; // replace this
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();
        setWeatherData(data);
      } catch (err) {
        setError(err.message);
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);
  return { weatherData, loading, error };
};
const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const inputRef = useRef(null);
  const { weatherData, loading, error } = useWeather(searchCity);
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const handleSearch = () => {
    setSearchCity(city);
  };
  const handleClear = () => {
    setCity("");
    setSearchCity("");
    inputRef.current.focus();
  };
  const getBackground = () => {
    if (!weatherData) return "#f0f0f0";
    const condition = weatherData.weather[0].main.toLowerCase();
    if (condition.includes("rain")) return "#4a90e2";
    if (condition.includes("clear")) return "#f7d794";
    return "#dfe6e9";
  };
  return (
    <div style={{ background: getBackground(), minHeight: "100vh", padding: "20px" }}>
      <h1>🌤 Live Weather Dashboard</h1>
      <input
        ref={inputRef}
        type="text"
        value={city}
        placeholder="Enter city..."
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleClear}>Clear</button>
      {}
      {loading && <p>Fetching data...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {weatherData && (
        <div>
          <h2>{weatherData.name}</h2>
          <p>🌡 Temp: {weatherData.main.temp}°C</p>
          <p>☁ Condition: {weatherData.weather[0].main}</p>
          {}
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </div>
      )}
    </div>
  );
};
export default WeatherApp;