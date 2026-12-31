/* Terminal screening in mapped built-up areas and woodland. The ITM engine evaluates
   the terrain path at the representative clutter height before applying this loss. */
(function (root) {
  'use strict';
  function prepare(layer) {
    if (!layer) return null;
    const bytes = Uint8Array.from(atob(layer.data), c => c.charCodeAt(0));
    const size = Math.ceil(layer.width * layer.height / 4);
    let packed = bytes;
    if (layer.encoding === 'class-runs') {
      // Each byte carries a 2-bit category and a run of 1–64 cells, in row-major order.
      packed = new Uint8Array(size);
      let cell = 0;
      for (const run of bytes) {
        const stop = cell + (run >> 2) + 1;
        if (stop > layer.width * layer.height) throw Error('Oversized local clutter run.');
        while (cell < stop) {
          packed[cell >> 2] |= (run & 3) << ((cell & 3) * 2);
          cell++;
        }
      }
      if (cell !== layer.width * layer.height) throw Error('Incomplete local clutter run.');
    }
    if (packed.length !== size) throw Error('Incomplete land-cover layer.');
    return {layer, packed};
  }
  const local = prepare(root.RFLocalClutter);
  const regional = prepare(root.RFLandCover);
  const categories = Object.freeze(['Outside land-cover map', 'Open / other', 'Built-up', 'Tree cover']);

  function lookup(data, lat, lon) {
    if (!data) return 0;
    const {layer, packed} = data;
    if (!(lat >= layer.south && lat <= layer.north && lon >= layer.west && lon <= layer.east)) return 0;
    const row = Math.min(layer.height - 1, Math.floor((layer.north - lat) * layer.height / (layer.north - layer.south)));
    const col = Math.min(layer.width - 1, Math.floor((lon - layer.west) * layer.width / (layer.east - layer.west)));
    const cell = row * layer.width + col;
    return (packed[cell >> 2] >> ((cell & 3) * 2)) & 3;
  }

  function categoryAt(lat, lon) {
    return lookup(local, lat, lon) || lookup(regional, lat, lon) || root.RFNationalCover?.categoryAt(lat, lon) || 0;
  }

  function sourceAt(lat, lon) {
    if (lookup(local, lat, lon)) return local.layer.name;
    if (lookup(regional, lat, lon)) return 'ESA WorldCover 2021, regional 30 m grid';
    if (root.RFNationalCover?.categoryAt(lat, lon)) return root.RFNationalCover.name;
    return null;
  }

  function correction(category, antennaHeightM, frequencyMHz) {
    const terminal = {label: categories[category], covered: category !== 0, lossDb: 0, modelHeightM: antennaHeightM};
    // WorldCover does not distinguish urban density. Use the P.2108 suburban default
    // for built-up pixels, and its woodland default for tree-covered pixels.
    const representativeM = category === 2 ? 10 : category === 3 ? 15 : 0;
    if (frequencyMHz < 30 || frequencyMHz > 3000 || antennaHeightM >= representativeM) return terminal;
    const heightDeficit = representativeM - antennaHeightM;
    const angleDeg = Math.atan(heightDeficit / 27) * 180 / Math.PI;
    const v = 0.342 * Math.sqrt(frequencyMHz / 1000 * heightDeficit * angleDeg);
    const j = 6.9 + 20 * Math.log10(Math.hypot(v - 0.1, 1) + v - 0.1);
    return {...terminal, modelHeightM: representativeM, lossDb: Math.max(0, j - 6.03)};
  }

  function terminal(lat, lon, antennaHeightM, frequencyMHz) {
    return correction(categoryAt(lat, lon), antennaHeightM, frequencyMHz);
  }
  root.RFClutter = Object.freeze({terminal, categoryAt, sourceAt, correction});
})(globalThis);
