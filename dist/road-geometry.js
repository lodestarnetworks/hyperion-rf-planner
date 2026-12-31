/* Shared by the street worker and the local fallback. Geometry stays in tile
   coordinates so panning does not recreate line features or road name strings. */
function createRoadGeometry(){
  'use strict';
  const z=11,n=2**z,extent=8192,divisions=8;
  const types=['local','minor','secondary','primary','motorway'];
  const widths=[1.5,2,2.5,3,3.6],colors=['#fff','#fffdf0','#f6e3ad','#f1ba83','#db95a0'];
  const decoder=new TextDecoder(),rows=new Map();
  const latitude=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI;
  function projection(y){
    if(rows.has(y))return rows.get(y);
    const north=latitude(y),height=north-latitude(y+1),ordinate=new Float32Array(extent+1);
    for(let i=0;i<=extent;i++)ordinate[i]=(north-latitude(y+i/extent))/height;
    const result={north,height,ordinate};
    if(rows.size>=16)rows.delete(rows.keys().next().value);
    rows.set(y,result);return result;
  }
  function cell(v){return Math.max(0,Math.min(divisions-1,Math.floor(v*divisions)));}
  async function unpack(encoded,x,y){
    let compressed;
    if(typeof Uint8Array.fromBase64==='function')compressed=Uint8Array.fromBase64(encoded);
    else{
      const binary=atob(encoded);compressed=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)compressed[i]=binary.charCodeAt(i);
    }
    const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    let pos=0,used=0;
    function integer(){
      let value=0;
      for(let shift=0;pos<bytes.length&&shift<32;shift+=7){
        const b=bytes[pos++];value+=(b&127)*2**shift;if(b<128)return value;
      }
      throw Error('Invalid road tile integer');
    }
    const coord=new Int16Array(bytes.length),names=[''],ids=new Map([['',0]]),records=[];
    const bins=Array.from({length:divisions**2},()=>[]),{ordinate}=projection(y);
    while(pos<bytes.length){
      const kind=bytes[pos++],size=integer();
      if(kind>=types.length||pos+size>bytes.length)throw Error('Invalid road tile feature');
      const name=size?decoder.decode(bytes.subarray(pos,pos+size)):'';
      pos+=size;
      let id=ids.get(name);
      if(id===undefined){id=names.length;names.push(name);ids.set(name,id);}
      const length=integer();
      if(length<2||length>(bytes.length-pos)/2)throw Error('Invalid road tile geometry');
      const start=used,feature=records.length/4;
      let a=0,b=0,best=0,anchor=0;
      for(let i=0;i<length;i++){
        const da=integer(),db=integer(),nextA=a+((da>>>1)^-(da&1)),nextB=b+((db>>>1)^-(db&1));
        if(nextA<0||nextA>extent||nextB<0||nextB>extent)throw Error('Out-of-bounds road geometry');
        if(id&&i){
          const dx=(nextA-a)/extent,dy=ordinate[nextB]-ordinate[b],distance=dx*dx+dy*dy;
          if(distance>best){best=distance;anchor=used-2;}
        }
        coord[used++]=a=nextA;coord[used++]=b=nextB;
      }
      records.push(start,kind,id,anchor);
      if(best){
        const bx=cell((coord[anchor]+coord[anchor+2])/(2*extent));
        const by=cell((ordinate[coord[anchor+1]]+ordinate[coord[anchor+3]])/2);
        bins[by*divisions+bx].push(feature);
      }
    }
    const labelOffsets=new Uint32Array(bins.length+1);
    for(let j=0;j<bins.length;j++){
      bins[j].sort((a,b)=>records[b*4+1]-records[a*4+1]);
      labelOffsets[j+1]=labelOffsets[j]+bins[j].length;
    }
    const labels=new Uint32Array(labelOffsets[bins.length]);
    bins.forEach((ids,i)=>labels.set(ids,labelOffsets[i]));
    return {x,y,z,extent,names,coords:coord.slice(0,used),records:Uint32Array.from(records),labelOffsets,labels};
  }
  function groups(tile){
    const {records,coords}=tile,{ordinate}=projection(tile.y),bins=[];
    for(let i=0;i<records.length;i+=4){
      const start=records[i],end=records[i+4]??coords.length,kind=records[i+1];
      const index=cell(ordinate[coords[start+1]])*divisions+cell(coords[start]/extent);
      let bin=bins[index];
      if(!bin)bins[index]=bin={paths:[],left:1,top:1,right:0,bottom:0};
      const path=bin.paths[kind]||(bin.paths[kind]=new Path2D());
      for(let p=start;p<end;p+=2){
        const x=coords[p]/extent,y=ordinate[coords[p+1]];
        if(p===start)path.moveTo(x,y);else path.lineTo(x,y);
        if(x<bin.left)bin.left=x;if(x>bin.right)bin.right=x;
        if(y<bin.top)bin.top=y;if(y>bin.bottom)bin.bottom=y;
      }
    }
    return bins.filter(Boolean);
  }
  function paint(surface,bins,part,context){
    const {col,row,split,pixels,zoom,dpr}=part,world=split*pixels,scale=Math.max(.7,Math.min(1.7,.84+.14*(zoom-12)));
    const c=context || surface.getContext('2d');
    c.setTransform(world,0,0,world,-col*pixels,-row*pixels);
    c.lineJoin='round';c.lineCap='round';
    const margin=5*dpr/world,left=col/split-margin,right=(col+1)/split+margin;
    const top=row/split-margin,bottom=(row+1)/split+margin;
    const visible=bins.filter(bin=>bin.left<=right&&bin.right>=left&&bin.top<=bottom&&bin.bottom>=top);
    for(const casing of [true,false])for(let k=0;k<types.length;k++){
      c.lineWidth=(scale*widths[k]+(casing?.85:0))*dpr/world;
      c.strokeStyle=casing?'#b9b1a1':colors[k];
      for(const bin of visible)if(bin.paths[k])c.stroke(bin.paths[k]);
    }
  }
  function appendLabels(tile,dest,x,y,w,h,viewW,viewH,zoom){
    const {coords,records,names,labels,labelOffsets}=tile,{ordinate}=projection(tile.y);
    const x0=cell(-x/w),x1=cell((viewW-x)/w),y0=cell(-y/h),y1=cell((viewH-y)/h);
    for(let by=y0;by<=y1;by++)for(let bx=x0;bx<=x1;bx++){
      const index=by*divisions+bx;
      for(let j=labelOffsets[index];j<labelOffsets[index+1];j++){
        const i=labels[j]*4,kind=records[i+1];if(zoom<14&&kind<2)break;
        const a=records[i+3],cx=x+(coords[a]+coords[a+2])/(2*extent)*w,cy=y+(ordinate[coords[a+1]]+ordinate[coords[a+3]])*.5*h;
        if(cx<=0||cx>=viewW||cy<=8||cy>=viewH-16)continue;
        const dx=(coords[a+2]-coords[a])/extent*w,dy=(ordinate[coords[a+3]]-ordinate[coords[a+1]])*h;
        if(dx*dx+dy*dy<16)continue; // Even the label padding needs more than four pixels.
        dest.push({label:names[records[i+2]],x:cx,y:cy,dx,dy,priority:widths[kind]});
      }
    }
  }
  return {unpack,projection,types,groups,paint,appendLabels};
}
function runRoadWorker(engineFactory){
  'use strict';
  const geometry=engineFactory(),tiles=new Map();
  const canPaint=typeof OffscreenCanvas==='function'&&typeof Path2D==='function'&&
    Boolean(new OffscreenCanvas(1,1).getContext('2d'));
  self.onmessage=async({data})=>{
    const {job,key,op}=data;
    try{
      if(op==='forget'){tiles.delete(key);return;}
      if(op==='decode'){
        const tile=await geometry.unpack(data.encoded,data.x,data.y);
        if(canPaint)tiles.set(key,geometry.groups(tile));
        const buffers=[tile.coords,tile.records,tile.labels,tile.labelOffsets].map(array=>array.buffer);
        self.postMessage({job,value:tile,canPaint},buffers);
      }else{
        const bins=tiles.get(key);if(!bins)throw Error('Road geometry expired');
        const {part}=data,canvas=new OffscreenCanvas(part.pixels,part.pixels);
        const ink=canvas.getContext('2d',{willReadFrequently:true});
        geometry.paint(canvas,bins,part,ink);
        const pixels=ink.getImageData(0,0,part.pixels,part.pixels);
        self.postMessage({job,value:pixels,canPaint},[pixels.data.buffer]);
      }
    }catch(error){self.postMessage({job,error:String(error)});}
  };
}
if(typeof module!=='undefined'&&module.exports)module.exports={createRoadGeometry,runRoadWorker};
