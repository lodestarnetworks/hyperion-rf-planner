/* Display OpenMapTiles vector data in the planner's WGS 84 view.
   The offline mode reads only previously stored tiles; automatic mode may also fetch them. */
(() => {
  'use strict';
  const host='https://tiles.openfreemap.org';
  const longitude=(col,n)=>col/n*360-180;
  const latitude=(row,n)=>Math.atan(Math.sinh(Math.PI*(1-2*row/n)))*180/Math.PI;
  function tileRow(lat,n){
    const a=Math.max(-85.051129,Math.min(85.051129,lat))*Math.PI/180;
    return Math.floor((1-Math.asinh(Math.tan(a))/Math.PI)/2*n);
  }
  const lands={wood:'#b6cfab',forest:'#b6cfab',grass:'#cfe0bd',farmland:'#e9e7d3',residential:'#e9e6e1',
    industrial:'#ded9dc',commercial:'#e8dfe0',cemetery:'#cfddbb',hospital:'#eddfde',school:'#e9e2cf',park:'#c7ddba',sand:'#eee3bf'};
  const roads={path:['#cbbfa5',.7],track:['#cfbda2',1.0],service:['#faf9f5',1.3],minor:['#fff',1.9],rail:['#9f9b9e',1.1],
    tertiary:['#fff5d6',2.5],secondary:['#f5dfaa',2.9],primary:['#efba82',3.1],trunk:['#e9aa88',3.4],motorway:['#dd9ba4',3.7]};
  function prepare(bytes,z,row){
    const tile=decodeMapTile(new Uint8Array(bytes)), paths={},labels=[];
    const n=2**z,top=latitude(row,n),span=top-latitude(row+1,n),yMemo=new Map();
    function projectY(y){
      let v=yMemo.get(y);
      if(v===undefined){v=(top-latitude(row+y,n))/span;yMemo.set(y,v);}
      return v;
    }
    for(const name of ['landcover','landuse','park','water','waterway','building','boundary','transportation','transportation_name','place']){
      const layer=tile.layers[name];if(!layer)continue;
      for(let i=0;i<layer.length;i++){
        const f=layer.feature(i),cls=f.properties.class;
        if(name==='place'){
          // Larger settlements are labelled from the bundled gazetteer. The tile
          // supplies smaller localities and neighbourhoods at street scales.
          if(z<11 || f.type!==1 || !['village','hamlet','suburb','quarter','neighbourhood','neighborhood','isolated_dwelling'].includes(cls))continue;
          const label=f.properties.name;
          if(typeof label!=='string' || !label)continue;
          const pt=f.loadGeometry()[0]?.[0];if(!pt)continue;
          const x=pt.x/f.extent,y=projectY(pt.y/f.extent);
          if(x>=0 && x<1 && y>=0 && y<1)labels.push({label,x,y,dx:0,dy:0,point:true});
          continue;
        }
        if(name==='transportation_name'){
          const label=f.properties.name||f.properties.ref;
          if(typeof label!=='string'||!label||f.type!==2)continue;
          for(const line of f.loadGeometry()){
            if(line.length<2)continue;
            let best=0,point;
            for(let j=1;j<line.length;j++){
              const a=line[j-1],b=line[j],dx=(b.x-a.x)/f.extent,dy=projectY(b.y/f.extent)-projectY(a.y/f.extent);
              const length=dx*dx+dy*dy;
              if(length<=best)continue;
              const x=(b.x+a.x)/(2*f.extent),y=(projectY(b.y/f.extent)+projectY(a.y/f.extent))/2;
              if(x<=0||x>=1||y<=0||y>=1)continue;
              best=length;point={label,x,y,dx,dy,cls};
            }
            if(point)labels.push(point);
          }
          continue;
        }
        let group;
        if(name==='landcover'||name==='landuse'||name==='park'){
          const color=lands[cls]||(name==='park'?lands.park:null);
          if(!color||f.type!==3)continue;
          group='fill'+color;
        }else if(name==='boundary'){
          if(f.type!==2 || f.properties.admin_level!==2 || f.properties.maritime)continue;
          group='boundary';
        }else if(name==='transportation'){
          if(f.type!==2||!Object.hasOwn(roads,cls))continue;
          group='road'+cls;
        }else group=name;
        const path=paths[group]||(paths[group]=new Path2D());
        for(const line of f.loadGeometry()){
          for(let j=0;j<line.length;j++){
            const x=line[j].x/f.extent,y=projectY(line[j].y/f.extent);
            if(j)path.lineTo(x,y);else path.moveTo(x,y);
          }
          if(f.type===3)path.closePath();
        }
      }
    }
    return {paths,labels};
  }
  function tileRange(view,n){
    const mid=(view[0]+view[2])/2,west=Math.max(view[0],mid-180),east=Math.min(view[2],mid+180);
    if(view[1]>=85.051129 || view[3]<=-85.051129)return [0,-1,0,-1];
    return [Math.floor((west+180)/360*n),Math.ceil((east+180)/360*n)-1,
      Math.max(0,tileRow(view[3],n)),Math.min(n-1,tileRow(view[1],n))];
  }
  const tileURL=(meta,z,col,y)=>{
    // Unwrapped columns determine screen positions. URLs and cached bytes use
    // the provider's canonical 0 to 2^z - 1 column on either side of 180°.
    const n=2**z,x=((col%n)+n)%n;
    return meta.template.replace('{z}',z).replace('{x}',x).replace('{y}',y);
  };
  function paintGeometry(c,p,w,h,zoom){
    c.beginPath();c.rect(-.49/w,-.49/h,1+.98/w,1+.98/h);c.clip();
    c.fillStyle='#eeefdf';c.fillRect(-1/w,-1/h,1+2/w,1+2/h);
    for(const [group,path] of Object.entries(p))if(group.startsWith('fill')){c.fillStyle=group.slice(4);c.fill(path);}
    if(p.water){c.fillStyle='#afd3e4';c.fill(p.water);}
    if(p.boundary){c.strokeStyle='#99a79c';c.lineWidth=1/w;c.stroke(p.boundary);}
    if(p.waterway){c.strokeStyle='#99c5d9';c.lineWidth=1/w;c.stroke(p.waterway);}
    if(zoom>=13&&p.building){
      c.fillStyle='#d7cbc1';c.fill(p.building);if(zoom>=15){c.strokeStyle='#bdb0a6';c.lineWidth=.5/w;c.stroke(p.building);}
    }
    c.lineJoin='round';c.lineCap='round';
    const roadScale=Math.max(.67,Math.min(1.8,.79+(zoom-12)*.18));
    for(const casing of [true,false])for(const [cls,[color,width]] of Object.entries(roads)){
      const path=p['road'+cls];if(!path)continue;
      c.lineWidth=(width*roadScale+(casing?.9:0))/w;c.strokeStyle=casing?'#bdb5a8':color;c.stroke(path);
    }
  }
  function validManifest(m){
    return m&&typeof m.template==='string'&&m.template.startsWith(host+'/')&&['{z}','{x}','{y}'].every(s=>m.template.includes(s))&&Number.isInteger(m.maxZoom)&&m.maxZoom>=0&&m.maxZoom<=14;
  }
  // The same decoder and renderer run on the main thread when workers are unavailable.
  // The worker source travels inside the standalone HTML as well as the native apps.
  function renderStreetTile({data}){
    try{
      const {bytes,z,row,size}=data;
      const {paths,labels}=prepare(bytes,z,row);
      const canvas=new OffscreenCanvas(size.px,size.py);
      const ink=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
      ink.scale(size.px,size.py);paintGeometry(ink,paths,size.w,size.h,size.zoom);
      // Send owned pixels. A transferred GPU bitmap can lose its backing surface
      // before WebKit composites it, leaving parts of an opaque street tile blank.
      const pixels=ink.getImageData(0,0,size.px,size.py);
      self.postMessage({pixels,labels},[pixels.data.buffer]);
    }catch{self.postMessage({});}
  }
  class StreetTiles{
    static paintNames(c,labels,zoom){
      labels.sort((a,b)=>b.priority-a.priority||b.dx*b.dx+b.dy*b.dy-a.dx*a.dx-a.dy*a.dy);
      const occupied=[],names=new Set();
      c.save();c.font=(zoom>=15?'11':'10')+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      for(const l of labels){
        if(names.has(l.label))continue;
        const half=c.measureText(l.label).width/2+3,len=Math.hypot(l.dx,l.dy);
        if(!l.point && len<half*1.4)continue;
        let angle=Math.atan2(l.dy,l.dx);if(angle>Math.PI/2)angle-=Math.PI;if(angle< -Math.PI/2)angle+=Math.PI;
        const hw=Math.abs(Math.cos(angle))*half+Math.abs(Math.sin(angle))*6,hh=Math.abs(Math.sin(angle))*half+Math.abs(Math.cos(angle))*6;
        if(occupied.some(a=>Math.abs(a.x-l.x)<a.w+hw+6&&Math.abs(a.y-l.y)<a.h+hh+3))continue;
        occupied.push({x:l.x,y:l.y,w:hw,h:hh});names.add(l.label);
        c.save();c.translate(l.x,l.y);c.rotate(angle);c.lineWidth=2.6;c.strokeStyle='#fffdf2';c.strokeText(l.label,0,0);c.fillStyle=l.point?'#394b47':'#645d54';c.fillText(l.label,0,0);c.restore();
      }
      c.restore();
    }
    constructor(map){
      this.map=map;this.rasters=new Map();this.rasterPixels=0;this.cache=new Map();this.pending=new Map();this.misses=new Set();this.failures=new Map();
      this.localRead=false;this.manifestLoading=null;this.manifestRetry=0;this.manifestCurrent=false;
      this.visible=new Set();this.active=false;this.network=false;this.drawn=0;this.retryTimer=0;
      this.queue=[];this.publishTimer=0;this.workerQueue=[];this.processing=null;
      this.note=document.getElementById('streetMapNote');this.credit=document.getElementById('streetMapCredit');
      window.addEventListener('online',()=>{this.failures.clear();this.manifestRetry=0;if(this.active)this.map.invalidateBase();});
      window.addEventListener('offline',()=>{if(this.active)this.map.invalidateBase();});
    }
    end(){
      this.active=false;this.network=false;this.drawn=0;this.credit.hidden=true;this.status('');
      clearTimeout(this.retryTimer);this.retryTimer=0;clearTimeout(this.publishTimer);this.publishTimer=0;
      this.queue=[];
      for(const request of this.pending.values())request.abort();
      this.pending.clear();this.visible.clear();
    }
    status(text){
      if(this.note.textContent!==text)this.note.textContent=text;
      this.note.hidden=!text;
    }
    publish(){
      // Each base refresh also composites UK geography and the study overlays.
      // Publish tiles in short batches while still fetching the next ones.
      if(this.active&&!this.publishTimer)this.publishTimer=setTimeout(()=>{
        this.publishTimer=0;if(this.active)this.map.invalidateBase();
      },60);
    }
    pumpWorker(){
      while(!this.processing && this.workerQueue.length){
        const job=this.workerQueue.shift();
        if(job.signal.aborted){job.resolve(null);continue;}
        this.processing=job;
        try{this.worker.postMessage(job.message);}
        catch{this.processing=null;job.resolve(null);}
      }
    }
    renderInWorker(bytes,z,row,size,signal){
      if(!size || size.px>1024 || size.py>1024 || this.workerFailed || !globalThis.Worker ||
          !globalThis.OffscreenCanvas || !globalThis.installMapTileDecoder)return null;
      if(!this.worker){
        try{
          const source='('+installMapTileDecoder.toString()+')();\nconst latitude='+latitude.toString()+
            ';\nconst lands='+JSON.stringify(lands)+';\nconst roads='+JSON.stringify(roads)+';\n'+
            prepare.toString()+'\n'+paintGeometry.toString()+'\nself.onmessage='+renderStreetTile.toString()+';';
          const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
          try{this.worker=new Worker(url);}finally{URL.revokeObjectURL(url);}
          this.worker.onmessage=({data})=>{
            this.processing.resolve(data.pixels?data:null);
            this.processing=null;this.pumpWorker();
          };
          this.worker.onerror=()=>{
            this.workerFailed=true;this.worker.terminate();this.worker=null;
            this.processing?.resolve(null);this.processing=null;
            for(const job of this.workerQueue)job.resolve(null);
            this.workerQueue=[];
          };
        }catch{this.workerFailed=true;return null;}
      }
      return new Promise(resolve=>{
        this.workerQueue.push({message:{bytes,z,row,size},signal,resolve});this.pumpWorker();
      });
    }
    retryAt(at){
      if(this.retryTimer||!this.network)return;
      this.retryTimer=setTimeout(()=>{this.retryTimer=0;if(this.active)this.map.invalidateBase();},Math.max(100,at-Date.now()+50));
    }
    manifest(){
      if(this.manifestLoading)return;
      const refresh=this.network&&!this.manifestCurrent&&Date.now()>=this.manifestRetry;
      if(this.localRead&&!refresh)return;
      this.manifestLoading=(async()=>{
        if(!this.localRead){
          this.localRead=true;
          try{const m=await globalThis.UKStreetCache?.manifest();if(validManifest(m))this.meta=m;}catch{}
          if(this.meta)this.publish();
        }
        if(refresh&&this.network){
          try{
            const r=await fetch(host+'/planet',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
            if(!r.ok)throw Error();
            const info=await r.json(),m={template:info.tiles?.[0],maxZoom:Math.min(14,info.maxzoom??14)};
            if(!validManifest(m))throw Error();
            this.meta=m;this.manifestCurrent=true;
            void Promise.resolve(globalThis.UKStreetCache?.saveManifest(m)).catch(()=>{});
          }catch{this.manifestRetry=Date.now()+30000;this.retryAt(this.manifestRetry);}
        }
      })().finally(()=>{this.manifestLoading=null;this.publish();});
    }
    pumpQueue(){
      while(this.pending.size<4 && this.queue.length){
        const {url,z,row,size}=this.queue.shift();
        if(!this.cache.has(url)&&!this.pending.has(url))void this.request(url,z,row,this.network,size);
      }
    }
    async request(url,z,row,allowNetwork,size){
      const ctrl=new AbortController();this.pending.set(url,ctrl);
      let timer;
      try{
        let bytes=null;
        if(!this.misses.has(url)){
          try{bytes=await globalThis.UKStreetCache?.tile(url);}catch{}
          if(!bytes)this.misses.add(url);
        }
        if(ctrl.signal.aborted)return;
        const download=!bytes&&allowNetwork;
        if(download){
          timer=setTimeout(()=>ctrl.abort(),10000);
          const r=await fetch(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error();
          bytes=await r.arrayBuffer();
          if(ctrl.signal.aborted)return;
        }
        clearTimeout(timer);
        if(!bytes)return;
        const result=await this.renderInWorker(bytes,z,row,size,ctrl.signal);
        if(ctrl.signal.aborted)return;
        let image;
        if(result){
          image=document.createElement('canvas');image.width=size.px;image.height=size.py;
          try{image.getContext('2d',{alpha:false}).putImageData(result.pixels,0,0);}
          catch{image=null;}
        }
        if(image){
          this.saveRaster(url,{image,width:size.px,height:size.py,zoom:size.zoom});
          this.cache.set(url,{labels:result.labels,bytes,z,row});
        }else this.cache.set(url,prepare(bytes,z,row));
        this.misses.delete(url);this.failures.delete(url);
        if(download)void Promise.resolve(globalThis.UKStreetCache?.saveTile(url,bytes)).catch(()=>{});
      }catch{
        if(this.pending.get(url)===ctrl){
          this.misses.add(url);this.failures.set(url,Date.now()+30000);
        }
      }finally{
        clearTimeout(timer);
        if(this.pending.get(url)===ctrl){this.pending.delete(url);this.pumpQueue();this.publish();}
      }
    }
    covers(view,zoom){
      if(!this.meta || view[2]-view[0]>360 || view[1]<-85.051129 || view[3]>85.051129)return false;
      const z=Math.min(this.meta.maxZoom,zoom);
      const [x0,x1,y0,y1]=tileRange(view,2**z);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        if(!this.cache.has(tileURL(this.meta,z,x,y)))return false;
      }
      return x0<=x1&&y0<=y1;
    }
    saveRaster(url,raster){
      const old=this.rasters.get(url);
      if(old){
        this.rasters.delete(url);this.rasterPixels-=old.width*old.height;
        if(old!==raster)old.image.close?.();
      }
      this.rasters.set(url,raster);this.rasterPixels+=raster.width*raster.height;
      const budget=Math.max(8*1024*1024,Math.min(16*1024*1024,this.map.w*this.map.h*this.map.dpr**2*1.5));
      while(this.rasterPixels>budget){
        const [key,entry]=this.rasters.entries().next().value;
        this.rasterPixels-=entry.width*entry.height;this.rasters.delete(key);entry.image.close?.();
      }
    }
    paintTile(c,url,tile,left,top,w,h,zoom){
      const dpr=this.map.dpr,px=Math.max(1,Math.round(w*dpr)),py=Math.max(1,Math.round(h*dpr));
      let raster=this.rasters.get(url);
      // A north/south pan slightly changes the screen width of the same tile.
      const reuse=raster && raster.zoom===zoom && Math.abs(raster.width-px)<=Math.max(1,px*.025) &&
        Math.abs(raster.height-py)<=Math.max(1,py*.025);
      if(!reuse&&!tile.paths){
        tile.paths=prepare(tile.bytes,tile.z,tile.row).paths;delete tile.bytes;
      }
      // Beyond the source's highest zoom a tile can span many screens.
      // Draw its vectors through the viewport clip to retain full detail there.
      if(!reuse && (px>1024 || py>1024)){
        c.save();c.translate(left,top);c.scale(w,h);
        paintGeometry(c,tile.paths,w,h,zoom);c.restore();return;
      }
      if(!reuse){
        const image=document.createElement('canvas');image.width=px;image.height=py;
        const ink=image.getContext('2d',{alpha:false});
        ink.scale(px,py);paintGeometry(ink,tile.paths,w,h,zoom);
        raster={image,width:px,height:py,zoom};
      }
      this.saveRaster(url,raster);
      // Shared physical-pixel edges keep adjoining tiles opaque and seam-free.
      const x=Math.round(left*dpr)/dpr,y=Math.round(top*dpr)/dpr;
      c.drawImage(raster.image,x,y,Math.round((left+w)*dpr)/dpr-x,Math.round((top+h)*dpr)/dpr-y);
    }
    paint(c,view,t,allowNetwork){
      this.active=true;this.drawn=0;
      const network=allowNetwork&&navigator.onLine!==false;
      if(network!==this.network){for(const request of this.pending.values())request.abort();this.pending.clear();}
      this.network=network;this.manifest();
      if(!this.meta){
        this.credit.hidden=true;
        this.status(!allowNetwork?'':this.manifestRetry>Date.now()||!network?'Offline map shown':'Loading street detail…');
        if(this.manifestRetry>Date.now())this.retryAt(this.manifestRetry);
        return;
      }
      const zoom=this.map.zoomLevel(),z=Math.min(this.meta.maxZoom,zoom),n=2**z;
      // Use the requested XYZ level. Residential roads begin at z12 in this source.
      const [x0,x1,y0,y1]=tileRange(view,n);
      const visible=new Set();
      const wide=view[2]-view[0]>360;
      if(wide){
        const mid=(view[0]+view[2])/2;
        c.save();c.beginPath();c.rect(t.ox+(mid-180)*t.sx,0,360*t.sx,this.map.h);c.clip();
      }
      const labels=[],queue=[];let missing=0,failed=0;
      for(let row=y0;row<=y1;row++)for(let col=x0;col<=x1;col++){
        const url=tileURL(this.meta,z,col,row);visible.add(url);
        const tile=this.cache.get(url),retry=this.failures.get(url)||0;
        const left=t.ox+longitude(col,n)*t.sx,top=t.oy-latitude(row,n)*t.sy;
        const w=360/n*t.sx,h=(latitude(row,n)-latitude(row+1,n))*t.sy;
        if(!tile){
          if(network&&retry>Date.now()){failed++;this.retryAt(retry);}
          else if(network||!this.misses.has(url)){
            missing++;
            if(!this.pending.has(url)){
              const px=Math.max(1,Math.round(w*this.map.dpr)),py=Math.max(1,Math.round(h*this.map.dpr));
              const distance=(left+w/2-this.map.w/2)**2+(top+h/2-this.map.h/2)**2;
              queue.push({url,z,row,distance,size:{w,h,px,py,zoom}});
            }
          }
          continue;
        }
        this.drawn++;
        this.paintTile(c,url,tile,left,top,w,h,zoom);
        if(zoom>=11)for(const l of tile.labels){
          const x=left+l.x*w,y=top+l.y*h;
          if(x>0&&x<this.map.w&&y>8&&y<this.map.h-16)labels.push({...l,x,y,dx:l.dx*w,dy:l.dy*h,priority:l.point?4:(roads[l.cls]?.[1]||0)});
        }
      }
      StreetTiles.paintNames(c,labels,zoom);
      if(wide)c.restore();
      this.visible=visible;
      for(const [url,req] of this.pending)if(!visible.has(url)){this.pending.delete(url);req.abort();}
      this.queue=queue.sort((a,b)=>a.distance-b.distance);
      this.pumpQueue();
      for(const url of this.cache.keys())if(this.cache.size>Math.max(72,visible.size)&&!visible.has(url))this.cache.delete(url);
      if(this.misses.size>2048)for(const url of this.misses){if(!visible.has(url))this.misses.delete(url);}
      for(const [url,at] of this.failures)if(!visible.has(url)&&at<Date.now())this.failures.delete(url);
      this.credit.hidden=this.drawn===0;
      this.status(!network&&this.drawn?'Saved street detail (offline)':!allowNetwork?'':!network?'Offline map shown':failed?'Street service unavailable, offline map shown':missing?'Loading street detail…':'');
    }
  }
  globalThis.StreetTiles=StreetTiles;
})();
