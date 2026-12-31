(function (root) {
  'use strict';

  const perPage = 12;
  const countFormat = new Intl.NumberFormat('en-GB');
  const dbFormat = new Intl.NumberFormat('en-GB', {minimumFractionDigits: 1, maximumFractionDigits: 1});
  const areaFormat = new Intl.NumberFormat('en-GB', {maximumFractionDigits: 2});
  const peopleFormat = new Intl.NumberFormat('en-GB', {maximumSignificantDigits: 3});
  const pages = new WeakMap();

  function node(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text != null) result.textContent = text;
    return result;
  }

  function button(text, style, callback) {
    const control = node('button', style, text);
    control.type = 'button';
    control.addEventListener('click', () => callback());
    return control;
  }

  function section(title) {
    const element = node('section', 'rf-result-section');
    element.append(node('h3', '', title));
    return element;
  }

  function sampleLink() {
    const link = node('a', 'rf-example-link', 'Download synthetic sample CSV');
    link.href = 'synthetic-coventry-measurements.csv';
    link.download = 'synthetic-coventry-measurements.csv';
    return link;
  }

  function signed(value) {
    if (!Number.isFinite(value)) return 'N/A';
    const rounded = Number(value.toFixed(1));
    return rounded > 0 ? '+' + dbFormat.format(rounded) : dbFormat.format(rounded || 0).replace('-', '−');
  }

  function area(value) {
    if (!Number.isFinite(value)) return 'N/A';
    if (value > 0 && value < 0.01) return '<0.01 km²';
    return areaFormat.format(value) + ' km²';
  }

  // Census residents are estimates, so counts of 100 or more keep three significant figures.
  function residents(value) {
    if (!Number.isFinite(value)) return 'N/A';
    return value < 100 ? countFormat.format(Math.round(value)) : peopleFormat.format(value);
  }

  // An area with, when the study has census data, its residents on a second line.
  function fill(cell, areaText, people) {
    cell.append(node('span', '', areaText));
    if (people != null) cell.append(node('span', 'rf-people', residents(people) + ' people'));
  }

  function listText(items) {
    return items.length < 2 ? items.join('') : items.slice(0, -1).join(', ') + ' and ' + items.at(-1);
  }

  // The range that ends service: the network's timing limit, or the radios' rated range where shorter.
  function rangeText(layer) {
    const network = layer.cellRangeKm, [low, high] = layer.sectorRangeKm || [network, network];
    const km = value => dbFormat.format(value) + ' km';
    if (!(low < network)) return Number.isFinite(network) ? km(network) : 'No fixed limit';
    const radios = high > low ? dbFormat.format(low) + ' to ' + (Number.isFinite(high) ? km(high) : 'unlimited') + ' radio limits' : km(low) + ' radio limit';
    return radios + (Number.isFinite(network) ? ', network ' + km(network) : '');
  }

  // Where the resident counts come from, or why there are none.
  function peopleNote(grid) {
    const sources = grid.populationSources;
    if (!sources) return null;
    if (!sources.length) {
      return node('p', 'rf-summary-note', 'No populated census points or cells fall in this grid. Very small or remote areas can show no count ' +
        'even within the bundled census regions of the United Kingdom, the United States, Puerto Rico and Canada.');
    }
    const note = node('p', 'rf-summary-note rf-census-note', 'Estimated residents from ' + listText(sources.map(source => source.name)) +
      '. Counts reflect where people live and exclude areas without census data. Figures of 100 or more are rounded to three significant figures.' +
      (grid.layers?.length > 1 ? ' Each project total counts a resident once, even when several networks serve them.' : '') +
      (sources.some(source => !source.cellArcSeconds) ? ' Each UK census area’s residents are counted at its population-weighted centre, ' +
        'so a small study can include all or none of a nearby area’s residents.' : '') +
      (sources.some(source => source.id === 'ca-census-2021') ? ' Canadian estimates divide each dissemination area’s residents equally among its blocks before gridding.' : '') +
      (sources.some(source => source.cellArcSeconds) ? ' Gridded counts are spread evenly over each 30″ cell.' : ''));
    for (const source of sources) note.append(node('small', '', source.attribution));
    return note;
  }

  function metric(title, value) {
    const cell = node('div', 'rf-metric');
    cell.append(node('dt', '', title), node('dd', '', value));
    return cell;
  }

  function measurementHeader(ctx, hasReadings) {
    const heading = node('div', 'rf-section-header');
    heading.append(node('h3', '', 'Measured versus predicted RSRP'));
    const actions = node('div', 'rf-results-actions');
    if (hasReadings) actions.append(button('Export comparison', 'btn', ctx.downloadComparison));
    actions.append(button(hasReadings ? 'Replace CSV' : 'Import measurements', 'btn primary', ctx.openMeasurements));
    heading.append(actions);
    return heading;
  }

  function emptyState(parent) {
    const note = node('div', 'rf-csv-help');
    note.append(node('h4', '', 'Compare a drive test with this study'));
    const details = node('p', '', 'Import WGS84 receiver coordinates and measured signal in dBm: LTE RSRP, or the level the serving technology reports. Add site_id to compare a recorded serving cell against its exact project transmitter ID, on that transmitter\'s network. A blank site_id uses the strongest sector of the first 4G network. Use label to name a reading.');
    const fields = node('code', '', 'lat,lon,rsrp_dbm,label,site_id');
    note.append(details, fields, sampleLink());
    parent.append(note);
  }

  function histogram(rows, matched) {
    const ranges = ['≤ −10', '(−10, −5]', '(−5, −2]', '(−2, +2)', '[+2, +5)', '[+5, +10)', '≥ +10'];
    const bins = new Array(ranges.length).fill(0);
    for (const row of rows) {
      const error = row.errorDb;
      if (!Number.isFinite(error)) continue;
      const index = error <= -10 ? 0 : error <= -5 ? 1 : error <= -2 ? 2 : error < 2 ? 3 : error < 5 ? 4 : error < 10 ? 5 : 6;
      bins[index]++;
    }
    const maximum = Math.max(1, ...bins);
    const figure = node('figure', 'rf-histogram');
    figure.append(node('figcaption', '', 'Prediction error distribution'));
    const terms = node('p', 'rf-chart-desc', 'Field comparisons use the predicted RSRP before the planning fade margin. Error is predicted minus measured RSRP. A positive value means the model predicts a stronger signal.');
    figure.append(terms);
    const list = node('ul', 'rf-bins');
    ranges.forEach((range, index) => {
      const item = node('li', 'rf-bin');
      const bar = node('i', 'rf-bin-bar');
      const track = node('span', 'rf-bin-track');
      track.setAttribute('aria-hidden', 'true');
      bar.style.width = 100 * bins[index] / maximum + '%';
      track.append(bar);
      item.append(node('span', 'rf-bin-range', range + ' dB'), track,
        node('span', 'rf-bin-total', countFormat.format(bins[index])));
      const readable = countFormat.format(bins[index]) + ' of ' + countFormat.format(matched) + ' matched readings';
      item.setAttribute('aria-label', range + ' dB, ' + readable);
      item.title = readable;
      list.append(item);
    });
    figure.append(list);
    return figure;
  }

  function tableShell(headings) {
    const container = node('div', 'rf-table-scroll');
    const table = node('table', 'rf-data-table');
    const head = table.createTHead().insertRow();
    headings.forEach(title => {
      const th = node('th', '', title);
      th.scope = 'col';
      head.append(th);
    });
    const body = table.createTBody();
    container.append(table);
    return {container, body};
  }

  function surveyReadings(el, ctx) {
    const out = section('Receiver readings');
    const comparison = ctx.comparison;
    const siteNames = new Map(ctx.project.sites.map(site => [site.id, site.name]));
    const view = pages.get(el)?.comparison === comparison ? pages.get(el) : {comparison, page: 0, order: 'survey'};
    pages.set(el, view);
    let indices;
    const tools = node('div', 'rf-list-controls');
    const orderLabel = node('label', 'rf-sort-label', 'Order');
    const order = node('select');
    [['survey', 'CSV order'], ['error', 'Largest absolute error'], ['missing', 'Unmatched first']].forEach(([value, label]) => {
      const opt = node('option', '', label);
      opt.value = value;
      order.append(opt);
    });
    order.value = view.order;
    orderLabel.append(order);
    const {container, body} = tableShell(['Receiver location', 'Measured dBm', 'Predicted dBm', 'Error dB', 'Comparison transmitter']);
    const previous = button('Previous', 'btn', () => { view.page--; draw(); });
    const next = button('Next', 'btn', () => { view.page++; draw(); });
    const counter = node('span', 'rf-page-indicator');
    counter.setAttribute('role', 'status');
    const pagination = node('div', 'rf-pagination');
    pagination.append(counter, previous, next);
    tools.append(orderLabel, button('Clear readings', 'textbtn', ctx.clearMeasurements));
    out.append(tools, container, pagination);

    function arrange() {
      indices = comparison.rows.map((_, i) => i);
      if (view.order === 'error') {
        const score = i => Number.isFinite(comparison.rows[i].errorDb) ? Math.abs(comparison.rows[i].errorDb) : -1;
        indices.sort((a, b) => score(b) - score(a));
      } else if (view.order === 'missing') {
        indices.sort((a, b) => Number(comparison.rows[a].predicted !== null) - Number(comparison.rows[b].predicted !== null));
      }
    }

    function draw() {
      const total = indices.length;
      view.page = Math.max(0, Math.min(view.page, Math.ceil(total / perPage) - 1));
      const first = view.page * perPage, last = Math.min(total, first + perPage);
      body.replaceChildren();
      for (const index of indices.slice(first, last)) {
        const row = comparison.rows[index], tr = body.insertRow();
        const receiver = tr.insertCell();
        const name = row.label || 'Reading ' + countFormat.format(index + 1);
        const pin = button(name, 'rf-location-link', () => ctx.inspectLocation(row.lat, row.lon, row));
        pin.title = 'Inspect this receiver on the map';
        pin.setAttribute('aria-label', 'Inspect receiver ' + name + ' on the map');
        receiver.append(pin, node('span', 'rf-coordinates', row.lat.toFixed(5) + ', ' + row.lon.toFixed(5)));
        tr.insertCell().textContent = dbFormat.format(row.observed);
        tr.insertCell().textContent = Number.isFinite(row.predicted) ? dbFormat.format(row.predicted) : 'N/A';
        const error = tr.insertCell();
        error.textContent = signed(row.errorDb);
        const selectedId = row.requestedSiteId ?? row.siteId;
        const transmitter = tr.insertCell();
        const basis = row.matchBasis === 'site_id' ? 'Recorded serving cell' : 'Strongest predicted';
        const displayName = selectedId == null ? 'No prediction' : (siteNames.get(selectedId) ?? selectedId);
        transmitter.append(node('span', '', displayName), node('span', 'rf-match-note', basis));
        if (row.unmatchedReason) transmitter.append(node('span', 'rf-unmatched', root.Measurements.reasonText(row.unmatchedReason)));
      }
      counter.textContent = countFormat.format(first + 1) + '–' + countFormat.format(last) + ' of ' + countFormat.format(total);
      previous.disabled = first === 0;
      next.disabled = last === total;
    }
    order.addEventListener('change', () => {
      view.order = order.value;
      view.page = 0;
      arrange();
      draw();
    });
    arrange();
    draw();
    return out;
  }

  const lossNames = {traditional: 'traditional buildings', 'thermally-efficient': 'thermally efficient buildings'};

  function indoorText(settings, layers) {
    const losses = layers.map(layer => layer.indoorLossDb).filter(Number.isFinite);
    if (!losses.length) return '';
    const low = Math.min(...losses), high = Math.max(...losses);
    const range = dbFormat.format(low) + (high - low >= 0.05 ? ' to ' + dbFormat.format(high) : '') + ' dB';
    if (settings.indoorLossMethod === 'fixed') return 'Indoor service subtracts a fixed ' + range + ' building entry loss in both directions.';
    return 'Indoor service subtracts ' + range + ' of ITU-R P.2109 building entry loss for ' +
      (lossNames[settings.indoorLossMethod || 'traditional']) + ', not exceeded in ' + (settings.indoorProbability ?? 50) +
      '% of buildings, in both directions.';
  }

  function carrierText(network) {
    const band = network.band ? RF.bandById(network.band) : null;
    return (band ? band.id + ', ' : '') + network.frequencyMHz + ' MHz ' + (network.duplexMode || 'fdd').toUpperCase() +
      ', ' + network.bandwidthMHz + ' MHz wide';
  }

  function mmWaveNotes(out, grid) {
    const {minRadiusKm, maxRadiusKm, requestedM, targetM} = grid.mmWave;
    const metres = km => countFormat.format(Math.round(km * 1000));
    const radius = (minRadiusKm < maxRadiusKm ? metres(minRadiusKm) + ' to ' : '') + metres(maxRadiusKm) + ' m';
    const note = text => out.append(node('p', 'rf-summary-note', text));
    note('Automatic above 20 GHz uses 3GPP UMa non-line-of-sight from 10 m to 5 km. Terrain and mapped clutter are excluded.' +
      (grid.settings.fadeMarginDb ? ' Planning fade margin ' + grid.settings.fadeMarginDb + ' dB.' : ''));
    note('Grid spacing ' + grid.cellSizeM + ' m' + (requestedM !== grid.cellSizeM ? ' (requested ' + requestedM + ' m)' : '') +
      '. Each sector is sampled out to ' + radius + ', limited by the configured radius, radio range, timing and model.' +
      (grid.cellSizeM > targetM ? ' The cell budget limits detail. Calculate a smaller view to resolve short links.' : ''));
    if (!grid.validCount) {
      note('No grid point has a valid prediction. Check the study area, antenna heights and model distance limits.');
    } else if (!grid.coveredCount) {
      note('No sampled point meets the signal and return-link requirements. Check antenna tilt, installation height and signal threshold.');
    } else if (!grid.indoorCount) {
      note('No sampled point meets the indoor service requirements after building entry loss.');
    }
  }

  function coverage(ctx) {
    const out = section('Predicted coverage');
    const {grid, project} = ctx;
    if (!grid) {
      out.append(node('p', 'rf-summary-note', 'Run the prediction to calculate coverage area.'));
      return out;
    }
    const metrics = node('dl', 'rf-metrics rf-coverage-metrics');
    const s = grid.settings, networks = grid.networks || RF.networksOf(project), layers = grid.layers || [];
    if (grid.mmWave) mmWaveNotes(out, grid);
    else if (s) {
      let detail = Projects.usesTerrain(s.model) ? 'Terrain profile' : 'Terrain excluded';
      if (s.mappedClutter && s.model === 'itm') detail = 'Terrain and terminal clutter where available';
      if (s.mappedClutter && ['auto','p1812'].includes(s.model)) detail = s.p1812ClutterMode === 'receiver-table' ? 'Terrain and receiver clutter table' : (s.model === 'auto' ? 'Terrain and mapped clutter where available' : 'Terrain and land-cover profile');
      out.append(node('p', 'rf-summary-note', Projects.names[s.model] + ', ' + detail + ', ' + s.radiusKm + ' km calculation radius' +
        (s.fadeMarginDb ? ', ' + s.fadeMarginDb + ' dB planning fade margin' : '')));
    }
    const several = networks.length > 1;
    if (grid.modelCounts && !grid.mmWave) {
      // With several networks each cell has one strongest-sector prediction per network.
      const counts = grid.modelCounts, unit = several ? ' predictions' : ' cells';
      out.append(node('p', 'rf-summary-note', 'Strongest-sector predictions by model' + (several ? ' across ' + networks.length + ' networks' : '') +
        ', P.1812 ' + countFormat.format(counts.p1812) + unit + ', Longley-Rice ' + countFormat.format(counts.itm) + unit +
        (counts.uma ? ', 3GPP UMa above 20 GHz ' + countFormat.format(counts.uma) + unit : '')));
    }
    metrics.append(metric(several ? 'Outdoor service, any network' : 'Outdoor service', area(grid.coveredAreaKm2)),
      metric(several ? 'Indoor service, any network' : 'Indoor service', area(grid.indoorAreaKm2)),
      metric('Area with a prediction', area(grid.validAreaKm2)), metric('Study area in range', area(grid.eligibleAreaKm2)));
    out.append(metrics);
    if(grid.uplinkLimitedCount>0){
      const why=several || layers[0]?.rangeLimitedCount
        ? 'The return path or the cell range prevents two-way service.'
        : 'The receiver cannot reach the serving sector.';
      out.append(node('p','rf-summary-note rf-one-way',
        'Downlink only at '+countFormat.format(grid.uplinkLimitedCount)+' grid points ('+
        area(grid.uplinkLimitedAreaKm2)+'). The signal reaches the outdoor threshold here. '+why));
    }
    // People are counted only where bundled census data covers the study.
    const counted = Boolean(grid.people && grid.populationSources?.length), people = value => counted ? value : null;
    if (counted) {
      const census = node('dl', 'rf-metrics rf-coverage-metrics rf-people-metrics');
      census.append(metric(several ? 'People with outdoor service, any network' : 'People with outdoor service', residents(grid.coveredPeople)),
        metric(several ? 'People with indoor service, any network' : 'People with indoor service', residents(grid.indoorPeople)),
        metric('People with a prediction', residents(grid.validPeople)), metric('People in range', residents(grid.eligiblePeople)));
      out.append(census);
    }
    const census = peopleNote(grid);
    if (census) out.append(census);
    const importedCover = s?.model === 'auto' && s.p1812ClutterMode === 'receiver-table' && s.receiverMap;
    if (!grid.mmWave && counted && grid.populationSources.some(source => source.cellArcSeconds) && s?.mappedClutter &&
        ['auto', 'itm'].includes(s.model) && !importedCover) {
      out.append(node('p', 'rf-summary-note', 'The bundled land-cover map covers the UK only. In the US and Canada, buildings and trees can reduce outdoor service below these estimates.'));
    }
    if (grid.scope === 'view') out.append(node('p', 'rf-summary-note', 'These areas cover the selected map detail. Return to the full study to see the complete footprint.'));
    const receiver = s || project.settings || {};
    out.append(node('p', 'rf-summary-note', 'Service needs the downlink threshold, an uplink that reaches the serving sector and a distance within the cell range. ' +
      indoorText(receiver, layers) + (receiver.receiverId ? ' For an outdoor CPE installation, use the outdoor figures. Indoor figures assume the receiver is inside the building.' : '')));

    if (layers.length) {
      const {container, body} = tableShell(['Network', 'Carrier', 'Threshold', 'Outdoor', 'Indoor', 'Cell range']);
      layers.forEach((layer, k) => {
        const network = networks[k], tr = body.insertRow();
        const technology = RF.rats[network.rat || 'lte'];
        tr.insertCell().textContent = network.name + (network.name === technology.label ? '' : ' (' + technology.label + ')');
        tr.insertCell().textContent = carrierText(network);
        tr.insertCell().textContent = layer.thresholdDbm + ' dBm ' + technology.metric;
        if (layer.activeSites) {
          fill(tr.insertCell(), area(layer.coveredAreaKm2), people(layer.coveredPeople));
          fill(tr.insertCell(), area(layer.indoorAreaKm2), people(layer.indoorPeople));
        } else {
          tr.insertCell().textContent = 'No active sectors';
          tr.insertCell();
        }
        tr.insertCell().textContent = rangeText(layer);
      });
      out.append(container);
    }

    if (several && grid.technologyAreasKm2) {
      const generations = [...new Set(networks.map(network => RF.rats[network.rat || 'lte'].generation))].sort((a, b) => b - a);
      const label = generation => Object.values(RF.rats).find(rat => rat.generation === generation).label;
      const details = node('details', 'rf-server-detail');
      details.open = true;
      details.append(node('summary', '', 'Best technology by area'));
      const {container, body} = tableShell(['Best technology', 'Outdoors', 'Indoors']);
      for (const generation of generations) {
        const tr = body.insertRow();
        tr.insertCell().textContent = label(generation);
        fill(tr.insertCell(), area(grid.technologyAreasKm2[generation]), people(grid.technologyPeople?.[generation]));
        fill(tr.insertCell(), area(grid.indoorTechnologyAreasKm2[generation]), people(grid.indoorTechnologyPeople?.[generation]));
      }
      details.append(container);
      out.append(details);
    }

    const valid = grid.validCount ?? grid.valid, covered = grid.coveredCount ?? grid.covered;
    if (Number.isFinite(valid) && Number.isFinite(covered) && Number.isFinite(grid.eligibleCount)) {
      const unmodelled = Math.max(0, grid.eligibleCount - valid);
      let summary = countFormat.format(covered) + ' of ' + countFormat.format(valid) + ' predicted cells have outdoor service' +
        (several ? ' from at least one network.' : '.');
      if (grid.partialCount > 0) summary += ' ' + countFormat.format(grid.partialCount) + ' predicted cells could only be compared across the transmitters with a valid modelled path.';
      if (unmodelled > 0) summary += ' ' + countFormat.format(unmodelled) + ' in-range cells have no prediction.';
      if (grid.boundaryCoveredCount > 0) summary += ' Service reaches the study boundary. Increase the calculation radius in Settings to see how much farther coverage extends.';
      out.append(node('p', 'rf-summary-note', summary));
    }
    if (grid.coveredAreasKm2?.length > 0) {
      const sites = grid.sites ?? project.sites;
      const names = new Map(networks.map(network => [network.id, network.name]));
      const servers = Array.from(grid.coveredAreasKm2, (size, i) => ({size, indoor: grid.indoorAreasKm2?.[i] ?? 0, site: sites[i],
        people: people(grid.coveredPeopleBySite?.[i]), indoorPeople: people(grid.indoorPeopleBySite?.[i])}))
        .filter(entry => entry.size > 0 && entry.site)
        .sort((a, b) => b.size - a.size);
      if (servers.length > 0) {
        const details = node('details', 'rf-server-detail');
        details.append(node('summary', '', 'Service area by strongest transmitter'));
        const {container, body} = tableShell(['Transmitter', ...(several ? ['Network'] : []), 'Outdoor', 'Indoor']);
        for (const server of servers) {
          const tr = body.insertRow();
          tr.insertCell().textContent = server.site.name;
          if (several) tr.insertCell().textContent = names.get(server.site.networkId ?? networks[0].id) || '';
          fill(tr.insertCell(), area(server.size), server.people);
          fill(tr.insertCell(), area(server.indoor), server.indoorPeople);
        }
        details.append(container);
        out.append(details);
      }
    }
    return out;
  }

  function render(el, ctx) {
    const comparison = ctx.comparison, hasReadings = Boolean(comparison?.rows?.length);
    const analysis = node('section', 'rf-result-section');
    analysis.append(measurementHeader(ctx, hasReadings));
    if (hasReadings) {
      if (ctx.project.measurementFile) analysis.append(node('p','rf-summary-note','Measurement file, '+ctx.project.measurementFile));
      const metrics = node('dl', 'rf-metrics');
      metrics.append(metric('Matched readings', countFormat.format(comparison.matched)),
        metric('Without prediction', countFormat.format(comparison.count - comparison.matched)),
        metric('Mean error (bias)', Number.isFinite(comparison.biasDb) ? signed(comparison.biasDb) + ' dB' : 'N/A'),
        metric('Root mean square error', Number.isFinite(comparison.rmseDb) ? dbFormat.format(comparison.rmseDb) + ' dB' : 'N/A'));
      analysis.append(metrics);
      if (comparison.matched) analysis.append(histogram(comparison.rows, comparison.matched));
      else analysis.append(node('p', 'rf-summary-note', 'No readings have a prediction. Each receiver row gives the reason.'));
      el.replaceChildren(analysis, surveyReadings(el, ctx), coverage(ctx));
    } else {
      pages.delete(el);
      emptyState(analysis);
      el.replaceChildren(analysis, coverage(ctx));
    }
  }

  root.Results = Object.freeze({render, residents});
})(globalThis);
