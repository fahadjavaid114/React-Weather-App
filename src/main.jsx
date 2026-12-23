import React from 'react';
import { createRoot } from 'react-dom/client';
import WeatherApp from './Weather.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WeatherApp />
  </React.StrictMode>
);
