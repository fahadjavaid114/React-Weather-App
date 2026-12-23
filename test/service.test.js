import test from 'node:test';
import assert from 'node:assert/strict';
import { getWeather, validateWeather } from '../src/weatherService.js';
import { sampleWeather } from '../src/sampleWeather.js';

test('default mode performs no network call', async () => {
  const result = await getWeather('Karachi', { fetcher: () => { throw new Error('network called'); } });
  assert.equal(result.name, 'Karachi');
  assert.equal(result.main.temp, 29);
});

test('live mode encodes city and requests metric units via mock provider', async () => {
  const signal = new AbortController().signal;
  const result = await getWeather('New York & borough', {
    apiKey: 'mock-only', signal, fetcher: async (url, options) => {
      const parsed = new URL(url);
      assert.equal(parsed.searchParams.get('q'), 'New York & borough');
      assert.equal(parsed.searchParams.get('units'), 'metric');
      assert.equal(parsed.searchParams.get('appid'), 'mock-only');
      assert.equal(options.signal, signal);
      return { ok: true, json: async () => sampleWeather('Lahore') };
    }
  });
  assert.equal(result.name, 'Lahore');
});

test('provider errors give distinct messages', async () => {
  for (const [status, pattern] of [[404, /City not found/], [401, /credentials/], [429, /rate limit/], [500, /unavailable/]]) {
    await assert.rejects(getWeather('Test', { apiKey: 'mock-only', fetcher: async () => ({ ok: false, status }) }), pattern);
  }
});

test('blank city and malformed service payload are rejected', async () => {
  await assert.rejects(getWeather('   '), /Enter a city/);
  assert.throws(() => validateWeather({ name: 'X', main: { temp: null }, weather: [] }), /unexpected response/);
});
