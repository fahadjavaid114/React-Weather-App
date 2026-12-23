// Illustrative values, not observations or forecasts.
const sampleCities = {
  lahore: ['Lahore', 21, 'Clear', '01d'],
  karachi: ['Karachi', 29, 'Clouds', '03d'],
  islamabad: ['Islamabad', 15, 'Rain', '10d'],
  london: ['London', 10, 'Drizzle', '09d'],
  tokyo: ['Tokyo', 14, 'Clouds', '03d'],
  sydney: ['Sydney', 26, 'Clear', '01d'],
};

export const supportedCities = Object.values(sampleCities).map(([name]) => name);

export function sampleWeather(city) {
  const match = sampleCities[city.trim().toLowerCase()];
  if (!match) throw new Error('City not in sample data. Try ' + supportedCities.join(', ') + '.');
  const [name, temp, main, icon] = match;
  return { name, main: { temp }, weather: [{ main, icon }] };
}
