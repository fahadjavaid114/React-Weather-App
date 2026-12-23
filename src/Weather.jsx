import React, { useState, useEffect, useRef } from 'react';
import { useWeather } from './useWeather.js';
import { supportedCities } from './sampleWeather.js';

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim() || '';

function getBackground(data) {
  if (!data) return '#f0f0f0';
  const condition = data.weather[0].main.toLowerCase();
  if (condition.includes('rain') || condition.includes('drizzle')) return '#4a90e2';
  if (condition.includes('clear')) return '#f7d794';
  return '#dfe6e9';
}

function conditionIcon(condition) {
  return ({ Clear: '☀️', Rain: '🌧️', Drizzle: '🌦️', Clouds: '☁️', Snow: '❄️', Thunderstorm: '⛈️' })[condition] || '🌡️';
}

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [search, setSearch] = useState(null);
  const inputRef = useRef(null);
  const { weatherData, loading, error } = useWeather(search, apiKey);
  const condition = weatherData?.weather?.[0]?.main;

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    if (city.trim()) setSearch({ city: city.trim() });
  };

  const handleClear = () => {
    setCity('');
    setSearch(null);
    inputRef.current?.focus();
  };

  return (
    <main className="weather-dashboard" style={{ background: getBackground(weatherData) }}>
      <section className="weather-panel">
        <header>
          <p className="mode">{apiKey ? 'Live provider mode' : 'Offline sample mode'}</p>
          <h1>Weather Dashboard</h1>
          <p>{apiKey ? 'Search for current city weather.' : 'Illustrative conditions only, not live weather.'}</p>
        </header>
        <form onSubmit={handleSearch}>
          <label htmlFor="city">City name</label>
          <div className="search-row">
            <input id="city" ref={inputRef} type="search" value={city}
              placeholder="Enter city..." onChange={event => setCity(event.target.value)} required />
            <button type="submit">Search</button>
            <button type="button" className="secondary" onClick={handleClear}>Clear</button>
          </div>
        </form>
        {!apiKey && <p className="sample-hint">Try {supportedCities.join(', ')}.</p>}
        <div aria-live="polite" aria-busy={loading}>
          {loading && <p className="status">Fetching data...</p>}
          {error && <p role="alert" className="error">{error}</p>}
          {weatherData && (
            <article className="weather-result">
              <span className="weather-icon" role="img" aria-label={condition}>{conditionIcon(condition)}</span>
              <h2>{weatherData.name}</h2>
              <p className="temperature">{weatherData.main.temp}°C</p>
              <p>Condition: {condition}</p>
            </article>
          )}
        </div>
      </section>
    </main>
  );
};

export default WeatherApp;
