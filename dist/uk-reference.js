/* Display local Protomaps vectors in the planner's WGS 84 map projection. */
(() => {
  'use strict';
  const count=512;
  const longitude=x=>x/count*360-180;
  const latitude=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/count)))*180/Math.PI;
  const column=lon=>Math.floor((lon+180)/360*count);
  const row=lat=>Math.floor((1-Math.asinh(Math.tan(Math.max(-85,Math.min(85,lat))*Math.PI/180))/Math.PI)*count/2);
  const footprint=[longitude(243),latitude(176),longitude(259),latitude(145)];
  function intersects(view){
    return view[0]<footprint[2]&&view[2]>footprint[0]&&view[1]<footprint[3]&&view[3]>footprint[1];
  }
  const areas=[['urban','#dfdcd5'],['industrial','#d9d5d1'],['green','#d0dfbc'],['wood','#bad3a9'],['water','#b6d6e4']];
  const lines=[['river','#a4c8d7',.9],['rail','#a29e98',.8],['secondary','#d1bd92',1.2],['primary','#e0aa77',1.7],['motorway','#c58793',2.2]];
  class UKReferenceMap {
    constructor(changed){
      this.changed=changed;this.cache=new Map();this.pending=new Map();this.failed=new Set();
    }
    supports(view){
      if(!globalThis.DecompressionStream || !globalThis.UKReferenceTiles || !intersects(view))return false;
      const columns=Math.min(258,column(view[2]))-Math.max(243,column(view[0]))+1;
      const rows=Math.min(175,row(view[1]))-Math.max(145,row(view[3]))+1;
      return columns*rows<=100;
    }
    async load(key,y){
      try{
        const packed=Uint8Array.from(atob(UKReferenceTiles[key]),c=>c.charCodeAt(0));
        const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
        const tile=decodeMapTile(new Uint8Array(await new Response(stream).arrayBuffer()));
        const top=latitude(y),span=top-latitude(y+1),groups={};
        for(const [name,layer] of Object.entries(tile.layers)){
          const path=new Path2D(), projected=new Map();
          for(let i=0;i<layer.length;i++){
            const f=layer.feature(i);
            for(const part of f.loadGeometry()){
              for(let j=0;j<part.length;j++){
                const point=part[j],sourceY=point.y;
                let v=projected.get(sourceY);
                if(v===undefined){
                  v=(top-latitude(y+sourceY/layer.extent))/span;
                  projected.set(sourceY,v);
                }
                if(j)path.lineTo(point.x/layer.extent,v);else path.moveTo(point.x/layer.extent,v);
              }
              if(f.type===3)path.closePath();
            }
          }
          groups[name]=path;
        }
        this.cache.set(key,groups);
        if(this.cache.size>120)this.cache.delete(this.cache.keys().next().value);
      }catch{this.failed.add(key);}
      finally{this.pending.delete(key);this.changed();}
    }
    paint(c,view,t,kmPerPixel,fullRoads=false){
      const x0=Math.max(243,column(view[0])),x1=Math.min(258,column(view[2]));
      const y0=Math.max(145,row(view[3])),y1=Math.min(175,row(view[1]));
      const scale=Math.max(.62,Math.min(1.6,Math.sqrt(.09/kmPerPixel)));
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const key=x+'/'+y,groups=this.cache.get(key);
        if(!groups){
          if(UKReferenceTiles[key]&&!this.pending.has(key)&&!this.failed.has(key))this.pending.set(key,this.load(key,y));
          continue;
        }
        const left=t.ox+longitude(x)*t.sx,top=t.oy-latitude(y)*t.sy;
        const width=t.sx*360/count,height=t.sy*(latitude(y)-latitude(y+1));
        c.save();c.translate(left,top);c.scale(width,height);
        // Overlap the antialiased canvas clip by half a display pixel. Source tiles
        // contain buffered paths beyond the boundary to keep coasts and roads continuous.
        const px=.5/width,py=.5/height;
        c.beginPath();c.rect(-px,-py,1+2*px,1+2*py);c.clip();
        c.fillStyle='#eeeeda';c.fillRect(-px,-py,1+2*px,1+2*py);
        for(const [name,color] of areas){
          if(groups[name]){c.fillStyle=color;c.fill(groups[name]);}
        }
        c.lineJoin='round';c.lineCap='round';
        for(const [name,color,weight] of lines){
          if(fullRoads && ['secondary','primary','motorway'].includes(name))continue;
          if(groups[name]){
            c.strokeStyle=color;c.lineWidth=weight*scale/width;c.stroke(groups[name]);
          }
        }
        c.restore();
      }
    }
  }
  globalThis.UKReferenceMap=UKReferenceMap;
})();
