/* Exact, optional prediction caches. A cached field belongs to one engine/data revision and one set of RF inputs. */
(function(root){
  'use strict';
  // Update with tools/update_engine_revision.cjs when any calculation input source changes.
  const engine = '752793845b8e8689fc618483bcd9184b7befcd11b98ca58e7e315ba53353763d';
  const hex = bytes => Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('');
  const digest = async data => hex(await crypto.subtle.digest('SHA-256',data));
  function stable(value){
    if(Array.isArray(value))return value.map(stable);
    if(value && typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])]));
    return value;
  }
  async function inputKey(p){
    const inputs=[engine,p.settings,p.sites,p.terrainGrid??null,p.calculationView??null,...(p.networks?[p.networks]:[])];
    return digest(new TextEncoder().encode(JSON.stringify(stable(inputs))));
  }
  // Keep derived data apart from user projects. Storage failures can always fall back to calculation.
  let database;
  function db(){
    if(!database)database=new Promise(resolve=>{
      try{
        const request=indexedDB.open('hyperion-rf-coverage',1);
        request.onupgradeneeded=()=>request.result.createObjectStore('results');
        request.onsuccess=()=>resolve(request.result);request.onerror=request.onblocked=()=>resolve(null);
      }catch{resolve(null);}
    });
    return database;
  }
  async function read(id,key){
    const store=await db();if(!store)return null;
    return new Promise(resolve=>{
      try{
        const request=store.transaction('results').objectStore('results').get(id);
        request.onsuccess=()=>resolve(request.result?.key===key?request.result.grid:null);
        request.onerror=()=>resolve(null);
      }catch{resolve(null);}
    });
  }
  async function write(id,key,result){
    const store=await db();if(!store||!key)return;
    const {settings,sites,networks,projectName,...grid}=result;
    return new Promise(resolve=>{
      try{
        const tx=store.transaction('results','readwrite');
        tx.oncomplete=tx.onerror=tx.onabort=()=>resolve();
        tx.objectStore('results').put({key,grid},id);
      }catch{resolve();}
    });
  }
  root.CoverageCache=Object.freeze({inputKey,read,write,engine});
})(globalThis);
