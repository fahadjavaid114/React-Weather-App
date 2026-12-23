import { sampleWeather } from './sampleWeather.js';

export function validateWeather(data) {
  if (typeof data?.name !== 'string' || !Number.isFinite(data?.main?.temp)
    || typeof data?.weather?.[0]?.main !== 'string') {
    throw new Error('Weather service returned an unexpected response.');
  }
  return data;
}

export async function getWeather(city, { apiKey = '', signal, fetcher = fetch } = {}) {
  const query = city.trim();
  if (!query) throw new Error('Enter a city name.');
  if (!apiKey) return sampleWeather(query);

  const params = new URLSearchParams({ q: query, appid: apiKey, units: 'metric' });
  const response = await fetcher(`https://api.openweathermap.org/data/2.5/weather?${params}`, { signal });
  if (response.status === 404) throw new Error('City not found.');
  if (response.status === 401) throw new Error('Weather provider credentials are invalid.');
  if (response.status === 429) throw new Error('Weather service rate limit reached. Try again later.');
  if (!response.ok) throw new Error('Weather service is unavailable.');
  return validateWeather(await response.json());
}
