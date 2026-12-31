'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.resolve(__dirname, '../dist');
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
// Load the same model, elevation and census sources as the calculation worker.
for (const [,file] of read('index.html').matchAll(/<script src="([^"]+)" data-study-engine>/g)) {
  if (file !== 'study-jobs.js') require(path.join(dir, file));
}
require('../dist/projects.js');

test('the Coventry example matches all eight synthetic measurements', () => {
  const p = Projects.validate(Projects.demo());
  assert.deepEqual(p.sites.map(s => s.name), ['Radford', 'Stoke', 'Earlsdon']);
  const rows = Measurements.parse(read('synthetic-coventry-measurements.csv'));
  const result = Measurements.compare(rows, p.sites, p.settings, GEO.elevation, p.networks);
  assert.equal(result.matched, 8);
  assert.equal(result.matched, rows.length);
  assert.ok(Number.isFinite(result.rmseDb));
  assert.equal(Projects.create('New').networks[0].uplinkResourceBlocks, 2);
});

test('the Coventry map separates outdoor, indoor and downlink-only points', async () => {
  const p = Projects.demo();
  const grid = await Study.calculate(p, GEO.elevation);
  assert.equal(grid.validCount, 18362);
  assert.equal(grid.coveredCount, 14310);
  assert.equal(grid.indoorCount, 6827);
  assert.equal(grid.uplinkLimitedCount, 1064);
  assert.equal(grid.layers[0].rangeLimitedCount, 0);
  assert.equal(grid.uplinkLimitedAreaKm2.toFixed(2), '5.97');
  assert.equal(grid.coveredAreaKm2.toFixed(2), '80.27');
  assert.equal(grid.indoorAreaKm2.toFixed(2), '38.30');
});
