import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleWeather, supportedCities } from '../src/sampleWeather.js';

test('fixtures cover six cities and multiple conditions', () => {
  assert.equal(supportedCities.length, 6);
  assert.equal(sampleWeather('  LAHORE ').main.temp, 21);
  assert.equal(sampleWeather('Islamabad').weather[0].main, 'Rain');
  assert.equal(sampleWeather('Tokyo').weather[0].main, 'Clouds');
});

test('unknown city explains the supported offline choices', () => {
  assert.throws(() => sampleWeather('Atlantis'), /Try Lahore/);
});
