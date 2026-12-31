/* Multi-technology downlink prediction with a phone uplink check. All powers are in
   dBm and all losses are positive dB. powerDbm is the conducted power per antenna
   port: the BCCH carrier for GSM, the whole carrier for UMTS and each port for LTE and
   NR. The dual-eirp basis instead stores combined H+V boresight EIRP and an
   optional SS-block EIRP per resource element on one polarisation. Signal levels are GSM RxLev, UMTS CPICH RSCP, LTE RSRP and NR SS-RSRP. Without a
   configured referenceSignalDbm (UMTS CPICH power, LTE RS or NR SSB EPRE), LTE and NR
   assume uniform energy per subcarrier. See ITU-R P.525, ITU-R P.526 §4.1, ITU-R
   P.2109-2, 3GPP TS 36.104 §5.6, TS 36.214 §5.1.1, TS 38.104 Table 5.3.2-1 and Sun et
   al., "Propagation Path Loss Models for 5G Urban Micro- and Macro-Cellular Scenarios",
   eq. 2. The phone uplink check uses the same path in reverse. */
(function (root) {
  'use strict';

  const itm = root.NTIA_ITM || (typeof module !== 'undefined' && module.exports ? require('./itm.js') : null);
  const p1812 = root.P1812 || (typeof module !== 'undefined' && module.exports ? require('./p1812.js') : null);
  const clutterNames = ['Outside land-cover map', 'Open / other', 'Built-up', 'Tree cover'];
  const profileHeights = [0, 0, 10, 15];
  const modeNames = ['', 'line-of-sight region', 'diffraction region', 'troposcatter region'];
  const earthRadiusM = 6371008.8;
  const effectiveRadiusM = earthRadiusM * 4 / 3;
  const speedOfLight = 299792458;
  const rad = Math.PI / 180;
  const blocks = Object.freeze({1.4: 6, 3: 15, 5: 25, 10: 50, 15: 75, 20: 100});
  // 3GPP TS 38.104 Table 5.3.2-1: NR FR1 resource blocks by subcarrier spacing (kHz) and channel width (MHz).
  const nrBlocks = Object.freeze({
    15: Object.freeze({5: 25, 10: 52, 15: 79, 20: 106, 25: 133, 30: 160, 40: 216, 50: 270}),
    30: Object.freeze({5: 11, 10: 24, 15: 38, 20: 51, 25: 65, 30: 78, 40: 106, 50: 133, 60: 162, 70: 189, 80: 217, 90: 245, 100: 273}),
    60: Object.freeze({10: 11, 15: 18, 20: 24, 25: 31, 30: 38, 40: 51, 50: 65, 60: 79, 70: 93, 80: 107, 90: 121, 100: 135})
  });
  // 3GPP TS 38.101-2 Table 5.3.2-1: NR FR2 (24.25 to 52.6 GHz) resource blocks.
  const nrBlocksFr2 = Object.freeze({
    60: Object.freeze({50: 66, 100: 132, 200: 264}),
    120: Object.freeze({50: 32, 100: 66, 200: 132, 400: 264})
  });
  const fr2StartMHz = 24250;
  const isFr2 = frequencyMHz => frequencyMHz >= fr2StartMHz;
  const nrTable = (scsKHz, frequencyMHz) => (isFr2(frequencyMHz) ? nrBlocksFr2 : nrBlocks)[scsKHz ?? 30];
  const rats = Object.freeze({
    gsm: Object.freeze({label: '2G GSM', short: '2G', metric: 'RxLev', generation: 2}),
    umts: Object.freeze({label: '3G UMTS', short: '3G', metric: 'RSCP', generation: 3}),
    lte: Object.freeze({label: '4G LTE', short: '4G', metric: 'RSRP', generation: 4}),
    nr: Object.freeze({label: '5G NR', short: '5G', metric: 'SS-RSRP', generation: 5})
  });
  // A 23 dBm handset sending on two uplink resource blocks at the cell edge.
  const uplinkDefaults = Object.freeze({
    uePowerDbm: 23, uplinkResourceBlocks: 2, uplinkSinrDb: -1, enbNoiseFigureDb: 3, uplinkInterferenceMarginDb: 1
  });
  // Cell-edge defaults: GSM full-rate speech at 8 dB C/N from a 2 W handset (1 W at
  // 1800 and 1900 MHz), UMTS 12.2 kbps voice at 5 dB Eb/No with a 3 dB noise rise from a
  // +24 dBm handset, and two resource blocks from a 23 dBm LTE or NR handset.
  const ratDefaults = Object.freeze({
    gsm: Object.freeze({thresholdDbm: -100, uePowerDbm: 33, uplinkSinrDb: 8, enbNoiseFigureDb: 3, uplinkInterferenceMarginDb: 1}),
    umts: Object.freeze({thresholdDbm: -105, cpichShareDb: -10, uePowerDbm: 24, uplinkBitRateKbps: 12.2, uplinkEbNoDb: 5,
      enbNoiseFigureDb: 3, uplinkInterferenceMarginDb: 3}),
    lte: Object.freeze({thresholdDbm: -110, ...uplinkDefaults}),
    nr: Object.freeze({thresholdDbm: -110, ...uplinkDefaults})
  });
  // Typical conducted power for a new sector of each technology.
  const sectorPowerDbm = Object.freeze({gsm: 43, umts: 43, lte: 40, nr: 46});
  const maxNetworks = 8;
  // Operating bands: GSM (3GPP TS 45.005), UTRA FDD (TS 25.101), E-UTRA (TS 36.101 Table
  // 5.5-1) and NR FR1 (TS 38.101-1 Table 5.2-1). FDD entries give the uplink range, then
  // the downlink range, in MHz. TDD entries give the one shared range.
  const bands = Object.freeze([
    ['GSM850', 'gsm', 'GSM 850', [824, 849], [869, 894]],
    ['GSM900', 'gsm', 'GSM 900', [880, 915], [925, 960]],
    ['DCS1800', 'gsm', 'DCS 1800', [1710, 1785], [1805, 1880]],
    ['PCS1900', 'gsm', 'PCS 1900', [1850, 1910], [1930, 1990]],
    ['UMTS-I', 'umts', 'Band I (2100 MHz)', [1920, 1980], [2110, 2170]],
    ['UMTS-II', 'umts', 'Band II (1900 MHz)', [1850, 1910], [1930, 1990]],
    ['UMTS-IV', 'umts', 'Band IV (1700/2100 MHz)', [1710, 1755], [2110, 2155]],
    ['UMTS-V', 'umts', 'Band V (850 MHz)', [824, 849], [869, 894]],
    ['UMTS-VIII', 'umts', 'Band VIII (900 MHz)', [880, 915], [925, 960]],
    ['B1', 'lte', 'Band 1 (2100 MHz)', [1920, 1980], [2110, 2170]],
    ['B2', 'lte', 'Band 2 (1900 MHz)', [1850, 1910], [1930, 1990]],
    ['B3', 'lte', 'Band 3 (1800 MHz)', [1710, 1785], [1805, 1880]],
    ['B4', 'lte', 'Band 4 (1700/2100 MHz)', [1710, 1755], [2110, 2155]],
    ['B5', 'lte', 'Band 5 (850 MHz)', [824, 849], [869, 894]],
    ['B7', 'lte', 'Band 7 (2600 MHz)', [2500, 2570], [2620, 2690]],
    ['B8', 'lte', 'Band 8 (900 MHz)', [880, 915], [925, 960]],
    ['B12', 'lte', 'Band 12 (700 MHz)', [699, 716], [729, 746]],
    ['B13', 'lte', 'Band 13 (700 MHz)', [777, 787], [746, 756]],
    ['B14', 'lte', 'Band 14 (700 MHz)', [788, 798], [758, 768]],
    ['B17', 'lte', 'Band 17 (700 MHz)', [704, 716], [734, 746]],
    ['B20', 'lte', 'Band 20 (800 MHz)', [832, 862], [791, 821]],
    ['B25', 'lte', 'Band 25 (1900 MHz)', [1850, 1915], [1930, 1995]],
    ['B26', 'lte', 'Band 26 (850 MHz)', [814, 849], [859, 894]],
    ['B28', 'lte', 'Band 28 (700 MHz)', [703, 748], [758, 803]],
    ['B31', 'lte', 'Band 31 (450 MHz)', [452.5, 457.5], [462.5, 467.5]],
    ['B66', 'lte', 'Band 66 (1700/2100 MHz)', [1710, 1780], [2110, 2200]],
    ['B68', 'lte', 'Band 68 (700 MHz)', [698, 728], [753, 783]],
    ['B71', 'lte', 'Band 71 (600 MHz)', [663, 698], [617, 652]],
    ['B85', 'lte', 'Band 85 (700 MHz)', [698, 716], [728, 746]],
    ['B33', 'lte', 'Band 33 (1900 MHz)', [1900, 1920]],
    ['B34', 'lte', 'Band 34 (2000 MHz)', [2010, 2025]],
    ['B37', 'lte', 'Band 37 (1900 MHz)', [1910, 1930]],
    ['B38', 'lte', 'Band 38 (2600 MHz)', [2570, 2620]],
    ['B39', 'lte', 'Band 39 (1900 MHz)', [1880, 1920]],
    ['B40', 'lte', 'Band 40 (2300 MHz)', [2300, 2400]],
    ['B41', 'lte', 'Band 41 (2500 MHz)', [2496, 2690]],
    ['B42', 'lte', 'Band 42 (3500 MHz)', [3400, 3600]],
    ['B43', 'lte', 'Band 43 (3700 MHz)', [3600, 3800]],
    ['B44', 'lte', 'Band 44 (700 MHz)', [703, 803]],
    ['B45', 'lte', 'Band 45 (1500 MHz)', [1447, 1467]],
    ['B48', 'lte', 'Band 48 (3.5 GHz CBRS)', [3550, 3700]],
    ['B52', 'lte', 'Band 52 (3300 MHz)', [3300, 3400]],
    ['n1', 'nr', 'n1 (2100 MHz)', [1920, 1980], [2110, 2170]],
    ['n2', 'nr', 'n2 (1900 MHz)', [1850, 1910], [1930, 1990]],
    ['n3', 'nr', 'n3 (1800 MHz)', [1710, 1785], [1805, 1880]],
    ['n5', 'nr', 'n5 (850 MHz)', [824, 849], [869, 894]],
    ['n7', 'nr', 'n7 (2600 MHz)', [2500, 2570], [2620, 2690]],
    ['n8', 'nr', 'n8 (900 MHz)', [880, 915], [925, 960]],
    ['n12', 'nr', 'n12 (700 MHz)', [699, 716], [729, 746]],
    ['n20', 'nr', 'n20 (800 MHz)', [832, 862], [791, 821]],
    ['n25', 'nr', 'n25 (1900 MHz)', [1850, 1915], [1930, 1995]],
    ['n28', 'nr', 'n28 (700 MHz)', [703, 748], [758, 803]],
    ['n66', 'nr', 'n66 (1700/2100 MHz)', [1710, 1780], [2110, 2200]],
    ['n71', 'nr', 'n71 (600 MHz)', [663, 698], [617, 652]],
    ['n38', 'nr', 'n38 (2600 MHz)', [2570, 2620]],
    ['n40', 'nr', 'n40 (2300 MHz)', [2300, 2400]],
    ['n41', 'nr', 'n41 (2500 MHz)', [2496, 2690]],
    ['n48', 'nr', 'n48 (3.5 GHz CBRS)', [3550, 3700]],
    ['n77', 'nr', 'n77 (3.3 to 4.2 GHz)', [3300, 4200]],
    ['n78', 'nr', 'n78 (3.5 GHz)', [3300, 3800]],
    ['n79', 'nr', 'n79 (4.7 GHz)', [4400, 5000]],
    ['n50', 'nr', 'n50 (1500 MHz)', [1432, 1517]],
    ['n258', 'nr', 'n258 (26 GHz)', [24250, 27500]],
    ['n257', 'nr', 'n257 (28 GHz)', [26500, 29500]],
    ['n261', 'nr', 'n261 (28 GHz)', [27500, 28350]]
  ].map(([id, rat, name, first, second]) => Object.freeze({id, rat, name, duplex: second ? 'fdd' : 'tdd',
    ul: Object.freeze(first), dl: Object.freeze(second || first)})));
  // Order for recognising the band of an older single-carrier project. Paired bands come first.
  // For unnamed LTE channels wholly within 3550–3700 MHz, prefer the narrower
  // Band 48 to overlapping Bands 42/43. Explicit bands are never inferred.
  const preferredBands = Object.freeze({
    gsm: ['GSM900', 'DCS1800', 'GSM850', 'PCS1900'],
    umts: ['UMTS-I', 'UMTS-VIII', 'UMTS-V', 'UMTS-II', 'UMTS-IV'],
    lte: ['B28', 'B20', 'B3', 'B1', 'B7', 'B8', 'B2', 'B4', 'B5', 'B12', 'B13', 'B14', 'B17', 'B25', 'B26', 'B31', 'B66',
      'B68', 'B71', 'B85', 'B40', 'B41', 'B38', 'B48', 'B42', 'B43', 'B39', 'B34', 'B33', 'B37', 'B44', 'B45', 'B52'],
    nr: ['n28', 'n20', 'n3', 'n1', 'n7', 'n8', 'n2', 'n5', 'n12', 'n25', 'n66', 'n71', 'n78', 'n77', 'n41', 'n40', 'n38',
      'n48', 'n79', 'n50', 'n258', 'n257', 'n261']
  });
  // Starting carriers for a new network of each technology.
  const defaultCarriers = Object.freeze({
    gsm: Object.freeze({band: 'GSM900', frequencyMHz: 947.4, bandwidthMHz: 0.2}),
    umts: Object.freeze({band: 'UMTS-I', frequencyMHz: 2140, bandwidthMHz: 5}),
    lte: Object.freeze({band: 'B28', frequencyMHz: 773, bandwidthMHz: 10}),
    nr: Object.freeze({band: 'n78', frequencyMHz: 3500, bandwidthMHz: 100, scsKHz: 30})
  });
  // LTE TDD special subframe configurations 0 to 9 with normal cyclic prefix: DwPTS and
  // UpPTS in Ts = 1/30.72 MHz (TS 36.211 Table 4.2-1). The guard period fills the rest of 30720 Ts.
  const specialSubframes = Object.freeze([[6592, 2192], [19760, 2192], [21952, 2192], [24144, 2192], [26336, 2192],
    [6592, 4384], [19760, 4384], [21952, 4384], [24144, 4384], [13168, 4384]].map(Object.freeze));
  const lteTs = 1 / 30.72e6;
  const nrTc = 1 / (480e3 * 4096);
  // ITU-R P.2109-2 Table 1: r, s, t, u, v, w, x, y, z.
  const p2109 = Object.freeze({
    traditional: Object.freeze([12.64, 3.72, 0.96, 9.6, 2.0, 9.1, -3.0, 4.5, -2.0]),
    'thermally-efficient': Object.freeze([28.19, -3.00, 8.48, 13.5, 3.8, 27.8, -2.9, 9.4, -2.1])
  });
  const carrierKeys = Object.freeze(['band', 'duplexMode', 'frequencyMHz', 'uplinkFrequencyMHz', 'bandwidthMHz', 'scsKHz',
    'tddSpecialSubframe', 'tddGuardSymbols', 'cpichShareDb', 'thresholdDbm', 'uePowerDbm', 'uplinkResourceBlocks',
    'uplinkSinrDb', 'uplinkBitRateKbps', 'uplinkEbNoDb', 'enbNoiseFigureDb', 'uplinkInterferenceMarginDb']);
  const settings = Object.freeze({
    model: 'itm', mappedClutter: true, frequencyMHz: 2330, bandwidthMHz: 20,
    thresholdDbm: -105, radiusKm: 8, exponent: 3.1,
    receiverHeightM: 1.5, receiverGainDbi: 0, additionalLossDb: 0, fadeMarginDb: 0
  });
  const site = Object.freeze({
    id: 'site-1', name: 'Transmitter', lat: 0, lon: 0, enabled: true,
    heightM: 18, powerDbm: 40, referenceSignalDbm: null, gainDbi: 15, lossDb: 2,
    azimuth: 0, beamwidth: 360, verticalBeamwidth: 12, tilt: 0
  });

  function bounded(value, lower, upper, field) {
    if (!Number.isFinite(value) || value < lower || value > upper) {
      throw new RangeError(field + ' must be a number between ' + lower + ' and ' + upper + '.');
    }
  }

  function nameField(value, field) {
    if (typeof value !== 'string' || !value.trim() || value.length > 200) {
      throw new TypeError(field + ' must contain 1 to 200 characters.');
    }
  }

  const models = ['free-space', 'terrain', 'auto', 'itm', 'p1812', 'log-distance', 'uma-nlos'];
  const listText = values => values.length < 2 ? String(values[0]) : values.slice(0, -1).join(', ') + ' or ' + values.at(-1);

  // Checks one carrier: a network of a multi-technology project, or the settings of an
  // older project that held a single LTE carrier. A network's name prefixes its messages.
  function validateCarrier(c, s, prefix) {
    const say = text => prefix ? prefix + ': ' + text : text;
    const check = (value, lower, upper, field) => bounded(value, lower, upper,
      prefix ? prefix + ' ' + (/^[A-Z][a-z]/.test(field) ? field[0].toLowerCase() + field.slice(1) : field) : field);
    const rat = c.rat ?? 'lte';
    if (!Object.hasOwn(rats, rat)) throw new RangeError(say('Choose 2G GSM, 3G UMTS, 4G LTE or 5G NR.'));
    if (c.duplexMode !== undefined && !['fdd', 'tdd'].includes(c.duplexMode)) throw new RangeError(say('Choose FDD or TDD duplexing.'));
    if ((rat === 'gsm' || rat === 'umts') && c.duplexMode === 'tdd') throw new RangeError(say(rats[rat].label + ' carriers are FDD only.'));
    if (rat === 'nr' && !nrTable(c.scsKHz, c.frequencyMHz)) {
      throw new RangeError(say(isFr2(c.frequencyMHz) ? 'Choose a 60 or 120 kHz subcarrier spacing for 5G NR above 24.25 GHz.'
        : 'Choose a 15, 30 or 60 kHz NR subcarrier spacing.'));
    }
    const widths = bandwidthsFor(rat, c.scsKHz, c.frequencyMHz);
    if (!Number.isFinite(c.bandwidthMHz) || !widths.includes(c.bandwidthMHz)) {
      throw new RangeError(say(rat === 'lte' ? 'Choose an LTE bandwidth of 1.4, 3, 5, 10, 15 or 20 MHz.'
        : 'Choose a ' + rats[rat].label + ' channel width of ' + listText(widths) + ' MHz' + (rat === 'nr' ? ' at ' + (c.scsKHz ?? 30) + ' kHz spacing.' : '.')));
    }
    check(c.frequencyMHz, 30, 100000, 'Frequency (MHz)');
    check(c.thresholdDbm, -200, 0, 'Threshold (dBm)');
    if (c.uplinkFrequencyMHz !== undefined) check(c.uplinkFrequencyMHz, 30, 100000, 'Uplink frequency (MHz)');
    if (c.band != null) {
      const band = bandById(c.band);
      if (!band || band.rat !== rat) throw new RangeError(say('Choose a ' + rats[rat].label + ' band from the list, or Other.'));
      if ((c.duplexMode ?? band.duplex) !== band.duplex) throw new RangeError(say(band.name + ' uses ' + band.duplex.toUpperCase() + '.'));
      const half = c.bandwidthMHz / 2;
      if (!inside(band.dl, c.frequencyMHz, half)) {
        throw new RangeError(say('The ' + c.bandwidthMHz + ' MHz channel at ' + c.frequencyMHz + ' MHz must lie inside the ' +
          (band.duplex === 'fdd' ? 'downlink of ' : '') + band.name + ', ' + band.dl[0] + ' to ' + band.dl[1] + ' MHz.'));
      }
      if (band.duplex === 'fdd' && c.uplinkFrequencyMHz !== undefined && !inside(band.ul, c.uplinkFrequencyMHz, half)) {
        throw new RangeError(say('The uplink channel at ' + c.uplinkFrequencyMHz + ' MHz must lie inside the uplink of ' +
          band.name + ', ' + band.ul[0] + ' to ' + band.ul[1] + ' MHz.'));
      }
    }
    if (c.tddSpecialSubframe !== undefined && (!Number.isInteger(c.tddSpecialSubframe) || c.tddSpecialSubframe < 0 || c.tddSpecialSubframe > 9)) {
      throw new RangeError(say('Choose an LTE TDD special subframe configuration from 0 to 9.'));
    }
    if (c.tddGuardSymbols !== undefined && (!Number.isInteger(c.tddGuardSymbols) || c.tddGuardSymbols < 1 || c.tddGuardSymbols > 12)) {
      throw new RangeError(say('Choose 1 to 12 NR guard symbols.'));
    }
    if (c.cpichShareDb !== undefined) check(c.cpichShareDb, -20, 0, 'CPICH power relative to the carrier (dB)');
    if (c.uePowerDbm !== undefined) check(c.uePowerDbm, -20, 43, 'Phone transmit power (dBm)');
    // An outdoor CPE preset gives each network it can use its own receiving antenna gain.
    if (c.receiverGainDbi !== undefined) check(c.receiverGainDbi, -40, 60, 'Receiver gain (dBi)');
    const available = resourceBlocks({...c, rat});
    if (c.uplinkResourceBlocks !== undefined && (rat === 'lte' || rat === 'nr') && (!Number.isInteger(c.uplinkResourceBlocks) ||
        c.uplinkResourceBlocks < 1 || c.uplinkResourceBlocks > available)) {
      throw new RangeError(say('Uplink resource blocks must be a whole number from 1 to ' + available +
        ' for a ' + c.bandwidthMHz + ' MHz channel.'));
    }
    if (c.uplinkSinrDb !== undefined) check(c.uplinkSinrDb, -10, 30, rat === 'gsm' ? 'Required uplink C/N (dB)' : 'Required uplink SINR (dB)');
    if (c.uplinkBitRateKbps !== undefined) check(c.uplinkBitRateKbps, 1, 2048, 'Uplink bit rate (kbps)');
    if (c.uplinkEbNoDb !== undefined) check(c.uplinkEbNoDb, -5, 20, 'Required uplink Eb/No (dB)');
    if (c.enbNoiseFigureDb !== undefined) check(c.enbNoiseFigureDb, 0, 20, 'Base station noise figure (dB)');
    if (c.uplinkInterferenceMarginDb !== undefined) check(c.uplinkInterferenceMarginDb, 0, 30, 'Uplink interference margin (dB)');
    if (s.model === 'p1812') check(c.frequencyMHz, 30, 6000, 'P.1812 frequency (MHz)');
    if (s.model === 'auto' && !(c.frequencyMHz >= 30 && c.frequencyMHz < 37000)) throw new RangeError(say('The automatic model needs a frequency from 30 MHz to below 37 GHz.'));
    // Above 20 GHz the automatic model uses 3GPP UMa, which sets its own receiver heights.
    if (s.model === 'auto' && c.frequencyMHz > 20000) bounded(s.receiverHeightM, 1.5, 22.5, say('Receiver height for the UMa model above 20 GHz (m)'));
    if (s.model === 'itm') check(c.frequencyMHz, 30, 20000, 'ITM frequency (MHz)');
    if (s.model === 'uma-nlos' && (c.frequencyMHz <= 500 || c.frequencyMHz >= 37000)) throw new RangeError(say('UMa requires a frequency above 500 and below 37000 MHz.'));
  }

  function validateProject(project) {
    if (!project || !Array.isArray(project.sites) || !project.settings || typeof project.settings !== 'object' || Array.isArray(project.settings)) {
      throw new TypeError('A project must include settings and a list of transmitters.');
    }
    if (project.name !== undefined) nameField(project.name, 'Project name');
    const s = project.settings;
    if (!models.includes(s.model)) throw new RangeError('Unknown propagation model.');
    bounded(s.radiusKm, 0.05, 200, 'Calculation radius (km)');
    bounded(s.exponent, 1, 7, 'Path-loss exponent');
    bounded(s.receiverHeightM, 0.1, 1000, 'Receiver height (m)');
    bounded(s.receiverGainDbi, -40, 60, 'Receiver gain (dBi)');
    if (s.receiverId !== undefined) nameField(s.receiverId, 'Receiver preset');
    if (s.limitRegion !== undefined && !['US', 'CA', 'none'].includes(s.limitRegion)) throw new TypeError('Power rules must be US, CA or none.');
    bounded(s.additionalLossDb, 0, 100, 'Additional loss (dB)');
    if (s.fadeMarginDb !== undefined) bounded(s.fadeMarginDb, 0, 60, 'Planning fade margin (dB)');
    if (s.itmClimate !== undefined && (!Number.isInteger(s.itmClimate) || s.itmClimate < 1 || s.itmClimate > 7)) throw new RangeError('Choose an ITM radio climate from 1 to 7.');
    if (s.p1812ClutterMode !== undefined && !['profile', 'receiver-table'].includes(s.p1812ClutterMode)) throw new RangeError('Unknown P.1812 clutter method.');
    if (s.builtUpLossDb !== undefined) bounded(s.builtUpLossDb, 0, 80, 'Built-up receiver loss (dB)');
    if (s.receiverMap !== undefined) {
      if(!root.ReceiverMap)throw Error('Project receiver map support is unavailable.');
      root.ReceiverMap.validate(s.receiverMap);
    }
    if (s.denseUrbanLossDb !== undefined) bounded(s.denseUrbanLossDb,0,80,'Dense urban receiver loss (dB)');
    if (s.treeLossDb !== undefined) bounded(s.treeLossDb, 0, 80, 'Tree-cover receiver loss (dB)');
    if (s.mappedClutter !== undefined && typeof s.mappedClutter !== 'boolean') throw new TypeError('Mapped clutter must be enabled or disabled.');
    // Older projects could switch the uplink check off. Every prediction now includes it.
    if (s.uplinkCheck !== undefined && typeof s.uplinkCheck !== 'boolean') throw new TypeError('The phone uplink check must be on or off.');
    if (s.indoorLossMethod !== undefined && !Object.hasOwn(p2109, s.indoorLossMethod) && s.indoorLossMethod !== 'fixed') throw new RangeError('Choose a building entry loss method.');
    if (s.indoorProbability !== undefined) bounded(s.indoorProbability, 1, 99, 'Buildings within the indoor loss (%)');
    if (s.indoorLossDb !== undefined) bounded(s.indoorLossDb, 0, 60, 'Fixed building entry loss (dB)');
    if (s.model === 'p1812') bounded(s.receiverHeightM, 1, 1000, 'P.1812 receiver height (m)');
    if (s.model === 'auto') bounded(s.receiverHeightM, 1, 1000, 'Automatic model receiver height (m)');
    if (s.model === 'itm') bounded(s.receiverHeightM, 0.5, 1000, 'ITM receiver height (m)');
    if (s.model === 'uma-nlos') bounded(s.receiverHeightM, 1.5, 22.5, 'UMa receiver height (m)');
    const networks = project.networks, networkIds = new Set();
    if (networks !== undefined) {
      if (!Array.isArray(networks) || networks.length < 1 || networks.length > maxNetworks) {
        throw new RangeError('A project needs one to ' + maxNetworks + ' networks.');
      }
      networks.forEach((network, index) => {
        const label = 'Network ' + (index + 1);
        if (!network || typeof network !== 'object' || Array.isArray(network)) throw new TypeError(label + ' must be an object.');
        nameField(network.id, label + ' ID');
        nameField(network.name, label + ' name');
        if (networkIds.has(network.id)) throw new Error('Duplicate network ID ' + network.id + '.');
        networkIds.add(network.id);
        if (!Object.hasOwn(rats, network.rat)) throw new RangeError(network.name + ': Choose 2G GSM, 3G UMTS, 4G LTE or 5G NR.');
        validateCarrier(network, s, network.name);
      });
    } else {
      validateCarrier(s, s, '');
    }
    const ids = new Set();
    project.sites.forEach((tx, index) => {
      const label = 'Transmitter ' + (index + 1);
      if (!tx || typeof tx !== 'object') throw new TypeError(label + ' must be an object.');
      nameField(tx.id, label + ' ID');
      nameField(tx.name, label + ' name');
      if (ids.has(tx.id)) throw new Error('Duplicate transmitter ID ' + tx.id + '.');
      ids.add(tx.id);
      if (networks !== undefined && tx.networkId != null && !networkIds.has(tx.networkId)) {
        throw new RangeError(label + ' belongs to a network that is not in the project.');
      }
      if (typeof tx.enabled !== 'boolean') throw new TypeError(label + ' enabled flag must be true or false.');
      bounded(tx.lat, -90, 90, label + ' latitude');
      bounded(tx.lon, -180, 180, label + ' longitude');
      bounded(tx.heightM, 0.1, 1000, label + ' height (m)');
      if (['p1812','auto'].includes(s.model) && tx.enabled) bounded(tx.heightM, 1, 1000, label + ' P.1812 antenna height (m)');
      if (s.model === 'itm' && tx.enabled) bounded(tx.heightM, 0.5, 1000, label + ' ITM height (m)');
      if (s.model === 'uma-nlos' && tx.enabled && tx.heightM <= 1) throw new RangeError(label + ' must be above the 1 m UMa effective environment height.');
      if (tx.powerBasis != null && tx.powerBasis !== 'dual-eirp') throw new RangeError(label + ' has an unknown power basis.');
      if (tx.powerBasis === 'dual-eirp') {
        const carrier = networks?.find(n => n.id === tx.networkId) ?? networks?.[0] ?? s;
        if (carrier.rat !== 'nr' || !isFr2(carrier.frequencyMHz)) throw new RangeError(label + ' needs an FR2 NR carrier for dual-polarised EIRP.');
        bounded(tx.powerDbm, -60, 100, label + ' peak EIRP (dBm)');
      } else bounded(tx.powerDbm, -60, 100, label + ' port power (dBm)');
      if (tx.referenceSignalDbm != null) bounded(tx.referenceSignalDbm, -60, 50, label + ' reference-signal power (dBm/RE)');
      bounded(tx.gainDbi, -40, 60, label + ' peak gain (dBi)');
      bounded(tx.lossDb, 0, 100, label + ' feeder loss (dB)');
      bounded(tx.azimuth, 0, 360, label + ' azimuth (degrees)');
      bounded(tx.beamwidth, 1, 360, label + ' horizontal beamwidth (degrees)');
      if (tx.verticalBeamwidth !== undefined) bounded(tx.verticalBeamwidth, 1, 180, label + ' vertical beamwidth (degrees)');
      bounded(tx.tilt, -90, 90, label + ' downtilt (degrees)');
      if (tx.electricalTilt != null) bounded(tx.electricalTilt, -20, 30, label + ' electrical downtilt (degrees)');
      if (tx.frontToBackDb != null) bounded(tx.frontToBackDb, 5, 60, label + ' front-to-back ratio (dB)');
      if (tx.maxRangeKm != null) bounded(tx.maxRangeKm, 0.05, 300, label + ' equipment range (km)');
    });
    return project;
  }

  // Haversine distance and initial bearing on the IUGG mean-radius sphere.
  function geometry(lat1, lon1, lat2, lon2) {
    const from = lat1 * rad, to = lat2 * rad, deltaLon = (lon2 - lon1) * rad;
    const sinLat = Math.sin((to - from) / 2);
    const sinLon = Math.sin(deltaLon / 2);
    const hav = sinLat * sinLat + Math.cos(from) * Math.cos(to) * sinLon * sinLon;
    const angle = 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, hav))));
    const east = Math.sin(deltaLon) * Math.cos(to);
    const north = Math.cos(from) * Math.sin(to) - Math.sin(from) * Math.cos(to) * Math.cos(deltaLon);
    return {distanceKm: angle * earthRadiusM / 1000, bearingDeg: (Math.atan2(east, north) / rad + 360) % 360};
  }

  function freeSpaceLoss(frequencyMHz, distanceM) {
    return 20 * Math.log10(4 * Math.PI * frequencyMHz * 1e6 * Math.max(1, distanceM) / speedOfLight);
  }

  // TR 38.901 v19.3.0 table 7.4.1-1, UMa outdoor NLOS. Choose the 1 m
  // effective environment height case deterministically; above a 13 m
  // terminal other effective heights are possible. The tabulated BS is 25 m.
  function urbanMacroNlos(frequencyMHz, distanceM, txHeightM, receiverHeightM) {
    if (distanceM < 10 || distanceM > 5000 || frequencyMHz <= 500 ||
        frequencyMHz >= 37000 || receiverHeightM < 1.5 || receiverHeightM > 22.5 || txHeightM <= 1) return null;
    const heightDifference = txHeightM - receiverHeightM;
    const slantM = Math.hypot(distanceM, heightDifference);
    const logDistance = Math.log10(slantM);
    const frequencyTerm = 20 * Math.log10(frequencyMHz / 1000);
    const breakpointM = 4 * (txHeightM - 1) * (receiverHeightM - 1) * frequencyMHz * 1e6 / 3e8;
    const los = distanceM <= breakpointM
      ? 28 + 22 * logDistance + frequencyTerm
      : 28 + 40 * logDistance + frequencyTerm - 9 * Math.log10(breakpointM ** 2 + heightDifference ** 2);
    const nlos = 13.54 + 39.08 * logDistance + frequencyTerm - 0.6 * (receiverHeightM - 1.5);
    return Math.max(los, nlos);
  }

  // Parabolic horizontal and vertical cuts with 30 dB total attenuation cap,
  // adapted from 3GPP TR 38.901 table 7.3-1. 360/180 select unshaped cuts.
  // TR 38.901 Table 7.3-1: the vertical pattern stops at a 30 dB side-lobe level and the
  // whole pattern at the front-to-back ratio A_m, 30 dB unless the antenna's datasheet
  // gives its own. Electrical downtilt adds to the mechanical tilt.
  function antennaLoss(tx, bearingDeg, depressionDeg) {
    const azimuthOffset = (bearingDeg - tx.azimuth + 540) % 360 - 180;
    const horizontal = tx.beamwidth === 360 ? 0 : 12 * (azimuthOffset / tx.beamwidth) ** 2;
    const verticalBw = tx.verticalBeamwidth ?? site.verticalBeamwidth;
    const tilt = tx.tilt + (tx.electricalTilt ?? 0);
    // For a steerable array, the cuts represent the scan envelope. Apply
    // the rear attenuation outside it, rather than extending a steered peak.
    if (tx.powerBasis === 'dual-eirp' && (Math.abs(azimuthOffset) > tx.beamwidth / 2 ||
        Math.abs(depressionDeg - tilt) > verticalBw / 2)) return tx.frontToBackDb ?? 30;
    const vertical = verticalBw === 180 ? 0 : Math.min(30, 12 * ((depressionDeg - tilt) / verticalBw) ** 2);
    return Math.min(tx.frontToBackDb ?? 30, horizontal + vertical);
  }

  function knifeEdgeLoss(v) {
    if (v <= -0.78) return 0;
    const a = v - 0.1;
    return Math.max(0, 6.9 + 20 * Math.log10(Math.hypot(a, 1) + a));
  }

  // Follow the DEM spacing along a great circle. With the
  // 4/3-earth approximation the terrain is raised by d1*d2/(2*Reff).
  // The strongest single edge is an approximation on multi-obstacle paths.
  function traceTerrain(tx, lat, lon, study, elevation, path, collectSamples, pfl, txModelHeightM = tx.heightM, rxModelHeightM = study.receiverHeightM, p1812Path = null) {
    if (typeof elevation !== 'function') return null;
    const txGround = elevation(tx.lat, tx.lon), rxGround = elevation(lat, lon);
    if (!Number.isFinite(txGround) || !Number.isFinite(rxGround)) return null;
    const txHeight = txGround + txModelHeightM, rxHeight = rxGround + rxModelHeightM;
    const distanceM = path.distanceKm * 1000;
    const wavelength = speedOfLight / (study.frequencyMHz * 1e6);
    const spacingM = Number.isFinite(elevation.profileStepM) ? Math.max(10, Math.min(50, elevation.profileStepM)) : 25;
    // Coordinates that denote the same distance can round to either side of
    // an integer post count. Keep the same sample locations to nanometre precision.
    const count = Math.max(2, Math.ceil(distanceM / spacingM - 1e-9));
    if (pfl) {
      if (count + 3 > pfl.length) return null;
      pfl[0] = count;
      pfl[1] = distanceM / count;
    }
    if (p1812Path && count + 1 > p1812.ground.length) return null;
    const samples = collectSamples ? [] : null;
    const showSurface = collectSamples && (study.model === 'p1812' || (study.model === 'auto' && study.frequencyMHz <= 6000 && root.RFP1812Environment?.path(tx.lat,tx.lon,lat,lon))) && study.mappedClutter === true && study.p1812ClutterMode !== 'receiver-table';
    let profileClutterSamples = 0;
    let maxV = -Infinity, clearLineOfSight = true;

    // Uniform angular steps by rotation in the plane of the great circle.
    const phi = tx.lat * rad, lambda = tx.lon * rad, bearing = path.bearingDeg * rad;
    const sinLat = Math.sin(phi), cosLat = Math.cos(phi);
    const sinLon = Math.sin(lambda), cosLon = Math.cos(lambda);
    const sinBearing = Math.sin(bearing), cosBearing = Math.cos(bearing);
    const dx = -sinLat * cosLon * cosBearing - sinLon * sinBearing;
    const dy = -sinLat * sinLon * cosBearing + cosLon * sinBearing;
    const dz = cosLat * cosBearing;
    const x = cosLat * cosLon, y = cosLat * sinLon, z = sinLat;
    const step = distanceM / earthRadiusM / count;
    const cosStep = Math.cos(step), sinStep = Math.sin(step);
    let cosAngle = 1, sinAngle = 0;
    for (let i = 0; i <= count; i++) {
      const t = i / count, d1 = distanceM * t, d2 = distanceM * (1 - t);
      let groundM, sampleLat, sampleLon;
      if (i === 0) {
        groundM = txGround; sampleLat = tx.lat; sampleLon = tx.lon;
      } else if (i === count) {
        groundM = rxGround; sampleLat = lat; sampleLon = lon;
      } else {
        sampleLat = Math.asin(Math.max(-1, Math.min(1, z * cosAngle + dz * sinAngle))) / rad;
        sampleLon = Math.atan2(y * cosAngle + dy * sinAngle, x * cosAngle + dx * sinAngle) / rad;
        groundM = elevation(sampleLat, sampleLon);
        if (!Number.isFinite(groundM)) return null;
      }
      if (pfl) pfl[i + 2] = groundM; // ITM computes its own effective Earth curvature.
      let surfaceM = groundM;
      if (p1812Path) {
        let clutterHeightM = 0;
        if (p1812Path.useProfileClutter) {
          const category = root.RFClutter?.categoryAt(sampleLat, sampleLon) || 0;
          if (!category) return null;
          clutterHeightM = profileHeights[category];
          if (i > 0 && i < count && clutterHeightM > 0) {
            surfaceM += clutterHeightM;
            profileClutterSamples++;
          }
        }
        p1812.distance[i] = d1 / 1000;
        p1812.ground[i] = groundM;
        p1812.clutter[i] = clutterHeightM;
        p1812.zone[i] = p1812Path.zone;
      }
      const terrainM = surfaceM + d1 * d2 / (2 * effectiveRadiusM);
      const rayM = txHeight + t * (rxHeight - txHeight);
      const fresnelM = Math.sqrt(wavelength * d1 * (1 - t));
      if (fresnelM > 0) {
        const clearance = rayM - terrainM;
        maxV = Math.max(maxV, -Math.SQRT2 * clearance / fresnelM);
        if (clearance <= 0) clearLineOfSight = false;
      }
      if (samples) {
        const sample = {distanceKm:d1 / 1000, groundM, terrainM, rayM, fresnelM};
        if (showSurface) {
          const category = root.RFClutter?.categoryAt(sampleLat, sampleLon) || 0;
          sample.surfaceM = category ? terrainM + (i > 0 && i < count ? profileHeights[category] : 0) : null;
        }
        samples.push(sample);
      }
      const nextCos = cosAngle * cosStep - sinAngle * sinStep;
      sinAngle = sinAngle * cosStep + cosAngle * sinStep;
      cosAngle = nextCos;
    }
    return {...path, samples, txHeight, rxHeight, txGround, rxGround, profileClutterSamples, sampleCount:count + 1, diffractionDb: knifeEdgeLoss(maxV), clearLineOfSight};
  }

  function profile(tx, lat, lon, study, elevation) {
    const path = geometry(tx.lat, tx.lon, lat, lon);
    return traceTerrain(tx, lat, lon, study, elevation, path, true);
  }

  function receiverClutter(lat, lon, study) {
    const imported = study.receiverMap ? root.ReceiverMap.at(study.receiverMap,lat,lon) : 0;
    const category = imported || root.RFClutter?.categoryAt(lat,lon) || 0;
    const lossDb = category === 4 ? study.denseUrbanLossDb ?? 29.2 :
      category === 2 ? study.builtUpLossDb ?? 0 : category === 3 ? study.treeLossDb ?? 0 : 0;
    const label = category === 4 ? 'Dense urban' : clutterNames[category];
    return {label, source:imported?'Project receiver map':root.RFClutter?.sourceAt?.(lat,lon), covered:category !== 0, lossDb, modelHeightM:study.receiverHeightM};
  }

  function p1812Prediction(tx, lat, lon, study, elevation, path, environment) {
    if (!p1812) throw new Error('The P.1812-6 solver could not be loaded.');
    if (!environment || environment.zone !== 4) return null;
    const receiverTable = study.mappedClutter === true && study.p1812ClutterMode === 'receiver-table';
    const useProfileClutter = study.mappedClutter === true && !receiverTable;
    const terrain = traceTerrain(tx, lat, lon, study, elevation, path, false, null,
      tx.heightM, study.receiverHeightM, {zone:environment.zone, useProfileClutter});
    if (!terrain) return null;

    const distanceM = path.distanceKm * 1000;
    const heightDifference = terrain.txHeight - terrain.rxHeight;
    const freeSpaceDb = freeSpaceLoss(study.frequencyMHz, Math.hypot(distanceM, heightDifference));
    let lossDb = freeSpaceDb + terrain.diffractionDb;
    let propagationMode = 'Short path, profile diffraction';
    if (distanceM >= 250) {
      // An entirely inland path has no sea fraction. CRC's ducting code only
      // consults coast distances when at least 75% of the path is over sea.
      const predicted = p1812.loss(terrain.sampleCount, study.frequencyMHz / 1000, 50, 50,
        tx.lat, tx.lon, lat, lon, tx.heightM, study.receiverHeightM, 1, environment.deltaN, environment.n0, 500, 500);
      if (!Number.isFinite(predicted)) return null;
      const t = Math.min(1, (distanceM - 250) / 100);
      lossDb += t * t * (3 - 2 * t) * (predicted - lossDb);
      propagationMode = t < 1 ? 'Profile / P.1812-6 transition' : 'ITU-R P.1812-6';
    }
    const terrainExcessDb = lossDb - freeSpaceDb;
    const rxClutter = receiverTable ? receiverClutter(lat,lon,study) : null;
    const clutterLossDb = rxClutter?.lossDb ?? 0;
    const earthDropM = distanceM * distanceM / (2 * effectiveRadiusM);
    return {modelUsed:'p1812', lossDb:lossDb + clutterLossDb, terrainExcessDb, diffractionDb:terrain.diffractionDb,
      terrainSamples:terrain.sampleCount, profileClutterSamples:terrain.profileClutterSamples,
      deltaN:environment.deltaN, n0:environment.n0, propagationMode, itmWarnings:0,
      txClutter:null, rxClutter, clutterLossDb, depressionDeg:Math.atan2(heightDifference + earthDropM, distanceM) / rad};
  }

  function terrainPrediction(tx, lat, lon, study, elevation, path) {
    const distanceM = path.distanceKm * 1000;
    const useItm = study.model === 'itm' || study.model === 'auto';
    if (useItm && !itm) throw new Error('The Longley-Rice solver could not be loaded.');
    let txClutter = null, rxClutter = null, clutterLossDb = 0;
    if (useItm && study.mappedClutter === true && root.RFClutter) {
      if (study.model === 'auto' && study.p1812ClutterMode === 'receiver-table') {
        rxClutter = receiverClutter(lat,lon,study);
      } else {
        txClutter = root.RFClutter.terminal(tx.lat, tx.lon, tx.heightM, study.frequencyMHz);
        rxClutter = root.RFClutter.terminal(lat, lon, study.receiverHeightM, study.frequencyMHz);
      }
      clutterLossDb = (txClutter?.lossDb ?? 0) + rxClutter.lossDb;
    }
    const txModelHeightM = txClutter?.modelHeightM ?? tx.heightM;
    const rxModelHeightM = rxClutter?.modelHeightM ?? study.receiverHeightM;
    const pfl = useItm && distanceM >= 1000 ? itm.pfl : null;
    const terrain = traceTerrain(tx, lat, lon, study, elevation, path, false, pfl, txModelHeightM, rxModelHeightM);
    if (!terrain) return null;
    // Electrical tilt uses the physical terminals, including the ground-height
    // difference. The separate P.2108 model terminal heights affect path loss.
    const heightDifference = tx.heightM - study.receiverHeightM + terrain.txGround - terrain.rxGround;
    const earthDropM = distanceM * distanceM / (2 * effectiveRadiusM);
    const slantM = Math.hypot(distanceM, terrain.txHeight - terrain.rxHeight);
    const freeSpaceDb = freeSpaceLoss(study.frequencyMHz, slantM);
    const diffractionDb = terrain.diffractionDb;
    let baseLoss = freeSpaceDb + diffractionDb;
    let terrainExcessDb = diffractionDb, itmWarnings = 0;
    let propagationMode = useItm ? 'Short path, profile diffraction' : 'Profile diffraction';
    if (pfl) {
      const predicted = itm.solve(txModelHeightM, rxModelHeightM, study.frequencyMHz, {climate:study.itmClimate});
      if (!predicted) return null;
      // NTIA specifies distances from 1 km. Join the two models over the
      // following 250 m to keep a circle at the model boundary off the map.
      const t = Math.min(1, (distanceM - 1000) / 250);
      const weight = t * t * (3 - 2 * t);
      baseLoss += weight * (predicted.lossDb - baseLoss);
      const referenceDb = freeSpaceDb + weight * (predicted.freeSpaceDb - freeSpaceDb);
      terrainExcessDb = baseLoss - referenceDb;
      itmWarnings = predicted.warnings;
      propagationMode = (t < 1 ? 'Profile / ITM transition, ' : 'ITM, ') + modeNames[predicted.mode];
    }
    return {modelUsed:useItm?'itm':'terrain', lossDb:baseLoss + clutterLossDb, diffractionDb, terrainExcessDb, itmWarnings,
      propagationMode, txClutter, rxClutter, clutterLossDb, terrainSamples:terrain.sampleCount,
      depressionDeg:Math.atan2(heightDifference + earthDropM, distanceM) / rad};
  }

  const ratOf = study => study.rat ?? 'lte';
  const ratValue = (study, key) => study[key] ?? ratDefaults[ratOf(study)][key];

  function bandById(id) {
    return bands.find(band => band.id === id) || null;
  }

  function bandsFor(rat, duplex) {
    return bands.filter(band => band.rat === rat && (!duplex || band.duplex === duplex));
  }

  function inside(range, centreMHz, halfMHz) {
    return centreMHz - halfMHz >= range[0] - 1e-9 && centreMHz + halfMHz <= range[1] + 1e-9;
  }

  // FDD bands pair each downlink channel with the uplink at the band's fixed duplex spacing.
  function pairedUplinkMHz(band, downlinkMHz) {
    return band.duplex === 'fdd' ? Number((downlinkMHz - band.dl[0] + band.ul[0]).toFixed(6)) : downlinkMHz;
  }

  // The first preferred band whose downlink, and paired uplink, holds the whole channel.
  function inferBand(rat, frequencyMHz, bandwidthMHz) {
    const half = (bandwidthMHz || 0) / 2;
    for (const id of preferredBands[rat] || []) {
      const band = bandById(id);
      if (band && inside(band.dl, frequencyMHz, half) &&
          (band.duplex === 'tdd' || inside(band.ul, pairedUplinkMHz(band, frequencyMHz), half))) return band;
    }
    return null;
  }

  // NR channel widths depend on the subcarrier spacing and on the frequency range.
  function bandwidthsFor(rat, scsKHz, frequencyMHz) {
    if (rat === 'gsm') return [0.2];
    if (rat === 'umts') return [5];
    const table = rat === 'nr' ? nrTable(scsKHz, frequencyMHz) || {} : blocks;
    return Object.keys(table).map(Number).sort((a, b) => a - b);
  }

  // The subcarrier spacings NR allows below and above 24.25 GHz.
  const nrSpacings = frequencyMHz => isFr2(frequencyMHz) ? [60, 120] : [15, 30, 60];

  function resourceBlocks(study) {
    const rat = ratOf(study);
    if (rat === 'nr') return nrTable(study.scsKHz, study.frequencyMHz)?.[study.bandwidthMHz];
    return rat === 'lte' ? blocks[study.bandwidthMHz] : undefined;
  }

  // GSM measures the BCCH carrier, UMTS its CPICH share of the carrier, and LTE and NR one
  // resource element of the reference or synchronisation signal.
  // Peak EIRP combines H and V. For a single reference signal default to
  // equal polarisation power. Remove gain once here so the common path
  // calculation below can apply it on reception without boosting the DL.
  const polarisationSplitDb = 10 * Math.log10(2);
  function referencePower(tx, study) {
    if (tx.powerBasis === 'dual-eirp') {
      const eirp = tx.referenceSignalDbm ?? (tx.powerDbm - polarisationSplitDb - 10 * Math.log10(12 * resourceBlocks(study)));
      return eirp - tx.gainDbi;
    }
    const rat = ratOf(study);
    if (rat === 'gsm') return tx.powerDbm;
    if (rat === 'umts') return tx.referenceSignalDbm ?? (tx.powerDbm + ratValue(study, 'cpichShareDb'));
    return tx.referenceSignalDbm ?? (tx.powerDbm - 10 * Math.log10(12 * resourceBlocks(study)));
  }

  // Base-station sensitivity over the handset's allocation: thermal noise of −174 dBm/Hz
  // across the noise bandwidth, plus noise figure, the SINR needed at the cell edge and a
  // margin for uplink interference. GSM uses a 200 kHz carrier, UMTS the 3.84 Mcps chip
  // rate with its processing gain, LTE 180 kHz per resource block (TS 36.211 §5.2.3) and
  // NR 12 subcarriers per resource block (TS 38.211 §4.4.4).
  function uplinkSensitivityDbm(study) {
    const rat = ratOf(study), value = key => ratValue(study, key);
    let bandwidthHz, sinrDb = value('uplinkSinrDb');
    if (rat === 'gsm') bandwidthHz = 200e3;
    else if (rat === 'umts') {
      bandwidthHz = 3.84e6;
      sinrDb = value('uplinkEbNoDb') - 10 * Math.log10(bandwidthHz / (value('uplinkBitRateKbps') * 1e3));
    } else bandwidthHz = value('uplinkResourceBlocks') * 12 * (rat === 'nr' ? study.scsKHz ?? 30 : 15) * 1e3;
    return -174 + 10 * Math.log10(bandwidthHz) + value('enbNoiseFigureDb') + sinrDb + value('uplinkInterferenceMarginDb');
  }

  function uplinkFrequencyMHz(study) {
    return study.duplexMode === 'fdd' && Number.isFinite(study.uplinkFrequencyMHz) ? study.uplinkFrequencyMHz : study.frequencyMHz;
  }

  // An FDD uplink crosses the same path at its own frequency. Scale the loss with the
  // free-space frequency dependence. TDD uses one frequency in both directions.
  function duplexLossDb(study) {
    return 20 * Math.log10(uplinkFrequencyMHz(study) / study.frequencyMHz);
  }

  // The uplink margin reaches zero where the planned signal equals this level, whatever the
  // path loss, because both directions share the path, antennas, feeder and losses.
  function uplinkFloorDbm(tx, study) {
    return referencePower(tx, study) + uplinkSensitivityDbm(study) - ratValue(study, 'uePowerDbm') + duplexLossDb(study);
  }

  function oneWayKm(seconds) {
    return seconds * speedOfLight / 2000;
  }

  // Farthest handset whose timing advance keeps its uplink aligned: GSM 63 bit periods of
  // 48/13 µs (TS 45.010), LTE N_TA up to 16 × 1282 Ts (TS 36.213 §4.2.3) and NR T_A up
  // to 3846 steps of 16 × 64 Tc / 2^μ (TS 38.213 §4.2). A TDD handset must also finish
  // its advanced uplink before the base station's guard period ends, less the fixed
  // N_TA offset (624 Ts in LTE, TS 36.211 §8.1; 25600 Tc in NR FR1 and 13792 Tc in FR2,
  // TS 38.133 Table 7.1.2-2).
  // UMTS has no fixed limit.
  function cellRangeKm(study) {
    const rat = ratOf(study);
    if (rat === 'gsm') return oneWayKm(63 * 48 / 13e6);
    if (rat === 'umts') return Infinity;
    if (rat === 'nr') {
      const mu = Math.log2((study.scsKHz ?? 30) / 15);
      const advance = oneWayKm(3846 * 16 * 64 / 2 ** mu * nrTc);
      if (study.duplexMode !== 'tdd') return advance;
      const guard = (study.tddGuardSymbols ?? 2) * 1e-3 / (14 * 2 ** mu) - (isFr2(study.frequencyMHz) ? 13792 : 25600) * nrTc;
      return Math.min(advance, Math.max(0, oneWayKm(guard)));
    }
    const advance = oneWayKm(1282 * 16 * lteTs);
    if (study.duplexMode !== 'tdd') return advance;
    const [downlink, uplink] = specialSubframes[study.tddSpecialSubframe ?? 7];
    return Math.min(advance, oneWayKm((30720 - downlink - uplink - 624) * lteTs));
  }

  // Acklam's rational approximation of the inverse standard normal distribution, with a
  // relative error below 1.2e-9 for 0 < p < 1.
  function inverseNormal(p) {
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const tail = q => (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    if (p < 0.02425) return tail(Math.sqrt(-2 * Math.log(p)));
    if (p > 1 - 0.02425) return -tail(Math.sqrt(-2 * Math.log(1 - p)));
    const q = p - 0.5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }

  // ITU-R P.2109-2 equations 1 to 10: the building entry loss not exceeded with the
  // probability P, for f in GHz and the elevation angle at the façade in degrees.
  function buildingEntryLossDb(frequencyMHz, probability, type = 'traditional', elevationDeg = 0) {
    const [r, s, t, u, v, w, x, y, z] = p2109[type];
    const logF = Math.log10(frequencyMHz / 1000), q = inverseNormal(probability);
    const a = q * (u + v * logF) + r + s * logF + t * logF * logF + 0.212 * Math.abs(elevationDeg);
    const b = q * (y + z * logF) + w + x * logF;
    return 10 * Math.log10(10 ** (0.1 * a) + 10 ** (0.1 * b) + 10 ** (0.1 * -3));
  }

  // Indoor loss for a terrestrial path at horizontal incidence.
  function indoorLossDb(study, frequencyMHz = study.frequencyMHz) {
    const method = study.indoorLossMethod ?? 'traditional';
    if (method === 'fixed') return study.indoorLossDb ?? 15;
    return buildingEntryLossDb(frequencyMHz, (study.indoorProbability ?? 50) / 100, method);
  }

  // A project from before multi-technology support holds one LTE carrier in its settings.
  function networksOf(project) {
    if (Array.isArray(project.networks)) return project.networks;
    const legacy = {id: 'lte', name: project.networkName || 'LTE network', rat: 'lte'};
    for (const key of carrierKeys) if (project.settings[key] !== undefined) legacy[key] = project.settings[key];
    return [legacy];
  }

  // A sector without a network ID belongs to the first network.
  function networkIndexOf(networks, tx) {
    return tx.networkId == null ? 0 : networks.findIndex(network => network.id === tx.networkId);
  }

  // The calculation inputs for one network: the shared settings with its carrier.
  function layerStudy(settings, network) {
    const {id, name, ...carrier} = network;
    return {...settings, ...carrier, networkId: id, networkName: name};
  }

  // Fills the technology's defaults into a network without replacing any value it has.
  function completeNetwork(network) {
    const rat = network.rat ?? 'lte', complete = {...ratDefaults[rat]};
    if (rat === 'gsm' && ['DCS1800', 'PCS1900'].includes(network.band)) complete.uePowerDbm = 30;
    if (rat === 'nr') complete.scsKHz = 30;
    if (network.duplexMode === 'tdd') {
      if (rat === 'nr') complete.tddGuardSymbols = 2;
      else complete.tddSpecialSubframe = 7;
    }
    for (const [key, value] of Object.entries(network)) if (value !== undefined) complete[key] = value;
    return complete;
  }

  function networkDefaults(rat, carrier = {}) {
    const chosen = {...defaultCarriers[rat], ...carrier};
    const band = chosen.band == null ? null : bandById(chosen.band);
    const network = {rat, band: band ? band.id : null, duplexMode: band ? band.duplex : chosen.duplexMode || 'fdd',
      frequencyMHz: chosen.frequencyMHz, bandwidthMHz: chosen.bandwidthMHz};
    if (rat === 'nr') network.scsKHz = chosen.scsKHz ?? 30;
    if (network.duplexMode === 'fdd') {
      network.uplinkFrequencyMHz = chosen.uplinkFrequencyMHz ?? (band ? pairedUplinkMHz(band, network.frequencyMHz) : network.frequencyMHz);
    }
    return completeNetwork(network);
  }

  function predict(tx, lat, lon, study, elevation) {
    if (!tx.enabled) return null;
    const path = geometry(tx.lat, tx.lon, lat, lon);
    if (path.distanceKm > study.radiusKm) return null;
    const distanceM = path.distanceKm * 1000;
    const heightDifference = tx.heightM - study.receiverHeightM;
    let prediction;
    const tryInland = study.model === 'p1812' || (study.model === 'auto' && study.frequencyMHz <= 6000);
    // No terrain model in the planner reaches millimetre waves, so automatic studies above 20 GHz use 3GPP UMa.
    const millimetre = study.model === 'auto' && study.frequencyMHz > 20000;
    const environment = tryInland && root.RFP1812Environment?.path(tx.lat,tx.lon,lat,lon);
    if (study.model === 'p1812' || environment) {
      prediction = p1812Prediction(tx, lat, lon, study, elevation, path, environment);
      if (!prediction) return null;
    } else if (!millimetre && (study.model === 'auto' || study.model === 'itm' || study.model === 'terrain')) {
      prediction = terrainPrediction(tx, lat, lon, study, elevation, path);
      if (!prediction) return null;
    } else {
      const slantM = Math.max(1, Math.hypot(distanceM, heightDifference));
      let lossDb;
      if (study.model === 'uma-nlos' || millimetre) {
        lossDb = urbanMacroNlos(study.frequencyMHz, distanceM, tx.heightM, study.receiverHeightM);
        if (lossDb === null) return null;
      } else if (study.model === 'log-distance') {
        lossDb = freeSpaceLoss(study.frequencyMHz, 1) + 10 * study.exponent * Math.log10(slantM);
      } else {
        lossDb = freeSpaceLoss(study.frequencyMHz, slantM);
      }
      prediction = {lossDb, depressionDeg:Math.atan2(heightDifference, distanceM) / rad, diffractionDb:0,
        terrainExcessDb:0, terrainSamples:0, itmWarnings:0, txClutter:null, rxClutter:null, clutterLossDb:0, propagationMode:null,
        ...(millimetre ? {modelUsed:'uma'} : {})};
    }
    const antennaLossDb = antennaLoss(tx, path.bearingDeg, prediction.depressionDeg);
    const referencePowerDbm = referencePower(tx, study);
    const beforeMarginDbm = referencePowerDbm + tx.gainDbi - tx.lossDb - antennaLossDb - prediction.lossDb + study.receiverGainDbi - study.additionalLossDb;
    const fadeMarginDb = study.fadeMarginDb ?? 0;
    const rsrpDbm = beforeMarginDbm - fadeMarginDb;
    // The handset's signal crosses the same path, antennas, feeder, losses and planning
    // margin in reverse, so it reaches the site with the coupling gain RSRP − reference
    // power, corrected to the FDD uplink frequency.
    const rat = ratOf(study);
    const uplinkMarginDb = ratValue(study, 'uePowerDbm') + rsrpDbm - referencePowerDbm - duplexLossDb(study) - uplinkSensitivityDbm(study);
    // Farther away the handset's timing advance or the TDD guard period cannot align its uplink.
    // A radio can also have a shorter maximum range of its own.
    const networkRangeKm = cellRangeKm(study), rangeKm = Math.min(networkRangeKm, tx.maxRangeKm ?? Infinity);
    const inRange = path.distanceKm <= rangeKm;
    // A handset indoors loses the building entry loss in both directions.
    const indoorLoss = indoorLossDb(study), indoorUplinkLoss = indoorLossDb(study, uplinkFrequencyMHz(study));
    const indoorDbm = rsrpDbm - indoorLoss;
    const covered = rsrpDbm >= study.thresholdDbm && uplinkMarginDb >= 0 && inRange;
    const indoorCovered = indoorDbm >= study.thresholdDbm && uplinkMarginDb - indoorUplinkLoss >= 0 && inRange;
    return {...path, ...prediction, siteId: tx.id, rat, rsrpDbm, beforeMarginDbm, fadeMarginDb, antennaLossDb,
      referencePowerDbm, uplinkMarginDb, cellRangeKm: rangeKm, rangeLimit: rangeKm < networkRangeKm ? 'equipment' : 'network', inRange, indoorLossDb: indoorLoss,
      indoorUplinkLossDb: indoorUplinkLoss, indoorDbm, covered, indoorCovered,
      downlinkOnly: rsrpDbm >= study.thresholdDbm && !covered, nominalBaseHeight: tx.heightM === 25};
  }

  function best(sites, lat, lon, study, elevation) {
    let strongest = null;
    for (const tx of sites) {
      const link = predict(tx, lat, lon, study, elevation);
      if (link && (!strongest || link.rsrpDbm > strongest.rsrpDbm)) strongest = link;
    }
    return strongest;
  }

  const RF = Object.freeze({settings, site, blocks, nrBlocks, nrBlocksFr2, fr2StartMHz, isFr2, nrSpacings, rats, ratDefaults, sectorPowerDbm, maxNetworks, bands,
    carrierKeys, specialSubframes, uplinkDefaults, geometry, freeSpaceLoss, urbanMacroNlos, antennaLoss, knifeEdgeLoss,
    profile, predict, best, validateProject, bandById, bandsFor, inferBand, pairedUplinkMHz, bandwidthsFor,
    resourceBlocks, networksOf, networkIndexOf, layerStudy, completeNetwork, networkDefaults, referencePower, polarisationSplitDb,
    uplinkSensitivityDbm, uplinkFrequencyMHz, duplexLossDb, uplinkFloorDbm, cellRangeKm, inverseNormal,
    buildingEntryLossDb, indoorLossDb});
  root.RF = RF;
  if (typeof module !== 'undefined' && module.exports) module.exports = RF;
})(globalThis);
