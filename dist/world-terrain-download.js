/* Download a bounded area of Mapterhorn terrain and resample it to a portable WGS 84 grid. */
(function (root) {
  'use strict';
  const tileSize = 512, maxLatitude = 85.0511287, nodata = -9999;
  const wrap = (x, n) => ((x % n) + n) % n;
  const pixelX = (lon, n) => (lon + 180) / 360 * n * tileSize - .5;
  const pixelY = (lat, n) => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n * tileSize - .5;

  function layout(bounds) {
    const {west, east, south, north} = bounds;
    const width = east - west, height = north - south;
    if (!(width > 0 && height > 0) || ![west,east,south,north].every(Number.isFinite)) throw Error('Select a local calculation area first.');
    if (south < -maxLatitude || north > maxLatitude) throw Error('Detailed tiles cover latitudes up to 85°. Use bundled terrain or import a local survey here.');
    if (height > 4 || width * Math.cos((north + south) * Math.PI / 360) > 4) throw Error('Choose a single site or a smaller calculation area for detailed terrain.');
    const step = Math.max(1 / 3600, width / 768, height / 768, Math.sqrt(width * height / 262144));
    const ncols = Math.max(1, Math.ceil(width / step)), nrows = Math.max(1, Math.ceil(height / step));
    const left = wrap(west + 180, 360) - 180;
    const bottom = Math.min(south, maxLatitude - nrows * step);
    const grid = {west:left,south:bottom,ncols,nrows,step,nodata,source:'mapterhorn',attribution:'Mapterhorn terrain and source credits: https://mapterhorn.com/attribution/'};
    // Fetch the four neighbouring source pixels even where a grid cell spans a tile edge.
    let zoom = Math.max(0, Math.min(14, Math.ceil(Math.log2(360 / (step * tileSize)))));
    for (; zoom >= 0; zoom--) {
      const n = 2 ** zoom;
      const firstX = Math.floor(pixelX(left + step / 2,n) / tileSize);
      const lastX = Math.floor((pixelX(left + (ncols - .5) * step,n) + 1) / tileSize);
      const firstY = Math.max(0, Math.floor(pixelY(bottom + (nrows - .5) * step,n) / tileSize));
      const lastY = Math.min(n - 1, Math.floor((pixelY(bottom + step / 2,n) + 1) / tileSize));
      if ((lastX-firstX+1) * (lastY-firstY+1) <= 36) return {grid,zoom,n,firstX,lastX,firstY,lastY};
    }
  }

  async function readTile(zoom, x, y, signal) {
    const res = await fetch('https://tiles.mapterhorn.com/' + zoom + '/' + x + '/' + y + '.webp', {signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if (res.status === 204 || res.status === 404) return null;
    if (!res.ok) throw Error('Terrain service returned HTTP ' + res.status + '. Try the download again.');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (image.naturalWidth !== tileSize || image.naturalHeight !== tileSize) throw Error('The terrain service returned an unexpected tile size.');
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = tileSize;
      const ctx = canvas.getContext('2d', {willReadFrequently:true});
      ctx.drawImage(image,0,0);
      const rgba = ctx.getImageData(0,0,tileSize,tileSize).data;
      const metres = new Int16Array(tileSize * tileSize);
      for (let i = 0; i < metres.length; i++) {
        const k = i * 4;
        metres[i] = rgba[k+3] ? Math.round(rgba[k]*256 + rgba[k+1] + rgba[k+2]/256 - 32768) : nodata;
      }
      return metres;
    } finally { URL.revokeObjectURL(url); }
  }

  async function download(bounds, signal, progress, load = readTile) {
    const {grid,zoom,n,firstX,lastX,firstY,lastY} = layout(bounds);
    const tiles = new Map(), queue = [];
    for (let y = firstY; y <= lastY; y++) for (let x = firstX; x <= lastX; x++) queue.push([x,y]);
    let done = 0, next = 0;
    async function fetchNext() {
      while (next < queue.length) {
        signal.throwIfAborted();
        const [x,y] = queue[next++];
        const data = await load(zoom,wrap(x,n),y,signal);
        tiles.set(y * n + wrap(x,n),data);
        progress?.(++done,queue.length);
      }
    }
    await Promise.all(Array.from({length:Math.min(4,queue.length)},fetchNext));
    const value = (x,y) => {
      x = wrap(x,n*tileSize); y = Math.max(0,Math.min(n*tileSize-1,y));
      const tile = tiles.get(Math.floor(y/tileSize)*n + Math.floor(x/tileSize));
      return tile?.[(y%tileSize)*tileSize+(x%tileSize)] ?? nodata;
    };
    const xs = Array.from({length:grid.ncols},(_,i)=>pixelX(grid.west+(i+.5)*grid.step,n));
    const values = new Array(grid.nrows*grid.ncols);
    let valid = 0;
    for (let row = 0; row < grid.nrows; row++) {
      if (row % 64 === 0) { await new Promise(resolve=>setTimeout(resolve,0)); signal.throwIfAborted(); }
      const py = pixelY(grid.south+(grid.nrows-row-.5)*grid.step,n);
      const y = Math.floor(py), dy = py-y;
      for (let col = 0; col < xs.length; col++) {
        const px = xs[col], x = Math.floor(px), dx = px-x;
        const nw = value(x,y), ne = value(x+1,y), sw = value(x,y+1), se = value(x+1,y+1);
        let height = nodata;
        if (nw !== nodata && ne !== nodata && sw !== nodata && se !== nodata) {
          height = Math.round((1-dy)*(nw+dx*(ne-nw))+dy*(sw+dx*(se-sw)));
          valid++;
        }
        values[row*grid.ncols+col] = height;
      }
    }
    if (!valid) throw Error('No detailed terrain is available for this area.');
    return {...grid,values};
  }
  root.WorldTerrainDownload = Object.freeze({layout,download});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.WorldTerrainDownload;
})(globalThis);
