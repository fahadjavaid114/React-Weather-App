import { useEffect, useState } from 'react';
import { getWeather } from './weatherService.js';

const initial = { weatherData: null, loading: false, error: '' };

export function useWeather(search, apiKey) {
  const [state, setState] = useState(initial);
  useEffect(() => {
    if (!search) {
      setState(initial);
      return;
    }
    const controller = new AbortController();
    setState({ ...initial, loading: true });
    getWeather(search.city, { apiKey, signal: controller.signal })
      .then(weatherData => {
        if (!controller.signal.aborted) setState({ ...initial, weatherData });
      })
      .catch(error => {
        if (!controller.signal.aborted) setState({ ...initial, error: error.message || 'Weather lookup failed.' });
      });
    return () => controller.abort();
  }, [search, apiKey]);

  return state;
}
