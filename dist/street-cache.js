/* Keep recently viewed OpenFreeMap street tiles on this device for offline map use.
   The tile cache is optional, size-limited and separate from project storage. */
(function(root){
  'use strict';
  const limit=32*1024*1024, maxItems=1024;
  let opening;
  function database(){
    if(!opening)opening=new Promise(resolve=>{
      try{
        const rq=indexedDB.open('hyperion-rf-street-map',1);
        rq.onupgradeneeded=()=>{
          const db=rq.result;
          db.createObjectStore('tiles',{keyPath:'url'}).createIndex('stored','stored');
          db.createObjectStore('meta');
        };
        rq.onsuccess=()=>{const db=rq.result;db.onversionchange=()=>{db.close();opening=undefined;};resolve(db);};
        rq.onerror=rq.onblocked=()=>resolve(null);
      }catch{resolve(null);}
    });
    return opening;
  }
  async function read(store,key){
    const db=await database();if(!db)return null;
    return new Promise(resolve=>{
      try{
        const request=db.transaction(store).objectStore(store).get(key);
        request.onsuccess=()=>resolve(request.result??null);request.onerror=()=>resolve(null);
      }catch{resolve(null);}
    });
  }
  async function saveManifest(info){
    const db=await database();if(!db)return;
    try{db.transaction('meta','readwrite').objectStore('meta').put(info,'manifest');}catch{/* optional storage */}
  }
  async function saveTile(url,bytes){
    if(!(bytes instanceof ArrayBuffer)||!bytes.byteLength||bytes.byteLength>4*1024*1024)return;
    const db=await database();if(!db)return;
    // One read/write transaction covers accounting, eviction and insertion, including concurrent windows.
    return new Promise(resolve=>{
      try{
        const tx=db.transaction(['tiles','meta'],'readwrite'),tiles=tx.objectStore('tiles'),meta=tx.objectStore('meta');
        tx.oncomplete=tx.onabort=tx.onerror=()=>resolve();
        const exists=tiles.getKey(url);
        exists.onsuccess=()=>{
          if(exists.result!==undefined)return;
          const usage=meta.get('usage');
          usage.onsuccess=()=>{
            const totals=usage.result||{bytes:0,count:0};
            const insert=()=>{
              tiles.put({url,bytes,size:bytes.byteLength,stored:Date.now()});
              meta.put({bytes:totals.bytes+bytes.byteLength,count:totals.count+1},'usage');
            };
            if(totals.count<maxItems && totals.bytes+bytes.byteLength<=limit){insert();return;}
            const oldest=tiles.index('stored').openCursor();
            oldest.onsuccess=()=>{
              const cursor=oldest.result;
              if(!cursor){insert();return;}
              totals.bytes-=cursor.value.size;totals.count--;cursor.delete();
              if(totals.count<maxItems && totals.bytes+bytes.byteLength<=limit)insert();else cursor.continue();
            };
          };
        };
      }catch{resolve();}
    });
  }
  root.UKStreetCache=Object.freeze({manifest:()=>read('meta','manifest'),saveManifest,
    tile:async url=>(await read('tiles',url))?.bytes??null,saveTile});
})(globalThis);
