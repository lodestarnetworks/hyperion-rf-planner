/* Offline locations and project sites. Full GB postcodes are sent to
   postcodes.io only when the explicitly labelled online option is selected. */
(() => {
  'use strict';
  const data = globalThis.UKMapData;
  const normal = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const countryAliases = {GB:['UK','Britain','Great Britain'],US:['United States of America'],KR:['South Korea'],KP:['North Korea']};
  const postcodePattern = /^(GIR|[A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/;
  const decimal = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
  const coordinatePattern = new RegExp('^('+decimal+')\\s*°?\\s*([ns]?)\\s*(?:[,;]|\\s+)\\s*('+decimal+')\\s*°?\\s*([ew]?)$');

  function coordinateResult(pair) {
    const latitude=Number(pair[1]), longitude=Number(pair[3]);
    if(Math.abs(latitude)>90 || Math.abs(longitude)>180 ||
       (latitude<0 && pair[2]==='n') || (longitude<0 && pair[4]==='e')) return [];
    const lat=pair[2]==='s'?-Math.abs(latitude):latitude, lon=pair[4]==='w'?-Math.abs(longitude):longitude;
    return [{name:lat+', '+lon,lat,lon,type:'coord',detail:'WGS 84 latitude, longitude',zoom:14}];
  }

  function areaInfo(label,parts) {
    return {label,keys:new Set(parts.filter(Boolean).map(normal))};
  }

  let indexes, countryKeys;
  function indexPlaces() {
    if(indexes)return;
    countryKeys=new Map();
    const ukCountry=['United Kingdom','GB','GBR',...countryAliases.GB];
    for(const key of ukCountry)countryKeys.set(normal(key),'GB');
    const ukAreas=data.areas.map(label=>areaInfo(label+', United Kingdom',[...label.split(', '),...ukCountry]));
    const world=globalThis.WorldPlacesData || {areas:[],places:[]};
    const worldAreas=world.areas.map(([region,country,code,iso3,adminCode])=>{
      const keys=[country,code,iso3,...(countryAliases[code]||[])];
      for(const key of keys)countryKeys.set(normal(key),code);
      return areaInfo(region?region+', '+country:country,[region,adminCode,...keys]);
    });
    indexes=[
      {rows:data.places,areas:ukAreas,uk:true},
      {rows:world.places,areas:worldAreas,uk:false}
    ];
    for(const index of indexes) {
      index.names=index.rows.map(row=>normal(row[0]));
      index.aliases=index.rows.map(row=>{
        const aliases=index.uk?row[6] && normal(row[6]):row[5];
        return aliases?'|'+aliases+'|':'';
      });
    }
  }

  function matchingPlaces(query,limit) {
    indexPlaces();
    const [name,...qualifiers]=query.split(',').map(part=>part.trim()).filter(Boolean);
    if(!name)return [];
    // A comma can qualify the city by region, country or ISO code. Also
    // recognise a trailing country in common queries such as "Tokyo Japan".
    let qualifiedName, trailingCountry;
    if(!qualifiers.length){
      for(let i=name.indexOf(' ');i!==-1;i=name.indexOf(' ',i+1)){
        const country=name.slice(i+1);
        if(countryKeys.has(country)){qualifiedName=name.slice(0,i);trailingCountry=country;break;}
      }
    }
    const matches=[];
    const countryCode=countryKeys.get(name);
    if(!qualifiers.length && globalThis.WorldMapData?.labels) {
      for(const [label,lat,lon,,code,zoom] of WorldMapData.labels){
        if(normal(label)===name || code.toLowerCase()===name || (countryCode && code===countryCode)){
          matches.push({rank:0,pop:Infinity,hit:{type:'country',name:label,lat,lon,detail:'Country overview',zoom}});
          break;
        }
      }
    }
    for(const index of indexes) {
      const counts=[0,0,0];
      for(let i=0;i<index.rows.length;i++){
        const row=index.rows[i], area=index.areas[row[3]];
        if(qualifiers.length && !qualifiers.every(q=>area.keys.has(q)))continue;
        const key=qualifiedName && area.keys.has(trailingCountry)?qualifiedName:name;
        const canonical=index.names[i], aliases=index.aliases[i];
        const rank=canonical===key || aliases.includes('|'+key+'|')?0:
          canonical.startsWith(key)?1:(key.length>=3 && canonical.includes(key)?2:-1);
        if(rank<0 || counts[rank]>=limit)continue;
        counts[rank]++;
        const [label,lat,lon,,pop]=row, island=index.uk && Boolean(row[5]);
        matches.push({rank,pop,hit:{type:'place',name:label,lat,lon,detail:(island?'Island, ':'')+area.label,zoom:island?10:pop>100000?11:12}});
        if(counts.every(count=>count===limit))break;
      }
    }
    return matches.sort((a,b)=>a.rank-b.rank || b.pop-a.pop).slice(0,limit).map(m=>m.hit);
  }

  function search(query, sites=[]) {
    const q=normal(query).replace(/\u2212/g,'-');
    if(!q)return [];
    const pair=q.match(coordinatePattern);
    if(pair)return coordinateResult(pair);
    const compact=q.toUpperCase().replace(/\s+/g,'');
    const full=compact.match(postcodePattern), district=full?full[1]:compact;
    const results=[];
    if(full && !district.startsWith('BT'))results.push({type:'online',code:compact,name:full[1]+' '+full[2],detail:'Look up this full postcode using postcodes.io'});
    if(Object.hasOwn(data.districts,district)) {
      const [lat,lon]=data.districts[district];
      results.push({type:'district',name:district,detail:full && district.startsWith('BT')?'District centre only. Use coordinates for an exact site.':'Postcode district (approximate centre)',lat,lon,zoom:11});
    }
    let siteCount=0;
    for(const s of sites) {
      if(normal(s.name).includes(q) || s.items?.some(tx=>normal(tx.id)===q)) {
        results.push({type:'site',id:s.id,name:s.name,lat:s.lat,lon:s.lon,detail:'Project site',zoom:14});
        if(++siteCount===3)break;
      }
    }
    if(full || q.length<2)return results;
    return results.concat(matchingPlaces(q,8-results.length));
  }

  function bind({input,button,map,sites,showResult,confirm,placement,inspect}) {
    const list=document.getElementById('placeResults'), message=document.getElementById('placeSearchMessage');
    const panel=document.getElementById('placePreview'), title=panel.querySelector('strong');
    const detail=panel.querySelector('small'), add=panel.querySelector('[data-place]'), point=panel.querySelector('[data-analyse]');
    let matches=[], active=-1, selected=null, pending=null;
    function position() {
      const rect = input.getBoundingClientRect(), width = Math.min(350,innerWidth-12);
      list.style.width=width+'px';
      list.style.top=Math.round(rect.bottom+4)+'px';
      list.style.left=Math.max(6,Math.min(innerWidth-width-6,rect.left))+'px';
    }
    function abortLookup() {
      pending?.abort();pending=null;list.removeAttribute('aria-busy');
    }
    function closeList() {
      list.hidden=true;input.setAttribute('aria-expanded','false');
      input.removeAttribute('aria-activedescendant');active=-1;
    }
    function clearPreview() {
      selected=null;panel.hidden=true;map.setSearchPin(null);
    }
    function reset() {abortLookup();closeList();clearPreview();}
    function show() {
      const q=input.value.trim();matches=search(q,sites());active=-1;
      list.replaceChildren();input.removeAttribute('aria-activedescendant');
      if (!q) {closeList();return;}
      if (!matches.length) {
        const text=document.createElement('div');text.className='place-no-match';
        text.textContent='No match. Try a city and country, a UK postcode, or latitude and longitude such as -33.87, 151.21.';
        list.append(text);
      }
      matches.forEach((item,i)=>{
        const option=document.createElement('div');option.id='uk-place-option-'+i;
        option.setAttribute('role','option');option.setAttribute('aria-selected','false');
        const name=document.createElement('strong'), detail=document.createElement('small');
        name.textContent=item.name;detail.textContent=item.detail;
        option.append(name,detail);option.addEventListener('pointerdown',e=>e.preventDefault());
        option.onclick=()=>choose(i);list.append(option);
      });
      list.hidden=false;position();input.setAttribute('aria-expanded','true');
      message.textContent=matches.length?matches.length+' search results.':'No matching locations.';
    }
    function highlight(i) {
      if (!matches.length) return;
      active=(i+matches.length)%matches.length;
      list.querySelectorAll('[role=option]').forEach((el,j)=>el.setAttribute('aria-selected',String(j===active)));
      const el=list.children[active];
      input.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'});
    }
    function preview(hit) {
      if(!showResult(hit)) return;
      closeList();
      if(hit.type==='country'){
        clearPreview();message.textContent=hit.name+', country overview';map.canvas.focus({preventScroll:true});return;
      }
      if(hit.type==='site' && !placement()) {clearPreview();return;}
      selected=hit;map.setSearchPin(hit);title.textContent=hit.name;
      detail.textContent=hit.detail+', '+hit.lat.toFixed(5)+', '+hit.lon.toFixed(5);
      add.textContent=placement()?.groupId?'Move site here':'Add site here';
      point.hidden=Boolean(placement()) || !sites().length;
      panel.hidden=false;add.focus({preventScroll:true});
    }
    async function choose(i) {
      const hit=matches[i];if(!hit)return;
      abortLookup();
      if (hit.type!=='online') {preview(hit);return;}
      const request=new AbortController();pending=request;
      const timeout=setTimeout(()=>request.abort('timeout'),10000);
      try {
        message.textContent='Looking up '+hit.name;list.setAttribute('aria-busy','true');
        const response=await fetch('https://api.postcodes.io/postcodes/'+encodeURIComponent(hit.code),{
          signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'
        });
        if(!response.ok) throw new Error(response.status===404?'Postcode was not found.':'Full postcode lookup is unavailable.');
        const {result}=await response.json();
        if(!Number.isFinite(result?.latitude) || !Number.isFinite(result?.longitude)) throw new Error('Postcode has no mapped position.');
        if(pending!==request)return;
        preview({name:result.postcode,detail:'Postcode centre, '+(result.admin_district||result.country||'UK'),type:'postcode',lat:result.latitude,lon:result.longitude,zoom:14});
      } catch(error) {
        if(pending!==request)return;
        const el=document.createElement('div');el.className='place-no-match';el.setAttribute('role','status');
        el.textContent=(error instanceof TypeError || request.signal.aborted?'Full postcode lookup is unavailable.':error.message)+' Try the offline district, town or coordinates.';
        list.querySelector('.place-no-match')?.remove();list.append(el);
      } finally {
        clearTimeout(timeout);
        if(pending===request){pending=null;list.removeAttribute('aria-busy');}
      }
    }
    input.addEventListener('input',()=>{abortLookup();list.removeAttribute('aria-busy');clearPreview();show();});
    input.addEventListener('focus',()=>{if(!selected && input.value.trim())show();});
    input.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'||e.key==='ArrowUp') {
        e.preventDefault();if(list.hidden)show();
        highlight(e.key==='ArrowUp'?(active<0?matches.length-1:active-1):active+1);
      } else if(e.key==='Enter'){
        e.preventDefault();if(list.hidden)show();
        if(matches.length)choose(active<0?0:active);
      } else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();reset();}
      else if(e.key==='Tab'){abortLookup();closeList();}
    });
    button.onclick=()=>{
      input.focus();
      if(!input.value.trim())return;
      if(list.hidden)show();
      if(matches.length)choose(active<0?0:active);
    };
    document.addEventListener('pointerdown',e=>{
      if(!list.contains(e.target) && e.target!==input && !button.contains(e.target)){abortLookup();closeList();}
    });
    const reposition=()=>{if(!list.hidden)position();};
    window.addEventListener('resize',reposition);
    window.visualViewport?.addEventListener('resize',reposition);
    add.onclick=()=>{if(selected){const hit=selected;clearPreview();confirm(hit);}};
    point.onclick=()=>{if(selected){const hit=selected;clearPreview();inspect(hit);}};
    panel.querySelector('[data-dismiss-place]').onclick=()=>{clearPreview();map.canvas.focus({preventScroll:true});};
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();clearPreview();map.canvas.focus({preventScroll:true});}});
    map.canvas.addEventListener('click',clearPreview);
    return {reset};
  }
  globalThis.UKPlaces={search,bind};
})();
