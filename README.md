# React Weather App

**Live demo:** [https://fahadjavaid114.github.io/React-Weather-App/](https://fahadjavaid114.github.io/React-Weather-App/)

A city-based weather dashboard originally built by **Fahad Javaid** as a Web Technologies exercise. The React component has been packaged as a runnable local project, with an offline sample mode and optional OpenWeatherMap integration.

## Features

- City search by button or Enter
- Temperature in degrees Celsius, condition and matching local icon
- Background colors that adapt to rain, clear skies and other conditions
- Accessible loading, error and clear/reset states
- Offline illustrative data for six cities: Lahore, Karachi, Islamabad, London, Tokyo and Sydney

## Local run setup

Clone the repository (or download its ZIP and open the extracted folder):

```sh
git clone https://github.com/fahadjavaid114/React-Weather-App.git
cd React-Weather-App
```

Requires Node.js 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL displayed by Vite. Search for one of the supported cities in offline mode. These values are fictional examples, not current weather or forecasts.

### Optional live data

Copy `.env.example` to `.env.local` and supply your own OpenWeatherMap API key in `VITE_OPENWEATHER_API_KEY`. Restart the dev server. Requests then go directly to the provider when you search. The API key will be visible in the browser/client bundle; this is appropriate only for a local exercise with your own suitable credentials, not a production security design. A production integration should keep its credential on a backend. Never commit real keys.

## Stack

React · JavaScript · Vite · CSS · OpenWeatherMap (optional)

## Project structure

```text
src/
  Weather.jsx        Dashboard and city search
  useWeather.js      Request state and cancellation
  weatherService.js  Sample or optional live data access
  sampleWeather.js   Offline fixtures
  main.jsx           Browser entry
  index.css          Responsive styles
test/                Sample and mocked service tests
```

## Verification

```bash
npm test
npm run build
```

The tests cover offline fixtures, input normalization, unsupported cities, request encoding, Celsius units, response validation and provider errors using mocked responses. No live credential is required for testing. Live provider access depends on a valid key, connectivity and the provider's terms and limits.

The static build supports GitHub Pages. Public builds use offline sample data only, without an API key.

## GitHub Pages deployment

The `gh-pages` branch contains only the static sample-data build. Rebuild using `npm ci` and `npm run build` **with no live weather API key**, then publish only `dist/` files and `.nojekyll`. This public demo does not display live weather.
