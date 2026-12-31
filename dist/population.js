/* Estimated residents in each cell of a study grid, from census counts bundled with the planner.
   Data bundles register their sources here. See geo-sources.txt and tools/atlas/build_population.py. */
(function(root) {
  'use strict';
  const rad = Math.PI / 180, earthKm = 6371.0088;
  const sources = [];

  function base64Bytes(text) {
    const binary = atob(text), bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  // One independent LZ4 block, as written by the lz4.block Python module without a size prefix.
  function lz4(input, size) {
    const output = new Uint8Array(size);
    let read = 0, written = 0;
    while (read < input.length) {
      const token = input[read++];
      let literals = token >>> 4;
      if (literals === 15) {
        let extra;
        do { extra = input[read++]; literals += extra; } while (extra === 255 && read < input.length);
      }
      if (read + literals > input.length || written + literals > size) throw new Error('Invalid population data block.');
      output.set(input.subarray(read, read + literals), written);
      read += literals;
      written += literals;
      if (read >= input.length) break;
      const offset = input[read] | (input[read + 1] << 8);
      read += 2;
      let match = token & 15;
      if (match === 15) {
        let extra;
        do { extra = input[read++]; match += extra; } while (extra === 255 && read < input.length);
      }
      match += 4;
      if (offset === 0 || offset > written || written + match > size) throw new Error('Invalid population data block.');
      for (const end = written + match; written < end; written++) output[written] = output[written - offset];
    }
    if (written !== size) throw new Error('Truncated population data block.');
    return output;
  }

  // Unsigned LEB128 integers. Zigzag values carry signed deltas.
  function varints(bytes, count) {
    const values = new Float64Array(count);
    let at = 0;
    for (let i = 0; i < count; i++) {
      let value = 0, scale = 1, byte;
      do {
        if (at >= bytes.length) throw new Error('Truncated population values.');
        byte = bytes[at++];
        value += (byte & 127) * scale;
        scale *= 128;
      } while (byte & 128);
      values[i] = value;
    }
    return values;
  }
  const unzigzag = value => value % 2 ? -(value + 1) / 2 : value / 2;
  const decode = ({data, size}, count) => varints(lz4(base64Bytes(data), size), count);

  /* Census output areas as population-weighted centroids. Latitudes and longitudes are in
     units of 1e-5 degrees, sorted by latitude and stored as zigzag deltas, then the counts. */
  function pointSource(spec) {
    let points = null;
    const load = () => {
      if (points) return points;
      const n = spec.points, values = decode(spec.encoded, n * 3);
      const lat = new Int32Array(n), lon = new Int32Array(n), people = new Float64Array(n);
      let y = 0, x = 0;
      for (let i = 0; i < n; i++) {
        y += unzigzag(values[i]); x += unzigzag(values[n + i]);
        lat[i] = y; lon[i] = x; people[i] = values[2 * n + i];
      }
      points = {lat, lon, people};
      return points;
    };
    return {kind: 'points', priority: spec.priority ?? 0, info: Object.freeze({...spec.info}), bounds: spec.bounds, load};
  }

  /* People per cell of a regular latitude and longitude grid, in square tiles numbered row by row
     from the north-west corner, with columns starting at 180° west. A tile lists its occupied cells
     in order as pairs: the number of empty cells skipped since the previous one, then the count.
     Tiles with nobody in them are left out. */
  function gridSource(spec) {
    const {cellsPerDegree, tileSize, tiles, south = -90, north = 90} = spec;
    const rows = Math.round((north - south) * cellsPerDegree), columns = 360 * cellsPerDegree;
    const tilesAcross = columns / tileSize;
    const cache = new Map();
    const step = 1 / cellsPerDegree;
    // Cell areas depend only on the row.
    const rowArea = new Float64Array(rows);
    for (let r = 0; r < rows; r++) {
      const top = (north - r * step) * rad, bottom = (north - (r + 1) * step) * rad;
      rowArea[r] = earthKm ** 2 * step * rad * (Math.sin(top) - Math.sin(bottom));
    }
    function tile(index) {
      const stored = tiles[index];
      if (!stored) return null;
      let values = cache.get(index);
      if (!values) {
        const pairs = decode(stored, stored.cells * 2);
        values = new Float32Array(tileSize * tileSize);
        for (let i = 0, cell = -1; i < pairs.length; i += 2) {
          cell += pairs[i] + 1;
          if (cell >= values.length) throw new Error('Invalid population tile.');
          values[cell] = pairs[i + 1];
        }
        if (cache.size >= 64) cache.delete(cache.keys().next().value);
        cache.set(index, values);
      }
      return values;
    }
    // Residents per square kilometre at a point.
    function density(lat, lon) {
      if (!(lat > south && lat < north)) return 0;
      const r = Math.min(rows - 1, Math.floor((north - lat) * cellsPerDegree));
      const c = Math.min(columns - 1, Math.floor((((lon + 180) % 360 + 360) % 360) * cellsPerDegree));
      const values = tile(Math.floor(r / tileSize) * tilesAcross + Math.floor(c / tileSize));
      if (!values) return 0;
      return values[(r % tileSize) * tileSize + c % tileSize] / rowArea[r];
    }
    // Split each study cell at census cell boundaries. Group the overlaps by
    // tile so a large study decodes each occupied tile at most once. Longitude
    // fractions are linear; latitude fractions use the area of a spherical strip.
    function addTo(g, values) {
      const x = new Map(), y = new Map();
      function span(axis, cell, target, weight) {
        if (!(weight > 0)) return;
        const key = Math.floor(cell / tileSize);
        if (!axis.has(key)) axis.set(key, []);
        axis.get(key).push({index: cell % tileSize, target, weight});
      }
      for (let col = 0; col < g.width; col++) {
        const left = (g.west + 180 + col * g.stepLon) * cellsPerDegree;
        const right = (g.west + 180 + (col + 1) * g.stepLon) * cellsPerDegree;
        for (let c = Math.floor(left); c < right; c++) {
          const overlap = Math.min(c + 1, right) - Math.max(c, left);
          span(x, ((c % columns) + columns) % columns, col, overlap / (right - left));
        }
      }
      const sine = lat => Math.sin(lat * rad);
      for (let row = 0; row < g.height; row++) {
        const bottom = g.south + row * g.stepLat, top = g.south + (row + 1) * g.stepLat;
        const first = Math.max(0, Math.floor((north - top) * cellsPerDegree));
        const end = Math.min(rows, Math.ceil((north - bottom) * cellsPerDegree));
        const strip = sine(top) - sine(bottom);
        for (let r = first; r < end; r++) {
          const overlap = sine(Math.min(top, north - r * step)) - sine(Math.max(bottom, north - (r + 1) * step));
          span(y, r, row * g.width, overlap / strip * g.rowAreasKm2[row] / rowArea[r]);
        }
      }
      let added = 0;
      for (const [tileRow, ys] of y) for (const [tileCol, xs] of x) {
        const counts = tile(tileRow * tilesAcross + tileCol);
        if (!counts) continue;
        for (const sy of ys) {
          const start = sy.index * tileSize;
          for (const sx of xs) {
            const count = counts[start + sx.index];
            if (!count) continue;
            const people = count * sy.weight * sx.weight;
            values[sy.target + sx.target] += people;
            added += people;
          }
        }
      }
      return added;
    }

    return {kind: 'grid', priority: spec.priority ?? 1, info: Object.freeze({...spec.info}), bounds: spec.bounds, cellsPerDegree, density, addTo};
  }

  function register(source) {
    sources.push(source);
    sources.sort((a, b) => a.priority - b.priority);
    return source;
  }

  const wrapOffset = degrees => ((degrees % 360) + 360) % 360;
  // Whether a source's [west, south, east, north] box, which may cross 180°, misses the study area.
  function missed([bw, bs, be, bn], south, north, west, east) {
    if (bn < south || bs > north) return true;
    const span = wrapOffset(be - bw) || 360;
    return east - west < 360 && wrapOffset(bw - west) > east - west && wrapOffset(west - bw) > span;
  }

  /* People in each cell of a study grid (the geometry Study.calculate uses). Census points add
     their count to the cell that holds them. A gridded count is shared among study cells
     in proportion to their overlap with its census cell. */
  function peopleGrid(g) {
    const {width, height, south, west, stepLat, stepLon} = g;
    // Accumulate in double precision when thousands of census cells share one study cell.
    const values = new Float64Array(width * height), used = [];
    const north = south + height * stepLat, east = west + width * stepLon;
    for (const source of sources) {
      let added = 0;
      if (source.kind === 'points') {
        if (missed(source.bounds, south, north, west, east)) continue;
        const {lat, lon, people} = source.load();
        const low = Math.ceil(south * 1e5), high = north * 1e5;
        let i = 0, j = lat.length;
        while (i < j) { const m = (i + j) >>> 1; if (lat[m] < low) i = m + 1; else j = m; }
        for (; i < lat.length && lat[i] < high; i++) {
          const row = Math.floor((lat[i] * 1e-5 - south) / stepLat);
          const col = Math.floor(wrapOffset(lon[i] * 1e-5 - west) / stepLon);
          if (row < 0 || row >= height || col >= width) continue;
          values[row * width + col] += people[i];
          added += people[i];
        }
      } else {
        if (source.bounds && missed(source.bounds, south, north, west, east)) continue;
        added = source.addTo(g, values);
      }
      if (added > 0) used.push(source.info);
    }
    let total = 0;
    for (const value of values) total += value;
    return {values: Float32Array.from(values), total, sources: used};
  }

  const Population = Object.freeze({register, pointSource, gridSource, peopleGrid, lz4, varints,
    get sources() { return sources.map(source => source.info); }});
  root.Population = Population;
  if (typeof module !== 'undefined' && module.exports) module.exports = Population;
})(globalThis);
