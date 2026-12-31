'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const RF = require('../dist/model.js');
const Study = require('../dist/study.js');
require('../dist/projects.js');

const near = (actual, expected, tol = 1e-9) => assert.ok(Math.abs(actual - expected) < tol, actual + ' expected ' + expected);
// 60 W per port on a 3 MHz carrier through a 7 dBi omni with 2 dB feeder loss.
const tx = {...RF.site, id: 'a', name: 'A', lat: 52, lon: -1, powerDbm: 47.7815125, gainDbi: 7, lossDb: 2,
  beamwidth: 360, verticalBeamwidth: 180};
const base = {...RF.settings, model: 'log-distance', exponent: 3.5, frequencyMHz: 793, bandwidthMHz: 3,
  thresholdDbm: -127, receiverGainDbi: -1, radiusKm: 5};
const north = km => [tx.lat + km / 111.19508, tx.lon];

test('uplink sensitivity sums thermal noise over the allocation, noise figure, SINR and interference margin', () => {
  near(RF.uplinkSensitivityDbm(base), -174 + 10 * Math.log10(2 * 180e3) + 3 - 1 + 1);
  near(RF.uplinkSensitivityDbm(base), -115.43697499232713);
  near(RF.uplinkSensitivityDbm({...base, uplinkResourceBlocks: 6, enbNoiseFigureDb: 2, uplinkSinrDb: 0,
    uplinkInterferenceMarginDb: 0}), -174 + 10 * Math.log10(6 * 180e3) + 2);
});

test('the uplink values listed in MODELS.md reproduce', () => {
  const s = {...RF.settings, uplinkCheck: true};
  near(RF.uplinkSensitivityDbm(s), -115.4370, 5e-5);
  near(RF.uplinkFloorDbm({...RF.site}, s), -129.2288, 5e-5);
});

test('the uplink margin equals planned RSRP minus the sector uplink limit on every path', () => {
  const s = {...base, uplinkCheck: true};
  const floor = RF.uplinkFloorDbm(tx, s);
  near(floor, 47.7815125 - 10 * Math.log10(180) + RF.uplinkSensitivityDbm(s) - 23);
  near(floor, -113.20818754336018);
  for (const km of [0.2, 1, 2.5, 4.9]) {
    const link = RF.predict(tx, ...north(km), s, null);
    near(link.uplinkMarginDb, link.rsrpDbm - floor);
  }
  // Extra losses and the planning margin apply in both directions, so the limit stays put.
  const lossy = {...s, additionalLossDb: 17, fadeMarginDb: 6};
  const clean = RF.predict(tx, ...north(2), s, null), loaded = RF.predict(tx, ...north(2), lossy, null);
  near(clean.rsrpDbm - loaded.rsrpDbm, 23);
  near(clean.uplinkMarginDb - loaded.uplinkMarginDb, 23);
  near(RF.uplinkFloorDbm(tx, lossy), floor);
  // A stronger handset or an explicit reference-signal EPRE moves the limit decibel for decibel.
  near(RF.uplinkFloorDbm(tx, {...s, uePowerDbm: 26}), floor - 3);
  near(RF.uplinkFloorDbm({...tx, referenceSignalDbm: 15.2}, s), 15.2 + RF.uplinkSensitivityDbm(s) - 23);
});

test('a point the handset cannot reach is downlink only, and older projects cannot switch the check off', () => {
  const link = RF.predict(tx, ...north(2.5), base, null);
  assert.ok(link.rsrpDbm >= base.thresholdDbm && link.rsrpDbm < RF.uplinkFloorDbm(tx, base), String(link.rsrpDbm));
  assert.ok(link.uplinkMarginDb < 0);
  assert.equal(link.covered, false);
  assert.equal(link.downlinkOnly, true);
  // The setting from the optional check of earlier versions is still accepted but no longer changes coverage.
  const old = RF.predict(tx, ...north(2.5), {...base, uplinkCheck: false}, null);
  assert.equal(old.covered, false);
  near(old.uplinkMarginDb, link.uplinkMarginDb);
  assert.equal(RF.predict(tx, ...north(1), base, null).covered, true);
});

