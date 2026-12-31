/* Inland prediction region and planning assumptions for P.1812. */
(function (root) {
  'use strict';
  const rad = Math.PI / 180;
  const bounds = Object.freeze([-2.045,52.19,-0.925,52.855]);
  // Great-circle edges and an inward-facing normal per edge make the checked
  // inland footprint spherically convex: the path between two accepted ends
  // stays inside the shoreline-verified polygon.
  const polygon = Object.freeze([
    [-2.045,52.36],[-1.67,52.19],[-0.925,52.19],
    [-0.925,52.69],[-1.40,52.855],[-2.045,52.855]
  ].map(Object.freeze));
  function xyz(lat, lon) {
    const a = lat * rad, b = lon * rad, c = Math.cos(a);
    return [c*Math.cos(b), c*Math.sin(b), Math.sin(a)];
  }
  const vertices = polygon.map(([lon,lat]) => xyz(lat,lon));
  const normals = vertices.map((u,i) => {
    const v = vertices[(i+1) % vertices.length];
    const a = u[1]*v[2]-u[2]*v[1], b = u[2]*v[0]-u[0]*v[2], c = u[0]*v[1]-u[1]*v[0];
    const magnitude = Math.hypot(a,b,c);
    return [a/magnitude,b/magnitude,c/magnitude];
  });
  function inside(lat, lon, vector) {
    if (!(lon >= bounds[0] && lat >= bounds[1] && lon <= bounds[2] && lat <= bounds[3])) return false;
    return normals.every(([a,b,c]) => a*vector[0]+b*vector[1]+c*vector[2] >= -1e-12);
  }
  const supports = (lat,lon) => inside(lat,lon,xyz(lat,lon));

  // Uniform planning inputs for the public edition. They are independent of
  // the ITU digital climate products. Region 4 denotes an inland path.
  const inland = Object.freeze({deltaN:40, n0:320, zone:4});
  function path(txLat, txLon, rxLat, rxLon) {
    return supports(txLat, txLon) && supports(rxLat, rxLon) ? inland : null;
  }
  root.RFP1812Environment = Object.freeze({supports, path, polygon, bounds});
  if (typeof module !== 'undefined' && module.exports) module.exports = root.RFP1812Environment;
})(globalThis);
