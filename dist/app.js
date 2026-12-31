(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const icon=id=>'<svg aria-hidden="true"><use href="#i-'+id+'"/></svg>';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const num=(n,d=0)=>Number.isFinite(n)?n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d}):'N/A';
  const formatCoord=({lat,lon})=>lat.toFixed(4)+'°, '+lon.toFixed(4)+'°';
  let project,id,grid=null,comparison=null,runId=0,saveId=0,view='map',mode='signal',viewNetworkId=null,placement=null,formHandler=null,toastTimer,gridError='';
  let coverageAbort,measurementAbort;
  let lastStatus='',rulerStatus='',readingRevision=0;
  const map=new StudyMap({onPick:pickLocation,onContext:contextMenu,onSiteSelect:selectMapSite,
    onRulerResult:text=>{rulerStatus=text;status(lastStatus);}});
  const desk=new PlannerDesktop({
    state:()=>({project,grid,comparison,mode,viewNetworkId}),map,elevation:elevate,toast,showView,inspect,room,placement:beginPlacement,
    move:groupId=>beginPlacement(groupId),terrain:terrainSettings,receiverMap:receiverMapSettings,
    focusStudy,
    importMeasurements:measurementImport,
    receiver:pickLocation,setMode,commit:(p,fit,calculate)=>{project=p;updateProject(fit,calculate);},
    confirm:(title,prompt,confirmed)=>showDialog(title,'<p>'+esc(prompt)+'</p>','Delete',()=>{$('dialog').close();confirmed();})
  });
  function focusStudy(site){
    project={...project,calculationView:{...Study.bounds([site],project.settings.radiusKm),gridM:project.settings.gridM}};
    updateProject(true);
  }
  function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,5200);}
  let sampledGrid, sampleElevation;
  function sampler(){
    const grid=project?.terrainGrid;
    if(!sampleElevation || grid!==sampledGrid){sampleElevation=StudyJobs.elevationFor(grid);sampledGrid=grid;}
    return sampleElevation;
  }
  function elevate(lat,lon){return sampler()(lat,lon);}
  Object.defineProperty(elevate,'profileStepM',{get:()=>sampler().profileStepM||20});
  function terrainAt(lat,lon){
    if(project.terrainGrid){
      if(Number.isFinite(TerrainGrid.elevation(project.terrainGrid,lat,lon)))return project.terrainName;
      if(project.terrainGrid.source!=='mapterhorn')return 'Outside custom terrain';
    }
    const source=GEO.terrainSourceAt?.(lat,lon);
    return source ? source.name+', '+source.nominalPostSpacingM+' m' : 'Outside bundled terrain';
  }
  function itmNotes(mask){
    const conditions=[[0x0003,'terminal height near model limit'],[0x0004,'frequency near model limit'],
      [0x0078,'distance near model limit'],[0x0180,'large terrain horizon angle'],
      [0x1e00,'unusual horizon distance'],[0x2000,'extreme variability'],[0x4000,'low surface refractivity']];
    return conditions.filter(([bits])=>mask&bits).map(([,label])=>label).join(', ');
  }
  function updateTerrainNotice(){
    const box=$('terrainNotice'),button=$('terrainAction'),active=project.sites.some(s=>s.enabled);
    if(!active){box.hidden=true;return;}
    const regional=project.sites.filter(s=>s.enabled).every(s=>RFP1812Environment.supports(s.lat,s.lon));
    const model=project.settings.model;
    const selectModel=selected=>{
      if(!desk.flush())return;
      try{desk.commit({...project,settings:{...project.settings,model:selected,mappedClutter:true}});}
      catch(error){toast(error.message);}
    };
    if(project.calculationView){
      $('terrainNoticeText').textContent='Detailed calculation for the selected map area.';
      button.textContent='Return to full study';button.onclick=()=>{if(desk.flush()){const next={...project};delete next.calculationView;project=next;updateProject(true);}};
    }else if(gridError && gridError.includes('too far apart')){
      const site=desk.location?.items.find(tx=>tx.enabled) || project.sites.filter(tx=>tx.enabled).at(-1);
      $('terrainNoticeText').textContent='Sites are too far apart for one coverage grid.';
      button.textContent='Calculate around '+(site.siteLabel||site.name);
      button.onclick=()=>{if(desk.flush())focusStudy(site);};
    }else if(model==='p1812' && !regional){
      $('terrainNoticeText').textContent='A site is outside the inland P.1812 region.';
      button.textContent='Use automatic terrain';button.onclick=()=>selectModel('auto');
    }else if(grid?.mmWave){
      if(grid.coveredCount){box.hidden=true;return;}
      $('terrainNoticeText').textContent=grid.validCount?'No two-way service predicted. Check the link budget and antenna settings.':'No valid UMa paths. Check the study area and the 10 m minimum distance.';
      button.textContent='Point analysis';button.onclick=()=>desk.select('point');
    }else if(grid && grid.eligibleCount && grid.validCount===0 && Projects.usesTerrain(model)){
      $('terrainNoticeText').textContent='No valid terrain paths in this study.';
      button.textContent='Terrain data…';button.onclick=()=>{if(desk.flush())terrainSettings();};
    }else if(!project.terrainGrid && Projects.usesTerrain(model) && project.sites.some(site=>site.enabled && GEO.terrainSourceAt(site.lat,site.lon)===GEO.worldTerrain)){
      $('terrainNoticeText').textContent='World terrain, about 3.7 km between elevation samples.';
      button.textContent='Get detailed terrain';button.onclick=terrainSettings;
    }else if(!['auto','p1812','itm'].includes(model)){
      const legacyEdge=model==='terrain',preferred='auto';
      $('terrainNoticeText').textContent=legacyEdge?'Single knife-edge terrain model.':Projects.names[model]+' uses distance without terrain.';
      button.textContent=legacyEdge?'Use '+Projects.names[preferred]:'Use terrain model';
      button.onclick=()=>selectModel(preferred);
    }else{box.hidden=true;return;}
    box.hidden=false;
  }
  function save(){
    const serial=++saveId;
    $('saveState').lastElementChild.textContent='Saving on this device…';
    Projects.save(id,project).then(()=>{if(serial===saveId)$('saveState').lastElementChild.textContent='Saved on this device';}).catch(()=>{if(serial===saveId)$('saveState').lastElementChild.textContent='Storage unavailable. Save a project file.';});
  }
  function status(message){lastStatus=message;$('mapStatus').textContent=rulerStatus||message;}
  function closeMenus(){
    $('mapContext').hidden=true;
    for(const [menu,button] of [['projectMenu','projectBtn'],['exportMenu','exportBtn']]){$(menu).hidden=true;$(button).setAttribute('aria-expanded','false');}
  }
  function menu(button,menuId,items){
    $(button).onclick=e=>{
      e.stopPropagation();const wasOpen=!$(menuId).hidden;closeMenus();if(wasOpen)return;
      $(menuId).replaceChildren();
      for(const [label,action,disabled] of items()){
        const el=document.createElement('button');el.textContent=label;el.disabled=!!disabled;
        el.onclick=()=>{closeMenus();Promise.resolve().then(action).catch(err=>toast(err.message));};$(menuId).append(el);
      }
      $(menuId).hidden=false;$(button).setAttribute('aria-expanded','true');
    };
  }
  document.addEventListener('click',closeMenus);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenus();cancelPlacement();}});
  function showDialog(title,body,submitLabel,handler,extra=''){
    closeMenus();$('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;$('formError').textContent='';formHandler=handler;
    $('dialogFoot').innerHTML=extra+(submitLabel?'<button type="button" class="btn" data-dismiss>Cancel</button><button type="submit" class="btn primary">'+esc(submitLabel)+'</button>':'<button type="button" class="btn" data-dismiss>Close</button>');
    $('dialogFoot').querySelector('[data-dismiss]').onclick=()=>$('dialog').close();
    if(!$('dialog').open)$('dialog').showModal();
    $('dialogBody').scrollTop=0;$('dialog').scrollTop=0;
  }
  $('dialogClose').onclick=()=>$('dialog').close();
  $('dialogForm').onsubmit=e=>{
    e.preventDefault();if(!formHandler)return;
    try{formHandler(new FormData(e.currentTarget));}catch(err){$('formError').textContent=err.message;}
  };
  function input(name,label,value,options={}){
    const type=options.text?'text':'number';
    return '<label class="'+(options.wide?'wide':'')+'">'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+(options.optional?'':'required ')+(type==='number'?'step="any" ':'maxlength="'+(name==='description'?1400:200)+'" ')+(options.min!=null?'min="'+options.min+'" ':'')+(options.max!=null?'max="'+options.max+'" ':'')+'></label>';
  }
  function select(name,label,choices,value,wide=false){
    return '<label class="'+(wide?'wide':'')+'">'+label+'<select name="'+name+'">'+choices.map(([v,label])=>'<option value="'+esc(v)+'" '+(String(v)===String(value)?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select></label>';
  }
  const numeric=(fd,fields)=>Object.fromEntries(fields.map(k=>[k,Number(fd.get(k))]));
  function room(){
    if(project.sites.length<128)return true;
    toast('The project already contains 128 radio sectors.');return false;
  }
  function showEmptyProject(){$('emptyProject').hidden=!project || project.sites.length>0 || project.measurements.length>0 || !!placement;}
  function cancelPlacement(){placeFinder.reset();placement=null;$('cancelPlacement').hidden=true;showEmptyProject();}
  function beginPlacement(groupId=null){
    if(!desk.flush()||(!groupId&&!room()))return;
    placeFinder.reset();map.setRuler(false);desk.currentOnMap();placement={groupId};
    $('cancelPlacement').hidden=false;showEmptyProject();
    $('cancelPlacement').textContent=(groupId?'Move site':'Add site')+' (tap the map or find a place). Cancel';
    $('mapCanvas').focus({preventScroll:true});
  }
  $('cancelPlacement').onclick=cancelPlacement;
  function selectMapSite(sectorId,object='site'){
    const tx=project.sites.find(s=>s.id===sectorId);
    if(tx)desk.select(object,object==='sector'?tx.id:(tx.groupId||tx.id));
  }
  function contextMenu(lat,lon,pos,sectorId){
    if(!project)return;
    closeMenus();const m=$('mapContext');m.replaceChildren();
    const add=(name,fn,disabled=false)=>{
      const b=document.createElement('button');b.type='button';b.textContent=name;b.disabled=disabled;b.setAttribute('role','menuitem');
      b.onclick=()=>{closeMenus();fn();};m.append(b);
    };
    add('Add site here',()=>{cancelPlacement();desk.beginSite(lat,lon);},project.sites.length>=128);
    const current=desk.node==='site'?desk.location:desk.node==='sector'?desk.locations.find(s=>s.items.some(t=>t.id===desk.key)):null;
    if(current)add('Move '+current.name+' here',()=>desk.moveTo(current.id,lat,lon));
    if(project.sites.length)add(sectorId?'Select site':'Select nearest site',()=>{
      const nearest=sectorId?project.sites.find(s=>s.id===sectorId):project.sites.reduce((best,s)=>
        RF.geometry(lat,lon,s.lat,s.lon).distanceKm<RF.geometry(lat,lon,best.lat,best.lon).distanceKm?s:best);
      selectMapSite(nearest.id);
    });
    add('Point analysis here',()=>{cancelPlacement();pickLocation(lat,lon);},!project.sites.length&&!project.measurements.length);
    add('Calculate this view at 25 m',()=>{
      if(!desk.flush())return;
      const [west,south,east,north]=map.bounds();
      const width=Math.min(360,east-west),centre=((west+(east-west)/2+180)%360+360)%360-180;
      const region={west:centre-width/2,east:centre+width/2,south:Math.max(-90,south),north:Math.min(90,north),gridM:25};
      project={...project,calculationView:region};updateProject();
    },!project.sites.some(s=>s.enabled));
    add('Measure distance',()=>{cancelPlacement();map.setRuler(true);});
    m.setAttribute('role','menu');m.style.left=pos.x+'px';m.style.top=pos.y+'px';m.hidden=false;
    const rect=m.getBoundingClientRect();m.style.left=Math.max(0,Math.min(pos.x,innerWidth-rect.width-4))+'px';m.style.top=Math.max(0,Math.min(pos.y,innerHeight-rect.height-4))+'px';
    m.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }
  function pickLocation(lat,lon,reading){
    if(!project||!Number.isFinite(lat)||!Number.isFinite(lon))return;
    if(lon < -180 || lon > 180)lon=((lon+180)%360+360)%360-180;
    if(placement){
      const {groupId}=placement;cancelPlacement();
      const y=Number(lat.toFixed(6)),x=Number(lon.toFixed(6));
      if(groupId)desk.moveTo(groupId,y,x);else desk.beginSite(y,x);
    }else if(project.sites.length||project.measurements.length){
      if(!desk.flush())return;
      const i=reading&&comparison?comparison.rows.indexOf(reading):project.measurements.findIndex(m=>Math.abs(m.lat-lat)<1e-8&&Math.abs(m.lon-lon)<1e-8);
      project={...project,receiver:{lat,lon,...(i>=0?{readingIndex:i}:{})}};
      desk.select('point','',true);inspect();save();
    }
  }
  function renderHeader(){
    showEmptyProject();
    $('projectName').textContent=project.name;document.title=project.name+' | Hyperion RF Planner';
    const locations=PlannerDesktop.groups(project.sites);
    $('siteCount').textContent=String(locations.length);
    $('siteCount').title=locations.length+(locations.length===1?' site, ':' sites, ')+project.sites.length+(project.sites.length===1?' sector':' sectors');
    $('addSite').disabled=project.sites.length>=128;
    updateTerrainNotice();
    desk.refresh();
  }
  function profileChart(link,prof){
    if(!prof)return '<div class="chart"><div class="profiletitle">Terrain profile</div><p class="note">Elevation unavailable along this path.</p></div>';
    const samples=prof.samples;
    let low=Infinity,high=-Infinity;
    for(const s of samples){low=Math.min(low,s.terrainM,s.rayM-s.fresnelM);high=Math.max(high,s.surfaceM??s.terrainM,s.rayM+s.fresnelM);}
    const range=Math.max(12,high-low);low-=range*.15;high+=range*.12;
    const x=i=>(i/(samples.length-1)*400).toFixed(2),y=v=>(63-(v-low)/(high-low)*58).toFixed(2);
    const points=key=>samples.map((s,i)=>x(i)+','+y(s[key])).join(' ');
    const ground=points('terrainM'),ray=points('rayM'),fresnel=samples.map((s,i)=>x(i)+','+y(s.rayM-s.fresnelM)).join(' ');
    const hasCover=samples.some(s=>s.surfaceM>s.terrainM+0.01);
    const surface=hasCover?samples.map((s,i)=>x(i)+','+y(s.surfaceM??s.terrainM)).join(' '):'';
    const coverOutline=hasCover?'<polyline points="'+surface+'" fill="none" stroke="#a15e22" stroke-width="1.3" vector-effect="non-scaling-stroke"/>':'';
    const pathState=!prof.clearLineOfSight?'Terrain obstruction':hasCover&&samples.some(s=>s.surfaceM>s.rayM)?'Land cover intersects path':'Clear line of sight';
    return '<div class="chart"><div class="profiletitle">Terrain profile <small>'+pathState+'</small></div><svg class="profileplot" viewBox="0 0 400 66" preserveAspectRatio="none" role="img" aria-label="Terrain and direct radio path"><path d="M0 20H400M0 45H400" stroke="#e0e7dc" stroke-dasharray="2 4"/><polygon points="0,66 '+ground+' 400,66" fill="#d9e6ce"/>'+coverOutline+'<polyline fill="none" points="'+ground+'" stroke="#719064" stroke-width="1.5" vector-effect="non-scaling-stroke"/><polyline points="'+fresnel+'" fill="none" stroke="#9ba775" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/><polyline points="'+ray+'" fill="none" stroke="#316047" stroke-width="1.4" stroke-dasharray="6 3" vector-effect="non-scaling-stroke"/></svg><div class="path-keys">Green ground line, Dashed antenna path, Dotted Fresnel boundary'+(hasCover?', Brown land-cover height':'')+'</div><div class="chartfoot"><span>TX, '+num(samples[0].groundM)+' m</span><span>'+num(link.distanceKm,2)+' km</span><span>RX, '+num(samples.at(-1).groundM)+' m</span></div></div>';
  }
  // Each network's service at a link: the downlink threshold, the phone uplink and the cell range, outdoors and in buildings.
  const lowerFirst=text=>text.charAt(0).toLowerCase()+text.slice(1);
  function serviceState(link,study){
    if(!link)return 'No path prediction';
    if(link.indoorCovered)return 'Indoor and outdoor';
    if(link.covered)return 'Outdoor only';
    if(link.rsrpDbm<study.thresholdDbm)return 'No service, below the '+num(study.thresholdDbm)+' dBm threshold';
    if(!link.inRange)return 'No service, beyond the '+num(link.cellRangeKm,1)+' km cell range';
    return 'No service, the uplink is too weak';
  }
  function inspect(){
    const hasReceivers=project.sites.length>0 || project.measurements.length>0;
    $('receiverCard').hidden=!hasReceivers || desk.node!=='point';
    if(!hasReceivers){map.setReceiver(null);$('inspection').replaceChildren();return;}
    const rx=project.receiver;
    const candidate=project.measurements[rx.readingIndex];
    const reading=candidate&&Math.abs(candidate.lat-rx.lat)<1e-8&&Math.abs(candidate.lon-rx.lon)<1e-8?candidate:null;
    const requested=reading?.requestedSiteId;
    const requestedTx=requested&&project.sites.find(site=>site.id===requested);
    const networks=project.networks,studies=networks.map(n=>RF.layerStudy(project.settings,n));
    const layerOf=tx=>Math.max(0,RF.networkIndexOf(networks,tx));
    const links=networks.map((n,k)=>RF.best(project.sites.filter(tx=>layerOf(tx)===k),rx.lat,rx.lon,studies[k],elevate));
    // The network on display, or in a technology view the newest technology that serves this point.
    let primary=Math.max(0,networks.findIndex(n=>n.id===viewNetworkId));
    if(mode.startsWith('technology')){
      const indoor=mode==='technology-indoor';
      const served=links.map((link,k)=>({link,k})).filter(({link})=>link&&(indoor?link.indoorCovered:link.covered));
      if(served.length)primary=served.reduce((a,b)=>{const ga=RF.rats[networks[a.k].rat].generation,gb=RF.rats[networks[b.k].rat].generation;return gb>ga||(gb===ga&&b.link.rsrpDbm>a.link.rsrpDbm)?b:a;}).k;
    }
    if(requestedTx)primary=layerOf(requestedTx);
    const network=networks[primary],study=studies[primary],metric=RF.rats[network.rat].metric;
    const link=requested?(requestedTx?RF.predict(requestedTx,rx.lat,rx.lon,study,elevate):null):links[primary];
    const median=link?.beforeMarginDbm??link?.rsrpDbm;
    const measurementText=reading?'<div class="fieldreading"><b>'+esc(reading.label||'Field reading')+'</b>, '+num(reading.observed,1)+' dBm measured'+(link?', '+num(median,1)+' dBm before margin, '+(median>=reading.observed?'+':'')+num(median-reading.observed,1)+' dB error':'')+(requested?', Site '+esc(requested):'')+'</div>':'';
    // A measurement can request a specific transmitter, even on a different network.
    // Only draw a serving path for a connection in the active coverage view.
    const serving=links[primary];
    const onView=mode.startsWith('technology')||network.id===viewNetworkId;
    const connected=mode==='technology-indoor'?serving?.indoorCovered:serving?.covered;
    map.setReceiver(rx,onView&&connected&&link?.siteId===serving.siteId?serving.siteId:null);
    const others=networks.length>1?networks.map((n,k)=>[n.name,links[k]?num(links[k].rsrpDbm,1)+' dBm '+RF.rats[n.rat].metric+', '+lowerFirst(serviceState(links[k],studies[k])):serviceState(null,studies[k])]):[];
    const factList=facts=>{
      const list=document.createElement('dl');list.className='path-facts';
      for(const [term,value] of facts){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=term;dd.textContent=value;list.append(dt,dd);}
      return list;
    };
    if(!link){
      const members=requestedTx?[requestedTx]:project.sites.filter(tx=>layerOf(tx)===primary);
      const row=Measurements.compare([{...rx,observed:0,requestedSiteId:requested}],members,project.settings,elevate,[network]).rows[0];
      $('inspection').innerHTML='<p class="empty">'+esc(network.name)+': '+esc(Measurements.reasonText(row.unmatchedReason))+' at '+esc(formatCoord(rx))+'.</p>'+measurementText;
      if(others.length)$('inspection').append(factList(others));
      return;
    }
    const tx=project.sites.find(site=>site.id===link.siteId),prof=RF.profile(tx,rx.lat,rx.lon,study,elevate);
    $('inspection').innerHTML='<div class="inspectgrid"><div class="linkdata"><div class="linkname">'+icon('tower')+esc(tx.name)+' to receiver</div><div class="reading">'+num(link.rsrpDbm,1)+' <small>dBm '+esc(metric)+'</small></div><div class="linkmore"><span>'+num(link.distanceKm,2)+' km</span><span>'+num(link.lossDb,1)+' dB path loss</span><span>'+num(link.bearingDeg)+'° bearing</span></div><div class="site-meta">'+esc(network.name)+', '+esc(formatCoord(rx))+'</div></div>'+profileChart(link,prof)+'</div>'+measurementText;
    const facts=[['Service',serviceState(link,study)],['Indoors',num(link.indoorDbm,1)+' dBm '+metric+' after '+num(link.indoorLossDb,1)+' dB building entry loss']];
    facts.push([project.settings.receiverId&&network.receiverGainDbi!==undefined?'CPE uplink':'Phone uplink',link.uplinkMarginDb>=0?'Reaches the site with '+num(link.uplinkMarginDb,1)+' dB to spare outdoors'+(link.uplinkMarginDb>=link.indoorUplinkLossDb?' and '+num(link.uplinkMarginDb-link.indoorUplinkLossDb,1)+' dB indoors':', short indoors'):'Short by '+num(-link.uplinkMarginDb,1)+' dB'],
      ['Uplink limit','Planned '+metric+' of '+num(RF.uplinkFloorDbm(tx,study),1)+' dBm'],
      ['Cell range',Number.isFinite(link.cellRangeKm)?num(link.cellRangeKm,1)+' km'+(link.rangeLimit==='equipment'?', radio rating':study.duplexMode==='tdd'&&network.rat!=='gsm'?', TDD guard period and timing advance':', timing advance'):'No fixed limit']);
    if(tx.powerBasis==='dual-eirp')facts.push(['Peak EIRP',num(tx.powerDbm,2)+' dBm combined H+V'],
      ['SS block EIRP',num(link.referencePowerDbm+tx.gainDbi,2)+' dBm/RE per polarisation at boresight']);
    facts.push(['Propagation',link.modelUsed==='uma'?'3GPP UMa NLOS':link.propagationMode||Projects.names[project.settings.model]]);
    if(project.settings.model==='auto'&&link.modelUsed!=='uma')facts.push(['Selected model',Projects.names[link.modelUsed==='uma'?'uma-nlos':link.modelUsed]]);
    if(project.settings.fadeMarginDb)facts.push(['Before planning margin',num(link.beforeMarginDbm,1)+' dBm'],['Planning fade margin',num(project.settings.fadeMarginDb,1)+' dB']);
    if(Projects.usesTerrain(project.settings.model)&&link.modelUsed!=='uma'){
      facts.push(['Terrain at receiver',terrainAt(rx.lat,rx.lon)],['Profile',num(link.terrainSamples||prof?.samples.length)+' elevation samples']);
      if(Number.isFinite(link.terrainExcessDb))facts.push(['Model excess over free space',num(link.terrainExcessDb,1)+' dB']);
      if(link.itmWarnings)facts.push(['ITM advisory',itmNotes(link.itmWarnings)]);
      if(project.settings.model==='terrain')facts.push(['Dominant-edge loss',num(link.diffractionDb,1)+' dB']);
      if(link.rxClutter)facts.push(['Receiver land cover',link.rxClutter.label+(link.rxClutter.source?', '+link.rxClutter.source:'')],['Terminal clutter loss',(link.txClutter?'TX '+num(link.txClutter.lossDb,1)+' dB, ':'')+'RX '+num(link.rxClutter.lossDb,1)+' dB']);
      if(['auto','p1812'].includes(project.settings.model) && project.settings.mappedClutter && project.settings.p1812ClutterMode!=='receiver-table' && Number.isFinite(link.profileClutterSamples))facts.push(['Raised by land cover',num(link.profileClutterSamples)+' profile samples']);
    }else facts.push(['Terrain profile','Shown for reference only. This model uses distance without terrain.']);
    $('inspection').append(factList([...facts,...others]));
  }
  function showView(next){
    view=next;$('mapView').hidden=next!=='map';$('resultsView').hidden=next!=='results';
    $('navResults').setAttribute('aria-pressed',String(next==='results'));
    if(next==='map')requestAnimationFrame(()=>map.refresh());else if(project)showResults();
  }
  function showResults(){
    Results.render($('results'),{project,grid,comparison,openMeasurements:measurementImport,clearMeasurements:clearReadings,inspectLocation:(lat,lon,row)=>{cancelPlacement();showView('map');pickLocation(lat,lon,row);map.ensureVisible?.(lat,lon);},downloadComparison});
    if(gridError){const p=document.createElement('p');p.className='empty';p.textContent=gridError;$('results').prepend(p);}
  }
  function updateProject(fit=false,calculate=true){
    if(calculate){grid=null;map.setGrid(null);}
    syncView();map.setProject(project);if(fit)map.fit();renderHeader();save();if(calculate)run();
  }
  async function refreshMeasurements(token=runId){
    const version=++readingRevision;
    measurementAbort?.abort();measurementAbort=new AbortController();
    comparison=null;map.setMeasurements?.(null);
    try{
      const result=project.measurements.length?await StudyJobs.run('measurements',project,measurementAbort.signal):null;
      if(token!==runId||version!==readingRevision)return;
      comparison=result;map.setMeasurements?.(result);inspect();desk.refreshResults();
      if(view==='results')showResults();
    }catch(err){if(token===runId&&version===readingRevision)toast(err.message);}
  }
  async function run(force=false){
    const token=++runId,source=project,projectId=id;
    coverageAbort?.abort();coverageAbort=new AbortController();
    $('exportCsv').disabled=true;
    grid=null;comparison=null;gridError='';map.setGrid(null);map.setMeasurements?.(null);
    $('calculationState').hidden=true;
    const button=$('run');button.disabled=true;button.title='Calculating coverage…';$('runState').textContent='';status('Calculating prediction…');
    if(view==='results')showResults();
    void refreshMeasurements(token);
    try{
      if(project.sites.some(s=>s.enabled)){
        const detailRegion=project.calculationView;
        const input=detailRegion?{...project,settings:{...project.settings,gridM:detailRegion.gridM,gridMaxCells:Math.max(262144,project.settings.gridMaxCells??0)}}:project;
        let inputKey=null,saved=null;
        try{
          inputKey=await CoverageCache.inputKey(source);
          if(!force)saved=await CoverageCache.read(projectId,inputKey);
        }catch{ /* A missing or unreadable cache can be recalculated from the project. */ }
        if(token!==runId)return;
        if(saved){
          grid={...saved,projectName:source.name,settings:input.settings,sites:source.sites,networks:RF.networksOf(source)};
        }else{
          $('calculationState').hidden=false;
          const progress=f=>{
            if(token!==runId)return;
            const percent=Math.round(f*100);
            $('coverageProgress').value=percent;$('coveragePercent').textContent=percent+'%';
            status('Calculating '+percent+'%');
          };
          const calculated=await StudyJobs.run('coverage',input,coverageAbort.signal,progress);
          if(token!==runId)return;
          grid=calculated;
          void CoverageCache.write(projectId,inputKey,calculated);
        }
        map.setGrid(grid);$('exportCsv').disabled=!hasCoverage();
        status(num(grid.validCount)+' grid samples, '+num(grid.cellSizeM)+' m spacing'+(saved?', saved coverage':''));
      }else if(project.sites.length){status('No active transmitters');gridError='Enable a transmitter to calculate coverage.';}
      else{status('No sites yet');}
    }catch(err){if(token!==runId)return;gridError=err.message;status(err.message);}
    finally{if(token===runId){$('calculationState').hidden=true;if(view==='results')showResults();button.disabled=!project.sites.some(site=>site.enabled);button.title='Calculate coverage';updateTerrainNotice();desk.refreshResults();if(gridError)$('runState').textContent=gridError;}}
  }
  function loadFile(accept,callback,max=36*1024*1024){
    const f=$('fileInput');f.accept=accept;f.value='';
    f.onchange=async()=>{
      const file=f.files[0];if(!file)return;
      try{if(file.size>max)throw Error('This file exceeds the '+Math.floor(max/1024/1024)+' MiB import limit.');await callback(await file.text(),file.name);}
      catch(e){toast(e.message);}
    };f.click();
  }
  function download(file,data,mime){
    const blob=data instanceof Blob?data:new Blob([data],{type:mime});
    const a=document.createElement('a'),url=URL.createObjectURL(blob);
    a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  const baseName=()=>project.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'rf-study';
  function measurementImport(){
    loadFile('.csv,text/csv',(text,filename)=>{
      const measurements=Measurements.parse(text);
      const next={...project,measurements,measurementFile:filename};Projects.validate(next);
      project=next;desk.select('measurements','',true);desk.pane('map');map.setProject(project);save();void refreshMeasurements();toast(num(measurements.length)+' measurement rows imported.');
    },12*1024*1024);
  }
  function clearReadings(){
    showDialog('Remove measurements','<p>Remove the '+num(project.measurements.length)+' imported readings from this project?</p>','Remove readings',()=>{
      project={...project,measurements:[],measurementFile:''};$('dialog').close();map.setProject(project);save();void refreshMeasurements();
    });
  }
  function csvText(v){const s=String(v??'');return '"'+(/^[=+@-]/.test(s.trimStart().normalize('NFKC'))||/^[\t\r\n]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';}
  function downloadComparison(){
    if(!comparison)return;
    const rows=comparison.rows.map(r=>[csvText(r.label),r.lat,r.lon,r.observed,r.predicted?.toFixed(3)??'',r.errorDb?.toFixed(3)??'',csvText(r.siteId),csvText(r.requestedSiteId),csvText(r.matchBasis),csvText(r.unmatchedReason),r.planned?.toFixed(3)??'',project.settings.fadeMarginDb??0].join(','));
    download(baseName()+'-measurements.csv',['label,lat,lon,rsrp_dbm,predicted_rsrp_dbm,predicted_minus_observed_db,modelled_site_id,site_id,match_basis,unmatched_reason,planned_rsrp_dbm,planning_fade_margin_db',...rows].join('\r\n'),'text/csv');
  }
  function changeCurrent(p,key=Projects.uid()){
    p=Projects.upgrade(p);Projects.validate(p);cancelPlacement();desk.reset();project=p;id=key;map.setSelectedSite?.(null);map.setRuler(false);setMode(p.areaStudy||'signal',p.viewNetworkId,false);map.setMeasurements?.(null);showView('map');updateProject(true);
  }
  async function library(){
    const records=(await Projects.list()).sort((a,b)=>b.updated-a.updated);
    showDialog('Saved projects','<div class="library">'+records.map((r,i)=>'<button type="button" class="librow" data-project="'+i+'"><b>'+esc(r.name)+'</b><span>'+num(PlannerDesktop.groups(r.project.sites).length)+' sites, '+esc(new Date(r.updated).toLocaleString('en-GB'))+'</span></button>').join('')+'</div>',null);
    $('dialogBody').querySelectorAll('[data-project]').forEach(button=>button.onclick=()=>{const rec=records[+button.dataset.project];try{changeCurrent(Projects.reopen(rec),rec.id);$('dialog').close();}catch(e){$('formError').textContent=e.message;}});
  }
  function newProject(){
    showDialog('New project','<div class="formgrid">'+input('name','Project name','Untitled RF study',{text:true,wide:true})+select('start','Starting point',[['empty','Empty study'],['example','Example network in Coventry']],'empty',true)+'</div>','Create project',fd=>{
      const p=Projects.create(fd.get('name').trim(),fd.get('start')==='example');changeCurrent(p);$('dialog').close();
    });
  }
  function terrainSettings(){
    const current=project.terrainGrid?esc(project.terrainName):'Bundled terrain';
    const active=project.sites.filter(site=>site.enabled);
    const bounds=project.calculationView || Study.bounds(active,project.settings.radiusKm);
    const source=project.terrainGrid?.source==='mapterhorn'?'Downloaded elevations are saved with this study. Areas outside the download use bundled terrain.':project.terrainGrid?'The imported grid supplies all elevations. Missing cells leave a path unmodelled.':'NOAA GLOBE supplies a worldwide overview at 2 arc minutes, about 3.7 km north to south. The UK also has 185 m Copernicus terrain, with 20 m LiDAR and 50 m or 100 m OS terrain in parts of the Midlands.';
    showDialog('Terrain data','<div class="method"><h3>'+current+'</h3><p>'+source+'</p><p>Download detailed terrain for the enabled sites or the selected calculation area. Mapterhorn receives the tile coordinates. The new grid replaces the current terrain selection and works offline after download. Ground detail varies by region. <a href="https://mapterhorn.com/attribution/" target="_blank" rel="noopener">Mapterhorn source credits</a></p><button class="btn" id="fetchTerrain" type="button"'+(bounds?'':' disabled')+'>Download detailed terrain</button> <span id="terrainDownloadState" role="status">'+(bounds?'':'Place a site first.')+'</span><p>To use a local survey, import an Esri ASCII grid in WGS 84 degrees with elevations in metres. The limit is 1,048,576 cells.</p><button class="btn" id="chooseTerrain" type="button">Import ASCII grid</button>'+(project.terrainGrid?'<p><button class="btn" id="resetTerrain" type="button">Use bundled terrain</button></p>':'')+'</div>',null);
    const fetchButton=$('fetchTerrain'),message=$('terrainDownloadState');
    fetchButton.onclick=async()=>{
      const controller=new AbortController(), original=project, dialog=$('dialog');
      const cancel=()=>controller.abort();
      dialog.addEventListener('close',cancel,{once:true});
      const timer=setTimeout(cancel,90000);
      fetchButton.disabled=true;message.textContent='Downloading terrain…';
      try{
        const terrainGrid=await WorldTerrainDownload.download(bounds,controller.signal,(done,total)=>{message.textContent=done+' of '+total+' terrain tiles';});
        if(!dialog.open || !fetchButton.isConnected || project!==original || controller.signal.aborted)return;
        TerrainGrid.validate(terrainGrid);
        const terrainName='Mapterhorn terrain, '+Math.round(terrainGrid.step*111195)+' m north to south';
        project={...project,terrainGrid,terrainName};dialog.close();updateProject();toast('Detailed terrain saved with this study.');
      }catch(err){
        if(dialog.open && fetchButton.isConnected)message.textContent=controller.signal.aborted?'Download timed out. Try again.':'Download failed. '+err.message;
      }finally{
        clearTimeout(timer);dialog.removeEventListener('close',cancel);controller.abort();fetchButton.disabled=false;
      }
    };
    $('chooseTerrain').onclick=()=>loadFile('.asc,.txt',(text,filename)=>{
      const terrainGrid=TerrainGrid.parse(text);project={...project,terrainGrid,terrainName:filename};$('dialog').close();updateProject();toast('Imported '+terrainGrid.ncols+' × '+terrainGrid.nrows+' terrain cells.');
    },TerrainGrid.maxTextBytes);
    if($('resetTerrain'))$('resetTerrain').onclick=()=>{project={...project,terrainGrid:null,terrainName:''};$('dialog').close();updateProject();};
  }
  function receiverMapSettings(){
    const existing=project.settings.receiverMap;
    showDialog('Receiver land cover','<div class="method"><h3>'+(existing?'Project receiver map':'Bundled UK land cover')+'</h3><p>Select a folder of compatible GCT clutter tiles or individual .gct files. The planner reads the selected area on this device and stores its receiver classes in this project. Missing tiles use bundled land cover.</p><p>The import uses the project’s detailed calculation area when selected, or the map window. Zoom to the study area first. It enables the receiver loss table for Automatic or P.1812 propagation. Set the class losses in Propagation Model after import.</p><button class="btn" type="button" id="chooseReceiverFolder">Choose gct folder</button> <button class="btn" type="button" id="chooseReceiverTiles">Choose tiles</button>'+(existing?' <button class="btn" type="button" id="clearReceiverMap">Use bundled land cover</button>':'')+'</div>',null);
    const choose=folder=>{
      const input=document.createElement('input');input.type='file';input.multiple=true;
      if(folder)input.setAttribute('webkitdirectory','');else input.accept='.gct';
      input.onchange=async()=>{
        if(!input.files.length)return;
        const source=project,[west,south,east,north]=map.bounds();
        try{
          const receiverMap=await ReceiverMap.fromFiles(input.files,source.calculationView||{west,south,east,north});
          if(source!==project)return;
          const settings={...source.settings,receiverMap,mappedClutter:true,p1812ClutterMode:'receiver-table'};
          if(!['auto','p1812'].includes(settings.model))settings.model='auto';
          settings.builtUpLossDb??=0;settings.treeLossDb??=0;settings.denseUrbanLossDb??=0;
          const next={...source,settings};Projects.validate(next);
          project=next;$('dialog').close();updateProject();toast('Project receiver map imported.');
        }catch(error){$('formError').textContent=error.message;}
      };
      input.click();
    };
    $('chooseReceiverFolder').onclick=()=>choose(true);$('chooseReceiverTiles').onclick=()=>choose(false);
    if(existing)$('clearReceiverMap').onclick=()=>{const settings={...project.settings};delete settings.receiverMap;project={...project,settings};$('dialog').close();updateProject();};
  }
  function guide(){
    showDialog('Planner guide','<div class="method"><h3>Project tree</h3><p>Select a node to open its property sheet beside the map. The root shows the full map. Networks holds one carrier for each technology, 2G GSM, 3G UMTS, 4G LTE and 5G NR, with its band, FDD or TDD duplexing and phone uplink. Sites contains physical locations and their radio sectors. Each sector belongs to one network. The checkboxes enable sectors for calculation.</p><h3>Sites and sectors</h3><p>Search for a city worldwide, a country, a UK postcode district or latitude and longitude in the toolbar. Include the country or region for places with the same name. Select a result and choose Add site here. Full postcodes in Great Britain can be looked up online. Northern Ireland searches use the postcode district centre. Use coordinates or tap the map for the exact location. You can also right-click the map, or choose Add site and click a location. Enter a name and select Add site. Select Custom equipment or search for a Baicells or cellXica radio. Choose a model and band. Integrated antennas are shown as a fixed panel or array. For external antennas, use Compare antennas to filter by seller market or antenna type. The Aurora243 lists separate integrated and external configurations under Equipment. For M5Q LTE, first set a named LTE band in Networks and check the radio variant with cellXica. The external antenna list shows compatible sector and omnidirectional models and their seller markets. Power limit starts each sector at the highest power a US CBRS category or Canadian licence class allows. Set Power rules in Settings to United States or Canada to offer only that country’s rules. For a sectorised site, set the number of radios, choose their height and aim each sector using the compass or its true bearing. Select a placed site to move all its sectors or edit each radio separately. Select a sector to set the power, antenna height, gain, azimuth and beamwidth. Apply saves the sheet. The antenna diagrams follow the entered pattern.</p><h3>Coverage and point analysis</h3><p>New studies start with automatic terrain propagation, mapped land cover and no extra planning margin. The regional P.1812 model uses inland planning assumptions of 40 N-units/km and 320 N-units. Other supported paths up to 20 GHz use Longley-Rice. Above 20 GHz, automatic mode uses the 3GPP urban macro model within its applicable range. Select the ITM radio climate for your study in Propagation Model. Bundled worldwide terrain works offline. For a local study, open Geo Data to download detailed terrain or import survey elevations. Use Propagation Model to change these settings. Choose a coverage view in the toolbar: a network’s indoor and outdoor service, its signal level or best server, or the best technology outdoors or indoors across all networks. Service needs the downlink threshold, a phone uplink that reaches the serving sector and a distance within the cell range set by timing advance or the TDD guard period. Only locations meeting all three conditions are coloured. Indoor service includes building entry loss in both directions. CSV and GeoJSON coverage exports include served cells across all networks. Best technology indoors restricts these exports to indoor service. Calculate coverage uses the enabled sectors. Click the map to inspect a receiver and its terrain profile. For street-level detail, zoom in, right-click and choose Calculate this view at 25 m. Return to full study restores the project-wide map. The ruler takes two clicks and reports distance and true bearing.</p><h3>Measurements</h3><p>Import a CSV from Measurements. Use lat, lon and rsrp_dbm with an optional label and site_id. Site IDs in field logs refer to the sector transmitter ID. A blank ID compares against the strongest sector. Positive error means predicted power exceeds measured power.</p><h3>Networks</h3><p>Open Networks and choose Add 2G, Add 3G, Add 4G or Add 5G for a network with typical settings for that technology. Choose a band from the list to set the duplexing and the paired uplink frequency, or choose Other band to enter any carrier. Add to every site gives each existing site a sector on that network, copying its bearings and heights. A new site can carry sectors for several networks at once. Phone or CPE chooses the receiver: a handheld phone, or a Baicells outdoor CPE that gives each network it supports its antenna gain and transmit power.</p><h3>People covered</h3><p>Results count the people with service on each network, by best technology and by sector, from the UK censuses of 2021 and 2022, the 2020 US census and the 2021 Canadian census. Counts show where people live. Areas outside these countries show no count.</p><h3>Local data</h3><p>Reference map (offline) opens by default with a world overview and UK road map. Choose Street detail (online) to request street tiles from OpenFreeMap. Projects, site notes, imported terrain and measurements are stored on this device. The folder and disk toolbar commands open and save portable project files. The local study models each technology’s downlink signal level and phone uplink with the documented propagation options.</p><p><a href="geo-sources.txt" target="_blank" rel="noopener">Map, terrain and census sources</a></p><p><a href="third-party-notices.txt" target="_blank" rel="noopener">Open source licences</a></p></div>',null);
  }
  function saveFile(){if(desk.flush())download(baseName()+'.rfplan.json',JSON.stringify({...project,format:Projects.format},null,2),'application/json');}
  function openDesktopProject(p){
    if(!desk.flush())return false;
    Projects.validate(p);
    if($('dialog').open)$('dialog').close();
    changeCurrent(p);
    return true;
  }
  globalThis.HyperionRFDesktop=Object.freeze({openProject:openDesktopProject,newProject:()=>{
    if(!desk.flush())return false;
    if($('dialog').open)$('dialog').close();
    changeCurrent(Projects.create('Untitled RF study'));return true;
  }});
  $('emptyFind').onclick=()=>{
    const input=$('coordinateSearch');
    input.focus();input.select();
  };
  $('emptyExample').onclick=()=>{if(desk.flush())changeCurrent(Projects.demo());};
  $('emptyOpenFile').onclick=openFile;
  $('emptyAddSite').onclick=()=>beginPlacement();
  function openFile(){if(desk.flush())loadFile('.json,application/json',text=>{changeCurrent(JSON.parse(text));toast('Project imported.');});}
  document.addEventListener('dragover',event=>{if(event.dataTransfer.types.includes('Files'))event.preventDefault();});
  document.addEventListener('drop',async event=>{
    if(!event.dataTransfer.files.length)return;
    event.preventDefault();
    const file=event.dataTransfer.files[0];
    if(event.dataTransfer.files.length!==1||!file.name.toLowerCase().endsWith('.json')){toast('Drop one RF project JSON file.');return;}
    if(!desk.flush())return;
    try{
      if(file.size>36*1024*1024)throw Error('This project exceeds the 36 MiB import limit.');
      const next=JSON.parse(await file.text());Projects.validate(next);
      if($('dialog').open)$('dialog').close();changeCurrent(next);toast('Project imported.');
    }catch(error){toast(error.message);}
  });
  const mapFileName=()=>baseName()+(project.calculationView?'-map-detail':'');
  async function exportPng(){
    if(!desk.flush())return;
    desk.currentOnMap();await new Promise(resolve=>requestAnimationFrame(()=>{map.refresh();requestAnimationFrame(resolve);}));
    download(mapFileName()+'-'+mode+'.png',await map.exportPng(),'image/png');
  }
  const coverageOptions=()=>({servedOnly:true,indoorOnly:mode==='technology-indoor'});
  const hasCoverage=()=>mode==='technology-indoor'?grid?.indoorCount:grid?.coveredCount;
  const exportCsv=()=>download(mapFileName()+'-grid.csv',Study.csv(grid,coverageOptions()),'text/csv');
  menu('projectBtn','projectMenu',()=>[
    ['New project…',()=>{if(desk.flush())newProject();}],['Try the Coventry example',()=>{if(desk.flush())changeCurrent(Projects.demo());}],['Open project file…',openFile],['Saved projects…',()=>{if(desk.flush())return library();}],
    ['Save project file',saveFile],['Import measurements…',()=>{if(desk.flush())measurementImport();}],['Terrain data…',()=>{if(desk.flush())terrainSettings();}]
  ]);
  menu('exportBtn','exportMenu',()=>[
    ['Map image (.png)',exportPng],['Coverage grid, all networks (.csv)',exportCsv,!hasCoverage()],
    ['Coverage points, all networks (.geojson)',()=>download(mapFileName()+'-grid.geojson',JSON.stringify(Study.geojson(grid,coverageOptions())),'application/geo+json'),!hasCoverage()],
    ['Measurement comparison (.csv)',downloadComparison,!comparison]
  ]);
  $('guide').onclick=guide;$('saveFile').onclick=saveFile;
  $('exportPng').onclick=()=>exportPng().catch(e=>toast(e.message));$('exportCsv').onclick=()=>{if(hasCoverage())exportCsv();};
  $('addSite').onclick=()=>beginPlacement();$('run').onclick=()=>{if(desk.flush())run(true);};
  $('navMap').onclick=()=>desk.currentOnMap();$('navTree').onclick=()=>desk.pane('tree');
  $('navProperties').onclick=()=>{if(desk.node==='root')desk.select('info');else{desk.shell.classList.remove('properties-hidden');desk.pane('properties');}};
  $('navResults').onclick=()=>{if(desk.select('reports')){showView('results');desk.pane('map');}};
  $('closeResults').onclick=()=>desk.currentOnMap();
  $('closeProperty').onclick=()=>{if(desk.flush()){desk.shell.classList.add('properties-hidden');desk.pane('map');}};
  $('toggleProperty').onclick=()=>{
    if(desk.shell.classList.contains('properties-hidden')){if(desk.node==='root')desk.select('info');else{desk.shell.classList.remove('properties-hidden');desk.pane('properties');}}
    else $('closeProperty').click();
  };
  $('receiverBtn').onclick=()=>{desk.select('point');desk.body.querySelector('[name=lat]')?.focus();};
  const placeFinder=UKPlaces.bind({
    input:$('coordinateSearch'),button:$('locate'),map,sites:()=>desk.locations,
    placement:()=>placement,
    showResult:hit=>{
      if(!project || !desk.flush())return false;
      if(hit.type==='site' && !placement && !desk.select('site',hit.id))return false;
      desk.currentOnMap();map.focusLocation(hit.lat,hit.lon,hit.zoom);
      status(hit.name+', '+(hit.type==='country'?'country overview':formatCoord(hit)));return true;
    },
    confirm:hit=>{
      const groupId=placement?.groupId;cancelPlacement();
      if(groupId)desk.moveTo(groupId,hit.lat,hit.lon);
      else desk.beginSite(hit.lat,hit.lon,hit.type==='coord'?undefined:hit.name);
    },
    inspect:hit=>{cancelPlacement();pickLocation(hit.lat,hit.lon);}
  });
  $('ruler').addEventListener('click',()=>{cancelPlacement();desk.currentOnMap();});
  $('layerMenu').addEventListener('change',()=>{if(desk.node==='layers')desk.renderPanel();});
  document.addEventListener('keydown',e=>{
    if(!project||$('dialog').open||!((e.ctrlKey||e.metaKey)&&!e.altKey))return;
    if(e.key.toLowerCase()==='s'){e.preventDefault();saveFile();}
    if(e.key.toLowerCase()==='o'){e.preventDefault();openFile();}
  });
  // Signal, best server and indoor service views show one network. The technology views combine all networks.
  function setMode(next,networkId=viewNetworkId,persist=true){
    const networks=project?.networks||[];
    mode=Projects.areaStudies.includes(next)?next:'signal';
    if(mode.startsWith('technology')&&networks.length<2)mode='service';
    viewNetworkId=networks.some(n=>n.id===networkId)?networkId:networks[0]?.id??null;
    map.setMode(mode,viewNetworkId);updateViewSelect();
    $('exportCsv').disabled=!hasCoverage();
    if(persist&&project){project={...project,areaStudy:mode,viewNetworkId};save();inspect();}
  }
  // Networks can be added, renamed or removed. Keep the view on one that exists.
  function syncView(){
    const networks=project?.networks||[];
    if(!networks.some(n=>n.id===viewNetworkId)||(mode.startsWith('technology')&&networks.length<2))setMode(mode,viewNetworkId,false);
    else updateViewSelect();
  }
  function updateViewSelect(){
    const select=$('viewSelect');if(!select||!project)return;
    const networks=project.networks||[],option=(value,label)=>'<option value="'+esc(value)+'">'+esc(label)+'</option>';
    let html=networks.length>1?'<optgroup label="All networks">'+option('technology|','Best technology outdoors')+option('technology-indoor|','Best technology indoors')+'</optgroup>':'';
    for(const n of networks){
      const items=option('service|'+n.id,'Indoor and outdoor')+option('signal|'+n.id,RF.rats[n.rat].metric+' signal level')+option('server|'+n.id,'Best server');
      html+=networks.length>1?'<optgroup label="'+esc(n.name)+'">'+items+'</optgroup>':items;
    }
    select.innerHTML=html;
    select.value=mode.startsWith('technology')?mode+'|':mode+'|'+viewNetworkId;
    select.title='Coverage view: '+(select.selectedOptions[0]?.parentElement?.label?select.selectedOptions[0].parentElement.label+', ':'')+(select.selectedOptions[0]?.textContent||'');
  }
  $('viewSelect').onchange=event=>{
    const [next,network]=event.target.value.split('|');
    setMode(next,network||viewNetworkId);
    if(['layers','networks','network'].includes(desk.node)&&!desk.dirty)desk.renderPanel();
  };
  async function start(){
    let current,record;
    try{current=await Projects.current();if(current)record=await Projects.read(current);if(record)Projects.validate(record.project);}
    catch{record=null;toast('The saved study could not be opened. A blank project has been started.');}
    if(record&&!Projects.isLegacyStarter(record))changeCurrent(Projects.reopen(record),record.id);
    else changeCurrent(Projects.create('Untitled RF study'));
    $('loadingAtlas').remove();
    globalThis.webkit?.messageHandlers?.hyperionRFReady?.postMessage('ready');
  }
  start().catch(error=>{
    $('loadingAtlas')?.remove();
    status('Could not open the project');toast(error.message);console.error(error);
  });
})();
