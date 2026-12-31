(function (root) {
  'use strict';

  const maxCells = 1024 * 1024;
  const maxTextBytes = 24 * 1024 * 1024;
  const numberToken = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const headerNames = new Set(['ncols', 'nrows', 'xllcorner', 'yllcorner', 'xllcenter', 'yllcenter', 'cellsize', 'nodata_value']);

  function number(text, field) {
    if (!numberToken.test(text) || !Number.isFinite(Number(text))) throw new Error('Invalid number for ' + field + '.');
    return Number(text);
  }

  function validateGeometry(grid) {
    const {ncols, nrows, west, south, step, nodata} = grid;
    if (![ncols, nrows].every(value => Number.isSafeInteger(value) && value > 0)) throw new Error('Grid dimensions must be positive integers.');
    if (ncols * nrows > maxCells) throw new Error('Terrain grids support up to 1,048,576 cells.');
    if (![west, south, step, nodata].every(Number.isFinite) || step <= 0) throw new Error('Terrain grid origin, cell size or NODATA value is invalid.');
    const east = west + ncols * step, north = south + nrows * step;
    const tolerance = 1e-10;
    if (west < -180 - tolerance || south < -90 - tolerance || (grid.source === 'mapterhorn' ? east - west > 360 + tolerance || west >= 180 : east > 180 + tolerance) || north > 90 + tolerance) {
      throw new Error('The grid must use WGS84 longitude and latitude in degrees and fit within world bounds.');
    }
    if (west + step === west || south + step === south) throw new Error('Terrain grid cell size is too small for its coordinates.');
  }

  function validate(grid) {
    if (!grid || typeof grid !== 'object') throw new Error('Expected a terrain grid object.');
    validateGeometry(grid);
    if (!Array.isArray(grid.values) || grid.values.length !== grid.ncols * grid.nrows) {
      throw new Error('The terrain cell count does not match its dimensions.');
    }
    for (const value of grid.values) if (!Number.isFinite(value)) throw new Error('Terrain cell elevations must be finite numbers.');
    return grid;
  }

  function parse(text) {
    if (typeof text !== 'string' || text.length === 0) throw new Error('The terrain file is empty.');
    if (text.length > maxTextBytes) throw new Error('Terrain ASCII files must fit within 24 MiB.');
    const tokens = /\S+/g;
    const next = () => tokens.exec(text)?.[0];
    const header = Object.create(null);
    let token = next();
    if (!token) throw new Error('The terrain file is empty.');
    while (token && headerNames.has(token.toLowerCase())) {
      const key = token.toLowerCase();
      if (Object.hasOwn(header, key)) throw new Error('Duplicate terrain header ' + key + '.');
      header[key] = number(next() ?? '', key);
      token = next();
    }
    if (!['ncols', 'nrows', 'cellsize'].every(key => Object.hasOwn(header, key))) throw new Error('The grid needs NCOLS, NROWS and CELLSIZE.');
    const corner = Object.hasOwn(header, 'xllcorner') && Object.hasOwn(header, 'yllcorner');
    const centre = Object.hasOwn(header, 'xllcenter') && Object.hasOwn(header, 'yllcenter');
    if (corner === centre || (corner && ('xllcenter' in header || 'yllcenter' in header)) ||
      (centre && ('xllcorner' in header || 'yllcorner' in header))) {
      throw new Error('Specify one matching pair of lower-left corner or centre coordinates.');
    }
    const step = header.cellsize;
    const grid = {
      ncols: header.ncols, nrows: header.nrows,
      west: corner ? header.xllcorner : header.xllcenter - step / 2,
      south: corner ? header.yllcorner : header.yllcenter - step / 2,
      step, nodata: header.nodata_value ?? -9999, values: []
    };
    validateGeometry(grid);
    const count = grid.ncols * grid.nrows;
    while (token !== undefined) {
      if (grid.values.length === count) throw new Error('The file contains more elevation values than the grid dimensions allow.');
      grid.values.push(number(token, 'terrain cell ' + (grid.values.length + 1)));
      token = next();
    }
    if (grid.values.length !== count) throw new Error('The file contains fewer elevation values than the grid dimensions require.');
    return grid;
  }

  // Samples are elevations in metres at cell centres, ordered from north to south.
  // The outer half cell on each side repeats the edge value within the raster extent.
  function centeredIndex(offset, length, tolerance) {
    const value = Math.max(0, Math.min(length - 1, offset - 0.5));
    const nearest = Math.round(value);
    return Math.abs(value - nearest) <= tolerance ? nearest : value;
  }

  function elevation(grid, lat, lon) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    const {west, south, step, nrows, ncols, nodata, values} = grid;
    // Downloaded grids may span the international date line.
    if (grid.source === 'mapterhorn' && lon < west - 1e-9) lon += 360;
    const x = (lon - west) / step, y = (lat - south) / step;
    const tolerance = Math.min(1e-6, 4 * Number.EPSILON * Math.max(1, Math.abs(lon), Math.abs(lat), Math.abs(west), Math.abs(south)) / step);
    if (x < -tolerance || x > ncols + tolerance || y < -tolerance || y > nrows + tolerance) return null;
    const col = centeredIndex(x, ncols, tolerance);
    const row = (nrows - 1) - centeredIndex(y, nrows, tolerance);
    const c = Math.floor(col), r = Math.floor(row);
    const dx = col - c, dy = row - r;
    const index = r * ncols + c;
    const nw = values[index];
    if (nw === nodata) return null;
    let north = nw;
    if (dx > 0) {
      const ne = values[index + 1];
      if (ne === nodata) return null;
      north += dx * (ne - nw);
    }
    if (dy === 0) return north;
    const sw = values[index + ncols];
    if (sw === nodata) return null;
    let lower = sw;
    if (dx > 0) {
      const se = values[index + ncols + 1];
      if (se === nodata) return null;
      lower += dx * (se - sw);
    }
    return north + dy * (lower - north);
  }

  root.TerrainGrid = Object.freeze({parse, validate, elevation, maxCells, maxTextBytes});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.TerrainGrid;
})(globalThis);