test('the coverage grid separates downlink-only cells and exports them', async () => {
  const settings = {...base, gridM: 250};
  const r = await Study.calculate({name: 'Uplink check', sites: [{...tx}], settings}, null);
  const floor = RF.uplinkFloorDbm(tx, settings);
  let above = 0, between = 0, limitedArea = 0;
  for (let i = 0; i < r.gridCount; i++) {
    const v = r.values[i];
    if (v >= settings.thresholdDbm) { above++; if (v < floor) between++; }
    assert.ok(!(r.coverageMask[i] && r.uplinkLimitedMask[i]));
    if (r.uplinkLimitedMask[i]) limitedArea += r.rowAreasKm2[Math.floor(i / r.width)];
  }
  assert.ok(between > 0 && r.coveredCount > 0);
  assert.equal(r.uplinkLimitedCount, between);
  assert.equal(r.coveredCount + r.uplinkLimitedCount, above);
  near(r.uplinkLimitedAreaKm2, limitedArea, 1e-6);
  const lines = Study.csv(r).trim().split('\r\n');
  const columns = lines[0].split(','), downlinkOnly = columns.indexOf('downlink_only'), limit = columns.indexOf('downlink_limit');
  assert.ok(downlinkOnly > 0 && limit > 0);
  const rows = lines.slice(1).map(line => line.split(','));
  assert.equal(rows.filter(row => row[downlinkOnly] === 'true').length, between);
  assert.ok(rows.filter(row => row[downlinkOnly] === 'true').every(row => row[limit] === '"phone uplink"'));
  const features = Study.geojson(r).features;
  assert.equal(features.filter(f => f.properties.downlinkOnly).length, between);

  const old = await Study.calculate({name: 'Earlier project', sites: [{...tx}], settings: {...settings, uplinkCheck: false}}, null);
  assert.equal(old.coveredCount, r.coveredCount);
  assert.equal(old.uplinkLimitedCount, between);
});

test('uplink settings are validated against the channel', () => {
  const project = settings => ({sites: [{...tx}], settings: {...base, ...settings}});
  assert.doesNotThrow(() => RF.validateProject(project({uplinkCheck: true, ...RF.uplinkDefaults})));
  assert.throws(() => RF.validateProject(project({uplinkResourceBlocks: 16})), /1 to 15 for a 3 MHz channel/);
  assert.throws(() => RF.validateProject(project({uplinkResourceBlocks: 1.5})), /whole number/);
  assert.throws(() => RF.validateProject(project({uePowerDbm: 50})), /Phone transmit power/);
  assert.throws(() => RF.validateProject(project({uplinkCheck: 'yes'})), /on or off/);
  assert.throws(() => RF.validateProject(project({enbNoiseFigureDb: -1})), /noise figure/);
  assert.throws(() => RF.validateProject(project({uplinkSinrDb: 31})), /SINR/);
  assert.throws(() => RF.validateProject(project({uplinkInterferenceMarginDb: -2})), /interference margin/);
});

test('new projects carry the phone uplink on their network and the previous blank workspace still upgrades', () => {
  const fresh = Projects.create('Untitled RF study');
  const [network] = fresh.networks;
  assert.equal(network.uePowerDbm, 23);
  assert.equal(network.uplinkResourceBlocks, 2);
  assert.equal(fresh.settings.uplinkCheck, undefined);
  Projects.validate(fresh);
  // The blank workspace of the release before last: one LTE carrier and P.1812 propagation.
  const v3 = {model: 'p1812', mappedClutter: true, frequencyMHz: 2330, bandwidthMHz: 20, thresholdDbm: -110, radiusKm: 10,
    exponent: 2.75, receiverHeightM: 1.5, receiverGainDbi: 0, additionalLossDb: 0, fadeMarginDb: 0, gridM: 50, gridMaxCells: 262144};
  const {networks, ...legacy} = fresh;
  const saved = {...legacy, name: 'Untitled LTE study', settings: v3};
  const reopened = Projects.reopen({workspaceVersion: 3, project: saved});
  assert.deepEqual(reopened.settings, fresh.settings);
  assert.deepEqual(reopened.networks, fresh.networks);
  const edited = {...saved, settings: {...saved.settings, radiusKm: 12}};
  assert.equal(Projects.reopen({workspaceVersion: 3, project: edited}), edited);
});
