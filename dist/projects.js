/* Browser-local project storage. The current-project pointer and the project itself
   are committed in the same IndexedDB transaction. Project JSON is also portable. */
(function(root){
  'use strict';
  const key = 'hyperion-rf-planner-v1';
  const format = 'hyperion-rf-project';
  const uid = () => globalThis.crypto?.randomUUID?.() || ('p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  const names = {auto:'Automatic terrain (P.1812 / ITM)',p1812:'ITU-R P.1812-6',itm:'Longley-Rice (ITM)',terrain:'Single knife-edge diffraction','log-distance':'Log-distance','free-space':'Free space','uma-nlos':'3GPP UMa NLOS'};
  const usesTerrain = model => model === 'auto' || model === 'p1812' || model === 'itm' || model === 'terrain';
  const previousDefaults = {model:'log-distance', frequencyMHz:2330, bandwidthMHz:20,
    thresholdDbm:-110, radiusKm:7, exponent:2.75, receiverHeightM:1.5,
    receiverGainDbi:0, additionalLossDb:0, gridM:100};
  const initialReceiver = Object.freeze({lat:52.4080,lon:-1.5108});
  // The blank workspace the release before last saved on its first launch.
  const v3Defaults = {model:'p1812', mappedClutter:true, frequencyMHz:2330, bandwidthMHz:20, thresholdDbm:-110,
    radiusKm:10, exponent:2.75, receiverHeightM:1.5, receiverGainDbi:0, additionalLossDb:0, fadeMarginDb:0, gridM:50, gridMaxCells:262144};
  // Settings shared by every network: propagation, the calculation grid, the phone antenna and buildings.
  const sharedDefaults = Object.freeze({model:'auto', mappedClutter:true, radiusKm:10, exponent:2.75, receiverHeightM:1.5,
    receiverGainDbi:0, additionalLossDb:0, fadeMarginDb:0, gridM:50, gridMaxCells:262144, indoorLossMethod:'traditional', indoorProbability:50});
  const areaStudies = Object.freeze(['signal','server','service','technology','technology-indoor']);
  // A short, readable network ID that is free in this project, such as lte or lte-2.
  function networkId(rat,networks=[]){
    const taken=new Set(networks.map(n=>n.id));
    for(let i=1;;i++){const id=i===1?rat:rat+'-'+i;if(!taken.has(id))return id;}
  }
  // A new network of one technology. Without a carrier it takes the technology's usual band.
  function network(rat,networks=[],carrier={}){
    const same=networks.filter(n=>n.rat===rat).length;
    return {id:networkId(rat,networks),name:RF.rats[rat].label+(same?' '+(same+1):''),...RF.networkDefaults(rat,carrier)};
  }
  function create(name,example=false){
    const lte=network('lte',[],{band:'B40',frequencyMHz:2330,bandwidthMHz:20});
    const project = {
      format,version:1,name,description:'',sites:[],settings:{...sharedDefaults},networks:[lte],
      receiver:{...initialReceiver},measurements:[],terrainGrid:null,terrainName:''
    };
    if(example){
      project.description='Illustrative sites in Coventry, UK. These are hypothetical locations and radio settings.';
      const data=[
        ['tx-01','Radford',52.4262,-1.5255,25,43,13,150,160],
        ['tx-02','Stoke',52.4095,-1.4731,22,44,14,265,150],
        ['tx-03','Earlsdon',52.3950,-1.5350,24,44,13,55,165]
      ];
      project.sites=data.map(([id,name,lat,lon,heightM,powerDbm,gainDbi,azimuth,beamwidth])=>({...RF.site,id,name,lat,lon,heightM,powerDbm,gainDbi,azimuth,beamwidth,tilt:2,verticalBeamwidth:16,networkId:lte.id}));
    }
    return project;
  }
  function demo(){
    const p=create('Coventry demo',true);
    // A compact grid with a wide uplink allocation makes the return path visible.
    Object.assign(p.settings,{radiusKm:4,gridM:75,p1812ClutterMode:'receiver-table'});
    Object.assign(p.networks[0],{uplinkResourceBlocks:50,uplinkInterferenceMarginDb:6});
    p.description+=' This example models a 50-resource-block uplink with a 6 dB interference margin.';
    return p;
  }
  function upgradeEquipment(tx){
    if(!tx.equipmentId)return tx;
    const v=root.Equipment?.find(tx.equipmentId)?.variant;
    // Aurora243 used to share one ID between its panel kit and external feed.
    // Keep the saved antenna, pattern, limits and user adjustments together.
    if(v?.externalId && tx.antennaId && tx.antennaId!==root.Equipment.integratedId){
      return {...tx,equipmentId:v.externalId};
    }
    // The original M56 preset guessed 19 dBm per port and a fixed 12° cut.
    // Convert edited powers to preserve their link budget.
    if(tx.powerBasis!=null || v?.powerBasis!=='dual-eirp')return tx;
    const powerDbm=tx.powerDbm===19?v.powerDbm:tx.powerDbm+tx.gainDbi+RF.polarisationSplitDb;
    const next={...tx,powerBasis:v.powerBasis,powerDbm};
    if(tx.referenceSignalDbm!=null)next.referenceSignalDbm=tx.referenceSignalDbm+tx.gainDbi;
    if(tx.verticalBeamwidth===12)next.verticalBeamwidth=v.antenna.verticalBeamwidth;
    return next;
  }
  function upgrade(p){
    if(Array.isArray(p.networks)){
      const first=p.networks[0]?.id;
      const sites=p.sites.map(tx=>upgradeEquipment(!first||tx.networkId!=null?tx:{...tx,networkId:first}));
      return sites.some((tx,i)=>tx!==p.sites[i])?{...p,sites}:p;
    }
    // A legacy project holds one LTE carrier directly in its settings.
    const s=p.settings,explicit=RF.bandById(s.band);
    const band=explicit?.rat==='lte'?explicit:RF.inferBand('lte',s.frequencyMHz,s.bandwidthMHz);
    const carrier={rat:'lte',band:band?.id??null,duplexMode:band?.duplex??'fdd',frequencyMHz:s.frequencyMHz,bandwidthMHz:s.bandwidthMHz,thresholdDbm:s.thresholdDbm};
    for(const key of Object.keys(RF.uplinkDefaults))if(s[key]!==undefined)carrier[key]=s[key];
    if(carrier.duplexMode==='fdd')carrier.uplinkFrequencyMHz=band?RF.pairedUplinkMHz(band,s.frequencyMHz):s.frequencyMHz;
    const settings={...s};
    for(const key of [...RF.carrierKeys,'uplinkCheck'])delete settings[key];
    settings.indoorLossMethod??='traditional';settings.indoorProbability??=50;
    const {networkName,...rest}=p,id='lte';
    return {...rest,settings,networks:[{id,name:networkName||'4G LTE',...RF.completeNetwork(carrier)}],sites:p.sites.map(tx=>({...tx,networkId:id}))};
  }
  function isLegacyStarter(record){
    const p=record?.project;
    if(!p || record.workspaceVersion || p.name!=='Nuneaton coverage study' || p.sites.length!==3 ||
        p.measurements.length || p.terrainGrid) return false;
    // The first release autosaved its example on launch. Inspecting the map
    // moved the receiver without changing any network inputs.
    const {networks,...expected}=create(p.name,true);
    // Match only the original, unedited starter when migrating a legacy save.
    expected.description='Illustrative network, Warwickshire, UK';
    const historicSites=[
        ['tx-01','Weddington',52.5431,-1.4915,25,43,13,145,210],
        ['tx-02','Whitestone',52.5044,-1.4376,22,44,14,280,180],
        ['tx-03','Bedworth North',52.4948,-1.4928,24,44,13,20,190]
      ];
    expected.sites=historicSites.map(([id,name,lat,lon,heightM,powerDbm,gainDbi,azimuth,beamwidth])=>({...RF.site,id,name,lat,lon,heightM,powerDbm,gainDbi,azimuth,beamwidth,tilt:2,verticalBeamwidth:16}));
    expected.settings={...previousDefaults};
    return Object.keys(p).every(k=>Object.hasOwn(expected,k)) &&
      Object.keys(expected).every(k=>k==='receiver'||JSON.stringify(p[k])===JSON.stringify(expected[k]));
  }
  function reopen(record){
    const p=record.project;
    const fresh=()=>{const next=create(p.name);return {...p,settings:next.settings,networks:next.networks};};
    const same=(settings,defaults)=>Object.keys(settings).length===Object.keys(defaults).length &&
      Object.entries(defaults).every(([key,value])=>settings[key]===value);
    const blank=p.name==='Untitled LTE study' && !p.sites.length && !p.measurements.length && !p.terrainGrid &&
      !p.description && !p.networkName && !p.areaStudy && !p.networks;
    // The previous releases autosaved a blank workspace on their first launch.
    // Keep model choices in existing studies, imported projects and edited workspaces.
    if(record.workspaceVersion===3 && blank && !p.calculationView && same(p.settings,v3Defaults))return fresh();
    if(record.workspaceVersion===2 && blank && same(p.settings,previousDefaults))return fresh();
    return p;
  }
  function validate(p){
    if(![format,'open-rf-project','lodestar-rf-project'].includes(p?.format)||p.version!==1)throw Error('Choose a version 1 RF project JSON file.');
    RF.validateProject(p);
    if(p.sites.length>128)throw Error('A study supports up to 128 transmitters.');
    if(p.networkName!=null && (typeof p.networkName!=='string'||!p.networkName.trim()||p.networkName.length>200))throw Error('Enter an LTE network name of up to 200 characters.');
    if(p.areaStudy!=null && !areaStudies.includes(p.areaStudy))throw Error('Unknown area study type.');
    if(p.viewNetworkId!=null && (typeof p.viewNetworkId!=='string'||p.viewNetworkId.length>200))throw Error('Unknown coverage view network.');
    if(p.settings.gridMaxCells!==undefined && ![65536,262144,1048576].includes(p.settings.gridMaxCells))throw Error('Choose a supported calculation detail level.');
    if(p.calculationView!=null){
      const {west,east,south,north,gridM}=p.calculationView;
      if(![west,east,south,north,gridM].every(Number.isFinite) || east<=west || south>=north ||
         south< -90 || north>90 || west< -360 || east>360 || east-west>360.0000001 || gridM<25 || gridM>5000)throw Error('Invalid calculation view bounds or spacing.');
    }
    const locations=new Map();
    for(const tx of p.sites){
      for(const k of ['groupId','siteLabel','sectorLabel']){
        if(tx[k]!=null && (typeof tx[k]!=='string'||!tx[k].trim()||tx[k].length>200))throw Error('Each site and sector needs a valid name and identifier.');
      }
      if(tx.siteNotes!=null && (typeof tx.siteNotes!=='string'||tx.siteNotes.length>20000))throw Error('Site notes must be under 20,001 characters.');
      const key=tx.groupId||tx.id,prior=locations.get(key);
      if(prior&&(prior.lat!==tx.lat||prior.lon!==tx.lon))throw Error('Sectors at the same physical site must share its coordinates.');
      locations.set(key,tx);
    }
    if(!Number.isFinite(p.settings.gridM)||p.settings.gridM<25||p.settings.gridM>5000)throw Error('Grid spacing must be 25 to 5000 metres.');
    if(p.description!=null && (typeof p.description!=='string'||p.description.length>1400))throw Error('Project description must be at most 1400 characters.');
    if(!p.receiver||!Number.isFinite(p.receiver.lat)||Math.abs(p.receiver.lat)>90||!Number.isFinite(p.receiver.lon)||Math.abs(p.receiver.lon)>180)throw Error('The receiver requires valid WGS 84 coordinates.');
    if(!Array.isArray(p.measurements)||p.measurements.length>25000)throw Error('Use up to 25,000 measurement rows per project.');
    for(const m of p.measurements){
      if(!m||(m.requestedSiteId!=null&&(typeof m.requestedSiteId!=='string'||m.requestedSiteId.length>200))||!Number.isFinite(m.lat)||Math.abs(m.lat)>90||!Number.isFinite(m.lon)||Math.abs(m.lon)>180||!Number.isFinite(m.observed)||Math.abs(m.observed)>300||typeof m.label!=='string'||m.label.length>1000)throw Error('A measurement contains an invalid coordinate, label or signal level.');
    }
    if(p.terrainGrid)TerrainGrid.validate(p.terrainGrid);
    return p;
  }
  const dbPromise = new Promise(resolve=>{
    try {
      const open=indexedDB.open(key,1);
      open.onupgradeneeded=()=>{open.result.createObjectStore('projects',{keyPath:'id'});open.result.createObjectStore('meta');};
      open.onsuccess=()=>resolve(open.result);
      open.onerror=()=>resolve(null);
      open.onblocked=()=>resolve(null);
    } catch {resolve(null);}
  });
  async function lookup(store,method,arg){
    const db=await dbPromise;
    if(!db){
      if(store==='meta')return localStorage.getItem(key+'.current');
      if(method==='get')return JSON.parse(localStorage.getItem(key+'.'+arg)||'null');
      return Object.keys(localStorage).filter(k=>k.startsWith(key+'.')&&!k.endsWith('.current')).map(k=>JSON.parse(localStorage.getItem(k)));
    }
    return new Promise((resolve,reject)=>{const st=db.transaction(store).objectStore(store),rq=method==='getAll'?st.getAll():st.get(arg);rq.onsuccess=()=>resolve(rq.result);rq.onerror=()=>reject(rq.error);});
  }
  async function save(id,project){
    const data={id,name:project.name,updated:Date.now(),workspaceVersion:5,project},db=await dbPromise;
    if(!db){localStorage.setItem(key+'.'+id,JSON.stringify(data));localStorage.setItem(key+'.current',id);return;}
    return new Promise((resolve,reject)=>{
      const tr=db.transaction(['projects','meta'],'readwrite');
      tr.objectStore('projects').put(data);tr.objectStore('meta').put(id,'current');
      tr.oncomplete=resolve;tr.onerror=tr.onabort=()=>reject(tr.error||Error('Local storage is unavailable.'));
    });
  }
  root.Projects=Object.freeze({uid,names,usesTerrain,format,initialReceiver,sharedDefaults,areaStudies,networkId,network,create,demo,upgrade,isLegacyStarter,reopen,validate,save,read:id=>lookup('projects','get',id),current:()=>lookup('meta','get','current'),list:()=>lookup('projects','getAll')});
})(globalThis);
