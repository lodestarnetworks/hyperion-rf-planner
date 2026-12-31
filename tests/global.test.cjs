'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.resolve(__dirname, '../dist');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (const [, file] of html.matchAll(/<script src="([^"]+)" data-study-engine>/g)) {
  if (file !== 'study-jobs.js') require(path.join(dir, file));
}
require('../dist/uk-map-data.js');
require('../dist/world-places-data.js');
require('../dist/uk-places.js');
require('../dist/projects.js');

// Exercise the bundled gazetteer, terrain and propagation engine on six continents.
// All transmitters are hypothetical. These checks measure software behaviour, not field accuracy.
const cities = [
  ['Nairobi', 'Kenya', -1.28, 36.82],
  ['São Paulo', 'Brazil', -23.55, -46.64],
  ['Tokyo', 'Japan', 35.69, 139.69],
  ['Sydney', 'Australia', -33.87, 151.21],
  ['Toronto', 'Canada', 43.65, -79.38],
  ['Lisbon', 'Portugal', 38.73, -9.15]
];

for (const [name, country, expectedLat, expectedLon] of cities) {
  test(name + ', ' + country + ' resolves offline and produces a terrain-based coverage grid', async () => {
    const [hit] = UKPlaces.search(name + ', ' + country);
    assert.equal(hit?.type, 'place');
    assert.equal(hit.name, name);
    const {lat, lon} = hit;
    assert.ok(Math.abs(lat - expectedLat) < 0.05 && Math.abs(lon - expectedLon) < 0.05);
    assert.ok(Number.isFinite(GEO.elevation(lat, lon)));

    const p = Projects.create(name);
    p.receiver = {lat, lon};
    Object.assign(p.settings, {model: 'auto', radiusKm: 4, gridM: 250});
    p.sites.push({...RF.site, name, lat, lon, networkId: p.networks[0].id, powerDbm: 24, gainDbi: 5});
    const grid = await Study.calculate(Projects.validate(p), GEO.elevation);
    assert.equal(grid.validCount, grid.eligibleCount);
    assert.equal(grid.modelCounts.itm, grid.validCount);
    assert.ok(grid.coveredCount > 0 && grid.coveredCount < grid.validCount);

    // A grid of cell centres approximates the area of the 4 km study circle.
    const diskKm2 = Math.PI * p.settings.radiusKm ** 2;
    assert.ok(Math.abs(grid.validAreaKm2 / diskKm2 - 1) < 0.02);
    assert.ok(grid.indoorAreaKm2 > 0 && grid.indoorAreaKm2 < grid.coveredAreaKm2);
    assert.ok(grid.coveredAreaKm2 < grid.validAreaKm2);
    const area = grid.coverageMask.reduce((sum, flag, i) =>
      sum + flag * grid.rowAreasKm2[Math.floor(i / grid.width)], 0);
    assert.ok(Math.abs(grid.coveredAreaKm2 - area) < 1e-6);
  });
}
