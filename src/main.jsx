import React from 'react';
import { createRoot } from 'react-dom/client';
import WeatherApp from './Weather.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WeatherApp />
  </React.StrictMode>
);
