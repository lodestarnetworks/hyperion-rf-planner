/* Radio, antenna and receiver presets. The records, with their sources, are in equipment-data.js.
   A sector keeps the preset it came from in equipmentId (the radio model) and antennaId. */
(function(root) {
  'use strict';
  const data = root.EquipmentData || (typeof require === 'function' ? require('./equipment-data.js') : null);
  if (!data) throw new Error('The equipment catalogue could not be loaded.');
  const RF = () => root.RF || (typeof require === 'function' ? require('./model.js') : null);
  const integratedId = 'integrated';
  const jumperLossDb = 0.5;

  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.freeze(value);
      for (const item of Object.values(value)) freeze(item);
    }
    return value;
  };

  // The Aurora243 accepts a panel kit OR an external feed. Model these as separate
  // installations of the same hardware, sharing the manufacturer's band and power data.
  const installations = data.radios.flatMap(radio => {
    if (radio.id !== 'baicells-aurora243') return [radio];
    const {connectors, ...panel} = radio;
    return [
      {...panel, variants: radio.variants.map(v => ({...v, externalId: v.id + '-external'}))},
      {...radio, id: radio.id + '-external', variants: radio.variants.map(({antenna, ...v}) => ({...v, id: v.id + '-external'}))}
    ];
  });
  // Each orderable model is one variant: a band or part of one, its channel widths and power.
  // A variant takes the values it does not give from its radio.
  const radios = freeze(installations.map(radio => ({...radio,
    variants: radio.variants.map(variant => ({...variant, radioId: radio.id, rat: radio.rat, kind: radio.kind ?? 'base-station',
      vendor: radio.vendor, name: variant.name ?? (radio.name.endsWith(' ' + variant.model) ? radio.name : radio.name + ' ' + variant.model),
      duplexMode: variant.duplexMode ?? radio.duplexMode, ports: variant.ports ?? radio.ports,
      ...(radio.powerBasis ? {powerBasis:radio.powerBasis} : {}),
      powerDbm: variant.powerDbm ?? radio.powerDbm, minPowerDbm: variant.minPowerDbm ?? radio.minPowerDbm ?? 0,
      bandwidthsMHz: variant.bandwidthsMHz ?? radio.bandwidthsMHz,
      defaultBandwidthMHz: variant.defaultBandwidthMHz ?? radio.defaultBandwidthMHz,
      scsKHz: variant.scsKHz ?? radio.scsKHz,
      maxRangeKm: variant.maxRangeKm ?? radio.maxRangeKm,
      antenna: variant.antenna ?? radio.antenna ?? null,
      note: [radio.note, variant.note].filter(Boolean).join(' ') || null}))})));
  const antennas = freeze(data.antennas.slice());
  const receivers = freeze(data.receivers.slice());
  const byVariant = new Map(), byRadio = new Map(), byAntenna = new Map(antennas.map(a => [a.id, a]));
  for (const radio of radios) {
    byRadio.set(radio.id, radio);
    for (const variant of radio.variants) {
      if (byVariant.has(variant.id)) throw new Error('Duplicate equipment ID ' + variant.id);
      byVariant.set(variant.id, {radio, variant});
    }
  }

  // Models sold for LTE with no published tuning range get an explicit project-band
  // ID. Reopen those IDs from the standard band definition, without adding them to
  // the catalogue of documented models or using them for automatic radio selection.
  function find(id) {
    if (byVariant.has(id)) return byVariant.get(id);
    if (typeof id !== 'string') return null;
    const [key, bandId, extra] = id.split(':');
    const radio = byRadio.get(key);
    if (!radio?.projectBand || extra !== undefined) return null;
    const band = RF().bandById(bandId);
    if (!band || band.rat !== radio.rat) return null;
    const {variants, ...base} = radio;
    const variant = freeze({...base, id, radioId: radio.id, band: band.id,
      minMHz: band.dl[0], maxMHz: band.dl[1], duplexMode: band.duplex});
    if (!antennasFor(variant).length) return null;
    const found = {radio, variant};
    byVariant.set(id, found);
    return found;
  }

  function modelsFor(radio, networks) {
    if (!radio?.projectBand) return radio?.variants || [];
    const models = new Map();
    for (const network of networks) {
      if (!network.band || network.rat !== radio.rat) continue;
      const v = find(radio.id + ':' + network.band)?.variant;
      if (v && supportsCarrier(v, network)) models.set(v.id, v);
    }
    return [...models.values()];
  }
  const radioOf = id => byRadio.get(id) || null;
  const antennaOf = id => byAntenna.get(id) || null;
  const receiverOf = id => receivers.find(r => r.id === id) || null;

  // A frequency range in MHz. For FDD radios it is the downlink.
  const inside = (low, high, centre, half) => centre - half >= low - 1e-9 && centre + half <= high + 1e-9;

  function bandOf(variant) {
    return RF().bandById(variant.band);
  }

  // Why a radio model cannot transmit a carrier, or null when it can.
  function carrierProblem(variant, carrier) {
    if (!variant) return 'Unknown equipment.';
    const {frequencyMHz, bandwidthMHz} = carrier, rat = carrier.rat ?? 'lte';
    const what = variant.name || variant.model;
    const label = RF().rats[variant.rat].label;
    if (rat !== variant.rat) return what + ' transmits ' + label + ' only.';
    const duplex = carrier.duplexMode ?? bandOf(variant)?.duplex ?? variant.duplexMode;
    if (duplex !== variant.duplexMode) return what + ' uses ' + variant.duplexMode.toUpperCase() + '.';
    if (variant.projectBand && carrier.band !== variant.band) return what + ' needs a project network with ' + bandOf(variant).name + ' selected.';
    if (carrier.band != null && carrier.band !== variant.band) return what + ' transmits in ' + bandOf(variant).name + '.';
    if (!variant.bandwidthsMHz.includes(bandwidthMHz)) {
      return what + ' supports channels ' + listText(variant.bandwidthsMHz.map(w => w === 0.2 ? '200 kHz' : w + ' MHz')) + ' wide.';
    }
    if (variant.rat === 'nr' && !(variant.scsKHz || [30]).includes(carrier.scsKHz ?? 30)) {
      return what + ' uses ' + listText((variant.scsKHz || [30]).map(s => s + ' kHz')) + ' subcarrier spacing.';
    }
    if (!Number.isFinite(frequencyMHz) || !inside(variant.minMHz, variant.maxMHz, frequencyMHz, bandwidthMHz / 2)) {
      return 'The whole ' + (bandwidthMHz === 0.2 ? '200 kHz' : bandwidthMHz + ' MHz') + ' channel must lie inside ' +
        variant.minMHz + ' to ' + variant.maxMHz + ' MHz' + (variant.duplexMode === 'fdd' ? ' downlink' : '') + ' for ' + what + '.';
    }
    if (variant.duplexMode === 'fdd' && Number.isFinite(carrier.uplinkFrequencyMHz)) {
      const band = bandOf(variant), paired = RF().pairedUplinkMHz(band, frequencyMHz);
      if (Math.abs(carrier.uplinkFrequencyMHz - paired) > 1e-6) {
        return what + ' uses the ' + band.name + ' duplex spacing: uplink ' + paired + ' MHz for this downlink.';
      }
    }
    return null;
  }

  function listText(items) {
    return items.length < 2 ? items.join('') : items.slice(0, -1).join(', ') + ' or ' + items.at(-1);
  }

  const supportsCarrier = (variant, carrier) => {
    // Older callers pass only the carrier and mean the Band 40 radio.
    if (carrier === undefined) return carrierProblem(find(legacyId).variant, variant) === null;
    return carrierProblem(typeof variant === 'string' ? find(variant)?.variant : variant, carrier) === null;
  };

  // A full carrier on this radio model near the middle of its range.
  function defaultCarrier(variant, frequencyMHz, bandwidthMHz) {
    const widths = variant.bandwidthsMHz, width = widths.includes(bandwidthMHz) ? bandwidthMHz :
      widths.includes(variant.defaultBandwidthMHz) ? variant.defaultBandwidthMHz : widths.at(-1);
    const half = width / 2, middle = (variant.minMHz + variant.maxMHz) / 2;
    let centre = Number.isFinite(frequencyMHz) ? frequencyMHz : variant.defaultMHz ?? middle;
    centre = Math.min(variant.maxMHz - half, Math.max(variant.minMHz + half, centre));
    // Keep GSM on its 200 kHz raster and wider channels on 100 kHz.
    const step = width === 0.2 ? 0.2 : 0.1;
    centre = Number((Math.round(centre / step) * step).toFixed(6));
    const band = bandOf(variant);
    const carrier = {rat: variant.rat, band: variant.band, duplexMode: band.duplex, frequencyMHz: centre, bandwidthMHz: width};
    if (variant.rat === 'nr') carrier.scsKHz = (variant.scsKHz || [30])[0];
    if (band.duplex === 'fdd') carrier.uplinkFrequencyMHz = RF().pairedUplinkMHz(band, centre);
    return carrier;
  }

  // The antenna pattern at a frequency, from the entry of the antenna's bands that holds it.
  function pattern(antenna, frequencyMHz) {
    if (!antenna) return null;
    const entries = antenna.bands || [antenna];
    const match = entries.find(e => frequencyMHz >= e.minMHz && frequencyMHz <= e.maxMHz) ||
      (Number.isFinite(frequencyMHz) ? null : entries[0]);
    if (!match) return null;
    return {gainDbi: match.gainDbi, beamwidth: match.beamwidth, verticalBeamwidth: match.verticalBeamwidth,
      electricalTilt: match.electricalTilt ?? antenna.electricalTilt ?? 0, frontToBackDb: match.frontToBackDb ?? antenna.frontToBackDb ?? null};
  }

  // Whether an antenna's band entries together cover low to high MHz without a gap.
  function covers(antenna, low, high) {
    let reached = low;
    for (const e of antenna.bands.slice().sort((a, b) => a.minMHz - b.minMHz)) {
      if (e.minMHz > reached + 1e-9) break;
      reached = Math.max(reached, e.maxMHz);
      if (reached >= high - 1e-9) return true;
    }
    return false;
  }

  // The frequencies a radio model transmits and receives on: its range and, for FDD, the paired uplink.
  function rangesOf(variant) {
    const ranges = [[variant.minMHz, variant.maxMHz]], band = bandOf(variant);
    if (variant.duplexMode === 'fdd' && band?.duplex === 'fdd') {
      ranges.push([RF().pairedUplinkMHz(band, variant.minMHz), RF().pairedUplinkMHz(band, variant.maxMHz)]);
    }
    return ranges;
  }

  const portWatts = variant => 10 ** ((variant.powerDbm - 30) / 10);

  // A fitted panel is the only antenna for that installation. External-feed presets
  // require coverage in both directions and sufficient power handling per port.
  function antennasFor(variant) {
    const list = [];
    if (!variant) return list;
    if (variant.antenna) return [{id: integratedId, type: variant.antenna.type ?? 'sector', integrated: true, name: 'Integrated antenna',
      ...variant.antenna, bands: [{minMHz: variant.minMHz, maxMHz: variant.maxMHz, ...variant.antenna}]}];
    const radio = radioOf(variant.radioId);
    if (radio?.connectors) {
      const ranges = rangesOf(variant), watts = portWatts(variant);
      for (const antenna of antennas) {
        if (antenna.maxPowerW != null && antenna.maxPowerW < watts - 1e-9) continue;
        if (ranges.every(([low, high]) => covers(antenna, low, high))) list.push(antenna);
      }
    }
    const matched = a => a.ports === variant.ports ? 0 : 1;
    // Do not default to an uncertain connector or an unpublished power rating
    // when a rated alternative is available for the same number of ports.
    const needsCheck = a => Number(a.maxPowerW == null || !!a.checkConnector);
    return list.sort((a, b) => (a.type === b.type ? 0 : a.type === 'sector' ? -1 : 1) ||
      matched(a) - matched(b) || needsCheck(a) - needsCheck(b) || a.name.localeCompare(b.name));
  }

  function antennaFor(variant, antennaId) {
    return antennasFor(variant).find(a => a.id === antennaId) || null;
  }

  // Bearings of count antennas spread evenly from the first.
  function spacing(count, firstAzimuth) {
    if (!Number.isInteger(count) || count < 1 || count > 6) throw new RangeError('Choose 1 to 6 sectors.');
    if (!Number.isFinite(firstAzimuth) || firstAzimuth < 0 || firstAzimuth > 360) {
      throw new RangeError('Sector 1 azimuth must be from 0 to 360 degrees.');
    }
    return Array.from({length: count}, (_, i) => Number(((firstAzimuth + i * 360 / count) % 360).toFixed(9)));
  }

  /* Sector records for a radio model and antenna. Each sector is one radio unit at its own
     azimuth with the model's maximum conducted power per port. External antennas add the loss of
     the short jumper cables between radio and antenna. Older callers pass (count, firstAzimuth)
     and mean the Band 40 radio with its integrated panel. */
  function sectors(count, firstAzimuth, equipmentId = legacyId, antennaId = null, frequencyMHz = NaN) {
    const found = find(equipmentId);
    if (!found) throw new RangeError('Unknown equipment ' + equipmentId + '.');
    const {variant} = found;
    const antenna = antennaFor(variant, antennaId ?? antennasFor(variant)[0]?.id);
    if (!antenna) throw new RangeError('Choose an antenna for ' + (variant.name || variant.model) + '.');
    const shape = pattern(antenna, frequencyMHz) || pattern(antenna, (variant.minMHz + variant.maxMHz) / 2);
    if (!shape) throw new RangeError('This antenna does not cover the carrier frequency.');
    return spacing(count, firstAzimuth).map(azimuth => {
      const unit = {equipmentId: variant.id, antennaId: antenna.id, powerDbm: variant.powerDbm, referenceSignalDbm: null,
        gainDbi: shape.gainDbi, beamwidth: shape.beamwidth, verticalBeamwidth: shape.verticalBeamwidth, azimuth,
        lossDb: antenna.integrated ? 0 : jumperLossDb, tilt: 0};
      if (variant.powerBasis) unit.powerBasis = variant.powerBasis;
      if (shape.electricalTilt) unit.electricalTilt = shape.electricalTilt;
      if (shape.frontToBackDb != null) unit.frontToBackDb = shape.frontToBackDb;
      if (variant.maxRangeKm != null) unit.maxRangeKm = variant.maxRangeKm;
      return unit;
    });
  }

  // Short text for notes: power, ports and antenna.
  function describe(variant, antenna, frequencyMHz) {
    if (!variant) return '';
    if (variant.powerBasis === 'dual-eirp') return variant.model + ', ' + variant.powerDbm + ' dBm peak EIRP. ' + variant.note;
    const watts = 10 ** ((variant.powerDbm - 30) / 10);
    const power = (watts >= 1 ? Number(watts.toPrecision(3)) + ' W' : Math.round(watts * 1000) + ' mW') + ' (' + variant.powerDbm + ' dBm) per port';
    let text = (variant.model ? variant.model + ', ' : '') + variant.ports + ' × ' + power + '.';
    if (antenna) {
      const shape = pattern(antenna, frequencyMHz) || pattern(antenna, (variant.minMHz + variant.maxMHz) / 2);
      if (shape) text += ' ' + (antenna.integrated ? 'Integrated ' : antenna.name + ' ') +
        (shape.beamwidth === 360 ? 'omnidirectional' : shape.beamwidth + '° sector') + ', ' + shape.gainDbi + ' dBi, ' +
        shape.verticalBeamwidth + '° vertical' + (shape.electricalTilt ? ', ' + shape.electricalTilt + '° electrical downtilt' : '') +
        (shape.frontToBackDb ? ', ' + shape.frontToBackDb + ' dB front-to-back' : '') + '.';
    }
    if (variant.maxRangeKm != null) text += ' Cell radius up to ' + variant.maxRangeKm + ' km.';
    if (antenna && !antenna.integrated) {
      if (antenna.ports < variant.ports) {
        text += ' The radio has ' + variant.ports + ' ports, so a sector needs ' + Math.ceil(variant.ports / antenna.ports) +
          ' of these ' + antenna.ports + '-port antennas.';
      }
      if (antenna.maxPowerW == null) text += ' Check the antenna input power rating before use. It is missing from the catalogue.';
      if (antenna.stock?.length) text += ' In stock at ' + listText([...new Set(antenna.stock.map(s => s.seller))]).replace(/ or ([^,]*)$/, ' and $1') +
        ' on ' + dateText(antenna.stock[0].checked || data.checked) + '.';
    }
    if (variant.certifications?.length) text += ' ' + variant.certifications.join(', ') + '.';
    if (variant.note) text += ' ' + variant.note;
    return text;
  }

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dateText = iso => {
    const [y, m, d] = String(iso).split('-').map(Number);
    return y && m && d ? d + ' ' + months[m - 1] + ' ' + y : String(iso);
  };

  /* Regulatory power limits, such as the US CBRS CBSD categories. maxEirpDbm applies per
     referenceMHz of channel, or to the whole channel when referenceMHz is null. */
  const regulations = freeze((data.regulations || []).slice());
  const regulationById = id => regulations.find(r => r.id === id) || null;
  const classesOf = limit => [].concat(limit.deviceClass);
  function holds(limit, carrier) {
    if (!Number.isFinite(carrier?.frequencyMHz)) return false;
    const half = (carrier.bandwidthMHz || 0) / 2, centre = carrier.frequencyMHz;
    if (inside(limit.minMHz, limit.maxMHz, centre, half)) return true;
    // SRSP-520 and RSS-192 cover contiguous blocks across 3650 MHz. If any
    // portion enters the upper band, show its additional conditions once.
    return limit.sharedMinMHz != null && centre + half > limit.minMHz + 1e-9 &&
      inside(limit.sharedMinMHz, limit.maxMHz, centre, half);
  }

  // The project's power rules: '' follows each model's own certification, 'US' or 'CA' picks that
  // country's rules, and 'none' applies no limit.
  const regions = freeze(['', 'US', 'CA', 'none']);
  const inRegion = (limit, region) => !region || limit.country === region;

  // The limits whose band holds the whole channel, for base stations ('base') or subscriber equipment ('cpe'),
  // in the project's country when one is set.
  function regulationsFor(carrier, deviceClass = 'base', region = '') {
    if (region === 'none') return [];
    return regulations.filter(r => classesOf(r).includes(deviceClass) && holds(r, carrier) && inRegion(r, region));
  }

  // The limit a sector or CPE starts under. Without a country it is the first rule the model is certified
  // or sold under, such as its CBRS category. With a country it is the model's own rule there, otherwise
  // that country's first rule for the band, with rules that are being withdrawn last.
  function defaultRegulation(variant, carrier, region = '') {
    if (region === 'none') return null;
    const deviceClass = variant?.kind === 'cpe' ? 'cpe' : 'base';
    const fits = r => r && classesOf(r).includes(deviceClass) && holds(r, carrier) && inRegion(r, region);
    const own = (variant?.regulations || []).map(regulationById).find(fits);
    if (own || !region) return own || null;
    return regulationsFor(carrier, deviceClass, region).sort((a, b) => !!a.status - !!b.status)[0] || null;
  }

  // EIRP in the reference bandwidth: the conducted power of every port carrying an uncorrelated MIMO
  // stream adds up, plus the antenna gain less feeder loss (FCC KDB 662911). A channel narrower than
  // the reference bandwidth puts all its power inside it.
  function eirpDbm(tx, bandwidthMHz, referenceMHz) {
    const total = tx.powerDbm - (tx.lossDb || 0) +
      (tx.powerBasis === 'dual-eirp' ? 0 : 10 * Math.log10(tx.ports || 1) + tx.gainDbi);
    return referenceMHz ? total - 10 * Math.log10(Math.max(1, bandwidthMHz / referenceMHz)) : total;
  }

  // The highest conducted power per port that keeps a sector within a limit: its EIRP in the
  // reference bandwidth and, where the rule sets one, its EIRP density. CBRS limits both, and
  // the density binds for channels narrower than 10 MHz.
  function powerCap(limit, tx, bandwidthMHz) {
    let cap = tx.powerDbm + limit.maxEirpDbm - eirpDbm(tx, bandwidthMHz, limit.referenceMHz);
    if (limit.psdDbmPerMHz != null) cap = Math.min(cap, tx.powerDbm + limit.psdDbmPerMHz - densityDbm(tx, bandwidthMHz));
    return cap;
  }

  // EIRP in any 1 MHz with the power spread evenly over the channel, as a 1 MHz measurement
  // bandwidth sees it: a channel narrower than 1 MHz puts all its power in it.
  const densityDbm = (tx, bandwidthMHz) => eirpDbm(tx, bandwidthMHz, 1);

  // A sector against a limit: its EIRP in the limit's reference bandwidth, its density and the power cap.
  function compliance(limit, tx, bandwidthMHz) {
    const capDbm = powerCap(limit, tx, bandwidthMHz);
    return {eirpDbm: eirpDbm(tx, bandwidthMHz, limit.referenceMHz), densityDbmPerMHz: densityDbm(tx, bandwidthMHz), capDbm,
      within: tx.powerDbm <= capDbm + 0.005};
  }

  // The bandwidth a network's phones transmit in at the cell edge: their uplink resource blocks,
  // or the carrier for GSM and UMTS.
  function uplinkMHz(network) {
    const rat = network.rat ?? 'lte', blocks = network.uplinkResourceBlocks ?? RF().ratDefaults[rat]?.uplinkResourceBlocks ?? 1;
    if (rat === 'lte') return blocks * 0.18;
    if (rat === 'nr') return blocks * 12 * (network.scsKHz ?? 30) / 1000;
    return rat === 'umts' ? 3.84 : 0.2;
  }

  /* A CPE's antenna gain and conducted transmit power on a network, or null when it cannot use
     it. The power stays within the first limit the CPE is certified under, such as its CBRS
     category, in the bandwidth it transmits in: CBRS caps EIRP density at 37 dBm/MHz for
     Category B, so a narrow uplink allocation cannot use a high-gain CPE's full power. */
  function receiverOn(receiver, network, region = '') {
    if (!receiver || !network) return null;
    const rat = network.rat ?? 'lte';
    // For an unnamed carrier, try bands this receiver actually supports. LTE B48
    // overlaps B42 and B43. An explicit band always takes precedence.
    const matches = id => {
      const b = RF().bandById(id);
      if (!b || b.rat !== rat || (network.duplexMode && b.duplex !== network.duplexMode)) return false;
      const half = (network.bandwidthMHz || 0) / 2, centre = network.frequencyMHz;
      if (!inside(...b.dl, centre, half)) return false;
      const range = receiver.bandRangesMHz?.[id];
      if (range && !inside(...range, centre, half)) return false;
      return b.duplex !== 'fdd' || !Number.isFinite(network.uplinkFrequencyMHz) ||
        Math.abs(network.uplinkFrequencyMHz - RF().pairedUplinkMHz(b, centre)) < 1e-6;
    };
    let band = network.band;
    if (band != null) {
      if (!matches(band)) return null;
    } else {
      const preferred = RF().inferBand(rat, network.frequencyMHz, network.bandwidthMHz)?.id;
      band = receiver.bands.includes(preferred) && matches(preferred) ? preferred : receiver.bands.find(matches);
    }
    const gain = band && receiver.bands.includes(band) ? receiver.gains.find(g => g.bands.includes(band)) : null;
    // Some bands have their own power class, and some cover only part of the 3GPP band.
    const maxPowerDbm = receiver.bandPowerDbm?.[band] ?? receiver.powerDbm[rat];
    if (!gain || maxPowerDbm == null) return null;
    const limit = defaultRegulation(receiver, network, region), occupiedMHz = uplinkMHz(network);
    let powerDbm = maxPowerDbm;
    if (limit) {
      const cap = powerCap(limit, {powerDbm, ports: 1, gainDbi: gain.gainDbi, lossDb: 0}, occupiedMHz);
      powerDbm = Math.min(powerDbm, Math.floor(cap * 100 + 1e-9) / 100);
    }
    return {band, gainDbi: gain.gainDbi, powerDbm, maxPowerDbm, limit, occupiedMHz};
  }

  // The outdoor CPE models that can use a network.
  const receiversFor = (network, region = '') => receivers.filter(receiver => receiverOn(receiver, network, region));

  const legacyId = 'baicells-nova230i-pro-b40';
  const nova230iPro = freeze({...find(legacyId).variant, beamwidth: find(legacyId).variant.antenna.beamwidth,
    gainDbi: find(legacyId).variant.antenna.gainDbi, verticalBeamwidth: find(legacyId).variant.antenna.verticalBeamwidth});

  const api = Object.freeze({radios, antennas, receivers, checked: data.checked, integratedId, jumperLossDb,
    find, modelsFor, radioOf, antennaOf, receiverOf, carrierProblem, supportsCarrier, defaultCarrier, pattern, antennasFor, antennaFor,
    spacing, sectors, describe, legacyId, nova230iPro, regulations, regions, regulationById, regulationsFor, defaultRegulation, eirpDbm, powerCap,
    compliance, receiverOn, receiversFor, uplinkMHz, covers, dateText});
  root.Equipment = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
