/* Project-local receiver classes, stored on the XYZ pixel grid (2^21 pixels per world).
   Only the clipped, reclassified study window is saved in a portable project. */
(function(root){
  'use strict';
  const world=2**21, maxCells=12000000, cache=new WeakMap();
  const classes=[1,1,3,2,2,4,1,1,1]; // open, water, forest, suburban, urban, dense, openings
  const xPixel=lon=>(lon+180)*world/360;
  const yPixel=lat=>(1-Math.asinh(Math.tan(Math.max(-85.05112878,Math.min(85.05112878,lat))*Math.PI/180))/Math.PI)*world/2;
  function decode(map){
    if(!map || typeof map!=='object')throw Error('Invalid receiver map.');
    if(cache.has(map))return cache.get(map);
    const {left,top,width,height,data}=map;
    if(map.format!=='receiver-classes-1'||![left,top,width,height].every(Number.isSafeInteger)||left<0||top<0||width<1||height<1||width*height>maxCells||left+width>world||top+height>world||typeof data!=='string'||data.length>4*Math.ceil(width*height/3))throw Error('Invalid receiver map dimensions or encoding.');
    const pixels=new Uint8Array(width*height),runs=atob(data);
    let pos=0;
    for(let i=0;i<runs.length;i++){
      const byte=runs.charCodeAt(i),category=byte>>5,count=(byte&31)+1;
      if(category>4||pos+count>pixels.length)throw Error('Invalid receiver class or run length.');
      pixels.fill(category,pos,pos+count);pos+=count;
    }
    if(pos!==pixels.length)throw Error('Incomplete receiver map.');
    cache.set(map,pixels);return pixels;
  }
  function at(map,lat,lon){
    if(!map)return 0;
    const x=Math.floor(xPixel(lon))-map.left,y=Math.floor(yPixel(lat))-map.top;
    if(x<0||y<0||x>=map.width||y>=map.height)return 0;
    return decode(map)[y*map.width+x];
  }
  function encode(pixels){
    let result='',chunk=[];
    for(let i=0;i<pixels.length;){
      const value=pixels[i];let end=i+1;
      while(end<i+32 && pixels[end]===value)end++;
      chunk.push(value*32+end-i-1);i=end;
      if(chunk.length===8192){result+=String.fromCharCode(...chunk);chunk=[];}
    }
    return btoa(result+String.fromCharCode(...chunk));
  }
  async function fromFiles(files,{west,south,east,north}){
    if(![west,south,east,north].every(Number.isFinite)||north<=south||west>=east||west< -180||east>180)throw Error('Zoom to a single study area and try again.');
    const left=Math.max(0,Math.floor(xPixel(west))),top=Math.max(0,Math.floor(yPixel(north)));
    const right=Math.min(world,Math.ceil(xPixel(east))),bottom=Math.min(world,Math.ceil(yPixel(south)));
    const width=right-left,height=bottom-top;
    if(width<=0||height<=0||width*height>maxCells)throw Error('Zoom closer before importing. The selected area exceeds 12 million receiver-map pixels.');
    const pixels=new Uint8Array(width*height),seen=new Set();
    for(const file of files){
      const m=/^(\d{4})(\d{4})\.gct$/i.exec(file.name);if(!m)continue;
      const x0=Number(m[1])*1024,y0=Number(m[2])*1024;
      const x1=Math.max(left,x0),x2=Math.min(right,x0+1024),y1=Math.max(top,y0),y2=Math.min(bottom,y0+1024);
      if(x1>=x2||y1>=y2)continue;
      if(seen.has(file.name.toLowerCase()))throw Error('Two input files have the same tile address.');
      seen.add(file.name.toLowerCase());
      if(file.size!==524288)throw Error('Unrecognised tile size for '+file.name+'.');
      const bytes=new Uint8Array(await file.arrayBuffer());
      for(let y=y1;y<y2;y++){
        const row=(y-y0)*512,output=(y-top)*width-left;
        for(let x=x1;x<x2;x++){
          const col=x-x0,code=(bytes[row+(col>>1)]>>((col&1)*4))&15;
          if(code>=classes.length)throw Error('Unrecognised receiver class in '+file.name+'.');
          pixels[output+x]=classes[code];
        }
      }
    }
    if(!seen.size)throw Error('No matching GCT receiver tiles cover this area.');
    const map={format:'receiver-classes-1',left,top,width,height,data:encode(pixels)};
    cache.set(map,pixels);return map;
  }
  root.ReceiverMap=Object.freeze({at,fromFiles,validate:map=>{decode(map);}});
  if(typeof module!=='undefined'&&module.exports)module.exports=root.ReceiverMap;
})(globalThis);
