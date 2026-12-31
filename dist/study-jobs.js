/* The map and the calculation worker use the same terrain sampler and RF engine. */
(() => {
  'use strict';

  function elevationFor(grid) {
    if (!grid) return GEO.elevation;
    const sample = grid.source === 'mapterhorn'
      ? (lat, lon) => TerrainGrid.elevation(grid, lat, lon) ?? GEO.elevation(lat, lon)
      : (lat, lon) => TerrainGrid.elevation(grid, lat, lon);
    const middle = grid.south + grid.step * grid.nrows / 2;
    sample.profileStepM = Math.max(5, Math.min(50, grid.step * 111195 * Math.cos(middle * Math.PI / 180)));
    return sample;
  }

  async function execute(kind, project, progress, cancelled) {
    const elevation = elevationFor(project.terrainGrid);
    if (kind === 'coverage') {
      return Study.calculate(project, elevation, progress, cancelled, project.calculationView);
    }
    const rows = [];
    let matched = 0, sum = 0, squared = 0;
    for (let i = 0; i < project.measurements.length; i += 100) {
      if (cancelled()) throw new DOMException('Comparison cancelled.', 'AbortError');
      const batch = Measurements.compare(project.measurements.slice(i, i + 100), project.sites, project.settings, elevation, project.networks);
      rows.push(...batch.rows);
      sum += batch.matched * (batch.biasDb || 0);
      squared += batch.matched * (batch.rmseDb || 0) ** 2;
      matched += batch.matched;
      if (i + 100 < project.measurements.length) await new Promise(resolve => setTimeout(resolve, 0));
    }
    return {count: rows.length, rows, matched, biasDb: matched ? sum / matched : null,
      rmseDb: matched ? Math.sqrt(squared / matched) : null};
  }

  if (typeof document === 'undefined') {
    const active = new Set();
    self.onmessage = async ({data: {id, kind, project}}) => {
      if (kind === 'cancel') { active.delete(id); return; }
      active.add(id);
      let previous = -1;
      try {
        const result = await execute(kind, project, fraction => {
          const percent = Math.floor(fraction * 100);
          if (percent !== previous && active.has(id)) postMessage({id, fraction: percent / 100});
          previous = percent;
        }, () => !active.has(id));
        if (active.has(id)) {
          // The caller already owns the unchanged inputs, including any large receiver raster.
          if (kind === 'coverage') { delete result.settings; delete result.sites; delete result.networks; }
          const buffers = Object.values(result).filter(ArrayBuffer.isView).map(array => array.buffer);
          postMessage({id, result}, buffers);
        }
      } catch (error) {
        if (active.has(id)) postMessage({id, error: error.message || String(error)});
      } finally {
        active.delete(id);
      }
    };
    return;
  }

  let worker, unavailable = false, sequence = 0;
  const pending = new Map();
  function engineWorker() {
    if (worker || unavailable || typeof Worker === 'undefined') return worker;
    // The portable HTML carries these same scripts inline. The desktop and hosted
    // versions let the worker load the scripts directly from their own origin.
    const pieces = [];
    for (const script of document.querySelectorAll('script[data-study-engine]')) {
      pieces.push(script.src ? 'importScripts(' + JSON.stringify(script.src) + ');' : script.textContent, '\n');
    }
    const url = URL.createObjectURL(new Blob(pieces, {type: 'text/javascript'}));
    try {
      worker = new Worker(url, {name: 'Coverage predictions'});
      worker.onmessage = ({data}) => {
        const job = pending.get(data.id);
        if (!job) return;
        if ('fraction' in data) { job.progress?.(data.fraction); return; }
        job.finish();
        if ('error' in data) job.reject(new Error(data.error));
        else {
          if (job.kind === 'coverage') Object.assign(data.result, {settings: job.project.settings, sites: job.project.sites, networks: RF.networksOf(job.project)});
          job.resolve(data.result);
        }
      };
      worker.onerror = worker.onmessageerror = event => {
        event.preventDefault();
        if (!worker) return;
        unavailable = true;
        worker.terminate();
        worker = null;
        for (const job of pending.values()) { job.finish(); job.resolve(job.fallback()); }
      };
    } catch {
      unavailable = true;
    } finally {
      URL.revokeObjectURL(url);
    }
    return worker;
  }

  function run(kind, source, signal, progress) {
    const {name, terrainGrid, calculationView} = source;
    const settings = {...source.settings}, sites = source.sites.map(site => ({...site}));
    const project = {name, sites, settings, terrainGrid, calculationView};
    if (source.networks) project.networks = source.networks.map(network => ({...network}));
    if (kind === 'measurements') project.measurements = source.measurements;
    const fallback = () => execute(kind, project, progress, () => signal.aborted);
    if (signal.aborted) return Promise.reject(signal.reason);
    const target = engineWorker();
    if (!target) return fallback();
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      const finish = () => { pending.delete(id); signal.removeEventListener('abort', abort); };
      const abort = () => {
        finish();
        target.postMessage({id, kind: 'cancel'});
        reject(signal.reason);
      };
      pending.set(id, {kind, project, finish, progress, resolve, reject, fallback});
      signal.addEventListener('abort', abort, {once: true});
      try { target.postMessage({id, kind, project}); }
      catch { finish(); resolve(fallback()); }
    });
  }

  globalThis.StudyJobs = Object.freeze({run, elevationFor});
})();
