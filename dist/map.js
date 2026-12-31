/* Interactive, offline WGS 84 study map. The local display uses an equirectangular
   projection at the current centre latitude. The RF engine calculates geodesic paths. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const kmPerDegree = 111.195;
  const degree = Math.PI / 180;
  const wrapLongitude = lon => ((lon + 180) % 360 + 360) % 360 - 180;
  // Discrete RF thresholds are ordered from marginal to strong.
  const signalColors = ['#843e3b', '#314eb8', '#0088cb', '#11933d', '#d25b20', '#f39a20', '#ffec23'];
  // Ordinal one-hue ramps, checked for monotone lightness and colour-vision separation:
  // a network's outdoor-only then indoor service, and the best technology from 2G to 5G.
  const serviceColors = ['#6aabf1', '#1757ac'];
  const technologyColors = ['#b2a6ec', '#8c75db', '#6a43c4', '#471f8f'];
  const modes = Object.freeze(['signal', 'server', 'service', 'technology', 'technology-indoor']);
  const generationName = generation => Object.values(globalThis.RF?.rats || {}).find(rat => rat.generation === generation)?.label || generation + 'G';
  const ukExtent = Object.freeze([-8.7,49.80,1.82,60.89]);
  const mapExtent = Object.freeze([-11.5,49.5,2.3,61.2]);
  const worldExtent = Object.freeze([-180,-90,180,90]);
  const minZoom = 0, maxZoom = 19;
  function pixelScale(lat,z) {
    return 156.543033928 * Math.cos(Math.min(85.051129,Math.abs(lat))*degree) / (2**z);
  }
  const serverColors = ['#2c9d91', '#7973c4', '#e7a34b', '#5f9fd1', '#cb719c', '#9cba56', '#738291', '#ce7b61'];
  function serverColor(index) {
    if (index < serverColors.length) return serverColors[index] || '#738291';
    return 'hsl(' + Math.round((index*137.508)%360) + ' 48% 53%)';
  }

  function canvas(w=1,h=1) {
    const result = document.createElement('canvas');
    result.width=w; result.height=h;
    return result;
  }

  function inView(a,b) {
    return a[0]<=b[2] && a[1]<=b[3] && a[2]>=b[0] && a[3]>=b[1];
  }

  function nearestBounds(bounds,view){
    const offset=360*Math.round(((view[0]+view[2])-(bounds[0]+bounds[2]))/720);
    return [bounds[0]+offset,bounds[1],bounds[2]+offset,bounds[3]];
  }

  function encloses(outer,inner){
    return outer[0]<=inner[0] && outer[1]<=inner[1] && outer[2]>=inner[2] && outer[3]>=inner[3];
  }

  function geoText(lat,lon) {
    return Math.abs(lat).toFixed(4)+'° '+(lat<0?'S':'N')+'  '+Math.abs(wrapLongitude(lon)).toFixed(4)+'° '+(wrapLongitude(lon)<0?'W':'E');
  }

  function line(ctx,x0,y0,x1,y1) {
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
  }

  function rounded(ctx,x,y,w,h,r,fill,stroke) {
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r);
    if (fill) {ctx.fillStyle=fill;ctx.fill();}
    if (stroke) {ctx.strokeStyle=stroke;ctx.stroke();}
  }

  function groupByKind(items) {
    const result = {};
    for (const f of items) (result[f.kind] ||= []).push(f);
    return result;
  }

  function shadedRelief(bounds,width,height,elevation=GEO.elevation) {
    const [west,south,east,north]=bounds;
    const dxMetres=(east-west)*kmPerDegree*1000*Math.max(.00001, Math.cos((north+south)*degree/2))/(width-1);
    const dyMetres=(north-south)*kmPerDegree*1000/(height-1);
    const tile=canvas(width,height),context=tile.getContext('2d'),image=context.createImageData(width,height);
    const posts=new Float32Array(width*height);
    // Keep the sampled DEM tiles hot even when the viewport spans the whole planet.
    for(let left=0;left<width;left+=12){
      const right=Math.min(width,left+12);
      for(let y=0;y<height;y++)for(let x=left;x<right;x++){
        const z=elevation(north-(north-south)*y/(height-1),west+(east-west)*x/(width-1));
        posts[y*width+x]=z??NaN;
      }
    }
    for(let y=0;y<height;y++) for(let x=0;x<width;x++){
      const i=y*width+x,z=posts[i];
      if(!Number.isFinite(z))continue;
      const left=posts[y*width+Math.max(0,x-1)],right=posts[y*width+Math.min(width-1,x+1)];
      const up=posts[Math.max(0,y-1)*width+x],down=posts[Math.min(height-1,y+1)*width+x];
      const dx=((Number.isFinite(right)?right:z)-(Number.isFinite(left)?left:z))/(2*dxMetres);
      const dy=((Number.isFinite(down)?down:z)-(Number.isFinite(up)?up:z))/(2*dyMetres);
      const shade=Math.max(-42,Math.min(28,(dx+dy)*120));
      const tint=Math.max(0,Math.min(1,(z-55)/165));
      image.data[4*i]=199+50*tint+shade;
      image.data[4*i+1]=219+3*tint+shade;
      image.data[4*i+2]=182-14*tint+shade;
      image.data[4*i+3]=255;
    }
    context.putImageData(image,0,0);
    return tile;
  }

  function rgbaTable(colors) {
    // Let the browser convert both hexadecimal and generated HSL server colours.
    const c=canvas(colors.length || 1,1).getContext('2d',{willReadFrequently:true});
    colors.forEach((color,i)=>{c.fillStyle=color;c.fillRect(i,0,1,1);});
    return c.getImageData(0,0,c.canvas.width,1).data;
  }

  class StudyMap {
    static colors = signalColors;
    static serverColor = serverColor;
    static serviceColors = serviceColors;
    static technologyColors = technologyColors;
    static modes = modes;
    constructor({onPick,onContext,onSiteSelect,onZoomChange,onRulerResult}) {
      this.onPick=onPick;
      this.onContext=onContext;
      this.onSiteSelect=onSiteSelect;
      this.onZoomChange=onZoomChange;
      this.onRulerResult=onRulerResult;
      this.canvas=$('mapCanvas');
      this.ctx=this.canvas.getContext('2d',{alpha:false});
      this.mapArea=$('maparea');
      this.legend=$('mapLegend');
      this.center={lat:0,lon:0};
      this.kmPerPixel=pixelScale(0,1);
      this.mode='signal';
      this.networkId=null;
      this.shown=null;
      this.layers={base:true,coverage:true,markers:true,measurements:true};
      this.basemap='street';
      try{
        const preferred=localStorage.getItem('hyperion-rf-map-base');
        if(['auto','street','terrain','plain','online'].includes(preferred))this.basemap=preferred;
      }catch{}
      if($('basemapSelect'))$('basemapSelect').value=this.basemap;
      this.ruler=false;
      this.rulerPoints=[];
      this.rulerCursor=null;
      this.selectedSiteId=null;
      this.opacity=Number($('opacity')?.value??57)/100;
      this.lines=groupByKind(GEO.lines);
      this.polygons=groupByKind(GEO.polygons);
      this.reliefTiles=null;
      this.project=null;
      this.grid=null;
      this.receiver=null;
      this.initialFit=false;
      this.pointers=new Map();
      this.baseCache=null;
      this.sceneDirty=true;
      this.navigating=false;
      this.settleTimer=0;
      this.searchPin=null;
      this.streetTiles=new StreetTiles(this);
      this.ukReference=new UKReferenceMap(()=>{if(this.regionalMapVisible())this.invalidateBase();});
      this.localTiles=new Map();
      this.localQueue=[];
      this.localTileBytes=0;
      this.localTileWork=null;
      this.visibleRoads=[];this.roadRedraw=()=>this.invalidateBase();
      $('showOnlineStreets').onclick=()=>this.setBasemap('online');
      this.baseDirty=true;
      this.frame=null;
      this.bindEvents();
      this.syncZoom();
      this.observer=new ResizeObserver(()=>this.refresh());
      this.observer.observe(this.mapArea);
      document.fonts?.ready.then(()=>this.renderSoon());
      this.refresh();
    }

    setProject(project) {
      if (project?.terrainGrid!==this.project?.terrainGrid) {
        this.reliefTiles=null;
        this.baseDirty=true;
      }
      this.project=project;
      if (!this.initialFit && project?.sites?.length) {
        this.initialFit=true;
        this.fit();
      }
      if (this.grid) this.makeRaster();
      this.updateLegend();
      this.renderSoon();
    }

    setGrid(grid) {
      this.grid=grid;
      this.makeRaster();
      this.updateLegend();
      this.renderSoon();
    }

    setReceiver(receiver,bestSiteId=null) {
      this.receiver=receiver;
      this.bestSiteId=bestSiteId;
      this.renderSoon();
    }

    // Signal, best server and indoor service show one network. The technology views combine them all.
    setMode(mode,networkId=this.networkId) {
      this.mode=modes.includes(mode)?mode:'signal';
      this.networkId=networkId??null;
      this.makeRaster(); this.updateLegend(); this.renderSoon();
    }

    combinedView(){return this.mode==='technology' || this.mode==='technology-indoor';}

    // The grid part on display: one network's layer, or the whole grid for a technology view.
    layerView(){
      const g=this.grid;
      if(!g)return null;
      if(this.combinedView() || !g.layers || !globalThis.Study?.layer)return g;
      return Study.layer(g,Study.layerIndex(g,this.networkId));
    }

    shownNetwork(){
      const networks=this.grid?.networks || (this.project && globalThis.RF?.networksOf(this.project)) || [];
      return this.combinedView()?null:(networks.find(n=>n.id===this.networkId) || networks[0] || null);
    }

    // The receiver on a network: the outdoor CPE chosen in Networks where it supports the band, otherwise a phone.
    uplinkDevice(network){
      const id=this.grid?.settings?.receiverId;
      return (network?.receiverGainDbi!==undefined && id && globalThis.Equipment?.receiverOf?.(id)?.name) || 'phone';
    }

    metricName(){
      return globalThis.RF?.rats[this.shownNetwork()?.rat || 'lte']?.metric || 'RSRP';
    }

    viewTitle(){
      if(this.mode==='technology')return 'BEST TECHNOLOGY OUTDOORS';
      if(this.mode==='technology-indoor')return 'BEST TECHNOLOGY INDOORS';
      if(this.mode==='service')return 'INDOOR AND OUTDOOR SERVICE';
      if(this.mode==='server')return 'BEST SERVER';
      return 'PREDICTED '+this.metricName()+' (dBm)';
    }

    // The colour classes of the service and technology views, in legend order.
    classes(){
      if(this.mode==='service')return [[serviceColors[1],'Indoor and outdoor'],[serviceColors[0],'Outdoor only']];
      if(!this.combinedView())return [];
      const generations=[...new Set((this.grid?.networks||[]).map(n=>globalThis.RF?.rats[n.rat||'lte']?.generation))].filter(Boolean).sort((a,b)=>b-a);
      return generations.map(n=>[technologyColors[n-2],generationName(n)]);
    }

    focusLocation(lat,lon,zoom=13) {
      if(!Number.isFinite(lat) || !Number.isFinite(lon))return;
      this.center={lat,lon:wrapLongitude(lon)};
      this.setZoomLevel(zoom);this.showCursorLocation(this.center);
    }

    setSearchPin(point){this.searchPin=point;this.renderSoon();}

    ensureVisible(lat,lon) {
      if(!Number.isFinite(lat) || !Number.isFinite(lon))return;
      const [x,y]=this.xy(lon,lat);
      const inset=Math.min(45,this.w*.15,this.h*.15);
      if(x>=inset && y>=inset && x<=this.w-inset && y<=this.h-inset)return;
      this.stopNavigation();
      this.center={lat,lon:wrapLongitude(lon)};
      this.limitView();this.invalidateBase();
      this.showCursorLocation(this.center);
    }

    get xKmDegree() {return kmPerDegree*Math.cos(Math.min(85.051129,Math.abs(this.center.lat))*degree);}

    xy(lon,lat) {
      return [this.w/2+wrapLongitude(lon-this.center.lon)*this.xKmDegree/this.kmPerPixel,
              this.h/2-(lat-this.center.lat)*kmPerDegree/this.kmPerPixel];
    }

    location(x,y) {
      return {lon:this.center.lon+(x-this.w/2)*this.kmPerPixel/this.xKmDegree,
              lat:this.center.lat-(y-this.h/2)*this.kmPerPixel/kmPerDegree};
    }

    bounds() {
      const nw=this.location(0,0),se=this.location(this.w,this.h);
      return [nw.lon,se.lat,se.lon,nw.lat];
    }

    fit() {
      this.stopNavigation();
      const sites=this.project?.sites || [];
      let fitSites=sites.filter(s=>s.enabled);
      if (!fitSites.length) fitSites=sites;
      if(!fitSites.length && this.project?.receiver){
        const {lat,lon}=this.project.receiver;
        this.focusLocation(lat,lon,12);
        return;
      }
      const [w,s,e,n]=worldExtent;
      let radius=this.project?.settings?.radiusKm;
      // Fit the service grid instead of zooming out to the full macro radius.
      if(fitSites.length && this.project.settings.model==='auto' && globalThis.RF){
        const networks=RF.networksOf(this.project);
        const carriers=fitSites.map(tx=>networks[Math.max(0,RF.networkIndexOf(networks,tx))]);
        if(carriers.every(n=>n?.frequencyMHz>20000))radius=Math.min(radius,5,Math.max(...carriers.map((n,i)=>
          Math.min(RF.cellRangeKm(RF.layerStudy(this.project.settings,n)),fitSites[i].maxRangeKm??Infinity))));
      }
      const bounds=fitSites.length
        ? (this.project.calculationView||Study.bounds(fitSites,radius))
        : {west:w,south:s,east:e,north:n};
      const {west,east,south,north}=bounds;
      this.center={lon:wrapLongitude((west+east)/2),lat:(south+north)/2};
      const width=this.w||800,height=this.h||430;
      this.kmPerPixel=Math.max((east-west)*this.xKmDegree/Math.max(90,width-70),
        (north-south)*kmPerDegree/Math.max(90,height-48));
      this.limitView(); this.invalidateBase();
      this.showCursorLocation(this.center);
    }

    zoomLevel() {
      return Math.max(minZoom,Math.min(maxZoom,Math.round(Math.log2(pixelScale(this.center.lat,0)/this.kmPerPixel))));
    }

    syncZoom() {
      const zoom=this.zoomLevel();
      if(this.lastZoom===zoom)return;
      if($('zoomSelect'))$('zoomSelect').value=String(zoom);
      this.lastZoom=zoom;this.onZoomChange?.(zoom);
    }

    setZoomLevel(level) {
      const z=Number(level);
      if(!Number.isFinite(z))return;
      this.stopNavigation();
      this.kmPerPixel=pixelScale(this.center.lat,Math.min(maxZoom,Math.max(minZoom,Math.round(z))));
      this.invalidateBase();
    }

    setBasemap(value) {
      if(!['auto','street','terrain','plain','online'].includes(value))return;
      this.stopNavigation();
      if(value!==this.basemap)this.streetTiles.end();
      this.basemap=value;
      try{localStorage.setItem('hyperion-rf-map-base',value);}catch{}
      if($('basemapSelect'))$('basemapSelect').value=value;
      this.invalidateBase();
    }

    setLayer(name,enabled) {
      if(!Object.hasOwn(this.layers,name))return;
      this.layers[name]=Boolean(enabled);
      const box=$('layerMenu')?.querySelector('[data-layer="'+name+'"]');
      if(box)box.checked=this.layers[name];
      this.updateLegend();
      if(name==='base')this.invalidateBase();else this.renderSoon();
    }

    setOpacity(value) {
      if(!Number.isFinite(value))return;
      this.opacity=Math.max(0,Math.min(1,value));
      if($('opacity'))$('opacity').value=String(Math.round(this.opacity*100));
      this.renderSoon();
    }

    setSelectedSite(id) {this.selectedSiteId=id??null;this.renderSoon();}

    setRuler(enabled) {
      this.ruler=Boolean(enabled);
      this.rulerPoints=[];this.rulerCursor=null;
      $('ruler')?.setAttribute('aria-pressed',String(this.ruler));
      this.onRulerResult?.(this.ruler?'Click the first point to measure distance':'');
      this.renderSoon();
    }

    rulerReading(first,second) {
      const path=RF.geometry(first.lat,first.lon,second.lat,second.lon);
      const length=path.distanceKm<1?Math.round(path.distanceKm*1000)+' m':path.distanceKm.toFixed(2)+' km';
      return length+', '+path.bearingDeg.toFixed(1)+'° true';
    }

    limitView(){
      this.center.lat=Math.max(-90,Math.min(90,this.center.lat));
      this.center.lon=wrapLongitude(this.center.lon);
      this.kmPerPixel=Math.max(pixelScale(this.center.lat,maxZoom),Math.min(pixelScale(this.center.lat,minZoom),this.kmPerPixel));
    }

    showCursorLocation(loc) {
      const valid=loc.lat>=-90&&loc.lat<=90;
      const coordinates=$('mapCoords'),label=valid?geoText(loc.lat,loc.lon):'N/A';
      if(coordinates.textContent!==label)coordinates.textContent=label;
      const el=$('mapElevation');
      if(el){
        const lon=wrapLongitude(loc.lon);
        const grid=this.project?.terrainGrid;
        const z=valid?(grid?TerrainGrid.elevation(grid,loc.lat,lon) ??
          (grid.source==='mapterhorn'?GEO.elevation(loc.lat,lon):null):GEO.elevation(loc.lat,lon)):null;
        const elevation=Number.isFinite(z)?z.toFixed(1)+' m':'N/A';
        if(el.textContent!==elevation)el.textContent=elevation;
      }
      this.updateCellReading(loc);
    }

    updateCellReading(loc){
      const g=this.grid,s=this.shown||g,el=this.cellReading;
      if(!g || !el)return;
      let label=g.cellSizeM+' m calculation grid';
      if(loc){
        const offset=((loc.lon-g.west)%360+360)%360;
        const col=Math.floor(offset/g.stepLon),row=Math.floor((loc.lat-g.south)/g.stepLat);
        const i=row*g.width+col,n=g.gridCount,layerCount=g.layerCount||1;
        const inside=col>=0 && col<g.width && row>=0 && row<g.height;
        if(inside && this.combinedView()){
          const indoor=this.mode==='technology-indoor',code=(indoor?g.indoorTechnologyMask:g.technologyMask)?.[i]||0;
          let eligible=false,valid=false;const services=[];
          for(let k=0;k<layerCount;k++){
            const at=k*n+i,network=g.networks?.[k],short=globalThis.RF?.rats[network?.rat||'lte']?.short||'';
            if(g.eligibleMask?.[at])eligible=true;
            if(g.owners[at]>=0)valid=true;
            const name=layerCount>1&&g.networks.filter(m=>m.rat===network.rat).length>1?network.name:short;
            if(g.indoorMask?.[at])services.push(name+' indoor');
            else if(!indoor && g.coverageMask[at])services.push(name+' outdoor');
          }
          if(!eligible)label='Outside calculation area';
          else if(!valid)label='No path prediction';
          else if(code<2)label=indoor?'No indoor service':'No service';
          else label=generationName(code)+(indoor?' indoors':' outdoors')+(services.length?' ('+services.join(', ')+')':'');
        }else if(!inside || (s.eligibleMask && !s.eligibleMask[i])){
          label='Outside calculation area';
        }else if(!Number.isFinite(s.values[i]) || s.owners[i]<0)label='No path prediction';
        else if(!s.coverageMask?.[i])label='No service';
        else{
          const state=s.indoorMask?.[i]?'indoor and outdoor':s.indoorMask?'outdoor only':'';
          label=s.values[i].toFixed(1)+' dBm '+this.metricName()+(state?', '+state:'')+(s.partialMask?.[i]?', incomplete comparison':'');
        }
      }
      if(el.textContent!==label)el.textContent=label;
    }

    zoomAt(factor,x=this.w/2,y=this.h/2,fromX=x,fromY=y) {
      const anchor=this.location(fromX,fromY);
      this.kmPerPixel*=factor;this.limitView();
      this.center.lat=anchor.lat+(y-this.h/2)*this.kmPerPixel/kmPerDegree;
      this.limitView();
      this.center.lon=anchor.lon-(x-this.w/2)*this.kmPerPixel/this.xKmDegree;
      this.limitView();this.moveCamera();
    }

    pan(dx,dy){
      this.center.lon-=dx*this.kmPerPixel/this.xKmDegree;
      this.center.lat+=dy*this.kmPerPixel/kmPerDegree;
      this.limitView();this.moveCamera();
    }

    moveCamera(){
      this.navigating=true;
      this.syncZoom();
      this.renderSoon(false);
      clearTimeout(this.settleTimer);
      this.settleTimer=setTimeout(()=>this.finishNavigation(),150);
    }

    stopNavigation(){
      if(this.navigating && !this.sceneCoversView())this.sceneDirty=true;
      if(this.glideFrame){cancelAnimationFrame(this.glideFrame);this.glideFrame=0;}
      clearTimeout(this.settleTimer);
      clearTimeout(this.refineTimer);this.refineTimer=0;
      this.navigating=false;this.motionDetail=false;
    }

    finishNavigation(){
      if(!this.navigating)return;
      this.stopNavigation();
      this.renderSoon(false);
    }

    startTouchGlide(samples,released){
      if(!samples || samples.length<2 || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return false;
      const first=samples[0],last=samples[samples.length-1],elapsed=released-first.time;
      if(released-last.time>60 || elapsed<12 || elapsed>160)return false;
      let vx=(last.x-first.x)/elapsed,vy=(last.y-first.y)/elapsed;
      const speed=Math.hypot(vx,vy);
      if(speed<.22)return false;
      const cap=Math.min(1,2.7/speed);
      vx*=cap;vy*=cap;
      const decayMs=155;
      let previous=performance.now();
      const advance=now=>{
        const dt=Math.max(0,now-previous);
        if(dt>100){this.finishNavigation();return;}
        previous=now;
        const decay=Math.exp(-dt/decayMs),step=decayMs*(1-decay);
        this.pan(vx*step,vy*step);
        vx*=decay;vy*=decay;
        if(Math.hypot(vx,vy)<.065){this.finishNavigation();return;}
        this.glideFrame=requestAnimationFrame(advance);
      };
      this.glideFrame=requestAnimationFrame(advance);
      return true;
    }

    localPoint(event) {
      const rect=this.canvas.getBoundingClientRect();
      return {x:event.clientX-rect.left,y:event.clientY-rect.top};
    }

    bindEvents() {
      const el=this.canvas;
      document.addEventListener('pointerdown',e=>{
        if(e.target!==el && this.glideFrame)this.finishNavigation();
      },true);
      if($('zoomIn'))$('zoomIn').onclick=()=>this.setZoomLevel(this.zoomLevel()+1);
      if($('zoomOut'))$('zoomOut').onclick=()=>this.setZoomLevel(this.zoomLevel()-1);
      if($('fitMap'))$('fitMap').onclick=()=>this.fit();
      if($('zoomSelect'))$('zoomSelect').onchange=e=>this.setZoomLevel(e.target.value);
      if($('basemapSelect'))$('basemapSelect').onchange=e=>this.setBasemap(e.target.value);
      if($('ruler'))$('ruler').onclick=()=>this.setRuler(!this.ruler);
      const layerBtn=$('layerBtn'),menu=$('layerMenu');
      if(layerBtn && menu){
        const closeLayers=()=>{menu.hidden=true;layerBtn.setAttribute('aria-expanded','false');};
        layerBtn.onclick=()=>{
          menu.hidden=!menu.hidden;
          layerBtn.setAttribute('aria-expanded',String(!menu.hidden));
        };
        document.addEventListener('pointerdown',e=>{
          if (!menu.hidden && !menu.contains(e.target) && !layerBtn.contains(e.target)) closeLayers();
        });
        document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeLayers();layerBtn.focus();}});
        menu.querySelectorAll('[data-layer]').forEach(input=>input.addEventListener('change',()=>this.setLayer(input.dataset.layer,input.checked)));
      }
      if($('opacity'))$('opacity').oninput=e=>this.setOpacity(Number(e.target.value)/100);
      el.addEventListener('contextmenu',e=>{
        if(this.ruler){e.preventDefault();this.setRuler(false);return;}
        if(!this.onContext)return;
        e.preventDefault();
        const keyboard=e.clientX===0 && e.clientY===0;
        const p=keyboard?{x:this.w/2,y:this.h/2}:this.localPoint(e),loc=this.location(p.x,p.y);
        if(loc.lat< -90||loc.lat>90)return;
        const rect=this.canvas.getBoundingClientRect();
        this.onContext(loc.lat,wrapLongitude(loc.lon),{x:rect.left+p.x,y:rect.top+p.y},this.siteAt(p)?.id??null);
      });
      el.addEventListener('wheel',e=>{
        e.preventDefault();
        if(this.glideFrame)this.finishNavigation();
        const {x,y}=this.localPoint(e);
        const amount=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?this.h:1);
        this.zoomAt(Math.exp(Math.max(-.5,Math.min(.5,amount*.0015))),x,y);
      },{passive:false});
      el.addEventListener('pointerdown',e=>{
        if(e.button!==0) return;
        const stoppedGlide=Boolean(this.glideFrame);
        if(stoppedGlide)this.finishNavigation();
        el.focus({preventScroll:true});
        const p=this.localPoint(e);
        this.pointers.set(e.pointerId,p);
        el.setPointerCapture(e.pointerId);
        if(this.pointers.size===1){
          const samples=e.pointerType==='touch'?[{...p,time:e.timeStamp}]:null;
          this.drag={start:p,last:p,moved:false,stoppedGlide,samples};
        }else if(this.drag){this.drag.moved=true;this.drag.samples=null;}
        this.pinch=this.currentPinch();
      });
      el.addEventListener('pointermove',e=>{
        const p=this.localPoint(e);
        this.cursorPoint=p;
        if(!this.cursorFrame)this.cursorFrame=requestAnimationFrame(()=>{
          this.cursorFrame=0;
          if(this.cursorPoint)this.showCursorLocation(this.location(this.cursorPoint.x,this.cursorPoint.y));
        });
        if(this.ruler && this.rulerPoints.length===1 && !this.pointers.size){
          this.rulerCursor=this.location(p.x,p.y);this.renderSoon(false);
        }
        if (!this.pointers.has(e.pointerId)) return;
        this.pointers.set(e.pointerId,p);
        if(this.pointers.size>=2){
          const pinch=this.currentPinch(),prev=this.pinch;
          if(prev?.distance>1 && pinch?.distance>1)
            this.zoomAt(prev.distance/pinch.distance,pinch.x,pinch.y,prev.x,prev.y);
          this.pinch=pinch;
        } else if(this.drag){
          if(this.drag.samples){
            const samples=this.drag.samples;
            while(samples.length && samples[0].time<e.timeStamp-100)samples.shift();
            samples.push({...p,time:e.timeStamp});
          }
          if(!this.drag.moved && Math.hypot(p.x-this.drag.start.x,p.y-this.drag.start.y)>4){
            this.drag.moved=true;this.drag.last=this.drag.start;
          }
          if(this.drag.moved){el.style.cursor='grabbing';this.pan(p.x-this.drag.last.x,p.y-this.drag.last.y);}
          this.drag.last=p;
        }
      });
      el.addEventListener('pointerleave',()=>{this.cursorPoint=null;this.updateCellReading(null);});
      const release=(e,cancelled)=>{
        if(!this.pointers.has(e.pointerId)) return;
        const pick=this.pointers.size===1 && !cancelled && this.drag && !this.drag.moved && !this.drag.stoppedGlide;
        this.pointers.delete(e.pointerId);
        this.pinch=this.currentPinch();
        if(this.pointers.size){
          const p=[...this.pointers.values()][0];this.drag={start:p,last:p,moved:true};
        }else{
          const glide=!cancelled && this.drag?.moved && this.startTouchGlide(this.drag.samples,e.timeStamp);
          this.drag=null;
          if(!glide)this.finishNavigation();
        }
        if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
        el.style.cursor='';
        if(pick){const p=this.localPoint(e);this.pick(this.location(p.x,p.y),p);}
      };
      el.addEventListener('pointerup',e=>release(e,false));
      el.addEventListener('pointercancel',e=>release(e,true));
      el.addEventListener('keydown',e=>{
        if(this.glideFrame)this.finishNavigation();
        const keys={ArrowLeft:[65,0],ArrowRight:[-65,0],ArrowUp:[0,65],ArrowDown:[0,-65]};
        if(e.key==='Escape' && this.ruler){this.setRuler(false);e.preventDefault();return;}
        if(keys[e.key]){e.preventDefault();this.pan(...keys[e.key]);}
        else if(['+','=','-','Home','Enter',' '].includes(e.key)){
          e.preventDefault();
          if(e.key==='Home') this.fit();
          else if(e.key==='Enter' || e.key===' ') this.pick(this.center);
          else this.setZoomLevel(this.zoomLevel()+(e.key==='-'?-1:1));
        }
        this.showCursorLocation(this.center);
      });
    }

    siteAt(point) {
      if(!this.layers.markers || !point)return null;
      let best=8,hit=null,sectorHit=null,bestAzimuthError=Infinity;
      for(const site of this.project?.sites || []){
        const [x,y]=this.xy(site.lon,site.lat);
        const distance=Math.hypot(point.x-x,point.y-y);
        if(distance<best || (distance===best && site.id===this.selectedSiteId)){
          hit=site;best=distance;
        }
        if(site.enabled && site.beamwidth<360 && distance<=18){
          const bearing=Math.atan2(point.x-x,y-point.y)/degree;
          const error=Math.abs(wrapLongitude(bearing-site.azimuth));
          if(error<=site.beamwidth/2 && error<bestAzimuthError){sectorHit=site;bestAzimuthError=error;}
        }
      }
      return hit??sectorHit;
    }

    pick(loc,screenPoint=null) {
      if(loc.lat< -90 || loc.lat>90)return;
      loc={lat:loc.lat,lon:wrapLongitude(loc.lon)};
      const placing=$('cancelPlacement') && !$('cancelPlacement').hidden;
      if(placing){this.onPick?.(loc.lat,loc.lon);return;}
      if(this.ruler){
        if(this.rulerPoints.length!==1){
          this.rulerPoints=[loc];this.onRulerResult?.('Click the second point to finish measuring');
        }else{
          this.rulerPoints.push(loc);
          this.onRulerResult?.('Distance '+this.rulerReading(...this.rulerPoints));
        }
        this.rulerCursor=null;this.renderSoon();return;
      }
      const selected=this.siteAt(screenPoint);
      if(selected && this.onSiteSelect){
        const [x,y]=this.xy(selected.lon,selected.lat);
        this.onSiteSelect(selected.id,Math.hypot(screenPoint.x-x,screenPoint.y-y)>=8?'sector':'site');return;
      }
      if(screenPoint && this.layers.measurements){
        let bestDistance=9,nearest=null;
        for(const row of this.measurements || []){
          const [x,y]=this.xy(row.lon,row.lat);
          const distance=Math.hypot(screenPoint.x-x,screenPoint.y-y);
          if(distance<bestDistance){bestDistance=distance;nearest=row;}
        }
        if(nearest){this.onPick?.(nearest.lat,nearest.lon,nearest);return;}
      }
      this.onPick?.(loc.lat,loc.lon);
    }

    currentPinch(){
      if(this.pointers.size!==2)return null;
      const [p,q]=this.pointers.values();
      return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,distance:Math.hypot(p.x-q.x,p.y-q.y)};
    }

    refresh() {
      const rect=this.mapArea.getBoundingClientRect();
      if(rect.width<1 || rect.height<1) return;
      const w=Math.round(rect.width),h=Math.round(rect.height),ratio=Math.min(window.devicePixelRatio || 1,2);
      if(w!==this.w || h!==this.h || ratio!==this.dpr) {
        const firstSize=!this.w;
        this.stopNavigation();
        this.w=w;this.h=h;this.dpr=ratio;
        this.canvas.width=Math.round(w*ratio);this.canvas.height=Math.round(h*ratio);
        this.baseDirty=true;
        if(firstSize)this.fit();
      }
      this.renderSoon();
    }

    invalidateBase(){this.baseDirty=true;this.syncZoom();this.renderSoon();}
    renderSoon(sceneChanged=true){
      if(sceneChanged)this.sceneDirty=true;
      if(this.frame!==null) return;
      this.frame=requestAnimationFrame(()=>{this.frame=null;this.draw();});
    }

    makeRaster(){
      this.raster=null;
      const g=this.grid,p=this.project;
      this.shown=g?this.layerView():null;
      if(!g || !p || !g.width || !g.height) return;
      const s=this.shown,combined=this.combinedView();
      const bmp=canvas(g.width,g.height),ctx=bmp.getContext('2d');
      const image=ctx.createImageData(g.width,g.height);
      const colors=rgbaTable(this.mode==='server'?(g.sites||p.sites).map((_,i)=>serverColor(i)):
        this.mode==='service'?serviceColors:combined?technologyColors:signalColors);
      const threshold=s.thresholdDbm??(g.settings||p.settings).thresholdDbm;
      const technology=combined?(this.mode==='technology'?g.technologyMask:g.indoorTechnologyMask):null;
      for(let row=0;row<g.height;row++){
        for(let col=0;col<g.width;col++){
          const src=row*g.width+col;
          const dst=((g.height-1-row)*g.width+col)*4;
          if(combined){
            // Only codes 2 to 5 represent service in the selected environment.
            const code=technology?.[src]||0;
            if(code>=2)image.data.set(colors.subarray((code-2)*4,(code-1)*4),dst);
            continue;
          }
          // The service mask includes the receiver uplink and cell range.
          // Signal strength alone never qualifies a cell for the overlay.
          const v=s.values[src],who=s.owners[src];
          if(!s.coverageMask?.[src] || !Number.isFinite(v) || who<0)continue;
          const level=this.mode==='server'?who:this.mode==='service'?(s.indoorMask?.[src]?1:0):
            Math.max(0,Math.min(signalColors.length-1,Math.floor((v-threshold)/5)));
          image.data.set(colors.subarray(level*4,level*4+4),dst);
        }
      }
      ctx.putImageData(image,0,0);this.raster=bmp;
    }

    missingWarning(){
      const layer=this.shown||this.grid;
      if(!(layer?.eligibleCount>layer?.validCount))return '';
      return this.grid?.mmWave?'Unmodelled cells are clear. UMa starts at 10 m.':'Some cells have no path prediction.';
    }

    modelName(){
      const model=(this.grid?.settings||this.project.settings).model;
      if(model==='auto'){
        const shown=this.shownNetwork();
        if(shown?.frequencyMHz>20000 || this.grid?.mmWave)return '3GPP UMa NLOS, 10 m to 5 km'+
          (this.grid.settings.fadeMarginDb?', '+this.grid.settings.fadeMarginDb+' dB margin':'');
        if(!shown && this.grid?.networks?.some(n=>n.frequencyMHz>20000))return 'Automatic, UMa NLOS above 20 GHz';
      }
      const label=globalThis.Projects?.names?.[model]||model;
      const settings=this.grid?.settings||this.project.settings,margin=settings.fadeMarginDb;
      return (['auto','terrain','itm','p1812'].includes(model)?label+', terrain profile':label)+(margin?', '+margin+' dB fade margin':'');
    }

    // The carrier or carriers behind the coverage on display.
    carrierText(){
      const networks=this.grid?.networks || (this.project && globalThis.RF?.networksOf(this.project)) || [];
      const carrier=n=>{
        const band=n.band && globalThis.RF?.bandById(n.band);
        return (band?band.id+' ':'')+n.frequencyMHz+' MHz'+(n.duplexMode?' '+n.duplexMode.toUpperCase():'');
      };
      const shown=this.shownNetwork();
      if(shown)return shown.name+', '+carrier(shown);
      return networks.map(n=>(globalThis.RF?.rats[n.rat||'lte']?.short||'')+' '+carrier(n)).join(' / ');
    }

    // Each network's phone, cell range and building loss assumptions.
    serviceText(){
      const g=this.grid,RF=globalThis.RF;
      if(!g || !RF)return '';
      const shown=this.shownNetwork(),index=shown?Math.max(0,(g.networks||[]).indexOf(shown)):0;
      const stats=g.layers?.[index];
      if(!stats || this.combinedView()){
        const loss=(g.layers||[]).map(l=>l.indoorLossDb).filter(Number.isFinite);
        return loss.length?'Indoors '+(Math.min(...loss).toFixed(0)===Math.max(...loss).toFixed(0)?Math.min(...loss).toFixed(0):Math.min(...loss).toFixed(0)+' to '+Math.max(...loss).toFixed(0))+' dB building entry loss. Every cell includes the '+(g.settings?.receiverId?'':'phone ')+'uplink.':'';
      }
      const study=RF.layerStudy(g.settings,shown);
      const [low,high]=stats.sectorRangeKm||[stats.cellRangeKm,stats.cellRangeKm];
      const range=!Number.isFinite(low)?'':', '+(high>low?low.toFixed(1)+(Number.isFinite(high)?' to '+high.toFixed(1)+' km':' km or more'):low.toFixed(1)+' km')+' cell range';
      return (study.uePowerDbm??RF.ratDefaults[study.rat||'lte'].uePowerDbm)+' dBm '+this.uplinkDevice(shown)+' uplink'+range+', '+stats.indoorLossDb.toFixed(1)+' dB building entry loss';
    }

    calculationLimit(){
      return this.grid?.boundaryCoveredCount?'Coverage reaches the '+this.grid.settings.radiusKm+' km study limit.':'';
    }

    servingSectors(){
      const network=this.shownNetwork(),grid=this.grid;
      return (this.project?.sites || []).map((site,index)=>({site,index})).filter(({site,index})=>
        site.enabled && grid?.covered?.[index]>0 && (!network || (site.networkId??grid.networks?.[0]?.id)===network.id));
    }

    updateLegend(){
      this.legend.replaceChildren();
      this.cellReading=null;
      const hasPrediction=Boolean(this.grid && this.project && this.layers.coverage);
      const hasField=Boolean(this.layers.measurements && this.measurements?.length);
      this.legend.hidden=!hasPrediction && !hasField;
      if(this.legend.hidden)return;
      if(hasPrediction){
      const title=document.createElement('div');title.className='legendtitle';
      title.textContent=this.viewTitle();
      this.legend.append(title);
      const carrier=document.createElement('div');carrier.className='legendcarrier';carrier.textContent=this.carrierText();
      this.legend.append(carrier);
      const shown=this.shown||this.grid;
      if(this.mode==='service' || this.combinedView()){
        const key=document.createElement('div');key.className='classlegend';
        for(const [color,label] of this.classes()){
          const item=document.createElement('span'),swatch=document.createElement('i');
          swatch.style.background=color;item.append(swatch,document.createTextNode(label));key.append(item);
        }
        this.legend.append(key);
      }else if(this.mode==='signal'){
        const ramp=document.createElement('div');ramp.className='ramp';
        const threshold=shown.thresholdDbm??(this.grid.settings||this.project.settings).thresholdDbm;
        signalColors.forEach((color,i)=>{
          const step=document.createElement('span');step.style.background=color;
          step.title=String(threshold+i*5)+' dBm and above';ramp.append(step);
        });
        const ticks=document.createElement('div');ticks.className='legendends';
        for (const text of [threshold,threshold+15,'≥'+(threshold+30)]) {
          const tick=document.createElement('span');tick.textContent=text;ticks.append(tick);
        }
        this.legend.append(ramp,ticks);
      }else{
        const servers=document.createElement('div');servers.className='serverlegend';
        const active=this.servingSectors();
        for(const {site:s,index:i} of active.slice(0,8)){
          const item=document.createElement('span'),dot=document.createElement('i');
          dot.style.background=serverColor(i);item.append(dot,document.createTextNode(String(i+1).padStart(2,'0')));item.title=s.sectorLabel?(s.siteLabel||s.name)+' / '+s.sectorLabel:s.name;servers.append(item);
        }
        if(active.length>8) servers.append(document.createTextNode('+'+(active.length-8)));
        this.legend.append(servers);
      }
      const model=document.createElement('div');model.textContent=this.modelName()+(this.grid.scope==='view'?', selected map area':'');
      const service=document.createElement('div');service.textContent=this.serviceText();
      this.legend.append(model,service);
      this.cellReading=document.createElement('div');
      this.legend.append(this.cellReading);this.updateCellReading(null);
      for(const warning of [this.missingWarning(),this.calculationLimit()]){
        if(warning){const note=document.createElement('div');note.textContent=warning;this.legend.append(note);}
      }
      }
      if(hasField){
        const title=document.createElement('div');title.className='legendtitle';title.style.marginTop=hasPrediction?'5px':'0';
        title.textContent='PREDICTED MINUS OBSERVED (dB)';
        const key=document.createElement('div');key.className='serverlegend';
        for(const [label,error] of [['< −3',-4],['±3',0],['> +3',4],['No link',null]]){
          const item=document.createElement('span'),dot=document.createElement('i');
          dot.style.cssText='border-radius:50%;background:#fff;border:2px solid '+this.errorColor(error);
          item.append(dot,document.createTextNode(label));key.append(item);
        }
        this.legend.append(title,key);
      }
    }

    scaleFactors(){
      const sx=this.xKmDegree/this.kmPerPixel,sy=kmPerDegree/this.kmPerPixel;
      return {sx,sy,ox:this.w/2-this.center.lon*sx,oy:this.h/2+this.center.lat*sy};
    }

    paths(ctx,features,clip,t,polygon=false) {
      ctx.beginPath();
      const subpath=points=>{
        ctx.moveTo(t.ox+points[0][0]*t.sx,t.oy-points[0][1]*t.sy);
        for(let i=1;i<points.length;i++) ctx.lineTo(t.ox+points[i][0]*t.sx,t.oy-points[i][1]*t.sy);
        if(polygon)ctx.closePath();
      };
      for (const f of features || []){
        if(!inView(f.bbox,clip))continue;
        subpath(f.points);
        for(const ring of f.holes || [])subpath(ring);
      }
    }

    localMapVisible(view=this.bounds()){
      view=this.viewportBounds||view;
      const [west,south,east,north]=GEO.bounds;
      return this.zoomLevel()>=11 && view[0]>=west && view[1]>=south && view[2]<=east && view[3]<=north;
    }
    regionalMapVisible(view=this.bounds()){
      return this.layers.base && ['auto','street','online'].includes(this.basemap) && this.zoomLevel()>=8 &&
        !this.localMapVisible(view) && this.ukReference.supports(view);
    }
    roadTiles(view){
      if(!globalThis.UKRoadData || !this.layers.base || !['auto','street','online'].includes(this.basemap) ||
          this.zoomLevel()<11 || this.localMapVisible(view)){
        globalThis.UKRoadData?.clearView();return [];
      }
      return UKRoadData.readyFor(view,this.roadRedraw,{
        zoom:this.zoomLevel(),dpr:this.dpr,width:360/2048*this.xKmDegree/this.kmPerPixel
      });
    }
    paintRoadTiles(c,tiles,t){
      const labels=[],zoom=this.zoomLevel(),align=v=>Math.round(v*this.dpr)/this.dpr;
      for(const tile of tiles){
        const x=t.ox+tile.left*t.sx,y=t.oy-tile.top*t.sy,w=tile.width*t.sx,h=tile.height*t.sy;
        for(const part of tile.parts){
          const x0=align(x+w*part.c/tile.split),x1=align(x+w*(part.c+1)/tile.split);
          const y0=align(y+h*part.r/tile.split),y1=align(y+h*(part.r+1)/tile.split);
          c.drawImage(part.image,x0,y0,x1-x0,y1-y0);
        }
        UKRoadData.appendLabels(tile,labels,x,y,w,h,this.w,this.h,zoom);
      }
      StreetTiles.paintNames(c,labels,zoom);
    }
    makeBase(){
      const bw=Math.round(this.w*this.dpr),bh=Math.round(this.h*this.dpr);
      const bmp=this.baseCache?.width===bw && this.baseCache.height===bh?this.baseCache:canvas(bw,bh);
      const c=bmp.getContext('2d',{alpha:false});
      c.setTransform(this.dpr,0,0,this.dpr,0,0);
      c.fillStyle='#f7f8f8';c.fillRect(0,0,this.w,this.h);
      const view=this.bounds(),t=this.scaleFactors();
      const plain=!this.layers.base || this.basemap==='plain';
      const terrain=!plain && this.basemap==='terrain';
      const streets=!plain && ['auto','street','online'].includes(this.basemap);
      const zoom=this.zoomLevel(),explicitOnline=this.basemap==='online';
      const useStreetTiles=streets && (explicitOnline || zoom>=12 || !inView(view,ukExtent));
      const opaque=useStreetTiles && this.streetTiles.covers?.(view,zoom);
      const custom=terrain?this.project?.terrainGrid:null;
      const bounds=custom?[custom.west,custom.south,custom.west+custom.ncols*custom.step,custom.south+custom.nrows*custom.step]:terrain?GEO.terrainBounds:GEO.bounds;
      if(plain)this.paintGraticule(c,view,t);
      if(!opaque && !plain){
        if(!encloses(mapExtent,view))this.paintWorldReference(c,view,t,terrain);
        if(inView(view,mapExtent))this.paintNationalBase(c,view,t,terrain);
      }
      if(terrain && (custom || this.kmPerPixel<.21) && inView(view,nearestBounds(bounds,view))){
        if(!this.reliefTiles){
          const detail=GEO.lidarTerrain||GEO.terrain;
          this.reliefTiles=custom?[{bounds,image:shadedRelief(bounds,Math.max(2,Math.min(1024,custom.ncols)),Math.max(2,Math.min(1024,custom.nrows)),
            (lat,lon)=>TerrainGrid.elevation(custom,lat,lon))}]:[
            {bounds:GEO.terrainBounds,image:shadedRelief(GEO.terrainBounds,GEO.regionalTerrain.width,GEO.regionalTerrain.height)},
            {bounds:detail.bounds||GEO.bounds,image:shadedRelief(detail.bounds||GEO.bounds,detail.width,detail.height)}
          ];
        }
        for(const tile of this.reliefTiles){
          const frame=nearestBounds(tile.bounds,view);
          if(!inView(view,frame))continue;
          const [west,south,east,north]=frame;
          c.drawImage(tile.image,t.ox+west*t.sx,t.oy-north*t.sy,(east-west)*t.sx,(north-south)*t.sy);
        }
      }
      if(opaque)globalThis.UKRoadData?.clearView?.();
      this.visibleRoads=opaque?[]:this.roadTiles(view);
      if(!opaque && this.regionalMapVisible(view))this.ukReference.paint(c,view,t,this.kmPerPixel,Boolean(globalThis.UKRoadData?.visibleComplete));
      if(this.visibleRoads.length)this.paintRoadTiles(c,this.visibleRoads,t);
      this.localQueue=[];
      if(!opaque && !plain && this.localMapVisible(view)){
        if(streets)this.paintLocalTiles(c,view,t);
        else this.paintLocalVectors(c,view,t,this.kmPerPixel,false,terrain,custom);
      }
      if(useStreetTiles)this.streetTiles.paint(c,view,t,this.basemap!=='street');
      else this.streetTiles.end();
      $('showOnlineStreets').hidden=!(this.layers.base && this.basemap==='street' && zoom>=14 && !this.localMapVisible(view) &&
        !this.streetTiles.drawn && navigator.onLine!==false);
      this.baseCache=bmp;this.baseDirty=false;
    }

    paintLocalVectors(c,view,t,m,streets,terrain=false,custom=null){
      if(streets){
        const [west,south,east,north]=GEO.bounds;
        c.fillStyle='#efeed8';c.fillRect(t.ox+west*t.sx,t.oy-north*t.sy,(east-west)*t.sx,(north-south)*t.sy);
      }
      const area=(kind,color)=>{
        c.fillStyle=color;
        for(const feature of this.polygons[kind]||[]){
          if(!inView(feature.bbox,view))continue;
          this.paths(c,[feature],view,t,true);c.fill('evenodd');
        }
      };
      if(streets){
        area('urban','#dedcda');area('wood','#afd29d');
        if(m<.026) area('building',m<.006?'#c7bcb2':'#d1c8c0');
      }
      area('water','#a7ccdf');
      c.lineJoin='round';c.lineCap='round';
      const stroke=(kind,color,width,casing=null,outline=0,dashes=[])=>{
        this.paths(c,this.lines[kind],view,t);
        if(casing){
          c.setLineDash([]);c.strokeStyle=casing;c.lineWidth=width+2*outline;c.stroke();
        }
        c.setLineDash(dashes);c.lineWidth=width;c.strokeStyle=color;c.stroke();c.setLineDash([]);
      };
      const detail=Math.max(.5,Math.min(2.9,Math.sqrt(.018/m)));
      if(terrain && !custom && m<.095)stroke('contour','#9c906a9c',.8);
      if(m<.1)stroke('water','#8ebed6',1.05*detail);
      if(streets){
        if(m<.047)stroke('street','#fff',1.55*detail,'#c9c6bf',.3);
        if(m<.10)stroke('minor','#fff',2.1*detail,'#bdb9b4',.43);
        if(m<.14)stroke('rail','#666765',1.1*detail,'#a3a29e',.54,[4,2]);
        stroke('secondary','#fffbb2',2.7*detail,'#b7ae89',.53);
        stroke('primary','#f8bc91',3.6*detail,'#d99572',.58);
        stroke('motorway','#eba4a9',4*detail,'#c47a86',.66);
      }else{
        stroke('primary','#fbefcd',1.4*detail,'#ad9d80',.25);
        stroke('motorway','#edccac',1.65*detail,'#ac9587',.35);
      }
    }

    paintLocalTiles(c,view,t){
      const [west,south,east,north]=GEO.bounds;
      // A quarter zoom keeps lettering and road widths stable through wheel zoom.
      const level=Math.round(Math.log2(pixelScale(this.center.lat,0)/this.kmPerPixel)*4)/4;
      const ref=(south+north)/2,m=pixelScale(ref,level);
      const sx=kmPerDegree*Math.cos(ref*degree)/m,sy=kmPerDegree/m,size=256;
      const firstX=Math.floor((Math.max(view[0],west)-west)*sx/size);
      const lastX=Math.floor((Math.min(view[2],east)-west)*sx/size);
      const firstY=Math.floor((north-Math.min(view[3],north))*sy/size);
      const lastY=Math.floor((north-Math.max(view[1],south))*sy/size);
      const visible=new Set(),ready=[],ratio=this.dpr,edge=Math.round(size*ratio);
      const draw=tile=>{
        const [west,south,east,north]=tile.bounds,edge=tile.image.width-2;
        c.drawImage(tile.image,1,1,edge,edge,t.ox+west*t.sx,t.oy-north*t.sy,(east-west)*t.sx+.2,(north-south)*t.sy+.2);
      };
      for(let row=firstY;row<=lastY;row++)for(let col=firstX;col<=lastX;col++){
        const key=level+'/'+ratio+'/'+col+'/'+row,lon=west+col*size/sx,lat=north-row*size/sy;
        const x=t.ox+lon*t.sx,y=t.oy-lat*t.sy,w=size*t.sx/sx,h=size*t.sy/sy;
        visible.add(key);
        const tile=this.localTiles.get(key);
        if(tile){
          this.localTiles.delete(key);this.localTiles.set(key,tile);
          ready.push(tile);
        }else{
          const distance=Math.hypot(x+w/2-this.w/2,y+h/2-this.h/2);
          this.localQueue.push({key,lon,lat,sx,sy,m,edge,size,ratio,level,distance});
        }
      }
      if(this.localQueue.length){
        // Keep streets in view while a new zoom level is being prepared.
        const earlier=[...this.localTiles.values()].filter(tile=>tile.level!==level &&
          Math.abs(tile.level-level)<=1.5 && inView(tile.bounds,view));
        earlier.sort((a,b)=>Math.abs(b.level-level)-Math.abs(a.level-level)).forEach(draw);
      }
      ready.forEach(draw);
      // Keep the current viewport even on large, high-density displays.
      while(this.localTileBytes>32*1024*1024){
        const key=this.localTiles.keys().next().value;
        if(!key || visible.has(key))break;
        const {image}=this.localTiles.get(key);
        this.localTiles.delete(key);this.localTileBytes-=image.width*image.height*4;
      }
      this.localQueue.sort((a,b)=>b.distance-a.distance);
      if(this.localQueue.length && !this.localTileWork)this.startLocalTiles();
    }

    startLocalTiles(){
      let resolve;
      this.localTileWork=new Promise(done=>{resolve=done;});
      let published=performance.now();
      const paintBatch=()=>{
        if(this.navigating && !this.motionDetail && this.localQueue.length){setTimeout(paintBatch,50);return;}
        const deadline=performance.now()+(this.navigating?3:7);
        let count=0;
        while(this.localQueue.length && (!count || performance.now()<deadline)){
          const tile=this.localQueue.pop(),{key,lon,lat,sx,sy,m,edge,size,ratio}=tile;
          const image=canvas(edge+2,edge+2),c=image.getContext('2d');
          const bleed=1/ratio;
          c.setTransform(ratio,0,0,ratio,1,1);
          const view=[lon-bleed/sx,lat-(size+bleed)/sy,lon+(size+bleed)/sx,lat+bleed/sy];
          this.paintLocalVectors(c,view,{sx,sy,ox:-lon*sx,oy:lat*sy},m,true);
          // Resolve the paths in this tile's time slice rather than when the whole viewport is copied.
          c.getImageData(1,1,1,1);
          this.localTiles.set(key,{image,level:tile.level,bounds:[lon,lat-size/sy,lon+size/sx,lat]});
          this.localTileBytes+=image.width*image.height*4;count++;
        }
        const done=!this.localQueue.length,now=performance.now();
        if(count && (done || now-published>=85)){this.invalidateBase();published=now;}
        if(done){this.localTileWork=null;resolve();}
        else setTimeout(paintBatch,this.navigating?20:4);
      };
      setTimeout(paintBatch,0);
    }

    eachWorld(view,t,paint){
      // A view crossing the date line has two slices in canonical WGS 84 coordinates.
      // Draw at most one revolution even on a wide display at the world overview.
      const mid=(view[0]+view[2])/2,west=Math.max(view[0],mid-180),east=Math.min(view[2],mid+180);
      const south=Math.max(-90,view[1]),north=Math.min(90,view[3]);
      if(south>=north)return;
      for(let k=Math.floor((west+180)/360);k<Math.ceil((east+180)/360);k++){
        const offset=360*k;
        paint([Math.max(-180,west-offset),south,Math.min(180,east-offset),north],
          {...t,ox:t.ox+offset*t.sx});
      }
    }

    paintWorldReference(c,view,t,terrain){
      const data=globalThis.WorldMapData;
      if(!data)return;
      this.eachWorld(view,t,(clip,scale)=>{
        const [west,south,east,north]=clip,x=scale.ox+west*scale.sx,y=scale.oy-north*scale.sy;
        const w=(east-west)*scale.sx,h=(north-south)*scale.sy;
        c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
        c.fillStyle='#cbdfeb';c.fillRect(x,y,w,h);
        this.paths(c,data.countries,clip,scale,true);
        c.fillStyle='#eeeeda';c.fill('evenodd');
        if(terrain && (!this.project?.terrainGrid || this.project.terrainGrid.source==='mapterhorn') && globalThis.GEO?.worldElevation){
          const relief=shadedRelief(clip,Math.min(360,Math.max(2,Math.round(w/3))),
            Math.min(280,Math.max(2,Math.round(h/3))),GEO.worldElevation);
          c.save();c.clip('evenodd');c.drawImage(relief,x,y,w,h);c.restore();
        }
        c.lineWidth=.8;c.strokeStyle='#a1b7ac';c.stroke();
        this.paths(c,data.lakes,clip,scale,true);c.fillStyle='#b4d3e3';c.fill('evenodd');
        this.paths(c,data.rivers,clip,scale);c.lineWidth=.8;c.strokeStyle='#9bc4d7';c.stroke();
        c.restore();
      });
    }

    paintNationalBase(c,view,t,terrain) {
      const layers=UKMapData, m=this.kmPerPixel;
      c.save();
      const [west,south,east,north]=mapExtent;
      c.beginPath();c.rect(t.ox+west*t.sx,t.oy-north*t.sy,(east-west)*t.sx,(north-south)*t.sy);c.clip();
      c.fillStyle='#cbdfeb';c.fillRect(0,0,this.w,this.h);
      this.paths(c,layers.countries,view,t,true);
      c.fillStyle='#eeeeda';c.fill('evenodd');
      c.lineWidth=.9;c.strokeStyle='#a1b7ac';c.stroke();
      if(terrain && GEO.nationalElevation && (!this.project?.terrainGrid || this.project.terrainGrid.source==='mapterhorn')){
        // Sample only the part visible on screen. Clip zero-height sea posts
        // to the coast so that they retain the water colour.
        const national=GEO.nationalTerrain.bounds;
        if(inView(view,national)){
          const box=[Math.max(view[0],national[0]),Math.max(view[1],national[1]),Math.min(view[2],national[2]),Math.min(view[3],national[3])];
          const w=(box[2]-box[0])*t.sx,h=(box[3]-box[1])*t.sy;
          const image=shadedRelief(box,Math.max(2,Math.min(360,Math.round(w/2))),Math.max(2,Math.min(280,Math.round(h/2))),GEO.nationalElevation);
          c.save();c.clip('evenodd');c.drawImage(image,t.ox+box[0]*t.sx,t.oy-box[3]*t.sy,w,h);c.restore();
        }
      }
      if(m<1.8 && !terrain){
        this.paths(c,layers.urban,view,t,true);c.fillStyle='#d9d7cd';c.fill('evenodd');
      }
      this.paths(c,layers.lakes,view,t,true);c.fillStyle='#b4d3e3';c.fill('evenodd');
      this.paths(c,layers.rivers,view,t);c.lineWidth=m>.7?.75:1.3;c.strokeStyle='#a2c9db';c.stroke();
      if(m<2.6){
        c.lineCap='round';c.lineJoin='round';
        if(m<.75){
          this.paths(c,layers.roads.filter(r=>!r.major),view,t);
          c.lineWidth=m<.12?2:1.1;c.strokeStyle=terrain?'#beaf8f':'#ccb990';c.stroke();
        }
        this.paths(c,layers.roads.filter(r=>r.major),view,t);
        c.lineWidth=m>.7?.7:m>.16?1.3:2.6;c.strokeStyle=terrain?'#b9987b':'#d5a384';c.stroke();
      }
      c.restore();
    }

    paintNationalLabels(c,reserved){
      if(!this.layers.base || this.basemap==='plain')return;
      const view=this.bounds(),m=this.kmPerPixel;
      const occupied=[...reserved];
      const put=(name,lat,lon,size,color,kind)=>{
        const [cx,cy]=this.xy(lon,lat),dot=kind==='town';
        if(cx<1 || cy<1 || cx>this.w-2 || cy>this.h-16)return;
        c.font=(kind==='region'?'bold ':'')+size+'px Arial,sans-serif';
        c.textAlign=dot?'left':'center';c.textBaseline='middle';
        const textWidth=c.measureText(name).width,x=cx+(dot?5:0),left=dot?x:x-textWidth/2;
        const gap=kind==='region'?7:m>.8?8:4;
        const box=[left-gap,cy-size/2-gap,left+textWidth+gap,cy+size/2+gap];
        if(box[0]<1||box[1]<1||box[2]>this.w-1||box[3]>this.h-11||occupied.some(other=>inView(box,other)))return;
        occupied.push(box);
        c.strokeStyle=kind==='water'?'#d5e4eec9':'#f6f4e7eb';c.lineWidth=2.9;c.lineJoin='round';
        c.strokeText(name,x,cy);c.fillStyle=color;c.fillText(name,x,cy);
        if(dot){c.beginPath();c.arc(cx,cy,m>.5?1.7:2.2,0,Math.PI*2);c.fillStyle='#677370';c.fill();}
      };
      c.save();
      const zoom=this.zoomLevel();
      const inUK=inView(view,[-12,49,2.3,61.2]);
      if(inUK && m>.65 && zoom>=4){
        for(const [name,lat,lon] of [['Scotland',56.83,-4.25],['England',52.72,-.78],['Wales',52.38,-3.67],['Northern Ireland',54.79,-6.91],['Ireland',53.19,-8.3]])
          put(name,lat,lon,13,'#58695b','region');
        for(const [name,lat,lon] of [['North Sea',56.27,1.75],['Irish Sea',53.72,-4.77],['Atlantic Ocean',55.9,-11.8],['English Channel',50.22,-1.4]])
          put(name,lat,lon,12,'#597f96','water');
      }
      const local=this.localMapVisible(view);
      const minPop=m>1.1?90000:m>.5?30000:m>.18?8000:m>.05?1000:0;
      // At national scales keep inhabited islands and regional centres visible.
      if(inUK && m>1.1 && zoom>=5){
        for(const [name,lat,lon] of [['Lerwick',60.155,-1.145],['Kirkwall',58.984,-2.959],['Stornoway',58.21,-6.386],['Inverness',57.478,-4.225]])
          put(name,lat,lon,11,'#41514c','town');
      }
      if(inUK && !local && zoom>=4)for(const [name,lat,lon,,pop,island] of UKMapData.places){
        if(pop<minPop)break;
        if(island || lat<view[1] || lat>view[3] || lon<view[0] || lon>view[2])continue;
        put(name,lat,lon,pop>90000?12:11,'#394b47','town');
      }
      for(const [name,lat,lon,minZoom] of globalThis.WorldMapData?.labels||[]){
        if(minZoom>zoom+1)break;
        if(zoom>=4 && name==='United Kingdom')continue;
        if(zoom<=7)put(name,lat,lon,zoom<3?10:12,'#54665b','region');
      }
      const places=globalThis.WorldPlacesData?.places;
      if(places && zoom>=3){
        if(!this.worldCityBins){
          this.worldCityBins=new Map();
          for(const place of places){
            const key=Math.floor((place[1]+90)/5)*72+Math.floor((place[2]+180)/5)%72;
            if(!this.worldCityBins.has(key))this.worldCityBins.set(key,[]);
            this.worldCityBins.get(key).push(place);
          }
        }
        const visible=[],minPop=zoom<=3?3000000:zoom<=5?300000:zoom<=7?50000:zoom<=9?10000:0;
        this.eachWorld(view,this.scaleFactors(),clip=>{
          const lastCol=Math.min(71,Math.floor((clip[2]+180)/5));
          for(let row=Math.floor((clip[1]+90)/5);row<=Math.floor((clip[3]+90)/5);row++){
            for(let col=Math.floor((clip[0]+180)/5);col<=lastCol;col++){
              for(const place of this.worldCityBins.get(row*72+col)||[]){
                if(place[4]<minPop)break;
                if(place[1]>=clip[1] && place[1]<=clip[3] && place[2]>=clip[0] && place[2]<=clip[2])visible.push(place);
              }
            }
          }
        });
        visible.sort((a,b)=>b[4]-a[4]);
        for(const [name,lat,lon,,pop] of visible)put(name,lat,lon,pop>=500000?12:11,'#394b47','town');
      }
      c.restore();
    }

    paintGraticule(c,view,t){
      // Choose round geographic intervals; the equirectangular grid is north-up.
      const step=range=>{
        const scale=10**Math.floor(Math.log10(range));
        return ([1,2,5,10].find(k=>k*scale>=range)||10)*scale;
      };
      const dlon=step(110/t.sx),dlat=step(90/t.sy);
      c.save();c.strokeStyle='#d8dddf';c.lineWidth=.8;c.font='10px Arial,sans-serif';c.fillStyle='#798488';
      c.textAlign='left';c.textBaseline='top';
      for(let lon=Math.ceil(view[0]/dlon)*dlon;lon<=view[2];lon+=dlon){
        const x=t.ox+lon*t.sx;line(c,x,0,x,this.h);
        c.fillText(Math.abs(wrapLongitude(lon)).toFixed(Math.max(0,-Math.floor(Math.log10(dlon))))+'°'+(wrapLongitude(lon)<0?'W':'E'),x+3,5);
      }
      for(let lat=Math.max(-90,Math.ceil(view[1]/dlat)*dlat);lat<=Math.min(90,view[3]);lat+=dlat){
        const y=t.oy-lat*t.sy;line(c,0,y,this.w,y);
        c.fillText(Math.abs(lat).toFixed(Math.max(0,-Math.floor(Math.log10(dlat))))+'°'+(lat<0?'S':'N'),4,y+3);
      }
      c.restore();
    }

    gridStep(maxKm) {
      const mult=10**Math.floor(Math.log10(maxKm));
      return ([5,2,1].find(x=>x*mult<=maxKm) || 1)*mult;
    }

    server() {return this.project?.sites.find(s=>s.id===this.bestSiteId);}

    paintLabels(c,reserved){
      if(!this.layers.base || this.basemap==='plain' || !this.localMapVisible()) return;
      const w=this.w,h=this.h,m=this.kmPerPixel;
      const used=[...reserved];
      const test=(box,space=0)=>{
        if(box[0]<5 || box[1]<5 || box[2]>w-5 || box[3]>h-7) return false;
        const padded=[box[0]-space,box[1]-space,box[2]+space,box[3]+space];
        if(used.some(other=>inView(other,padded))) return false;
        used.push(box);return true;
      };
      const places=[];
      for(const place of GEO.places){
        const town=place.kind==='town';
        if(!town && m>=.060)continue;
        const [x,y]=this.xy(place.lon,place.lat);
        if(x<0 || y<0 || x>w || y>h)continue;
        places.push({place,x,y,town,distance:(x-w/2)**2+(y-h/2)**2});
      }
      places.sort((a,b)=>Number(b.town)-Number(a.town) || a.distance-b.distance);
      c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
      for(const {place,x,y,town} of places){
        const size=town?(m<.02?15:14):(m<.012?12:11);
        c.font=(town?'500 ':'400 ')+size+'px Arial,sans-serif';
        const text=place.name, half=c.measureText(text).width/2;
        let placed=false;
        for(const offset of (town?[0,16,-17,30,-30]:[0,14,-14])){
          const py=y+offset,box=[x-half,py-size*.52,x+half,py+size*.5];
          if(!test(box,town?7:(m<.02?15:28))) continue;
          c.lineWidth=town?3.4:2.8;c.strokeStyle='#fffcf4eb';c.strokeText(text,x,py);
          c.fillStyle=town?'#282823':'#45453d';c.fillText(text,x,py);
          placed=true;break;
        }
        if(!placed) continue;
      }
      if(m>.055) return;
      // Display road numbers on long stretches that leave room for their shields.
      const view=this.bounds(),seen=new Set();
      for(const kind of ['motorway','primary','secondary']){
        const candidates=(this.lines[kind] || []).filter(f=>/^[MAB]\d/.test(f.name) && inView(view,f.bbox) && f.points.length>3)
          .sort((a,b)=>b.points.length-a.points.length);
        for(const f of candidates){
          if(seen.has(f.name))continue;
          const point=f.points[Math.floor(f.points.length*.47)];
          const [x,y]=this.xy(...point);
          c.font='10px Arial,sans-serif';
          const half=c.measureText(f.name).width/2+4;
          if(!test([x-half,y-6,x+half,y+6],14))continue;
          c.lineWidth=.8;
          rounded(c,x-half,y-6,half*2,12,1,kind==='motorway'?'#f6d8df':kind==='primary'?'#fbe2c4':'#f3f3c5',kind==='motorway'?'#d29da7':kind==='primary'?'#d2a783':'#bbbb94');
          c.fillStyle='#574e42';c.fillText(f.name,x,y+.5);
          seen.add(f.name);
          if(seen.size>15)break;
        }
      }
      if(!['street','auto'].includes(this.basemap)||this.streetTiles.drawn || m>.016)return;
      const source=m<.006?['minor','street']:['minor'];
      const visible=source.flatMap(kind=>this.lines[kind]||[])
        .filter(f=>f.name && !seen.has(f.name) && inView(f.bbox,view))
        .sort((a,b)=>(b.bbox[2]-b.bbox[0])+(b.bbox[3]-b.bbox[1])-(a.bbox[2]-a.bbox[0])-(a.bbox[3]-a.bbox[1]));
      let count=0;c.font='9px Arial,sans-serif';
      for(const road of visible){
        if(seen.has(road.name)||road.name.length>32)continue;
        const points=road.points,mid=Math.floor(points.length/2);
        const [x,y]=this.xy(...points[mid]);
        if(x<15||y<15||x>w-15||y>h-15)continue;
        // Orient the label along a chord centred on the middle of the line.
        const a=this.xy(...points[Math.max(0,mid-2)]),b=this.xy(...points[Math.min(points.length-1,mid+2)]);
        let angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
        if(angle>Math.PI/2)angle-=Math.PI;else if(angle< -Math.PI/2)angle+=Math.PI;
        const half=c.measureText(road.name).width/2;
        if(Math.hypot(b[0]-a[0],b[1]-a[1])<half*1.5)continue;
        const hw=Math.abs(Math.cos(angle))*half+Math.abs(Math.sin(angle))*5;
        const hh=Math.abs(Math.sin(angle))*half+Math.abs(Math.cos(angle))*5;
        if(!test([x-hw,y-hh,x+hw,y+hh],10))continue;
        c.save();c.translate(x,y);c.rotate(angle);c.strokeStyle='#fffdf4e0';c.lineWidth=2.5;
        c.strokeText(road.name,0,0);c.fillStyle='#48473f';c.fillText(road.name,0,0);c.restore();
        seen.add(road.name);if(++count>=Math.max(10,w*h/14500))break;
      }
    }

    paintLink(c){
      const tx=this.server();
      if(!this.layers.markers || !this.receiver || !tx?.enabled)return;
      const [x,y]=this.xy(tx.lon,tx.lat),[a,b]=this.xy(this.receiver.lon,this.receiver.lat);
      c.save();c.lineWidth=2.6;c.strokeStyle='rgba(255,255,249,.86)';line(c,x,y,a,b);
      c.setLineDash([5,4]);c.lineWidth=1.3;c.strokeStyle='#263f35';line(c,x,y,a,b);c.restore();
    }

    paintPins(c){
      if(this.layers.markers) (this.project?.sites || []).forEach((s,i)=>{
        const [x,y]=this.xy(s.lon,s.lat);
        if(x< -24 || x>this.w+24 || y< -16 || y>this.h+35) return;
        const selected=s.id===this.selectedSiteId, colour=s.enabled?'#222':'#777';
        c.save();c.lineJoin='round';c.lineCap='round';
        // Bearings increase clockwise from north. Each sector uses its entered
        // azimuth and horizontal beamwidth, sharing a pin for co-sited sectors.
        if(s.enabled && s.beamwidth<360){
          const start=(s.azimuth-90-s.beamwidth/2)*degree,end=(s.azimuth-90+s.beamwidth/2)*degree;
          c.beginPath();c.moveTo(x,y);c.arc(x,y,selected?20:15,start,end);c.closePath();
          c.strokeStyle=selected?'#165cc1':'#355698';c.lineWidth=1;c.stroke();
        }
        c.fillStyle=selected?'#075bbd':'#fffdf8';c.strokeStyle=selected?'#fff':colour;c.lineWidth=1.25;
        c.beginPath();c.arc(x,y,selected?4.9:3.2,0,Math.PI*2);c.fill();c.stroke();
        const nearby=this.paintGroups.get(s.groupId||s.id);
        if(nearby?.index!==i){c.restore();return;}
        const label=nearby.name;
        const lx=x+7,ly=y-7;
        c.font=(selected?'bold ':'')+'11px Arial,sans-serif';c.textAlign='left';c.textBaseline='middle';
        c.strokeStyle='#ffffffec';c.lineWidth=3.2;c.strokeText(label,lx,ly);
        c.fillStyle=selected?'#00458e':colour;c.fillText(label,lx,ly);c.restore();
      });
      if(!this.receiver)return;
      const [x,y]=this.xy(this.receiver.lon,this.receiver.lat);
      if(x<0 || x>this.w || y<0 || y>this.h)return;
      c.save();c.lineWidth=3.4;c.strokeStyle='#f8fcf4';
      c.beginPath();c.arc(x,y,7.8,0,Math.PI*2);c.stroke();
      c.strokeStyle='#233f36';c.lineWidth=1.8;c.stroke();
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])line(c,x+dx*5,y+dy*5,x+dx*11,y+dy*11);
      c.fillStyle='#284637';c.beginPath();c.arc(x,y,1.8,0,Math.PI*2);c.fill();
      const rx=x+13,ry=y-15;
      if(rx+25<this.w && ry>0){
        c.lineWidth=.9;rounded(c,rx,ry,24,15,2,'#fbfcf1ee','#52684f');
        c.textAlign='center';c.textBaseline='middle';c.font='600 10px "IBM Plex Mono",monospace';c.fillStyle='#2e4b38';c.fillText('RX',rx+12,ry+7.5);
      }
      c.restore();
    }

    setMeasurements(comparison=null){
      this.measurements=comparison?.rows || [];
      const menu=$('layerMenu');
      if(menu && !this.measureToggle){
        const existing=menu.querySelector('[data-layer="measurements"]');
        if(existing){
          this.measureToggle=existing.closest('label');
        }else{
          const row=document.createElement('label'),box=document.createElement('input');
          box.type='checkbox';box.checked=this.layers.measurements;box.dataset.layer='measurements';
          box.onchange=()=>this.setLayer('measurements',box.checked);
          row.append(box,document.createTextNode('Field measurements'));
          menu.insertBefore(row,$('opacity')?.closest('label')??null);
          this.measureToggle=row;
        }
      }
      if(this.measureToggle)this.measureToggle.hidden=!this.measurements.length;
      this.updateLegend();this.renderSoon();
    }

    errorColor(error){
      return !Number.isFinite(error)?'#626862':error< -3?'#13658d':error>3?'#c64d2b':'#1c6b46';
    }

    paintMeasurements(c){
      if(!this.layers.measurements || !this.measurements?.length)return;
      c.save();
      for(const pt of this.measurements){
        const [x,y]=this.xy(pt.lon,pt.lat);
        if(x< -5 || x>this.w+5 || y< -5 || y>this.h+5)continue;
        c.beginPath();c.arc(x,y,4.2,0,Math.PI*2);
        c.fillStyle='#fffdf0';c.fill();
        c.lineWidth=2.2;c.strokeStyle=this.errorColor(pt.errorDb);c.stroke();
      }
      c.restore();
    }

    paintRuler(c){
      if(!this.ruler||!this.rulerPoints.length)return;
      const start=this.rulerPoints[0],end=this.rulerPoints[1]??this.rulerCursor;
      const [x,y]=this.xy(start.lon,start.lat);
      c.save();c.lineCap='round';c.fillStyle='#fff';c.strokeStyle='#204d89';c.lineWidth=1.6;
      if(end){
        const [a,b]=this.xy(end.lon,end.lat);
        c.lineWidth=3.5;c.strokeStyle='#fff';line(c,x,y,a,b);
        c.setLineDash([6,3]);c.strokeStyle='#215492';c.lineWidth=1.8;line(c,x,y,a,b);c.setLineDash([]);
        c.beginPath();c.arc(a,b,3.5,0,2*Math.PI);c.fill();c.stroke();
        const text=this.rulerReading(start,end);
        c.font='12px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
        const width=c.measureText(text).width+12;
        const cx=Math.max(width/2+3,Math.min(this.w-width/2-3,(x+a)/2));
        const cy=Math.max(14,Math.min(this.h-28,(y+b)/2-13));
        c.lineWidth=1;rounded(c,cx-width/2,cy-9,width,18,1,'#fffef4','#657d95');
        c.fillStyle='#1c3556';c.fillText(text,cx,cy);
      }
      c.beginPath();c.arc(x,y,3.5,0,2*Math.PI);c.fillStyle='#fff';c.fill();c.strokeStyle='#215492';c.stroke();
      c.restore();
    }

    dataCredits() {
      const model=this.grid?.settings?.model;
      const terrain=['auto','terrain','itm','p1812'].includes(model) && this.layers.coverage;
      const view=this.bounds(), terrainView=this.basemap==='terrain' && this.layers.base;
      const grid=terrain?[this.grid.west,this.grid.south,this.grid.east,this.grid.north]:null;
      const extents=[...(terrainView?[view]:[]),...(grid?[grid]:[])];
      const local=GEO.terrainBounds,national=GEO.nationalTerrain?.bounds;
      const terrainGrid=this.project?.terrainGrid;
      const detail=terrainGrid?.source==='mapterhorn'?[terrainGrid.west,terrainGrid.south,
        terrainGrid.west+terrainGrid.ncols*terrainGrid.step,terrainGrid.south+terrainGrid.nrows*terrainGrid.step]:null;
      const bundled=terrainGrid?(detail?extents.filter(e=>!encloses(nearestBounds(detail,e),e)):[]):extents;
      return {
        lidar:!!GEO.lidarTerrain && bundled.some(e=>inView(e,GEO.lidarTerrain.bounds)),
        copernicus:!!national && bundled.some(e=>inView(e,national) &&
          (e[0]<local[0] || e[1]<local[1] || e[2]>local[2] || e[3]>local[3])),
        os:bundled.some(e=>inView(e,local)),
        globe:!!GEO.worldTerrain && bundled.some(e=>!national || !encloses(national,e)),
        mapterhorn:detail && extents.some(e=>inView(nearestBounds(detail,e),e)),
        cover:['auto','itm','p1812'].includes(model) && this.grid.settings.mappedClutter && this.layers.coverage &&
          !!national && inView(grid,national),
        worldMap:this.layers.base && this.basemap!=='plain',
        ukReference:this.regionalMapVisible(view),
        roadTiles:this.visibleRoads.length>0,
        online:this.layers.base && this.streetTiles.drawn>0
      };
    }

    paintScale(c){
      const m=this.kmPerPixel,w=this.w,h=this.h;
      const length=this.gridStep(m*(w<480?64:90)), px=length/m;
      const scaleText=length<1?Math.round(length*1000)+' m':Number(length.toPrecision(2))+' km';
      const right=w-11,bottom=h-21,left=right-px;
      c.save();c.textAlign='right';c.textBaseline='bottom';
      c.font='500 10px "IBM Plex Mono",monospace';c.lineWidth=3.2;c.strokeStyle='#fcfff0f0';
      c.strokeText(scaleText,right,bottom-3);c.fillStyle='#2c4531';c.fillText(scaleText,right,bottom-3);
      for(const [width,color] of [[3.6,'#fbfdf0f0'],[1.5,'#364b37']]){
        c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.moveTo(left,bottom-4);c.lineTo(left,bottom);c.lineTo(right,bottom);c.lineTo(right,bottom-4);c.stroke();
      }
      c.font=(w<500?'9':'10')+'px Barlow,Arial,sans-serif';
      const sources=this.dataCredits();
      const localMap=this.localMapVisible();
      $('regionalStreetCredit').hidden=!sources.ukReference || !$('streetMapCredit').hidden;
      const copy=[sources.worldMap?'Natural Earth, GeoNames':'',sources.ukReference?'© OpenStreetMap contributors, Protomaps':'',sources.roadTiles?UKRoadData.attribution:'',localMap||sources.os?GEO.attribution:'',sources.copernicus?'Copernicus DEM GLO-90':'',sources.mapterhorn?'Mapterhorn terrain':'',sources.globe?'NOAA GLOBE':'',sources.lidar?'EA LiDAR 2022':'',sources.cover?'ESA WorldCover 2021':''].filter(Boolean).join(', ');
      const textWidth=Math.min(w-10,c.measureText(copy).width);
      c.fillStyle='#f6f8eeeb';c.fillRect(w-textWidth-11,h-15,textWidth+11,15);
      c.fillStyle='#4b6152';c.fillText(copy,w-5,h-2,textWidth);
      c.restore();
    }

    paintPrediction(c){
      if(this.raster && this.layers.coverage){
        const g=this.grid,mid=(g.west+g.east)/2,[cx,y0]=this.xy(mid,g.north),[,y1]=this.xy(mid,g.south);
        const span=(g.east-g.west)*this.xKmDegree/this.kmPerPixel,x0=cx-span/2,x1=cx+span/2;
        c.save();c.globalAlpha=this.opacity;
        // RF categories and masks must not interpolate into adjacent cells.
        c.imageSmoothingEnabled=false;
        c.drawImage(this.raster,x0,y0,x1-x0,y1-y0);
        c.restore();
      }
    }

    paintWorld(c,pad) {
      const w=this.w,h=this.h;
      c.setTransform(this.dpr,0,0,this.dpr,0,0);
      const source=this.imagePlacement(this.baseView);
      c.drawImage(this.baseCache,source.x,source.y,source.w,source.h);
      this.paintPrediction(c);
      this.paintLink(c);
      const right=w-pad,bottom=h-pad;
      const occupied=[[right-211,bottom-17,right,bottom],[right-100,bottom-45,right,bottom-17]];
      if(!this.legend.hidden)occupied.push([pad+5,bottom-this.legend.offsetHeight-27,pad+this.legend.offsetWidth+23,bottom-4]);
      this.paintGroups=new Map();
      if(this.layers.markers){
        c.font='11px Arial,sans-serif';
        for(const [index,s] of (this.project?.sites || []).entries()){
          const group=s.groupId||s.id;
          if(this.paintGroups.has(group) && s.id!==this.selectedSiteId)continue;
          const [x,y]=this.xy(s.lon,s.lat),name=s.siteLabel||s.name;
          this.paintGroups.set(group,{index,name});
          occupied.push([x-4,y-15,x+9+c.measureText(name).width,y+4]);
        }
      }
      if(this.receiver){const [x,y]=this.xy(this.receiver.lon,this.receiver.lat);occupied.push([x-9,y-16,x+36,y+10]);}
      this.paintNationalLabels(c,occupied);
      this.paintLabels(c,occupied);
      this.paintMeasurements(c);
      this.paintPins(c);
      if(this.searchPin){
        const [x,y]=this.xy(this.searchPin.lon,this.searchPin.lat);
        c.save();c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(x,y,7,0,2*Math.PI);c.stroke();
        c.strokeStyle='#175695';c.lineWidth=1.8;c.stroke();line(c,x-11,y,x-4,y);line(c,x+4,y,x+11,y);
        line(c,x,y-11,x,y-4);line(c,x,y+4,x,y+11);c.restore();
      }
    }

    updateScene(){
      // Keep the neighbouring streets in the same geographic image. Moving the
      // camera then costs one bitmap composite, including all visible RF layers.
      const w=this.w,h=this.h;
      let pad=Math.max(0,Math.min(192,Math.round(Math.min(w,h)*.23),
        Math.floor((4096/this.dpr-Math.max(w,h))/2)));
      const local=this.localMapVisible();
      let rebuild=this.baseDirty || !this.baseView;
      if(!rebuild){
        const rect=this.imagePlacement(this.baseView);
        const margin=Math.min(-rect.x,-rect.y,rect.x+rect.w-w,rect.y+rect.h-h);
        rebuild=margin<0 || this.baseView.local!==local ||
          Math.abs(rect.w/this.baseView.width-1)>.002 || Math.abs(rect.h/this.baseView.height-1)>1e-6;
        if(!rebuild)pad=Math.min(pad,Math.floor(margin));
      }
      this.viewportBounds=this.bounds();
      this.w=w+2*pad;this.h=h+2*pad;
      try{
        if(rebuild){
          this.makeBase();
          this.baseView={...this.imageView(),local};
        }
        const bw=Math.round(this.w*this.dpr),bh=Math.round(this.h*this.dpr);
        if(this.scene?.width!==bw || this.scene.height!==bh)this.scene=canvas(bw,bh);
        this.paintWorld(this.scene.getContext('2d',{alpha:false}),pad);
        this.sceneView=this.imageView();
        this.sceneDirty=false;
      }finally{
        this.w=w;this.h=h;this.viewportBounds=null;
      }
    }

    imageView(){
      return {lat:this.center.lat,lon:this.center.lon,width:this.w,height:this.h,
        sx:this.xKmDegree/this.kmPerPixel,sy:kmPerDegree/this.kmPerPixel,zoom:this.zoomLevel()};
    }

    imagePlacement(view){
      const [cx,cy]=this.xy(view.lon,view.lat);
      const w=view.width*this.xKmDegree/this.kmPerPixel/view.sx,h=view.height*kmPerDegree/this.kmPerPixel/view.sy;
      return {x:cx-w/2,y:cy-h/2,w,h};
    }

    sceneCoversView(){
      if(!this.sceneView || !this.baseView || this.sceneView.zoom!==this.zoomLevel() ||
          this.baseView.local!==this.localMapVisible())return false;
      const {x,y,w,h}=this.imagePlacement(this.sceneView);
      // A pan inside the existing margin can keep all its mapped pixels and labels.
      // A zoom or a change of local projection needs full-resolution cartography.
      return x<=0 && y<=0 && x+w>=this.w && y+h>=this.h &&
        Math.abs(w/this.sceneView.width-1)<=.002 && Math.abs(h-this.sceneView.height)<.01;
    }

    draw(){
      if(!this.w||!this.h)return;
      if(!this.scene || (!this.navigating && (this.baseDirty||this.sceneDirty)))this.updateScene();
      const c=this.ctx,{x,y,w,h}=this.imagePlacement(this.sceneView);
      c.setTransform(this.dpr,0,0,this.dpr,0,0);
      const gap=x>.01 || y>.01 || x+w<this.w-.01 || y+h<this.h-.01;
      const overlap=Math.max(0,Math.min(x+w,this.w)-Math.max(x,0))*Math.max(0,Math.min(y+h,this.h)-Math.max(y,0));
      const scale=w/this.sceneView.width;
      const needsDetail=overlap<this.w*this.h*.78 || scale<.67 || scale>1.65 || (this.motionDetail && this.baseDirty);
      // A long continuous sweep can outrun the margin. Refresh the working area
      // periodically at the live camera, while ordinary drags need only a blit.
      if(this.navigating && needsDetail && this.basemap!=='terrain'){
        if(!this.refineTimer)this.refineTimer=setTimeout(()=>{
          this.refineTimer=0;
          if(!this.navigating)return;
          this.motionDetail=true;
          this.updateScene();this.renderSoon(false);
        },220);
      }else if(this.refineTimer){clearTimeout(this.refineTimer);this.refineTimer=0;}
      if(gap){
        this.paintNavigationOverview(c);
        const base=this.imagePlacement(this.baseView);
        c.drawImage(this.baseCache,base.x,base.y,base.w,base.h);
      }
      c.drawImage(this.scene,x,y,w,h);
      if(gap){
        c.save();c.beginPath();c.rect(0,0,this.w,this.h);c.rect(x,y,w,h);c.clip('evenodd');
        this.paintPrediction(c);this.paintLink(c);this.paintMeasurements(c);this.paintPins(c);c.restore();
      }
      this.paintRuler(c);this.paintScale(c);
    }

    paintNavigationOverview(c){
      // The first frame after a large sweep or zoom-out can expose land beyond
      // the buffered scene. Supply a geographically aligned overview immediately.
      const view=this.bounds(),t=this.scaleFactors();
      c.fillStyle='#f7f8f8';c.fillRect(0,0,this.w,this.h);
      if(!this.layers.base || this.basemap==='plain'){
        this.paintGraticule(c,view,t);return;
      }
      if(!this.worldOverview){
        const img=canvas(1440,720),ink=img.getContext('2d');
        this.paintWorldReference(ink,worldExtent,{sx:4,sy:4,ox:720,oy:360},false);
        this.worldOverview=img;
      }
      this.eachWorld(view,t,([west,south,east,north],scale)=>{
        c.drawImage(this.worldOverview,(west+180)*4,(90-north)*4,(east-west)*4,(north-south)*4,
          scale.ox+west*scale.sx,scale.oy-north*scale.sy,(east-west)*scale.sx,(north-south)*scale.sy);
      });
      if(!inView(view,mapExtent))return;
      if(!this.overview){
        const [west,south,east,north]=mapExtent;
        const img=canvas(1600,1200),ink=img.getContext('2d',{alpha:false});
        const sx=img.width/(east-west),sy=img.height/(north-south),project={sx,sy,ox:-west*sx,oy:north*sy};
        ink.fillStyle='#cbdfeb';ink.fillRect(0,0,img.width,img.height);
        this.paths(ink,UKMapData.countries,mapExtent,project,true);
        ink.fillStyle='#eeeeda';ink.fill('evenodd');
        ink.fillStyle='#d9d7cd';
        for(const feature of UKMapData.urban){this.paths(ink,[feature],mapExtent,project,true);ink.fill('evenodd');}
        this.paths(ink,UKMapData.lakes,mapExtent,project,true);ink.fillStyle='#b4d3e3';ink.fill('evenodd');
        this.paths(ink,UKMapData.rivers,mapExtent,project);ink.strokeStyle='#a2c9db';ink.lineWidth=.5;ink.stroke();
        this.overview=img;
      }
      const [west,south,east,north]=mapExtent;
      c.drawImage(this.overview,t.ox+west*t.sx,t.oy-north*t.sy,(east-west)*t.sx,(north-south)*t.sy);
    }

    async exportPng(){
      await document.fonts.ready;
      this.stopNavigation();
      this.sceneDirty=true;
      this.draw();
      if(this.localTileWork){await this.localTileWork;this.draw();}
      if(this.regionalMapVisible() && this.ukReference.pending.size){
        await Promise.all(this.ukReference.pending.values());this.draw();
      }
      if(globalThis.UKRoadData?.pending.size){
        await Promise.all(UKRoadData.pending.values());this.draw();
      }
      if(!this.w || !this.h)throw new Error('Open the map before exporting it.');
      const w=this.w,h=this.h,d=this.dpr;
      const note=this.project?.description || '';
      const header=note?78:62,hasCoverage=Boolean(this.layers.coverage && this.grid);
      const showSites=hasCoverage && this.mode==='server';
      const classes=hasCoverage?this.classes():[];
      const showMeasurements=Boolean(this.layers.measurements && this.measurements?.length);
      const active=showSites?this.servingSectors():[];
      const columns=Math.max(1,Math.floor((w-28)/180)),classColumns=Math.max(1,Math.floor((w-28)/150));
      const legendHeight=showSites?Math.max(1,Math.ceil(active.length/columns))*20+5:
        classes.length?Math.max(1,Math.ceil(classes.length/classColumns))*20+5:30;
      const notes=[];
      if(hasCoverage){
        notes.push(this.modelName()+', '+this.grid.cellSizeM+' m prediction grid'+(this.grid.scope==='view'?', selected map area':''));
        if(this.serviceText())notes.push(this.serviceText()+'.');
        if(this.missingWarning())notes.push(this.missingWarning());
        if(this.calculationLimit())notes.push(this.calculationLimit());
      }
      const credits=this.dataCredits();
      if(credits.ukReference)notes.push('Regional basemap © OpenStreetMap contributors (ODbL), Protomaps and Natural Earth.');
      if(credits.worldMap)notes.push('Map data: Natural Earth (public domain) and GeoNames (CC BY 4.0).');
      if(credits.os || this.layers.base && this.basemap!=='plain' && this.localMapVisible())notes.push(GEO.attribution);
      if(credits.roadTiles)notes.push(UKRoadData.exportAttribution||UKRoadData.attribution);
      if(credits.online)notes.push('Street detail: OpenFreeMap, © OpenMapTiles and © OpenStreetMap contributors (ODbL).');
      if(credits.ukReference || credits.online)notes.push('https://www.openstreetmap.org/copyright');
      if(credits.copernicus)notes.push(
        'Produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.',
        'The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-90.'
      );
      if(credits.mapterhorn)notes.push('Detailed terrain from Mapterhorn and its source providers, https://mapterhorn.com/attribution/');
      if(credits.globe)notes.push('World elevation from NOAA GLOBE. See the map and terrain sources for the sampling resolution.');
      if(credits.lidar)notes.push('Contains Environment Agency information © Environment Agency copyright and/or database right 2022 (OGL v3.0).');
      if(credits.cover)notes.push('© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Adapted from ESA WorldCover 2021 v200 under CC BY 4.0.');
      const details=[];
      this.ctx.save();this.ctx.font='12px Barlow,Arial,sans-serif';
      for(const note of notes){
        let current='';
        for(const word of note.split(' ')){
          const next=current?current+' '+word:word;
          if(current && this.ctx.measureText(next).width>w-28){details.push(current);current=word;}
          else current=next;
        }
        details.push(current);
      }
      this.ctx.restore();
      const footer=35+legendHeight+details.length*16+(showMeasurements?43:0);
      const out=canvas(Math.round(w*d),Math.round((h+header+footer)*d)),c=out.getContext('2d');
      c.scale(d,d);c.fillStyle='#f5f5f5';c.fillRect(0,0,w,h+header+footer);
      c.fillStyle='#eeeff1';c.fillRect(0,0,w,header);
      c.fillStyle='#b7b9bc';c.fillRect(0,header-1,w,1);
      c.textAlign='left';c.textBaseline='middle';c.fillStyle='#414447';c.font='10px Arial,sans-serif';
      c.fillText('HYPERION RF PLANNER  /  '+(hasCoverage?this.viewTitle().replace(/ \(dBm\)$/,''):'COVERAGE STUDY'),14,15);
      c.fillStyle='#17191c';c.font='bold 18px Arial,sans-serif';
      c.fillText(this.project?.name || 'Coverage study',14,40,w-28);
      if(note){c.fillStyle='#3c4044';c.font='12px Arial,sans-serif';c.fillText(note,14,63,w-28);}
      c.drawImage(this.canvas,0,header,w,h);
      c.fillStyle='#294735';c.textAlign='center';c.font='600 12px "IBM Plex Mono",monospace';
      c.fillText('N',w-20,header+16);c.beginPath();c.moveTo(w-20,header+22);c.lineTo(w-14,header+38);c.lineTo(w-20,header+34);c.lineTo(w-26,header+38);c.closePath();c.fill();
      const y=h+header+15;
      c.textAlign='left';c.font='600 12px Barlow,Arial,sans-serif';
      if(hasCoverage && classes.length){
        c.fillText(this.viewTitle().charAt(0)+this.viewTitle().slice(1).toLowerCase(),14,y);
        c.font='12px Barlow,Arial,sans-serif';
        const width=(w-28)/classColumns;
        classes.forEach(([color,label],i)=>{
          const x=14+(i%classColumns)*width,rowY=y+21+Math.floor(i/classColumns)*20;
          c.fillStyle=color;c.fillRect(x,rowY-5,10,10);c.fillStyle='#294735';
          c.fillText(label,x+16,rowY,width-22);
        });
      }else if(hasCoverage && this.mode==='signal'){
        const thr=(this.shown||this.grid).thresholdDbm??(this.grid.settings||this.project.settings).thresholdDbm,step=Math.min(32,(w-30)/8);
        c.fillText('Predicted '+this.metricName()+' (dBm)',14,y);
        signalColors.forEach((color,i)=>{
          const x=14+i*step;c.fillStyle=color;c.fillRect(x,y+11,step,6);c.fillStyle='#36503f';c.font='10px "IBM Plex Mono",monospace';
          c.fillText((i===6?'≥':'')+String(thr+5*i),x,y+28);
        });
      }else if(showSites){
        c.fillText('Best server',14,y);
        c.font='12px Barlow,Arial,sans-serif';
        const width=(w-28)/columns;
        active.forEach(({site,index},i)=>{
          const x=14+(i%columns)*width,rowY=y+21+Math.floor(i/columns)*20;
          c.fillStyle=serverColor(index);c.fillRect(x,rowY-5,10,10);c.fillStyle='#294735';
          const label=site.sectorLabel?(site.siteLabel||site.name)+' / '+site.sectorLabel:site.name;
          c.fillText(String(index+1).padStart(2,'0')+' '+label,x+16,rowY,width-22);
        });
      }else c.fillText(this.grid?'Prediction layer hidden':'No prediction grid',14,y);
      c.fillStyle='#405847';c.textAlign='right';c.font='12px Barlow,Arial,sans-serif';
      c.fillText(this.carrierText()+' / WGS 84',w-14,y,Math.max(55,w/2-12));
      c.textAlign='left';
      details.forEach((detail,i)=>c.fillText(detail,14,y+legendHeight+12+i*16,w-28));
      if(showMeasurements){
        const my=y+legendHeight+12+details.length*16;
        c.textAlign='left';c.fillStyle='#36503f';c.font='600 12px Barlow,Arial,sans-serif';
        c.fillText('Field measurements, predicted minus observed (dB)',14,my,w-28);
        const labels=[['< −3',-4],['−3 to +3',0],['> +3',4],['No link',null]];
        labels.forEach(([label,error],i)=>{
          const x=20+i*Math.min(90,(w-30)/4),cy=my+18;
          c.beginPath();c.arc(x,cy,4,0,Math.PI*2);c.fillStyle='#f8fbf2';c.fill();
          c.strokeStyle=this.errorColor(error);c.lineWidth=2;c.stroke();
          c.fillStyle='#405847';c.font='11px Barlow,Arial,sans-serif';c.fillText(label,x+8,cy);
        });
      }
      return new Promise((resolve,reject)=>out.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG export failed.')),'image/png'));
    }
  }
  globalThis.StudyMap=StudyMap;
})();
