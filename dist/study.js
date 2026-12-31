/* Area prediction grid. Rows start at the south edge, columns at the west.
   Edges are geographic coordinates. A dateline-crossing grid has a continuous
   west-to-east extent and export longitudes are wrapped to [-180, 180). */
(function (root) {
  'use strict';

  const R = 6371008.8;
  const rad = Math.PI / 180;
  const defaultCellBudget = 65536;
  const largestCellBudget = 1048576;
  const wrap = lon => ((lon + 180) % 360 + 360) % 360 - 180;
  const nextFrame = () => new Promise(resolve => setTimeout(resolve, 0));
  // Automatic studies record the model behind each strongest-sector prediction.
  const modelCodes = Object.freeze({p1812: 1, itm: 2, uma: 3});
  const modelNames = ['', 'p1812', 'itm', 'uma'];

  function checkCancelled(isCancelled) {
    if (isCancelled && isCancelled()) {
      const error = new Error('Prediction cancelled.');
      error.name = 'AbortError';
      throw error;
    }
  }

  function boundsForSite(tx, index, radiusKm) {
    const angle = radiusKm * 1000 / R;
    const south = Math.max(-90, tx.lat - angle / rad);
    const north = Math.min(90, tx.lat + angle / rad);
    const lonRadius = (south <= -90 || north >= 90) ? 180
      : Math.asin(Math.min(1, Math.sin(angle) / Math.cos(tx.lat * rad))) / rad;
    return {tx, index, south, north, lonRadius, radiusKm};
  }

  // The shortest continuous longitude range containing all study disks is
  // the complement of their largest uncovered longitude gap.
  function longitudeBounds(active) {
    const intervals = [];
    for (const {tx, lonRadius} of active) {
      if (lonRadius >= 180) return [-180, 180];
      const start = wrap(tx.lon - lonRadius) + 180;
      const end = start + 2 * lonRadius;
      intervals.push([start, Math.min(end, 360)]);
      if (end > 360) intervals.push([0, end - 360]);
    }
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const interval of intervals) {
      const previous = merged[merged.length - 1];
      if (previous && interval[0] <= previous[1]) previous[1] = Math.max(previous[1], interval[1]);
      else merged.push(interval);
    }
    let gap = -1, west = -180;
    for (let i = 0; i < merged.length; i++) {
      const next = merged[(i + 1) % merged.length][0];
      const width = next + (i === merged.length - 1 ? 360 : 0) - merged[i][1];
      if (width > gap) { gap = width; west = next - 180; }
    }
    return [west, west + 360 - gap];
  }

  function extent(active) {
    const south = active.reduce((min, t) => Math.min(min, t.south), 90);
    const north = active.reduce((max, t) => Math.max(max, t.north), -90);
    const [west, east] = longitudeBounds(active);
    return {west, east, south, north};
  }

  function bounds(sites, radiusKm) {
    return sites.length ? extent(sites.map((tx, i) => boundsForSite(tx, i, radiusKm))) : null;
  }

  function clipToView(study, view) {
    const {west, east, south, north} = view;
    if (![west, east, south, north].every(Number.isFinite) || east <= west || north <= south) {
      throw new RangeError('The map view needs finite west, south, east and north bounds with positive width and height.');
    }
    const clipped = {...study, south:Math.max(south, study.south), north:Math.min(north, study.north)};
    const span = east - west;
    if (span < 360) {
      // Use the viewport's continuous longitude frame, testing both adjacent
      // copies of the study interval when a view straddles the dateline.
      const left = wrap(west), right = left + span;
      const first = Math.floor((left - study.west) / 360);
      clipped.west = Infinity;
      clipped.east = -Infinity;
      for (let k = first; k <= first + 1; k++) {
        const start = Math.max(left, study.west + 360 * k);
        const end = Math.min(right, study.east + 360 * k);
        if (end <= start) continue;
        clipped.west = Math.min(clipped.west, start);
        clipped.east = Math.max(clipped.east, end);
      }
    }
    if (clipped.east <= clipped.west || clipped.north <= clipped.south) {
      throw new RangeError('The map view is outside the calculation area.');
    }
    return clipped;
  }

  function gridGeometry({west, east, south, north}, radiusKm, requestedM, maxCells, incrementM = 50) {
    // Use the longest parallel encountered, so the nominal spacing bounds
    // physical cell widths even for high-latitude and pole-crossing studies.
    const nearestEquator = Math.max(south, Math.min(north, 0));
    const widthM = (east - west) * rad * R * Math.cos(nearestEquator * rad);
    const heightM = (north - south) * rad * R;
    let cellSizeM = requestedM;
    let width = Math.max(1, Math.ceil(widthM / cellSizeM));
    let height = Math.max(1, Math.ceil(heightM / cellSizeM));
    if (width * height > maxCells) {
      cellSizeM = incrementM * Math.ceil(Math.max(requestedM, Math.sqrt(widthM * heightM / maxCells), widthM / maxCells, heightM / maxCells) / incrementM);
      for (;;) {
        width = Math.max(1, Math.ceil(widthM / cellSizeM));
        height = Math.max(1, Math.ceil(heightM / cellSizeM));
        if (width * height <= maxCells) break;
        cellSizeM += incrementM;
      }
      if (cellSizeM > radiusKm * 1000) {
        throw new RangeError('These transmitters are too far apart to sample their coverage disks in one grid. Select a site and choose Calculate around site to work on its region.');
      }
    }

    const stepLat = (north - south) / height, stepLon = (east - west) / width;
    const rowAreasKm2 = new Float64Array(height);
    let area = 0;
    for (let row = 0; row < height; row++) {
      const lat1 = (south + row * stepLat) * rad;
      const lat2 = (south + (row + 1) * stepLat) * rad;
      // Difference-of-sines identity retains precision close to the poles.
      rowAreasKm2[row] = (R / 1000) ** 2 * stepLon * rad * 2 * Math.cos((lat1 + lat2) / 2) * Math.sin((lat2 - lat1) / 2);
      area += rowAreasKm2[row] * width;
    }
    return {south, north, west, east, stepLat, stepLon, width, height, cellSizeM, gridMaxCells:maxCells, gridCount: width * height, rowAreasKm2, cellAreaKm2: area / (width * height)};
  }

  // One calculation layer per network. Each layer sees only its own sectors and carrier.
  function layersOf(project, rf) {
    const networks = rf.networksOf(project).map(network => ({...network}));
    const studies = networks.map(network => rf.layerStudy(project.settings, network));
    return {networks, studies};
  }

  function emptyStats(network, study, rf) {
    return {networkId: network.id, networkName: network.name, rat: network.rat ?? 'lte', thresholdDbm: study.thresholdDbm,
      cellRangeKm: rf.cellRangeKm(study), indoorLossDb: rf.indoorLossDb(study), activeSites: 0,
      eligibleCount: 0, eligibleAreaKm2: 0, validCount: 0, validAreaKm2: 0, coveredCount: 0, coveredAreaKm2: 0,
      indoorCount: 0, indoorAreaKm2: 0, uplinkLimitedCount: 0, uplinkLimitedAreaKm2: 0, rangeLimitedCount: 0,
      rangeLimitedAreaKm2: 0, partialCount: 0, boundaryCoveredCount: 0, viewBoundaryCoveredCount: 0,
      eligiblePeople: 0, coveredPeople: 0, indoorPeople: 0, uplinkLimitedPeople: 0, rangeLimitedPeople: 0,
      ...(study.model === 'auto' ? {modelCounts: {p1812: 0, itm: 0, uma: 0}} : {})};
  }

  // A receiver meeting the threshold on the outer edge of a sampled disk can have
  // service farther away. Report this limit separately from weak RF.
  function boundaryCounts(grid, view, sources, isCovered, isEligible, rf) {
    const {width, height, gridCount} = grid;
    const steps = [[0,-1],[0,1],[-1,0],[1,0]];
    let boundaryCoveredCount = 0, viewBoundaryCoveredCount = 0;
    // A radio, timing or model limit cannot be extended in calculation settings.
    // A clipped view still needs its own edge count when all radios are limited.
    const adjustable = sources.filter(source => !source.capped);
    if (!view && !adjustable.length) return {boundaryCoveredCount, viewBoundaryCoveredCount};
    const within = (list, row, col) => {
      const lat = grid.south + (row + 0.5) * grid.stepLat;
      const lon = wrap(grid.west + (col + 0.5) * grid.stepLon);
      return list.some(({tx, south, north, lonRadius, radiusKm}) =>
        lat >= south && lat <= north && Math.abs(wrap(lon - tx.lon)) <= lonRadius &&
        rf.geometry(tx.lat, tx.lon, lat, lon).distanceKm <= radiusKm);
    };
    for (let i = 0; i < gridCount; i++) {
      if (!isCovered(i)) continue;
      const col = i % width;
      if (col > 0 && col < width - 1 && i >= width && i < gridCount - width &&
          isEligible(i - 1) && isEligible(i + 1) && isEligible(i - width) && isEligible(i + width)) continue;
      const expandable = adjustable.length === sources.length ||
        (adjustable.length > 0 && within(adjustable, Math.floor(i / width), col));
      if (!view) {
        if (expandable) boundaryCoveredCount++;
        continue;
      }
      // At a viewport edge the next receiver may still be inside a site's
      // study radius. Test that receiver before reporting a range limit.
      let studyEdge = false, viewEdge = false;
      for (const [dy, dx] of steps) {
        const r = Math.floor(i / width) + dy, c = col + dx;
        if (r >= 0 && r < height && c >= 0 && c < width) {
          if (!isEligible(r * width + c)) studyEdge = true;
          continue;
        }
        if (within(sources, r, c)) viewEdge = true;
        else studyEdge = true;
      }
      if (studyEdge && expandable) boundaryCoveredCount++;
      if (viewEdge) viewBoundaryCoveredCount++;
    }
    return {boundaryCoveredCount, viewBoundaryCoveredCount};
  }

  /* Each per-cell array holds one block of gridCount cells per network, in network order;
     Study.layer() returns one network's block as a single-network result. The combined
     technology masks hold the highest generation (2 to 5) with service at each cell, 1 where
     a downlink is received without service and 0 elsewhere. The top-level counts and areas
     describe the union of all networks: a cell is covered when any network serves it.
     people holds the estimated residents of each cell, from the bundled census data, and the
     people totals count them like the areas. */
  async function calculate(project, elevation, onProgress, isCancelled, region) {
    const rf = root.RF;
    rf.validateProject(project);
    checkCancelled(isCancelled);
    // Keep all rows and subsequent exports tied to the inputs at run start.
    const settings = {...project.settings};
    const sites = project.sites.map(tx => ({...tx}));
    const {networks, studies} = layersOf({...project, settings}, rf);
    const layerCount = networks.length;
    const requestedM = settings.gridM ?? 100;
    if (!Number.isFinite(requestedM) || requestedM <= 0) throw new RangeError('Grid spacing must be a positive number of metres.');
    const maxCells = settings.gridMaxCells === undefined ? defaultCellBudget : settings.gridMaxCells;
    if (!Number.isInteger(maxCells) || maxCells < 1 || maxCells > largestCellBudget) {
      throw new RangeError('Grid cell budget must be an integer from 1 to 1048576.');
    }
    const layers = networks.map((network, k) => emptyStats(network, studies[k], rf));
    // A starter LTE network without transmitters must not coarsen a millimetre-wave study.
    // Keep the common grid unchanged whenever a lower-frequency sector is also active.
    const layerOf = tx => Math.max(0, rf.networkIndexOf(networks, tx));
    const mmWaveOnly = settings.model === 'auto' && sites.every(tx => !tx.enabled || studies[layerOf(tx)].frequencyMHz > 20000);
    const active = [], layerSources = networks.map(() => []);
    sites.forEach((tx, index) => {
      if (!tx.enabled) return;
      if (index > 32767) throw new RangeError('The study exceeds the transmitter index range of the prediction grid.');
      const layer = layerOf(tx);
      // Automatic UMa stops at 5 km. Sampling beyond a shorter timing or radio
      // limit cannot produce service and wastes the available grid resolution.
      const capKm = mmWaveOnly ? Math.min(5, layers[layer].cellRangeKm, tx.maxRangeKm ?? Infinity) : Infinity;
      const source = boundsForSite(tx, index, Math.min(settings.radiusKm, capKm));
      source.layer = layer;
      source.capped = capKm <= settings.radiusKm;
      active.push(source);
      layerSources[source.layer].push(source);
      layers[source.layer].activeSites++;
    });
    if (!active.length) throw new RangeError('Enable at least one transmitter to run a prediction.');
    // A radio rated for less than the network's timing range ends its own sectors' service sooner.
    layers.forEach((stats, k) => {
      if (!layerSources[k].length) return;
      let low = Infinity, high = 0;
      for (const source of layerSources[k]) {
        const range = Math.min(stats.cellRangeKm, source.tx.maxRangeKm ?? Infinity);
        low = Math.min(low, range); high = Math.max(high, range);
      }
      stats.sectorRangeKm = [low, high];
    });
    const view = region == null ? null : {west:region.west, south:region.south, east:region.east, north:region.north};
    const studyExtent = extent(active);
    const targetM = mmWaveOnly ? Math.min(10, requestedM) : requestedM;
    const maxRadiusKm = active.reduce((max, source) => Math.max(max, source.radiusKm), 0);
    const grid = gridGeometry(view ? clipToView(studyExtent, view) : studyExtent, maxRadiusKm, targetM, maxCells, mmWaveOnly ? 1 : 50);
    if (mmWaveOnly) {
      const minRadiusKm = active.reduce((min, source) => Math.min(min, source.radiusKm), maxRadiusKm);
      grid.mmWave = {requestedM, targetM, minRadiusKm, maxRadiusKm};
    }
    const {width, height, gridCount} = grid;
    const cells = gridCount * layerCount;
    const generation = networks.map(network => rf.rats[network.rat ?? 'lte'].generation);
    const population = root.Population ? root.Population.peopleGrid(grid) : null, people = population?.values;
    const result = {...grid, projectName: project.name || 'RF study', sites, settings, networks, layers, layerCount,
      scope:view?'view':'study', region:view,
      counts: new Int32Array(sites.length), covered: new Int32Array(sites.length),
      coveredAreasKm2: new Float64Array(sites.length), serverAreasKm2: new Float64Array(sites.length),
      indoorAreasKm2: new Float64Array(sites.length),
      values: new Float32Array(cells).fill(NaN), owners: new Int16Array(cells).fill(-1),
      coverageMask: new Uint8Array(cells), indoorMask: new Uint8Array(cells), eligibleMask: new Uint8Array(cells),
      // 1 where the phone cannot reach the serving sector, 2 where it is beyond the cell range.
      uplinkLimitedMask: new Uint8Array(cells), partialMask: new Uint8Array(cells),
      technologyMask: new Uint8Array(gridCount), indoorTechnologyMask: new Uint8Array(gridCount),
      technologyAreasKm2: new Float64Array(6), indoorTechnologyAreasKm2: new Float64Array(6),
      eligibleCount: 0, validCount: 0, coveredCount: 0, indoorCount: 0, uplinkLimitedCount: 0, partialCount: 0,
      boundaryCoveredCount: 0, viewBoundaryCoveredCount: 0,
      eligibleAreaKm2: 0, validAreaKm2: 0, coveredAreaKm2: 0, indoorAreaKm2: 0, uplinkLimitedAreaKm2: 0,
      ...(population ? {people, populationSources: population.sources, peopleInGrid: population.total,
        coveredPeopleBySite: new Float64Array(sites.length), indoorPeopleBySite: new Float64Array(sites.length),
        technologyPeople: new Float64Array(6), indoorTechnologyPeople: new Float64Array(6),
        eligiblePeople: 0, validPeople: 0, coveredPeople: 0, indoorPeople: 0, uplinkLimitedPeople: 0} : {})};
    const longitudes = Float64Array.from({length:width}, (_, col) => wrap(grid.west + (col + 0.5) * grid.stepLon));
    if (onProgress) onProgress(0);
    if (settings.model === 'auto') {
      result.modelMask = new Uint8Array(cells);
      result.modelCounts = {p1812: 0, itm: 0, uma: 0};
    }
    const eligibleHere = new Uint8Array(layerCount), missingHere = new Uint8Array(layerCount);
    const ownerHere = new Int32Array(layerCount), bestHere = new Array(layerCount);
    await nextFrame();
    checkCancelled(isCancelled);
    let lastYield = performance.now();
    for (let row = 0; row < height; row++) {
      const lat = grid.south + (row + 0.5) * grid.stepLat;
      const rowArea = grid.rowAreasKm2[row];
      const candidates = active.filter(a => lat >= a.south && lat <= a.north);
      for (let col = 0; col < width; col++) {
        const index = row * width + col;
        // Keep the UI responsive also on a wide row or expensive terrain run.
        if ((index % 16 === 0) && performance.now() - lastYield >= 18) {
          if (onProgress) onProgress(index / gridCount);
          await nextFrame();
          checkCancelled(isCancelled);
          lastYield = performance.now();
        }
        const lon = longitudes[col];
        eligibleHere.fill(0); missingHere.fill(0); ownerHere.fill(-1); bestHere.fill(null);
        let eligible = false;
        for (const candidate of candidates) {
          const {tx, layer} = candidate;
          if (Math.abs(wrap(lon - tx.lon)) > candidate.lonRadius) continue;
          if (rf.geometry(tx.lat, tx.lon, lat, lon).distanceKm > candidate.radiusKm) continue;
          eligible = eligibleHere[layer] = 1;
          const link = rf.predict(tx, lat, lon, studies[layer], elevation);
          if (!link || !Number.isFinite(link.rsrpDbm)) { missingHere[layer] = 1; continue; }
          if (!bestHere[layer] || link.rsrpDbm > bestHere[layer].rsrpDbm) { bestHere[layer] = link; ownerHere[layer] = candidate.index; }
        }
        if (!eligible) continue;
        const residents = people ? people[index] : 0;
        result.eligibleCount++;
        result.eligibleAreaKm2 += rowArea;
        if (people) result.eligiblePeople += residents;
        let valid = false, partial = false, outdoorBest = 0, indoorBest = 0, received = false;
        for (let k = 0; k < layerCount; k++) {
          if (!eligibleHere[k]) continue;
          const stats = layers[k], at = k * gridCount + index, link = bestHere[k], owner = ownerHere[k];
          result.eligibleMask[at] = 1;
          stats.eligibleCount++;
          stats.eligibleAreaKm2 += rowArea;
          stats.eligiblePeople += residents;
          if (!link) continue;
          valid = true;
          result.values[at] = link.rsrpDbm;
          result.owners[at] = owner;
          if (result.modelMask) {
            result.modelMask[at] = modelCodes[link.modelUsed] ?? 2;
            result.modelCounts[link.modelUsed]++;
            stats.modelCounts[link.modelUsed]++;
          }
          result.counts[owner]++;
          result.serverAreasKm2[owner] += rowArea;
          stats.validCount++;
          stats.validAreaKm2 += rowArea;
          if (missingHere[k]) {
            partial = true;
            result.partialMask[at] = 1;
            stats.partialCount++;
          }
          if (link.rsrpDbm < stats.thresholdDbm) continue;
          received = true;
          if (!link.covered) {
            // The handset camps on the strongest downlink, so that sector must also hear it.
            result.uplinkLimitedMask[at] = link.inRange ? 1 : 2;
            stats.uplinkLimitedCount++;
            stats.uplinkLimitedAreaKm2 += rowArea;
            stats.uplinkLimitedPeople += residents;
            if (!link.inRange) { stats.rangeLimitedCount++; stats.rangeLimitedAreaKm2 += rowArea; stats.rangeLimitedPeople += residents; }
            continue;
          }
          result.coverageMask[at] = 1;
          result.covered[owner]++;
          result.coveredAreasKm2[owner] += rowArea;
          if (people) result.coveredPeopleBySite[owner] += residents;
          stats.coveredCount++;
          stats.coveredAreaKm2 += rowArea;
          stats.coveredPeople += residents;
          outdoorBest = Math.max(outdoorBest, generation[k]);
          if (link.indoorCovered) {
            result.indoorMask[at] = 1;
            result.indoorAreasKm2[owner] += rowArea;
            if (people) result.indoorPeopleBySite[owner] += residents;
            stats.indoorCount++;
            stats.indoorAreaKm2 += rowArea;
            stats.indoorPeople += residents;
            indoorBest = Math.max(indoorBest, generation[k]);
          }
        }
        if (!valid) continue;
        result.validCount++;
        result.validAreaKm2 += rowArea;
        if (partial) result.partialCount++;
        result.technologyMask[index] = outdoorBest || (received ? 1 : 0);
        result.indoorTechnologyMask[index] = indoorBest || (received ? 1 : 0);
        result.technologyAreasKm2[result.technologyMask[index]] += rowArea;
        result.indoorTechnologyAreasKm2[result.indoorTechnologyMask[index]] += rowArea;
        if (outdoorBest) { result.coveredCount++; result.coveredAreaKm2 += rowArea; }
        else if (received) { result.uplinkLimitedCount++; result.uplinkLimitedAreaKm2 += rowArea; }
        if (indoorBest) { result.indoorCount++; result.indoorAreaKm2 += rowArea; }
        if (people) {
          result.validPeople += residents;
          result.technologyPeople[result.technologyMask[index]] += residents;
          result.indoorTechnologyPeople[result.indoorTechnologyMask[index]] += residents;
          if (outdoorBest) result.coveredPeople += residents;
          else if (received) result.uplinkLimitedPeople += residents;
          if (indoorBest) result.indoorPeople += residents;
        }
      }
    }
    checkCancelled(isCancelled);
    if (view && !result.eligibleCount) throw new RangeError('The map view is outside the calculation area.');
    layers.forEach((stats, k) => {
      const offset = k * gridCount;
      Object.assign(stats, boundaryCounts(grid, view, layerSources[k],
        i => result.coverageMask[offset + i], i => result.eligibleMask[offset + i], rf));
    });
    if (layerCount === 1) {
      result.boundaryCoveredCount = layers[0].boundaryCoveredCount;
      result.viewBoundaryCoveredCount = layers[0].viewBoundaryCoveredCount;
    } else {
      const anyEligible = i => { for (let k = 0; k < layerCount; k++) if (result.eligibleMask[k * gridCount + i]) return true; return false; };
      Object.assign(result, boundaryCounts(grid, view, active, i => result.technologyMask[i] > 1, anyEligible, rf));
    }
    if (onProgress) onProgress(1);
    return result;
  }

  const perCell = ['values', 'owners', 'coverageMask', 'indoorMask', 'eligibleMask', 'uplinkLimitedMask', 'partialMask', 'modelMask'];

  // One network's part of a result, shaped like a single-network result.
  function layer(result, index = 0) {
    const n = result.gridCount, view = {...result, ...(result.layers?.[index] || {}), layerIndex: index,
      network: result.networks?.[index], layerCount: 1};
    for (const key of perCell) if (result[key]) view[key] = result[key].subarray(index * n, (index + 1) * n);
    return view;
  }

  function layerIndex(result, networkId) {
    return Math.max(0, (result.networks || []).findIndex(network => network.id === networkId));
  }

  const limits = ['', 'phone uplink', 'cell range'];

  // A zero is meaningful only when a census actually contributed to this study.
  const hasPopulation = result => Boolean(result.people && result.populationSources?.length);

  // The UI exports service footprints. Keep the raw prediction API for diagnostics.
  function* samples(result, {servedOnly = false, indoorOnly = false} = {}) {
    const counted = hasPopulation(result);
    const n = result.gridCount, layerCount = result.layerCount || 1;
    for (let k = 0; k < layerCount; k++) {
      const network = result.networks?.[k] || {id: 'lte', name: 'LTE network', rat: 'lte'};
      const technology = root.RF.rats[network.rat ?? 'lte'];
      for (let i = 0; i < n; i++) {
        const at = k * n + i, tx = result.sites[result.owners[at]];
        if (!tx) continue;
        if (indoorOnly ? !result.indoorMask?.[at] : servedOnly && !result.coverageMask[at]) continue;
        const row = Math.floor(i / result.width), col = i % result.width, limit = result.uplinkLimitedMask?.[at] || 0;
        yield {
          lat: result.south + (row + 0.5) * result.stepLat,
          lon: wrap(result.west + (col + 0.5) * result.stepLon),
          networkId: network.id, technology: technology.label, metric: technology.metric,
          siteId: tx.id, siteName: tx.name, signalDbm: result.values[at],
          covered: Boolean(result.coverageMask[at]), indoorCovered: Boolean(result.indoorMask?.[at]),
          ...(!servedOnly && !indoorOnly ? {downlinkOnly: limit > 0, downlinkLimit: limits[limit]} : {}),
          partial: Boolean(result.partialMask[at]),
          ...(result.modelMask?{modelUsed:modelNames[result.modelMask[at]]}:{}),
          cellAreaKm2: result.rowAreasKm2[row],
          ...(counted ? {people: result.people[i]} : {})
        };
      }
    }
  }

  function csvText(value) {
    let field = String(value);
    // Text identifiers may be chosen by the operator. Keep them literal in
    // spreadsheet applications when the first character would start a formula.
    const trimmed = field.trimStart().normalize('NFKC');
    if (/^[\t\r\n]/.test(field) || /^[=+@-]/.test(trimmed)) field = "'" + field;
    return '"' + field.replaceAll('"', '""') + '"';
  }

  function csv(result, options = {}) {
    const diagnostic = !options.servedOnly && !options.indoorOnly;
    const view = result.scope === 'view', counted = hasPopulation(result);
    const lines = ['latitude,longitude,network_id,technology,site_id,site_name,signal_dbm,signal_metric,covered,indoor_covered' + (diagnostic ? ',downlink_only,downlink_limit' : '') + ',partial_comparison,cell_area_km2' + (view ? ',study_scope' : '')+(result.modelMask?',propagation_model':'')+(counted?',estimated_people':'')];
    for (const sample of samples(result, options)) {
      lines.push([sample.lat.toFixed(7),sample.lon.toFixed(7),csvText(sample.networkId),csvText(sample.technology),csvText(sample.siteId),csvText(sample.siteName),
        sample.signalDbm.toFixed(5),sample.metric,sample.covered,sample.indoorCovered,
        ...(diagnostic ? [sample.downlinkOnly,csvText(sample.downlinkLimit)] : []),sample.partial,sample.cellAreaKm2.toFixed(8)].join(',') + (view ? ',view' : '')+(result.modelMask?','+sample.modelUsed:'')+(counted?','+sample.people.toFixed(3):''));
    }
    return lines.join('\r\n') + '\r\n';
  }

  function geojson(result, options) {
    const features = [];
    for (const sample of samples(result, options)) {
      const {lon, lat, ...properties} = sample;
      features.push({type:'Feature', geometry:{type:'Point', coordinates:[lon,lat]}, properties});
    }
    const networks = (result.networks || []).map((network, k) => ({id: network.id, name: network.name,
      technology: root.RF.rats[network.rat ?? 'lte'].label, frequencyMHz: network.frequencyMHz ?? result.settings.frequencyMHz,
      thresholdDbm: result.layers?.[k]?.thresholdDbm ?? network.thresholdDbm}));
    return {type:'FeatureCollection', name:result.projectName, model:result.settings.model,
      studyScope:result.scope || 'study', ...(result.region ? {viewBounds:{...result.region}} : {}),
      networks, nominalCellSizeM:result.cellSizeM,
      ...(result.populationSources ? {populationSources:result.populationSources.map(source => source.name)} : {}), features};
  }

  const Study = Object.freeze({bounds, calculate, layer, layerIndex, samples, csv, geojson});
  root.Study = Study;
  if (typeof module !== 'undefined' && module.exports) module.exports = Study;
})(globalThis);
