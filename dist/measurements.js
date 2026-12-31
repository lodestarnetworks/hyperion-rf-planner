(function (root) {
  'use strict';

  function parseCsv(text) {
    const records = [];
    let fields = [], field = '', quoted = false, closed = false;
    let line = 1, recordLine = 1;
    const finishField = () => {
      fields.push(field);
      field = '';
      closed = false;
    };
    const finishRecord = () => {
      finishField();
      if (fields.length > 1 || fields[0].trim()) records.push({line: recordLine, fields});
      fields = [];
      recordLine = line + 1;
    };
    const input = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      if (char === '"') {
        if (quoted && input[i + 1] === '"') {
          field += '"';
          i++;
        } else if (quoted) {
          quoted = false;
          closed = true;
        } else if (!closed && field === '') {
          quoted = true;
        } else {
          throw new Error('Unexpected quotation mark on CSV line ' + line + '.');
        }
      } else if (char === '\r' || char === '\n') {
        if (char === '\r' && input[i + 1] === '\n') i++;
        if (quoted) field += '\n';
        else finishRecord();
        line++;
      } else if (!quoted && char === ',') {
        finishField();
      } else if (closed) {
        if (char !== ' ' && char !== '\t') throw new Error('Unexpected text after a quoted field on CSV line ' + line + '.');
      } else {
        field += char;
      }
    }
    if (quoted) throw new Error('Unclosed quoted field beginning on CSV line ' + recordLine + '.');
    finishRecord();
    return records;
  }

  function readNumber(text, name, line, min, max) {
    const value = Number(text.trim());
    const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    if (!decimal.test(text.trim()) || !Number.isFinite(value) || value < min || value > max) {
      throw new Error('Invalid ' + name + ' on CSV line ' + line + '.');
    }
    return value;
  }

  function parse(text) {
    const [header, ...records] = parseCsv(text);
    if (!header) throw new Error('The measurement CSV is empty.');
    const names = header.fields.map(name => name.trim().toLowerCase());
    const columns = {};
    for (const name of ['lat', 'lon', 'rsrp_dbm', 'label', 'site_id']) {
      const index = names.indexOf(name);
      if (index === -1 && name !== 'label' && name !== 'site_id') throw new Error('Missing CSV column ' + name + '.');
      if (index !== names.lastIndexOf(name)) throw new Error('Duplicate CSV column ' + name + '.');
      columns[name] = index;
    }
    if (!records.length) throw new Error('The CSV contains a header but no measurements.');
    return records.map(({fields, line}) => {
      if (fields.length !== names.length) throw new Error('Unexpected number of columns on CSV line ' + line + '.');
      return {
        lat: readNumber(fields[columns.lat], 'latitude', line, -90, 90),
        lon: readNumber(fields[columns.lon], 'longitude', line, -180, 180),
        observed: readNumber(fields[columns.rsrp_dbm], 'RSRP value', line, -Infinity, Infinity),
        label: columns.label >= 0 ? fields[columns.label] : '',
        requestedSiteId: columns.site_id >= 0 ? fields[columns.site_id].trim() || null : null
      };
    });
  }

  const reasons = Object.freeze({
    unknown_site: 'Unknown transmitter ID',
    disabled_site: 'Transmitter disabled',
    outside_radius: 'Outside calculation radius',
    missing_terrain: 'Terrain data missing along the path',
    outside_inland_region: 'Outside the supported inland P.1812 region',
    outside_model_domain: 'Outside the propagation model’s valid range',
    no_enabled_sites: 'No enabled transmitters',
    no_prediction: 'No prediction available'
  });

  function reasonText(code) {
    return Object.hasOwn(reasons, code) ? reasons[code] : reasons.no_prediction;
  }

  function unavailable(candidates, lat, lon, settings, elevation, studyFor = () => settings) {
    if (!candidates.length) return 'no_enabled_sites';
    const inRange = candidates.some(tx => root.RF.geometry(tx.lat, tx.lon, lat, lon).distanceKm <= settings.radiusKm);
    if (!inRange) return 'outside_radius';
    if (settings.model === 'terrain') return 'missing_terrain';
    if (settings.model === 'p1812' && !candidates.some(tx=>root.RF.geometry(tx.lat,tx.lon,lat,lon).distanceKm<=settings.radiusKm && root.RFP1812Environment?.path(tx.lat,tx.lon,lat,lon)))return 'outside_inland_region';
    if (['auto','itm','p1812'].includes(settings.model)){
      const validProfile = candidates.some(tx => root.RF.geometry(tx.lat,tx.lon,lat,lon).distanceKm<=settings.radiusKm &&
        root.RF.profile(tx,lat,lon,studyFor(tx),elevation));
      return validProfile?'outside_model_domain':'missing_terrain';
    }
    if (settings.model === 'uma-nlos') return 'outside_model_domain';
    return 'no_prediction';
  }

  // Each sector is predicted on its own network's carrier. A reading without a site ID
  // is compared with the strongest sector of the first 4G network, or of the first network.
  function compare(rows, sites, settings, elevation, networks) {
    const RF = root.RF, list = networks || RF.networksOf({settings});
    const studies = list.map(network => RF.layerStudy(settings, network));
    const studyFor = tx => studies[Math.max(0, RF.networkIndexOf(list, tx))];
    const primary = Math.max(0, list.findIndex(network => (network.rat ?? 'lte') === 'lte'));
    let matched = 0, sum = 0, squaredSum = 0;
    const byId = new Map(sites.map(site => [site.id, site]));
    const active = sites.filter(site => site.enabled && Math.max(0, RF.networkIndexOf(list, site)) === primary);
    const results = rows.map(({lat, lon, observed, label, requestedSiteId = null}) => {
      const matchBasis = requestedSiteId ? 'site_id' : 'strongest';
      let link, unmatchedReason = null;
      if (requestedSiteId) {
        const tx = byId.get(requestedSiteId);
        if (!tx) unmatchedReason = 'unknown_site';
        else if (!tx.enabled) unmatchedReason = 'disabled_site';
        else {
          link = RF.predict(tx, lat, lon, studyFor(tx), elevation);
          if (!Number.isFinite(link?.rsrpDbm)) unmatchedReason = unavailable([tx], lat, lon, settings, elevation, studyFor);
        }
      } else {
        link = RF.best(active, lat, lon, studies[primary], elevation);
        if (!Number.isFinite(link?.rsrpDbm)) unmatchedReason = unavailable(active, lat, lon, settings, elevation, studyFor);
      }
      const planned = unmatchedReason ? null : link.rsrpDbm;
      const predicted = unmatchedReason ? null : (link.beforeMarginDbm ?? planned);
      const errorDb = predicted === null ? null : predicted - observed;
      if (errorDb !== null) {
        matched++;
        sum += errorDb;
        squaredSum += errorDb * errorDb;
      }
      return {lat, lon, observed, predicted, planned, errorDb, siteId: predicted === null ? null : link.siteId,
        label, requestedSiteId: requestedSiteId || null, matchBasis, unmatchedReason};
    });
    return {
      rows: results, count: rows.length, matched,
      biasDb: matched ? sum / matched : null,
      rmseDb: matched ? Math.sqrt(squaredSum / matched) : null
    };
  }

  root.Measurements = Object.freeze({parse, compare, reasonText});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Measurements;
})(globalThis);
