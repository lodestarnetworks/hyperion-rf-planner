/* Numeric property sheets and antenna sections for the desktop project tree. */
(function (root) {
  'use strict';

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function numberField(name, label, value, min, max, unit, optional = false, attributes = '') {
    return '<label class="prop-row sector-field"><span>' + label + '</span>' +
      '<input name="' + name + '" type="number" step="any" min="' + min + '" max="' + max +
      '" value="' + escape(value) + '"' + attributes + (optional ? '' : ' required') + '><small>' + unit + '</small></label>';
  }

  function textField(name, label, value) {
    return '<label class="prop-row sector-field wide"><span>' + label + '</span>' +
      '<input name="' + name + '" type="text" maxlength="200" required value="' + escape(value) + '"></label>';
  }

  function displayField(label, value) {
    return '<div class="prop-row sector-field wide"><span>' + label + '</span><output>' + escape(value) + '</output></div>';
  }

  function group(title, html) {
    return '<fieldset class="rf-property-group"><legend>' + title + '</legend>' + html + '</fieldset>';
  }

  function siteForm({name, lat, lon, notes, elevationM, sectorCount}) {
    const elevation = Number.isFinite(elevationM) ? elevationM.toFixed(1) + ' m' : 'Unavailable';
    return group('Site details',
      textField('name', 'Site name', name) +
      numberField('lat', 'Latitude', lat, -90, 90, '°') +
      numberField('lon', 'Longitude', lon, -180, 180, '°') +
      displayField('Ground elevation', elevation) +
      '<label class="prop-row sector-field wide"><span>Notes</span><textarea name="notes" rows="4">' +
      escape(notes) + '</textarea></label>' + (sectorCount == null ? '' : displayField('Sectors', sectorCount)));
  }

  const wattsFromDbm = dbm => 10 ** ((dbm - 30) / 10);
  const displayWatts = watts => String(Number(watts.toPrecision(7)));
  const displayDbm = dbm => String(Number(dbm.toFixed(7)));

  // How each technology derives its measured reference from the port power: GSM measures the
  // BCCH carrier itself, UMTS the CPICH share of it, LTE and NR one resource element.
  function referenceOf(network) {
    const rat = network.rat || 'lte';
    if (rat === 'gsm') return {show: false, offset: 0, label: '', unit: ''};
    if (rat === 'umts') return {show: true, offset: -(network.cpichShareDb ?? -10), label: 'CPICH power', unit: 'dBm'};
    const blocks = root.RF.resourceBlocks(network);
    return {show: true, offset: Number.isFinite(blocks) ? 10 * Math.log10(12 * blocks) : NaN,
      label: rat === 'nr' ? 'SS block power' : 'Reference signal power', unit: 'dBm/RE'};
  }

  function sectorForm(tx, networks, settings) {
    const network = networks.find(n => n.id === tx.networkId) || networks[0];
    const reference = referenceOf(network);
    if (tx.powerBasis === 'dual-eirp') reference.offset += root.RF.polarisationSplitDb;
    const derived = Number.isFinite(reference.offset) ? (tx.powerDbm - reference.offset).toFixed(2) : '';
    const options = networks.map(n => {
      const r = referenceOf(n);
      return '<option value="' + escape(n.id) + '" data-rat="' + escape(n.rat || 'lte') + '" data-ref-show="' + r.show + '" data-ref-offset="' +
        (Number.isFinite(r.offset) ? r.offset : '') + '" data-ref-label="' + escape(r.label) + '" data-ref-unit="' + escape(r.unit) + '"' +
        (n.id === network.id ? ' selected' : '') + '>' + escape(n.name) + '</option>';
    }).join('');
    const relativePower = '<label class="prop-row sector-field" data-reference-row' + (reference.show ? '' : ' hidden') + '><span data-ref-label>' + escape(reference.label || 'Reference signal power') + '</span>' +
      '<input name="referenceSignalDbm" type="number" step="any" min="-60" max="50" value="' + escape(reference.show ? tx.referenceSignalDbm : '') + '" placeholder="' + derived + '"' +
      (reference.show ? '' : ' disabled') + '><small data-ref-unit>' + escape(reference.unit || 'dBm/RE') + '</small></label>';
    return group('Sector details',
      '<div class="sector-network"><span>Network</span><select name="networkId" aria-label="Network">' + options + '</select>' +
      '<label class="sector-active"><input name="enabled" type="checkbox"' +
      (tx.enabled ? ' checked' : '') + '>Active sector</label></div>' +
      textField('name', 'Sector name', tx.name) + textField('id', 'Transmitter ID', tx.id)) +
      group('Radio transmitter',
        '<div class="sector-power-pair"><span data-tx-label>Tx power per port</span>' +
        '<input data-watts aria-label="Tx power per port (W)" type="number" step="any" min="0.000000001" max="10000000" required value="' +
        displayWatts(wattsFromDbm(tx.powerDbm)) + '"><small>W</small>' +
        '<input name="powerDbm" aria-label="Tx power per port (dBm)" type="number" step="any" min="-60" max="100" required value="' +
        escape(tx.powerDbm) + '"><small>dBm</small></div>' + relativePower +
        '<p class="prop-note sector-ref-note" data-ref-note>' + (reference.show ? 'Blank uses the power derived from the carrier.' : 'GSM coverage uses the BCCH carrier at this power.') + '</p>' +
        numberField('lossDb','Feeder loss',tx.lossDb,0,100,'dB')) +
      group('Tx antenna',
        numberField('heightM','Antenna height AGL',tx.heightM,.1,1000,'m') +
        numberField('gainDbi','Peak antenna gain',tx.gainDbi,-40,60,'dBi') +
        numberField('azimuth','Azimuth',tx.azimuth,0,360,'° true') +
        numberField('tilt','Mechanical downtilt',tx.tilt,-90,90,'°') +
        numberField('electricalTilt','Electrical downtilt',tx.electricalTilt ?? 0,-20,30,'°') +
        numberField('beamwidth','Horizontal beamwidth',tx.beamwidth,1,360,'°') +
        numberField('verticalBeamwidth','Vertical beamwidth',tx.verticalBeamwidth ?? root.RF.site.verticalBeamwidth,1,180,'°') +
        numberField('frontToBackDb','Front-to-back ratio',tx.frontToBackDb ?? '',5,60,'dB',true,' placeholder="30"') +
        '<div class="sector-plots" data-antenna-plots>' + antennaPlots({...tx, verticalBeamwidth: tx.verticalBeamwidth ?? root.RF.site.verticalBeamwidth}) + '</div>');
  }

  // Both sections use the planner's native antenna loss. The plan slice is on
  // the local horizon. The vertical slice passes through the Tx boresight.
  function plotPoint(degrees, radius, horizontal) {
    const rad = (degrees - (horizontal ? 90 : 0)) * Math.PI / 180;
    return [(79 + radius * Math.cos(rad)).toFixed(2), (77 + radius * Math.sin(rad)).toFixed(2)];
  }

  function patternPath(tx, horizontal) {
    let path = '';
    for (let deg = 0; deg < 360; deg++) {
      let bearing = deg, depression = 0;
      if (!horizontal) {
        bearing = tx.azimuth + (deg > 90 && deg < 270 ? 180 : 0);
        depression = deg <= 90 ? deg : deg <= 270 ? 180 - deg : deg - 360;
      }
      // The plot shows 30 dB below the peak. A deeper datasheet front-to-back ratio meets the centre.
      const attenuation = Math.min(30, root.RF.antennaLoss(tx, bearing % 360, depression));
      path += (deg ? 'L' : 'M') + plotPoint(deg, 56 * (1 - attenuation / 30), horizontal).join(' ');
    }
    return path + 'Z';
  }

  function antennaPlots(tx) {
    return ['horizontal', 'vertical'].map(plane => {
      const horizontal = plane === 'horizontal';
      const colour = horizontal ? '#148538' : '#234fbb';
      const title = horizontal ? 'Horizontal' : 'Vertical';
      const path = patternPath(tx, horizontal);
      let grid = '';
      for (let deg = 0; deg < 360; deg += 30) {
        const [x, y] = plotPoint(deg, 56, horizontal);
        grid += '<path d="M79 77L' + x + ' ' + y + '"/>';
      }
      for (const radius of [56, 112/3, 56/3]) grid += '<circle cx="79" cy="77" r="' + radius.toFixed(2) + '"/>';
      const labels = horizontal ? ['0°','90°','180°','270°'] : ['−90°','0°','+90°','180°'];
      const attributes = horizontal
        ? 'data-aim tabindex="0" role="slider" aria-label="Sector azimuth, horizontal antenna pattern" aria-valuemin="0" aria-valuemax="360" aria-valuenow="' + tx.azimuth + '" aria-valuetext="' + tx.azimuth + ' degrees true"'
        : 'role="img" aria-label="Vertical antenna pattern, horizon right"';
      return '<figure class="antenna-section"><figcaption>' + title + '</figcaption>' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 152" ' + attributes + '>' +
        '<path data-pattern fill="' + colour + '" fill-opacity=".13" d="' + path + '"/>' +
        '<g fill="none" stroke="#9097a0" stroke-width=".7">' + grid + '</g>' +
        '<path data-pattern fill="none" stroke="' + colour + '" stroke-width="1.7" d="' + path + '"/>' +
        (horizontal ? '<path data-boresight fill="none" stroke="#126833" stroke-width="1.3" d="M79 77V24m-3 5 3-5 3 5" transform="rotate(' + tx.azimuth + ' 79 77)"/>' : '') +
        '<g class="antenna-ticks" text-anchor="middle"><text x="79" y="16">' + labels[0] +
        '</text><text x="149" y="80">' + labels[1] + '</text><text x="79" y="147">' + labels[2] +
        '</text><text x="11" y="80">' + labels[3] + '</text></g></svg></figure>';
    }).join('') + '<p class="antenna-scale">Tap or drag the horizontal plot to aim. Rings decrease by 10 dB from 0 dB at the rim to −30 dB at the centre.</p>';
  }

  function bindAzimuth(plot, input) {
    function setBearing(value) {
      input.value = value;
      input.dispatchEvent(new Event('input', {bubbles:true}));
    }
    function aimAt(event) {
      const transform = plot.getScreenCTM();
      if (!transform) return;
      const screen = plot.createSVGPoint();
      screen.x = event.clientX;
      screen.y = event.clientY;
      const point = screen.matrixTransform(transform.inverse());
      const east = point.x - 79, north = 77 - point.y;
      if (Math.hypot(east, north) > 2) setBearing((Math.round(Math.atan2(east, north) * 180 / Math.PI) + 360) % 360);
    }
    plot.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      plot.focus({preventScroll:true});
      plot.setPointerCapture(event.pointerId);
      aimAt(event);
    });
    plot.addEventListener('pointermove', event => {
      if (event.isPrimary && plot.hasPointerCapture(event.pointerId)) aimAt(event);
    });
    plot.addEventListener('keydown', event => {
      const bearing = input.valueAsNumber || 0;
      const step = event.shiftKey ? 10 : 1;
      switch (event.key) {
        case 'ArrowRight': case 'ArrowUp': setBearing((bearing + step) % 360); break;
        case 'ArrowLeft': case 'ArrowDown': setBearing((bearing - step + 360) % 360); break;
        case 'Home': setBearing(0); break;
        case 'End': setBearing(360); break;
        default: return;
      }
      event.preventDefault();
    });
  }

  function bindSector(form) {
    const dbm = form.elements.namedItem('powerDbm');
    if (!dbm || dbm.dataset.powerLinked) return;
    dbm.dataset.powerLinked = 'true';
    const watts = form.querySelector('[data-watts]');
    const reference = form.elements.namedItem('referenceSignalDbm');
    const network = form.elements.namedItem('networkId');
    const chosen = () => network.selectedOptions[0].dataset;
    let array = false;
    const previewReference = () => {
      const offset = Number(chosen().refOffset) + (array ? root.RF.polarisationSplitDb : 0);
      reference.placeholder = dbm.validity.valid && chosen().refOffset !== '' && Number.isFinite(offset)
        ? (dbm.valueAsNumber - offset).toFixed(2) : '';
    };
    let rat = chosen().rat;
    network.addEventListener('change', () => {
      const data = chosen(), show = data.refShow === 'true';
      // A reference level means something different on another technology, so start blank.
      if (data.rat !== rat) reference.value = '';
      rat = data.rat;
      const row = form.querySelector('[data-reference-row]');
      row.hidden = !show;
      reference.disabled = !show;
      row.querySelector('[data-ref-label]').textContent = data.refLabel || 'Reference signal power';
      row.querySelector('[data-ref-unit]').textContent = data.refUnit || 'dBm/RE';
      form.querySelector('[data-ref-note]').textContent = show ? 'Blank uses the power derived from the carrier.' : 'GSM coverage uses the BCCH carrier at this power.';
      previewReference();
    });
    dbm.addEventListener('input', () => {
      watts.value = dbm.validity.valid ? displayWatts(wattsFromDbm(dbm.valueAsNumber)) : '';
      previewReference();
    });
    watts.addEventListener('input', () => {
      dbm.value = watts.validity.valid ? displayDbm(30 + 10 * Math.log10(watts.valueAsNumber)) : '';
      previewReference();
    });
    const plots = form.querySelector('[data-antenna-plots]');
    const horizontalPlot = plots.querySelector('[data-aim]');
    const patternNames = ['azimuth', 'beamwidth', 'verticalBeamwidth', 'tilt', 'electricalTilt', 'frontToBackDb'];
    const fields = patternNames.map(name => form.elements.namedItem(name)).filter(Boolean);
    const refresh = () => {
      if (!fields.every(field => field.validity.valid)) return;
      // A blank front-to-back ratio uses the model's 30 dB.
      const pattern = Object.fromEntries(fields.filter(field => field.value !== '').map(field => [field.name, field.valueAsNumber]));
      if (array) pattern.powerBasis = 'dual-eirp';
      for (const svg of plots.querySelectorAll('svg')) {
        const d = patternPath(pattern, svg === horizontalPlot);
        for (const path of svg.querySelectorAll('[data-pattern]')) path.setAttribute('d', d);
      }
      horizontalPlot.querySelector('[data-boresight]').setAttribute('transform', 'rotate(' + pattern.azimuth + ' 79 77)');
      horizontalPlot.setAttribute('aria-valuenow', pattern.azimuth);
      horizontalPlot.setAttribute('aria-valuetext', pattern.azimuth + ' degrees true');
    };
    fields.forEach(field => field.addEventListener('input', refresh));
    bindAzimuth(horizontalPlot, form.elements.namedItem('azimuth'));

    // The integrated array is rated in total radiated power in the peak
    // direction. Never present that value as a conducted port setting.
    return function setPowerBasis(basis, convertToCustom = false) {
      const previous = array;
      array = basis === 'dual-eirp';
      const caption = array ? 'Peak EIRP (H+V)' : 'Tx power per port';
      form.querySelector('[data-tx-label]').textContent = caption;
      dbm.setAttribute('aria-label', caption + ' (dBm)');
      watts.setAttribute('aria-label', caption + ' (W)');
      const label = (key, text) => {form.elements[key].closest('label').firstElementChild.textContent = text;};
      label('gainDbi', array ? 'Receive array gain' : 'Peak antenna gain');
      label('beamwidth', array ? 'Horizontal scan span' : 'Horizontal beamwidth');
      label('verticalBeamwidth', array ? 'Vertical span (est.)' : 'Vertical beamwidth');
      label('lossDb', array ? 'Extra RF loss' : 'Feeder loss');
      form.querySelector('[data-reference-row] [data-ref-label]').textContent = array ? 'SS block EIRP' : chosen().refLabel || 'Reference signal power';
      form.querySelector('[data-ref-note]').textContent = array ?
        'Blank assumes equal H and V power across the carrier. Enter SS block EIRP per resource element for one polarisation if known.' :
        chosen().refShow === 'true' ? 'Blank uses the power derived from the carrier.' : 'GSM coverage uses the BCCH carrier at this power.';
      if (previous && !array && convertToCustom) {
        const gain = form.elements.gainDbi.valueAsNumber;
        dbm.value = displayDbm(dbm.valueAsNumber - gain - root.RF.polarisationSplitDb);
        if (reference.value !== '') reference.value = displayDbm(reference.valueAsNumber - gain);
        watts.value = displayWatts(wattsFromDbm(dbm.valueAsNumber));
      }
      previewReference();
      refresh();
    };
  }

  root.SectorProperties = Object.freeze({siteForm, sectorForm, bindSector});
})(globalThis);
