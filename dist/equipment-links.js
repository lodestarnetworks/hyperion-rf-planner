/* Catalogue references are bundled with the app. Only a click opens a seller or manufacturer's site. */
(function(root) {
  'use strict';
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  function link(url, text) {
    const el = make('a', text);
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
    return el;
  }
  const setChoice = (control, value) => {
    if (control.value === value) return;
    control.value = value;
    control.dispatchEvent(new Event('change', {bubbles: true}));
  };
  function filter(label, options, initial, apply) {
    const select = make('select');
    select.setAttribute('aria-label', label);
    for (const [key, text] of options) select.add(new Option(text, key));
    select.value = initial;
    // Browse without making the site dirty or submitting the form.
    select.oninput = e => e.stopPropagation();
    select.onchange = e => { e.stopPropagation(); apply(); };
    return select;
  }
  function radioFinder(form) {
    const details = make('details'), input = make('input'), matches = make('div', '', 'equipment-matches');
    details.append(make('summary', 'Find a radio by band or model'), input, matches);
    input.type = 'search';
    input.placeholder = 'e.g. B40, n48 or sBS71400';
    input.setAttribute('aria-label', 'Search radio catalogue');
    input.onchange = e => e.stopPropagation();
    input.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); matches.querySelector('button')?.focus(); }
    };
    function list() {
      // A sector can switch to another carrier while the finder stays mounted.
      const models = Equipment.radios.flatMap(r => r.variants);
      for (const option of form.elements.radioId.options) {
        if (option.dataset.models) for (const id of option.dataset.models.split(' ')) {
          const item = Equipment.find(id);
          if (item) models.push(item.variant);
        }
      }
      const words = input.value.toLowerCase().trim().split(/\s+/);
      matches.replaceChildren();
      for (const v of models) {
        const label = (v.projectBand ? 'Project ' : '') + v.band + '  ' + v.vendor + ' ' + v.name +
          (v.vendor === 'Baicells' ? (v.antenna ? ' (integrated antenna)' : ' (external antenna)') : '');
        const search = (label + ' ' + v.duplexMode + ' ' + RF.rats[v.rat].label + (v.cbsdCategory ? ' CBRS' : '')).toLowerCase();
        if (!words.every(w => search.includes(w))) continue;
        const btn = make('button', label);
        btn.type = 'button';
        btn.onclick = () => {
          details.open = false;
          setChoice(form.elements.radioId, v.radioId);
          setChoice(form.elements.equipmentId, v.id);
          const {equipmentId, antennaId} = form.elements;
          (antennaId.disabled ? equipmentId : antennaId).focus();
        };
        matches.append(btn);
      }
      if (!matches.childElementCount) matches.append(make('p', 'No matching radio. Try a band or part number.'));
    }
    input.oninput = e => { e.stopPropagation(); list(); };
    details.addEventListener('refreshmodels', () => { if (details.open) list(); });
    details.ontoggle = () => { if (details.open) { list(); input.focus(); } };
    return details;
  }
  function render(form, variant, antennaId, frequencyMHz) {
    const box = form.querySelector('[data-equipment-links]');
    if (!box) return;
    const previous = box.querySelector('[data-compare]'), expanded = previous?.open;
    const market = previous?.querySelector('[aria-label="Seller market"]')?.value || '';
    const type = previous?.querySelector('[aria-label="Antenna type"]')?.value || '';
    box.replaceChildren();
    box.append(radioFinder(form));
    if (!variant) return;
    const radio = Equipment.radioOf(variant.radioId), current = Equipment.antennaFor(variant, antennaId);
    const external = Equipment.antennasFor(variant).filter(a => !a.integrated);
    const frequency = frequencyMHz || Number(form.elements.antennaId.dataset.frequency) ||
      (variant.minMHz + variant.maxMHz) / 2;
    const refs = make('div', '', 'equipment-refs');
    const pdf = !radio.planningNote && radio.sources.find(u => /\.pdf(\?|$)/i.test(u));
    refs.append(link(pdf || radio.sources[0], pdf ? 'Radio datasheet' : 'Radio specifications'));
    if (current && !current.integrated) refs.append(link(current.datasheet, 'Antenna datasheet'));
    if (radio.planningNote) {
      const hint = make('p', radio.planningNote, 'equipment-assumption');
      if (!radio.projectBand) {
        const source = radio.rat === 'nr' && variant.band === 'n78' ? radio.sources.at(-1) :
          radio.rat === 'nr' ? radio.sources.find(s => s.includes('customer-stories')) : radio.sources[1];
        if (source) refs.append(link(source, 'Band evidence'));
      }
      box.append(hint);
    }
    box.append(refs);
    if (!external.length) return;
    if (current && !current.integrated) {
      const info = make('div', '', 'equipment-specs');
      const quantity = Math.ceil(variant.ports / current.ports);
      info.append(make('strong', current.name), make('p', quantity + (quantity === 1 ? ' antenna' : ' antennas') +
        ' per sector, ' + current.ports + (current.ports === 1 ? ' port' : ' ports') + ' each. ' +
        [current.polarisation, current.connectors].filter(Boolean).join('. ') + '.'));
      if (current.note) info.append(make('p', current.note));
      if (current.maxPowerW == null) info.append(make('strong', 'Input power rating unverified. Check before use.', 'equipment-warning'));
      else info.append(make('p', 'Planning limit of ' + current.maxPowerW + ' W per port.'));
      const sellers = make('div', '', 'equipment-refs');
      for (const s of current.stock) {
        const a = link(s.url, s.market + ' | ' + s.seller);
        a.title = 'Stock checked ' + Equipment.dateText(s.checked);
        sellers.append(a);
        if (s.note) sellers.append(make('span', s.note));
      }
      info.append(sellers, make('small', 'Stock checked ' + Equipment.dateText(current.stock[0].checked) + '. Confirm availability and quantity with the seller.'));
      box.append(info);
    }
    const details = make('details'), filters = make('div', '', 'equipment-filters');
    details.dataset.compare = '';
    const summary = make('summary', 'Compare antennas (' + external.length + ')');
    const matches = make('div', '', 'equipment-matches');
    const markets = filter('Seller market', [['','All sellers'],['UK','UK'],['US','US'],['CA','Canada']], market, list);
    const types = filter('Antenna type', [['','All patterns'],['sector','Sector'],['omni','Omnidirectional']], type, list);
    function list() {
      matches.replaceChildren();
      for (const a of external) {
        if (markets.value && !a.stock.some(s => s.market === markets.value)) continue;
        if (types.value && a.type !== types.value) continue;
        const pattern = Equipment.pattern(a, frequency) || Equipment.pattern(a, (variant.minMHz + variant.maxMHz) / 2);
        const btn = make('button', a.name);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(a.id === antennaId));
        btn.append(make('small', [a.type === 'omni' ? 'Omni' : pattern.beamwidth + '°', pattern.gainDbi + ' dBi',
          a.ports + (a.ports === 1 ? ' port' : ' ports'), a.maxPowerW == null ? 'Check rating' : a.maxPowerW + ' W',
          [...new Set(a.stock.map(s => s.market))].join(' / ')].join('   ')));
        btn.onclick = () => {
          details.open = false;
          setChoice(form.elements.antennaId, a.id);
          form.elements.antennaId.focus();
        };
        matches.append(btn);
      }
      if (!matches.childElementCount) matches.append(make('p', 'No antenna matches these filters. Try all sellers or patterns.'));
    }
    filters.append(markets, types);
    details.append(summary, filters, matches);
    details.ontoggle = () => { if (details.open) list(); };
    details.open = Boolean(expanded);
    refs.after(details);
  }
  root.EquipmentLinks = Object.freeze({render});
})(globalThis);
