/* Project tree and inspectors for the multi-technology desktop workspace. Each radio
   sector remains an RF record on one network, so project files and field-log IDs still work. */
(() => {
  'use strict';
  const el=id=>document.getElementById(id);
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const glyph=name=>'<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
  const pretty=(n,d=0)=>Number.isFinite(n)?n.toLocaleString('en-GB',{maximumFractionDigits:d}):'N/A';
  const identity=tx=>tx.groupId||tx.id;
  const sectorName=tx=>tx.sectorLabel||'Sector 1';
  const sections=[
    ['info','Project Information','info'],['settings','Settings','settings'],['geo','Geo Data','geo'],
    ['propagation','Propagation Model','model'],['compare','Compare Coverage','results'],
    ['layers','Map Layers','layers'],['measurements','Measurements','pin'],['reports','Reports','report'],
    ['point','Point Analysis','cross'],['networks','Networks','network'],['sites','Sites','sitegroup']
  ];
  function groups(sites){
    const byId=new Map();
    for(const tx of sites){
      const id=identity(tx);
      if(!byId.has(id))byId.set(id,{id,name:tx.siteLabel||tx.name,lat:tx.lat,lon:tx.lon,notes:tx.siteNotes||'',items:[]});
      byId.get(id).items.push(tx);
    }
    return [...byId.values()];
  }
  function field(name,label,value,unit='',attributes=''){
    return '<label class="prop-row"><span>'+escape(label)+'</span><input type="number" step="any" required name="'+name+'" value="'+escape(value)+'" '+attributes+'><small>'+escape(unit)+'</small></label>';
  }
  function textField(name,label,value,max=200){
    return '<label class="prop-row"><span>'+escape(label)+'</span><input name="'+name+'" value="'+escape(value)+'" maxlength="'+max+'" required></label>';
  }
  function choices(name,label,items,current){
    return '<label class="prop-row"><span>'+escape(label)+'</span><select name="'+name+'">'+items.map(([v,label])=>'<option value="'+escape(v)+'" '+(String(v)===String(current)?'selected':'')+'>'+escape(label)+'</option>').join('')+'</select></label>';
  }
  const groupBox=(label,body)=>'<fieldset><legend>'+escape(label)+'</legend>'+body+'</fieldset>';
  function table(head,rows){
    return '<table class="prop-table"><thead><tr>'+head.map(x=>'<th>'+escape(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+escape(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  }
  const note=s=>'<p class="prop-note">'+escape(s)+'</p>';
  function action(key,label,icon){
    return '<button type="button" class="prop-action" data-act="'+key+'" aria-label="'+escape(label)+'" title="'+escape(label)+'">'+(icon?glyph(icon):'')+'<span class="prop-command-label">'+escape(label)+'</span></button>';
  }
  const tools=(...items)=>'<div class="prop-tools">'+items.join('')+'</div>';
  const numeric=(data,keys)=>Object.fromEntries(keys.map(k=>[k,Number(data.get(k))]));

  const networkOf=(project,tx)=>tx.networkId??project.networks[0].id;
  // Radio presets in three steps: the radio, its model for one band, then its antenna.
  const radioGroups=[['nr','5G NR'],['lte','4G LTE'],['umts','3G UMTS'],['gsm','2G GSM']];
  const centreOf=variant=>(variant.minMHz+variant.maxMHz)/2;
  const watts=dbm=>{const w=10**((dbm-30)/10);return w>=1?pretty(w,w<10?1:0)+' W':pretty(w*1000)+' mW';};
  // A closed native select only shows the selected item, so include the vendor there too.
  function vendorOptions(items,category,current,nameOf){
    const groups=new Map();
    for(const item of items){
      if(!groups.has(item.vendor))groups.set(item.vendor,[]);
      groups.get(item.vendor).push(item);
    }
    let html='';
    for(const [vendor,models] of groups){
      html+='<optgroup label="'+escape(vendor+' '+category)+'">';
      for(const item of models){
        const name=nameOf(item),label=name.startsWith(vendor+' ')?name:vendor+' '+name;
        html+='<option value="'+escape(item.id)+'"'+(item.id===current?' selected':'')+'>'+escape(label)+'</option>';
      }
      html+='</optgroup>';
    }
    return html;
  }
  function radioOptions(current){
    let html='<option value="">Custom equipment</option>';
    for(const [rat,label] of radioGroups){
      html+=vendorOptions(Equipment.radios.filter(r=>r.rat===rat),label,current,r=>{
        if(r.vendor==='Baicells')return r.name+(r.variants.every(v=>v.antenna)?' (integrated antenna)':' (external antenna)');
        return r.name+(r.vendor==='cellXica'?' ('+label+')':'')+(r.projectBand?', project band':'');
      });
    }
    return html;
  }
  function variantLabel(variant){
    const marks=[...new Set((variant.certifications||[]).map(c=>c.split(' ')[0]))];
    return (variant.projectBand?'Project ':'')+variant.band+', '+variant.model+', '+pretty(variant.minMHz,1)+' to '+pretty(variant.maxMHz,1)+' MHz'+(variant.duplexMode==='fdd'?' downlink':'')+
      (variant.powerBasis==='dual-eirp'?', '+variant.powerDbm+' dBm peak EIRP':', '+variant.ports+' × '+watts(variant.powerDbm))+
      (variant.cbsdCategory?', CBRS Category '+variant.cbsdCategory:'')+(marks.length?', '+marks.join(' and '):'');
  }
  // External antennas carry the countries where a seller had them in stock.
  function antennaLabel(antenna,variant,frequencyMHz=centreOf(variant)){
    const shape=Equipment.pattern(antenna,frequencyMHz)||Equipment.pattern(antenna,centreOf(variant))||{};
    if(variant.powerBasis==='dual-eirp')return 'Integrated array, ±60° steering, '+shape.gainDbi+' dBi';
    const markets=[...new Set((antenna.stock||[]).map(s=>s.market))];
    return (antenna.integrated?'Integrated antenna':antenna.vendor+' '+antenna.model)+', '+(shape.beamwidth===360?'omnidirectional':shape.beamwidth+'°')+
      ', '+shape.gainDbi+' dBi'+(antenna.integrated?'':', '+antenna.ports+(antenna.ports===1?' port':' ports'))+(markets.length?', sellers '+markets.join(' '):'')+
      (!antenna.integrated&&antenna.maxPowerW==null?', check power rating':'');
  }
  // A multi-band panel can have different gains and widths across one radio model's range.
  function labelAntennas(form,variant,frequencyMHz){
    const menu=form.elements.antennaId,key=variant.id+'|'+frequencyMHz;
    if(menu.dataset.patternKey===key)return;
    menu.dataset.patternKey=key;
    menu.dataset.frequency=frequencyMHz;
    globalThis.EquipmentLinks?.render(form,variant,menu.value,frequencyMHz);
    for(const option of menu.options){
      const antenna=Equipment.antennaOf(option.value);
      if(antenna)option.textContent=antennaLabel(antenna,variant,frequencyMHz);
    }
  }
  function equipmentFields(variantId){
    const found=Equipment.find(variantId);
    return '<label class="prop-row"><span>Equipment</span><select name="radioId">'+radioOptions(found?.radio.id||'')+'</select></label>'+
      '<label class="prop-row" hidden><span>Model and band</span><select name="equipmentId" disabled></select></label>'+
      '<label class="prop-row" hidden><span>Antenna</span><span data-integrated-antenna hidden></span><select name="antennaId" disabled></select></label><div data-equipment-links></div>';
  }
  // Lists the models of the chosen radio and the antennas of the chosen model. Returns the current choice.
  function bindEquipment(form,variantId,antennaId,networks,changed){
    const {radioId,equipmentId,antennaId:antenna}=form.elements;
    const syncProjectBands=()=>{
      for(const option of radioId.options){
        const radio=Equipment.radioOf(option.value);
        if(!radio?.projectBand)continue;
        const available=Equipment.modelsFor(radio,networks());
        option.dataset.models=available.map(v=>v.id).join(' ');
        option.disabled=!available.length;
        option.textContent=radio.vendor+' '+radio.name+' (LTE), '+(available.length?'verify project band':'requires an LTE network with a named band and matching antenna');
      }
    };
    const models=keep=>{
      const radio=Equipment.radioOf(radioId.value);
      const available=Equipment.modelsFor(radio,networks());
      equipmentId.innerHTML=available.map(v=>'<option value="'+escape(v.id)+'">'+escape(variantLabel(v))+'</option>').join('');
      if(radio){
        // Prefer the current network when choosing a family, never override a saved model.
        const match=available.find(v=>v.id===keep)||
          networks().map(n=>available.find(v=>Equipment.supportsCarrier(v,n))).find(Boolean);
        if(match)equipmentId.value=match.id;
      }
      equipmentId.closest('label').hidden=equipmentId.disabled=!radio;
    };
    const antennas=keep=>{
      const variant=Equipment.find(equipmentId.disabled?'':equipmentId.value)?.variant,list=Equipment.antennasFor(variant);
      const group=(title,items)=>items.length?'<optgroup label="'+title+'">'+items.map(a=>'<option value="'+escape(a.id)+'">'+escape(antennaLabel(a,variant))+'</option>').join('')+'</optgroup>':'';
      delete antenna.dataset.patternKey;
      delete antenna.dataset.frequency;
      antenna.innerHTML=group('Built in',list.filter(a=>a.integrated))+group('Sector antennas',list.filter(a=>!a.integrated&&a.type!=='omni'))+
        group('Omnidirectional antennas',list.filter(a=>!a.integrated&&a.type==='omni'));
      if(list.some(a=>a.id===keep))antenna.value=keep;
      const panel=form.querySelector('[data-integrated-antenna]');
      antenna.closest('label').hidden=!variant;
      antenna.hidden=antenna.disabled=!variant||!!variant.antenna;
      panel.hidden=!variant?.antenna;
      panel.textContent=panel.hidden?'':antenna.selectedOptions[0].textContent;
      globalThis.EquipmentLinks?.render(form,variant,antenna.value);
    };
    syncProjectBands();
    models(variantId);antennas(antennaId);
    form.elements.networkId?.addEventListener('change',()=>{
      syncProjectBands();
      form.querySelector('[data-equipment-links] details')?.dispatchEvent(new Event('refreshmodels'));
      const selected=Equipment.radioOf(radioId.value);
      if(selected?.projectBand&&Equipment.modelsFor(selected,networks()).length){
        models(equipmentId.value);antennas(antenna.value);
      }
    });
    radioId.onchange=()=>{
      // Keep the order code when changing only the feed, even when two models cover the carrier.
      const previous=Equipment.find(equipmentId.value)?.variant;
      const paired=previous?.externalId || (previous && Equipment.radioOf(radioId.value)?.variants.find(v=>v.externalId===previous.id)?.id);
      models(paired);antennas(null);changed();
    };
    equipmentId.onchange=()=>{antennas(antenna.value);changed();};
    antenna.onchange=event=>{
      globalThis.EquipmentLinks?.render(form,Equipment.find(equipmentId.value)?.variant,antenna.value);
      changed(event);
    };
    return ()=>{
      const found=Equipment.find(equipmentId.disabled?'':equipmentId.value);
      return found?{...found,antenna:Equipment.antennaFor(found.variant,antenna.value)}:null;
    };
  }
  // The networks a radio model can join.
  const joinable=(project,variant)=>project.networks.filter(n=>Equipment.supportsCarrier(variant,n));
  // A power limit's level: EIRP in its reference bandwidth, per MHz, or per channel, and any density cap.
  const perText=limit=>limit.referenceMHz===1?' dBm/MHz':' dBm'+(limit.referenceMHz?' per '+limit.referenceMHz+' MHz':'');
  const limitText=limit=>limit.maxEirpDbm+perText(limit)+' EIRP'+(limit.psdDbmPerMHz!=null?' and '+limit.psdDbmPerMHz+' dBm/MHz':'');
  const limitLabel=limit=>limit.name+', '+limitText(limit);
  const limitMenu=(list,preferred)=>list.length?choices('limitId','Power limit',[['','None'],...list.map(l=>[l.id,limitLabel(l)])],preferred):'';
  const sectorCap=(limit,unit,variant,network)=>Math.floor((Equipment.powerCap(limit,{...unit,ports:variant.ports},network.bandwidthMHz)+1e-9)*100)/100;
  function checkPower(limit,unit,variant,network){
    const cap=sectorCap(limit,unit,variant,network);
    if(cap<variant.minPowerDbm){
      const advice=variant.antenna?'Choose another radio configuration or review the power limit.':'Choose a lower-gain antenna or review the power limit.';
      throw Error('Even at its lowest power of '+variant.minPowerDbm+' dBm per port, '+variant.name+' with this antenna exceeds '+limit.name+'. '+advice);
    }
    if(unit.powerDbm>cap)throw Error(limit.name+' allows up to '+cap+' dBm per port with this antenna. Lower the sector power or review the power limit.');
  }
  // A retuned carrier may cross an antenna pattern boundary or lower the power cap.
  // Preserve manually edited pattern fields and never increase the saved power.
  function retuneSector(tx,previous,next){
    const found=Equipment.find(tx.equipmentId);
    if(!found)return tx;
    const {variant}=found,antenna=Equipment.antennaFor(variant,tx.antennaId);
    const before=Equipment.pattern(antenna,previous.frequencyMHz),after=Equipment.pattern(antenna,next.frequencyMHz);
    const unit={...tx};
    if(before&&after){
      for(const field of ['gainDbi','beamwidth','verticalBeamwidth','electricalTilt','frontToBackDb']){
        const fallback=field==='electricalTilt'?0:null;
        if((tx[field]??fallback)!==(before[field]??fallback))continue;
        if(after[field]==null)delete unit[field];
        else unit[field]=after[field];
      }
    }
    const limit=Equipment.regulationById(tx.limitId);
    if(limit){
      if(!Equipment.regulationsFor(next).includes(limit))throw Error(tx.name+' uses '+limit.name+', which does not cover this carrier. Review the power limit on that sector before retuning.');
      unit.powerDbm=Math.min(unit.powerDbm,sectorCap(limit,unit,variant,next));
      checkPower(limit,unit,variant,next);
    }
    return unit;
  }
  // EIRP of one sector against each power limit that covers its carrier.
  function eirpText(tx,network,region=''){
    const found=Equipment.find(tx.equipmentId),ports=found?.variant.ports??1,limits=Equipment.regulationsFor(network,'base',region);
    if(!limits.length)return '';
    return limits.map(limit=>{
      const check=Equipment.compliance(limit,{...tx,ports},network.bandwidthMHz);
      const level=pretty(check.eirpDbm,1)+perText(limit)+(limit.psdDbmPerMHz!=null?' and '+pretty(check.densityDbmPerMHz,1)+' dBm/MHz':'');
      return limit.name+': '+level+' EIRP, '+(check.within?'within its limit.':'above its '+limitText(limit)+'. '+pretty(Math.floor(check.capDbm*10)/10,1)+' dBm per port meets it.');
    }).join(' ')+(found?'':' Counts one antenna port; a preset radio counts all its ports.');
  }
  // Keep CBRS receivers together within each manufacturer's catalogue.
  function receiverOptions(current){
    const nameOf=r=>r.name+', '+r.model;
    return '<option value="">Handheld phone</option>'+
      vendorOptions(Equipment.receivers.filter(r=>r.cbsdCategory),'outdoor CPE, US CBRS',current,nameOf)+
      vendorOptions(Equipment.receivers.filter(r=>!r.cbsdCategory),'outdoor CPE',current,nameOf);
  }
  // A network with a CPE's antenna gain and transmit power, or with handheld values where the CPE cannot use it.
  function withReceiver(network,receiver,region=''){
    const {receiverGainDbi,...handheld}=network,on=Equipment.receiverOn(receiver,network,region);
    if(on)return {...handheld,receiverGainDbi:on.gainDbi,uePowerDbm:on.powerDbm};
    return receiverGainDbi===undefined?network:{...handheld,uePowerDbm:RF.completeNetwork({rat:network.rat,band:network.band}).uePowerDbm};
  }
  // What a CPE gives each network, and why its power is lower where a limit applies.
  function receiverText(receiver,networks,region='',saved=false){
    return networks.map(n=>{
      const on=Equipment.receiverOn(receiver,n,region);
      if(!on)return n.name+' is outside its bands and keeps handheld values.';
      if(saved&&n.receiverGainDbi!==undefined&&(n.receiverGainDbi!==on.gainDbi||n.uePowerDbm!==on.powerDbm)){
        return n.name+': '+n.receiverGainDbi+' dBi, '+pretty(n.uePowerDbm,2)+' dBm (custom).';
      }
      let text=n.name+': '+on.gainDbi+' dBi, '+pretty(on.powerDbm,2)+' dBm';
      if(on.powerDbm<on.maxPowerDbm-0.005)text+=', because '+on.limit.name+' allows '+pretty(on.powerDbm+on.gainDbi,1)+' dBm EIRP in a '+
        pretty(on.occupiedMHz,2)+' MHz uplink ('+limitText(on.limit)+')';
      return text+'.';
    }).join(' ');
  }
  const cpeHeightM=6;
  function carrierLabel(n){
    const band=n.band?RF.bandById(n.band):null;
    return (band?band.id+' ':'')+n.frequencyMHz+' MHz '+(n.duplexMode||'fdd').toUpperCase();
  }
  // Sector labels carry the technology when a project has more than one network.
  function sectorTag(network,networks){
    if(networks.length<2)return '';
    const short=RF.rats[network.rat].short;
    return networks.filter(n=>n.rat===network.rat).length>1?short+' '+(network.band||network.name):short;
  }
  function taggedLabel(label,network,networks){
    const tag=sectorTag(network,networks),base=label.replace(/ (?:[2-5]G)(?: .*)?$/,'');
    return tag?(base+' '+tag).slice(0,200):base;
  }
  function radioFields(project,variantId,antennaId){
    const networks=project.networks;
    const choose=networks.length>1?'<fieldset class="equipment-options" data-custom-options><legend>Networks at this site</legend>'+
      networks.map(n=>'<label class="layer-choice"><input type="checkbox" name="siteNetworks" value="'+escape(n.id)+'" checked>'+escape(n.name)+' <small>'+escape(carrierLabel(n))+'</small></label>').join('')+
      note('Each network gets an omnidirectional sector with typical power for its technology. Edit each sector afterwards.')+'</fieldset>':'';
    return groupBox('Base station',equipmentFields(variantId)+choose+
      '<fieldset class="equipment-options" data-preset-options><legend>Sector layout</legend>'+
      choices('radioCount','Radio units',[1,2,3,4].map(n=>[n,n+(n===1?' sector':' sectors')]),1)+
      field('firstBearing','Sector 1 azimuth',0,'° true','min="0" max="360"')+
      [2,3,4].map(n=>'<div data-radio-bearing hidden>'+field('azimuth'+n,'Sector '+n+' azimuth','','° true','min="0" max="360" disabled')+'</div>').join('')+
      '<button type="button" class="prop-action" data-even-spacing hidden>Space sectors evenly</button>'+
      '<div class="sector-compass"><button type="button" data-compass aria-label="Aim sector 1 on compass" title="Tap a direction to aim. Arrow keys adjust the bearing."></button>'+
      '<div><output data-bearings></output><p data-aim-hint></p></div></div>'+
      field('mountHeight','Mount height AGL',RF.site.heightM,'m','min=".1" max="1000"')+
      field('mountTilt','Mechanical downtilt',0,'°','min="-90" max="90"')+
      '<p class="prop-note" data-equipment-note></p><div data-carrier></div></fieldset>');
  }
  // Join a network the radio can transmit, or put it on a new carrier. In a project without
  // sites the only network takes the radio's technology and carrier instead.
  function carrierSection(project,variant){
    const networks=project.networks,matches=joinable(project,variant);
    const takeover=!project.sites.length&&networks.length===1&&!matches.length;
    const carrier=Equipment.defaultCarrier(variant),fdd=carrier.duplexMode==='fdd';
    const options=[...matches.map(n=>[n.id,'Join '+n.name+', '+carrierLabel(n)]),
      [takeover?'#takeover':'#new',takeover?'Set '+networks[0].name+' to a new carrier':'Add a network on a new carrier']];
    if(variant.projectBand)options.pop(); // use a project carrier only
    return choices('targetNetwork','Network',options,options[0][0])+
      '<div data-new-carrier>'+field('carrierMHz',fdd?'Downlink centre':'Carrier centre',carrier.frequencyMHz,'MHz','min="'+variant.minMHz+'" max="'+variant.maxMHz+'"')+
      choices('carrierBandwidth','Channel width',variant.bandwidthsMHz.map(w=>[w,w===0.2?'200 kHz':w+' MHz']),carrier.bandwidthMHz)+
      (variant.rat==='nr'&&(variant.scsKHz||[]).length>1?choices('carrierScs','Subcarrier spacing',variant.scsKHz.map(s=>[s,s+' kHz']),carrier.scsKHz):'')+
      '</div><div data-limit></div>';
  }
  // The carrier the new sectors will use: the joined network's, or the one entered here.
  function chosenCarrier(form,project,variant){
    const {targetNetwork,carrierMHz,carrierBandwidth,carrierScs}=form.elements;
    if(targetNetwork&&!targetNetwork.value.startsWith('#'))return project.networks.find(n=>n.id===targetNetwork.value)||null;
    const carrier={...Equipment.defaultCarrier(variant),frequencyMHz:carrierMHz?.valueAsNumber,bandwidthMHz:Number(carrierBandwidth?.value)};
    if(carrierScs)carrier.scsKHz=Number(carrierScs.value);
    if(carrier.duplexMode==='fdd'&&Number.isFinite(carrier.frequencyMHz))carrier.uplinkFrequencyMHz=RF.pairedUplinkMHz(RF.bandById(carrier.band),carrier.frequencyMHz);
    return carrier;
  }
  // The same coverage views as the toolbar: one network's service, signal or best server, or the best technology.
  function viewSelect(project,state){
    const networks=project.networks,option=(value,label)=>'<option value="'+escape(value)+'">'+escape(label)+'</option>';
    let html=networks.length>1?'<optgroup label="All networks">'+option('technology|','Best technology outdoors')+option('technology-indoor|','Best technology indoors')+'</optgroup>':'';
    for(const n of networks){
      const items=option('service|'+n.id,'Indoor and outdoor')+option('signal|'+n.id,RF.rats[n.rat].metric+' signal level')+option('server|'+n.id,'Best server');
      html+=networks.length>1?'<optgroup label="'+escape(n.name)+'">'+items+'</optgroup>':items;
    }
    const value=state.mode.startsWith('technology')?state.mode+'|':state.mode+'|'+state.viewNetworkId;
    return '<select name="coverageView">'+html.replace('value="'+escape(value)+'"','value="'+escape(value)+'" selected')+'</select>';
  }
  // LTE TDD special subframes with normal cyclic prefix: DwPTS, guard period and UpPTS in OFDM symbols.
  const subframeSymbols=['3:10:1','9:4:1','10:3:1','11:2:1','12:1:1','3:9:2','9:3:2','10:2:2','11:1:2','6:6:2'];
  function bindRadioFields(form,project,variantId,antennaId){
    const opts=form.querySelector('[data-preset-options]'),compass=form.querySelector('[data-compass]');
    const carrierBox=form.querySelector('[data-carrier]'),equipmentNote=form.querySelector('[data-equipment-note]');
    const {firstBearing,azimuth2,azimuth3,azimuth4,radioCount}=form.elements;
    const inputs=[firstBearing,azimuth2,azimuth3,azimuth4],custom=new Set();
    const reset=form.querySelector('[data-even-spacing]');
    let target=0,shown=null,limitKey=null;
    const customOptions=form.querySelector('[data-custom-options]');
    const choice=bindEquipment(form,variantId,antennaId,()=>project.networks,()=>update());
    // The power limits that cover the carrier, defaulting to the radio's certified class.
    const limits=(variant,carrier)=>{
      const region=project.settings.limitRegion??'',box=form.querySelector('[data-limit]'),list=carrier?Equipment.regulationsFor(carrier,'base',region):[];
      const key=list.map(l=>l.id).join();
      if(key!==limitKey){
        limitKey=key;
        const preferred=Equipment.defaultRegulation(variant,carrier,region)?.id??'';
        box.innerHTML=limitMenu(list,preferred);
      }
      return Equipment.regulationById(form.elements.limitId?.value);
    };
    const update=()=>{
      if(!form.isConnected)return;
      const picked=choice(),variant=picked?.variant;
      opts.hidden=opts.disabled=!variant;
      if(customOptions)customOptions.hidden=customOptions.disabled=!!variant;
      if(!variant)return;
      if(variant!==shown){shown=variant;limitKey=null;carrierBox.innerHTML=carrierSection(project,variant);}
      const fresh=form.elements.targetNetwork.value.startsWith('#'),newCarrier=form.querySelector('[data-new-carrier]');
      newCarrier.hidden=!fresh;
      for(const control of newCarrier.querySelectorAll('input,select'))control.disabled=!fresh;
      const carrier=chosenCarrier(form,project,variant);
      const usable=carrier&&Number.isFinite(carrier.frequencyMHz)&&Equipment.supportsCarrier(variant,carrier);
      const limit=usable?limits(variant,carrier):null;
      labelAntennas(form,variant,usable?carrier.frequencyMHz:centreOf(variant));
      const shape=picked.antenna?Equipment.pattern(picked.antenna,usable?carrier.frequencyMHz:centreOf(variant)):null;
      const omni=shape?.beamwidth===360;
      radioCount.closest('label').hidden=omni;
      if(omni)radioCount.value='1';
      const count=Number(radioCount.value);
      if(target>=count)target=0;
      if(omni&&!firstBearing.validity.valid)firstBearing.value=0;
      const spaced=firstBearing.validity.valid?Equipment.spacing(count,firstBearing.valueAsNumber):[];
      for(let i=1;i<inputs.length;i++){
        const input=inputs[i];
        input.disabled=input.closest('[data-radio-bearing]').hidden=i>=count;
        if(i<count && !custom.has(i))input.value=spaced[i]??'';
      }
      firstBearing.closest('label').hidden=omni;
      compass.closest('.sector-compass').hidden=omni;
      reset.hidden=count===1;
      compass.setAttribute('aria-label','Aim sector '+(target+1)+' on compass');
      form.querySelector('[data-aim-hint]').textContent=count===1?'Tap the compass to aim sector 1.':
        'Aiming sector '+(target+1)+'. Select an azimuth field to aim a different radio.';
      const bearings=inputs.slice(0,count).map(input=>input.validity.valid?input.valueAsNumber%360:null);
      const angle=Math.min(359,shape?.beamwidth??65)*Math.PI/360;
      const x=(31*Math.sin(angle)).toFixed(2),y=(-31*Math.cos(angle)).toFixed(2),large=angle>Math.PI/2?1:0;
      const lobes=bearings.map((bearing,i)=>bearing===null?'':'<g transform="rotate('+bearing+')"><path class="compass-lobe'+(i===target?'':' lobe-1')+'" d="M0 0 L-'+x+' '+y+' A31 31 0 '+large+' 1 '+x+' '+y+' Z"/><path class="compass-axis" d="M0 0 V-31"/></g>').join('');
      compass.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96" aria-hidden="true"><circle class="compass-rim" r="32"/>'+lobes+'<circle r="2"/><g class="compass-labels"><text y="-36">N</text><text x="39" y="3">E</text><text y="43">S</text><text x="-39" y="3">W</text></g></svg>';
      form.querySelector('[data-bearings]').textContent=bearings.map(b=>b===null?'?':pretty(b,2)+'°').join(' / ')+' true';
      let text=Equipment.describe(variant,picked.antenna,usable?carrier.frequencyMHz:NaN);
      if(carrier&&!usable)text+=' '+(Equipment.carrierProblem(variant,carrier)||'');
      if(limit&&usable&&shape){
        const unit=Equipment.sectors(1,0,variant.id,picked.antenna.id,carrier.frequencyMHz)[0];
        const cap=sectorCap(limit,unit,variant,carrier);
        text+=(cap<variant.minPowerDbm-0.005?' Even at its lowest power of '+variant.minPowerDbm+' dBm per port it exceeds '+limit.name+' with this antenna.':
          cap<variant.powerDbm-0.005?' '+limit.name+' allows '+pretty(cap,2)+' dBm per port with this antenna, so sectors start at that power.':
          ' Full power is within '+limit.name+'.')+' '+limit.conditions+(limit.status?' '+limit.status:'');
        // The menu offers every rule for the band. Warn when the model is not listed under the chosen one.
        if(!variant.regulations?.includes(limit.id)){
          const names=(variant.regulations||[]).map(id=>Equipment.regulationById(id)?.name).filter(Boolean);
          text+=(names.length?' The planner lists '+variant.model+' under '+(names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0])+' only':
            ' The planner holds no US or Canadian certification for '+variant.model)+', so check that it is certified for '+limit.name+'.';
        }
      }
      equipmentNote.textContent=text;
    };
    const aim=value=>{
      inputs[target].value=(Math.round(value)+360)%360;
      inputs[target].dispatchEvent(new Event('input',{bubbles:true}));
    };
    compass.onclick=e=>{
      if(!e.detail)return;
      const r=compass.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=r.top+r.height/2-e.clientY;
      if(Math.hypot(x,y)>3)aim(Math.atan2(x,y)*180/Math.PI);
    };
    compass.onkeydown=e=>{
      const dir={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];
      if(dir){e.preventDefault();aim((inputs[target].valueAsNumber||0)+dir*(e.shiftKey?10:1));}
    };
    inputs.forEach((input,i)=>{
      input.onfocus=()=>{target=i;update();};
      input.oninput=()=>{target=i;if(i)custom.add(i);update();};
    });
    reset.onclick=()=>{custom.clear();firstBearing.dispatchEvent(new Event('input',{bubbles:true}));};
    radioCount.onchange=update;
    carrierBox.addEventListener('change',update);carrierBox.addEventListener('input',update);
    update();
  }

  class Desktop {
    constructor(host){
      this.host=host;this.tree=el('tree');this.body=el('propertyBody');this.shell=el('deskShell');
      this.tree.addEventListener('keydown',event=>this.treeKeys(event));
      this.reset();
    }
    reset(){
      this.node='root';this.key='';this.expanded=new Set(['root']);this.baseline=null;this.draft=null;
      this.dirty=false;this.handler=null;this.shell.classList.add('properties-hidden');this.shell.dataset.pane='map';
    }
    get project(){return this.host.state().project;}
    get locations(){return groups(this.project.sites);}
    get location(){return this.locations.find(site=>site.id===this.key);}
    get sector(){return this.project.sites.find(tx=>tx.id===this.key);}
    pane(name){
      this.shell.dataset.pane=name;
      for(const [button,pane] of [['navMap','map'],['navTree','tree'],['navProperties','properties']])
        el(button)?.setAttribute('aria-pressed',String(pane===name));
      if(name==='map')requestAnimationFrame(()=>this.host.map.refresh());
    }
    flush(){
      if(!this.dirty)return true;
      if(this.draft && !window.confirm('Discard the unsaved new '+(this.node==='newsite'?'site':'sector')+'?'))return false;
      if(this.draft){this.dirty=false;return true;}
      return this.submit();
    }
    submit(){
      const form=this.body.querySelector('form');
      if(!form||!this.handler)return true;
      if(!form.reportValidity())return false;
      try{this.handler(new FormData(form),form);return true;}
      catch(error){const output=form.querySelector('.prop-error');output.textContent=error.message;return false;}
    }
    select(node,key='',discard=false){
      if(!discard && !this.flush())return false;
      this.dirty=false;this.draft=null;this.networkDraft=null;this.node=node;this.key=key;
      if(node==='sector'){
        const site=this.sector;
        if(!site){this.node='sites';this.key='';}
        else{this.expanded.add('sites');this.expanded.add('site:'+identity(site));}
      }
      if(node==='site')this.expanded.add('sites');
      if(node==='network')this.expanded.add('networks');
      this.shell.classList.toggle('properties-hidden',this.node==='root');
      this.host.showView(['reports','measurements'].includes(this.node)?'results':'map');
      this.pane(this.node==='root'?'map':'properties');
      this.host.map.setSelectedSite?.(this.node==='sector'?this.key:this.node==='site'?this.location?.items[0].id:null);
      this.refresh();
      return true;
    }
    currentOnMap(){
      this.host.showView('map');this.pane('map');
    }
    beginSite(lat,lon,preferredName){
      if(!this.flush())return;
      if(!this.host.room())return;
      // A new site repeats the last site's radio. The first takes a radio that suits the first network.
      const last=this.project.sites.at(-1),fits=v=>Equipment.supportsCarrier(v,this.project.networks[0]);
      const preset=last?last.equipmentId:fits(Equipment.find(Equipment.legacyId).variant)?Equipment.legacyId:
        Equipment.radios.flatMap(r=>r.variants).find(fits)?.id;
      this.draft={name:preferredName?.trim().slice(0,200)||'Site '+(this.locations.length+1),lat:lat??'',lon:lon??'',notes:'',equipmentId:preset,antennaId:last?.antennaId};
      this.node='newsite';this.key='';this.dirty=false;this.expanded.add('sites');
      this.shell.classList.remove('properties-hidden');this.host.showView('map');this.pane('properties');this.refresh();
      if(!window.matchMedia('(pointer:coarse)').matches){
        const name=this.body.querySelector('[name=name]');name?.focus();name?.select();
      }
    }
    beginSector(location){
      if(!this.flush()||!this.host.room())return;
      location=this.locations.find(s=>s.id===location.id);
      if(!location)return;
      const tx=location.items[location.items.length-1];
      this.draft={...tx,id:Projects.uid(),name:'Sector '+(location.items.length+1),enabled:true};
      this.node='newsector';this.key=location.id;this.dirty=false;this.shell.classList.remove('properties-hidden');
      this.pane('properties');this.refresh();
    }
    commit(next,node=this.node,key=this.key,{fit=false,calculate=true}={}){
      Projects.validate(next);
      this.node=node;this.key=key;this.draft=null;this.networkDraft=null;this.dirty=false;
      if(node==='site'){this.expanded.add('sites');this.expanded.add('site:'+key);}
      this.host.commit(next,fit,calculate);
    }
    renderTree(){
      const p=this.project,locations=this.locations,networks=p.networks;
      const item=(type,key,label,icon,kids=null,txs=null)=>{
        const li=document.createElement('li'),line=document.createElement('div');line.className='tree-row';
        const selected=this.node===type&&this.key===key, branch=key?type+':'+key:type,open=this.expanded.has(branch);
        if(selected)line.classList.add('selected');
        line.dataset.selected=String(selected);line.setAttribute('role','treeitem');
        line.setAttribute('aria-label',label);line.setAttribute('aria-selected',String(selected));line.dataset.type=type;line.dataset.key=key;
        if(kids?.length){
          line.setAttribute('aria-expanded',String(open));
          const toggle=document.createElement('button');toggle.type='button';toggle.className='tree-toggle';toggle.textContent=open?'−':'+';
          toggle.setAttribute('aria-label',(open?'Collapse ':'Expand ')+label);
          toggle.onclick=()=>{if(open)this.expanded.delete(branch);else this.expanded.add(branch);this.renderTree();};
          line.append(toggle);
        }else{const spacer=document.createElement('span');spacer.className='tree-spacer';line.append(spacer);}
        if(txs){
          const check=document.createElement('input');check.type='checkbox';check.checked=txs.length>0&&txs.every(tx=>tx.enabled);
          check.indeterminate=txs.some(tx=>tx.enabled)&&!check.checked;check.disabled=!txs.length;
          check.setAttribute('aria-label','Enable '+label);
          check.onchange=()=>{
            if(!this.flush()){this.renderTree();return;}
            const ids=new Set(txs.map(tx=>tx.id)),current=this.project;
            try{this.commit({...current,sites:current.sites.map(tx=>ids.has(tx.id)?{...tx,enabled:check.checked}:tx)});}
            catch(err){this.host.toast(err.message);this.renderTree();}
          };line.append(check);
        }
        const button=document.createElement('button');button.type='button';button.className='tree-label';
        button.innerHTML=glyph(icon)+'<span>'+escape(label)+'</span>';button.title=label;button.onclick=()=>this.select(type,key);line.append(button);
        li.append(line);
        if(kids?.length&&open){const ul=document.createElement('ul');ul.setAttribute('role','group');kids.forEach(child=>ul.append(child));li.append(ul);}
        return li;
      };
      const sectionNodes=sections.map(([type,label,icon])=>{
        if(type==='networks')return item(type,'',label,icon,networks.map(n=>item('network',n.id,n.name,'network',null,p.sites.filter(tx=>networkOf(p,tx)===n.id))));
        if(type==='sites')return item(type,'',label,icon,locations.map(s=>item('site',s.id,s.name,'tower',s.items.map(tx=>item('sector',tx.id,sectorName(tx),'sector',null,[tx])),s.items)),p.sites);
        return item(type,'',label,icon);
      });
      const root=item('root','','RF project','project',sectionNodes);
      this.tree.replaceChildren();const ul=document.createElement('ul');ul.append(root);this.tree.append(ul);
      this.tree.setAttribute('role','tree');this.tree.setAttribute('aria-label','Project tree');
    }
    treeKeys(event){
      if(!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
      const target=event.target.closest('.tree-row');if(!target)return;
      event.preventDefault();
      const rows=[...this.tree.querySelectorAll('.tree-row')],index=rows.indexOf(target);
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        if((target.getAttribute('aria-expanded')==='true')===(event.key==='ArrowLeft')){
          const type=target.dataset.type,key=target.dataset.key;target.querySelector('.tree-toggle')?.click();
          const row=[...this.tree.querySelectorAll('.tree-row')].find(r=>r.dataset.type===type&&r.dataset.key===key);
          row?.querySelector('.tree-label').focus();
        }return;
      }
      const dest=event.key==='Home'?0:event.key==='End'?rows.length-1:index+(event.key==='ArrowUp'?-1:1);
      rows[Math.min(rows.length-1,Math.max(0,dest))].querySelector('.tree-label').focus();
    }
    refresh(){
      this.renderTree();this.renderPanel();this.host.inspect();
    }
    refreshResults(){
      if(['compare','measurements','reports'].includes(this.node)&&!this.dirty)this.renderPanel();
    }
    display(title,html,commands={},formHandler=null,submitLabel='Apply'){
      this.shell.dataset.node=this.node;el('propertyTitle').textContent=title;this.handler=formHandler;
      this.body.innerHTML=formHandler?'<form class="property-form">'+html+'<div class="prop-tools"><button class="prop-action prop-primary" type="submit">'+escape(submitLabel)+'</button><button class="prop-action" type="button" data-act="reset">'+(this.draft?'Cancel':'Revert')+'</button></div><div class="prop-error" role="alert"></div></form>':html;
      if(formHandler){
        const form=this.body.firstElementChild;
        form.addEventListener('input',()=>this.dirty=true);form.addEventListener('change',()=>this.dirty=true);
        form.onsubmit=event=>{event.preventDefault();this.submit();};
        commands.reset=()=>{this.dirty=false;this.networkDraft=null;if(this.draft)this.select(this.node==='newsite'?'sites':'site',this.node==='newsite'?'':this.key,true);else this.renderPanel();};
      }
      this.body.querySelectorAll('[data-act]').forEach(b=>{b.onclick=()=>{
        const action=commands[b.dataset.act];if(action)Promise.resolve().then(action).catch(e=>this.host.toast(e.message));
      };});
    }
    renderPanel(){
      const p=this.project,state=this.host.state(),s=p.settings;
      const cfg=(patch,extra={})=>this.commit({...p,...extra,settings:{...s,...patch}});
      switch(this.node){
        case 'root':this.display('Project','');break;
        case 'info':
          this.display('Project Information',groupBox('Project',textField('name','Project name',p.name)+'<label class="prop-row"><span>Notes</span><textarea name="description" rows="5" maxlength="1400">'+escape(p.description)+'</textarea></label>')+groupBox('Inventory',table(['Item','Count'],[['Networks',p.networks.length],['Sites',this.locations.length],['Sectors',p.sites.length],['Measurements',p.measurements.length]])),
            {},d=>this.commit({...p,name:d.get('name').trim(),description:d.get('description').trim()},this.node,'',{calculate:false}));break;
        case 'settings':
          this.display('Settings',groupBox('Calculation settings',field('gridM','Grid spacing',s.gridM,'m','min="25" max="5000"')+choices('gridMaxCells','Calculation detail',[[65536,'Standard, up to 65,536 cells'],[262144,'High, up to 262,144 cells'],[1048576,'Fine, up to 1,048,576 cells']],s.gridMaxCells??65536)+field('radiusKm','Calculation radius',s.radiusKm,'km','min=".05" max="200"')+note('Each network sets its own coverage threshold under Networks.'))+groupBox('Power rules',choices('limitRegion','Country',[['','Each radio’s own certification'],['US','United States'],['CA','Canada'],['none','No power limits']],s.limitRegion??'')+
            note('Sets the limit each new sector starts under and the rule that caps an outdoor CPE’s uplink power. The planner holds the US CBRS rules and the Canadian 3500, 3650, 3800 and 3900 MHz rules.'))+
            groupBox('Coordinates',note('WGS 84, decimal degrees')),{},d=>{
              const region=d.get('limitRegion')||'',receiver=Equipment.receiverOf(s.receiverId);
              // Another country's rules change each CPE network's uplink power.
              const changed=region!==(s.limitRegion??'');
              cfg({...numeric(d,['gridM','gridMaxCells','radiusKm']),limitRegion:region||undefined},
                changed&&receiver?{networks:p.networks.map(n=>withReceiver(n,receiver,region))}:{});
            });break;
        case 'geo':
          this.display('Geo Data',groupBox('Digital terrain model',table(['Source','Sampling'],p.terrainGrid?[[p.terrainName,p.terrainGrid.source==='mapterhorn'?'Downloaded study grid':'Custom grid']]:[['Environment Agency LiDAR DTM','20 m local'],['OS Terrain 50','50 m or 100 m regional'],['Copernicus GLO-90 surface','185 m UK'],['NOAA GLOBE world terrain','2 arc minutes (about 3.7 km north to south)']])+tools(action('terrain','Terrain data…','geo')))+groupBox('Receiver land cover',note(s.receiverMap?'Project receiver map with bundled coverage outside the imported area.':'10 m local receiver classes from OS OpenMap Local, Environment Agency LiDAR and ESA WorldCover. ESA WorldCover supplies approximately 30 m regional and 185 m UK classes. Outside the bundled UK cover, ITM uses terrain without mapped terminal clutter.')+tools(action('receiverMap','Receiver land cover…','geo')))+groupBox('Coordinates',note('Enter WGS 84 longitude and latitude. Terrain elevations are metres above the source datum.')),{terrain:this.host.terrain,receiverMap:this.host.receiverMap});break;
        case 'propagation':this.propagationPanel(s,cfg);break;
        case 'networks':this.networksPanel();break;
        case 'network':this.networkPanel();break;
        case 'sites':{
          const list=this.locations;
          this.display('Sites',tools(action('place','Add site on map','plus'),action('enter','Enter coordinates','pin'))+
            groupBox('Site list',list.length?'<table class="prop-table"><thead><tr><th>Site</th><th>Sectors</th></tr></thead><tbody>'+list.map((x,i)=>'<tr><td><button type="button" class="tree-label" data-open="'+i+'">'+escape(x.name)+'</button></td><td>'+x.items.length+'</td></tr>').join('')+'</tbody></table>':note('Add a site on the map or enter its coordinates.')),
            {place:this.host.placement,enter:()=>this.beginSite()});
          this.body.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>this.select('site',list[Number(b.dataset.open)].id));break;
        }
        case 'site':case 'newsite': this.sitePanel();break;
        case 'sector':case 'newsector':this.sectorPanel();break;
        case 'layers':this.layerPanel();break;
        case 'point':
          this.display('Point Analysis',groupBox('Receiver location',field('lat','Latitude',p.receiver.lat,'°','min="-90" max="90"')+field('lon','Longitude',p.receiver.lon,'°','min="-180" max="180"'))+note('Click a receiver location on the map to inspect its path.'),{},
            d=>{this.dirty=false;const {lat,lon}=numeric(d,['lat','lon']);this.host.receiver(lat,lon);},'Inspect point');break;
        case 'compare':this.comparePanel();break;
        case 'measurements':case 'reports':{
          const isField=this.node==='measurements';
          this.display(isField?'Measurements':'Reports',groupBox(isField?'Measured LTE RSRP':'Calculation report',
            table(['Item','Value'],isField?[['Readings',p.measurements.length],['Matched',state.comparison?.matched??0],['Measurement file',p.measurementFile||'N/A']]:[['Sites',this.locations.length],['Enabled sectors',p.sites.filter(v=>v.enabled).length],['Outdoor service',state.grid?pretty(state.grid.coveredAreaKm2,2)+' km²':'N/A'],
              ['Indoor service',state.grid?pretty(state.grid.indoorAreaKm2,2)+' km²':'N/A']])+
            tools(action('results','View results','report'),...(isField?[action('import','Import CSV','plus')]:[]))),{results:()=>{this.host.showView('results');this.pane('map');},import:this.host.importMeasurements});break;
        }
      }
    }
    propagationPanel(settings,saveSettings){
      const s=settings;
      const climates=['Equatorial','Continental subtropical','Maritime subtropical','Desert','Continental temperate','Maritime temperate over land','Maritime temperate over sea'];
      const models=choices('model','Model',Object.entries(Projects.names),s.model)+choices('itmClimate','ITM radio climate',climates.map((name,i)=>[i+1,name]),s.itmClimate??6)+field('exponent','Path-loss exponent',s.exponent,'','min="1" max="7"')+'<p class="prop-note" id="modelNote"></p>';
      const clutter=choices('mappedClutter','Land cover',[['on','Use mapped land cover'],['off','Bare earth only']],(s.mappedClutter??!['auto','itm','p1812'].includes(s.model))?'on':'off')+
        choices('p1812ClutterMode','Clutter method',[['profile','Heights along the terrain profile'],['receiver-table','Receiver loss by land-cover class']],s.p1812ClutterMode||'profile')+
        field('builtUpLossDb','Built-up receiver loss',s.builtUpLossDb??0,'dB','min="0" max="80"')+
        (s.receiverMap?field('denseUrbanLossDb','Dense urban receiver loss',s.denseUrbanLossDb??29.2,'dB','min="0" max="80"'):'')+
        field('treeLossDb','Wooded receiver loss',s.treeLossDb??0,'dB','min="0" max="80"')+'<p class="prop-note" id="clutterNote"></p>';
      const losses=field('additionalLossDb','Additional loss',s.additionalLossDb,'dB','min="0" max="100"')+
        field('fadeMarginDb','Planning fade margin',s.fadeMarginDb??0,'dB','min="0" max="60"')+note('The margin lowers planned map RSRP. Measured-signal comparisons use the prediction before this margin.');
      this.display('Propagation Model',groupBox('Propagation model',models)+'<div id="clutterSettings">'+groupBox('Land cover',clutter)+'</div>'+groupBox('Link budget',losses),{},data=>saveSettings({
        ...numeric(data,['exponent','additionalLossDb','fadeMarginDb','builtUpLossDb','treeLossDb',...(s.receiverMap?['denseUrbanLossDb']:[])]),model:data.get('model'),itmClimate:Number(data.get('itmClimate')),mappedClutter:data.get('mappedClutter')==='on',p1812ClutterMode:data.get('p1812ClutterMode')
      }));
      const form=this.body.querySelector('form'),controls=form.elements;
      const notes={auto:'Chooses the propagation model for each path. Uses P.1812 up to 6 GHz within the inland Midlands region and Longley-Rice elsewhere on available terrain worldwide. Above 20 GHz it uses 3GPP UMa NLOS from 10 m to 5 km without terrain or clutter maps. Point analysis shows the model used.',p1812:'ITU-R P.1812-6 within the inland Midlands region. Uses median time and location with an assumed refractivity gradient of 40 N-units/km and a surface refractivity of 320 N-units. Very short paths use profile diffraction with a transition to full P.1812 by 350 m.',itm:'Longley-Rice point-to-point uses the elevation profile. Paths up to 1 km use dominant-edge diffraction with a transition to full ITM by 1.25 km.',terrain:'Free-space spreading with the dominant terrain knife edge and a 4/3 effective Earth radius.','log-distance':'Distance-only estimate using a 1 m free-space reference. Terrain and land cover are excluded.','free-space':'Geometric spreading for an unobstructed path. Terrain and land cover are excluded.','uma-nlos':'Distance-based 3GPP TR 38.901 outdoor UMa NLOS, 10 m to 5 km. Terrain and mapped land cover are excluded.'};
      const hint=()=>{
        const model=controls.model.value, mapped=controls.mappedClutter.value==='on', p1812=model==='p1812'||model==='auto';
        const receiverTable=p1812 && mapped && controls.p1812ClutterMode.value==='receiver-table';
        controls.itmClimate.closest('label').hidden=model!=='itm' && model!=='auto';
        controls.exponent.closest('label').hidden=model!=='log-distance';
        el('clutterSettings').hidden=!p1812 && model!=='itm';
        controls.p1812ClutterMode.closest('label').hidden=!p1812 || !mapped;
        controls.builtUpLossDb.closest('label').hidden=!receiverTable;
        controls.treeLossDb.closest('label').hidden=!receiverTable;
        if(controls.denseUrbanLossDb)controls.denseUrbanLossDb.closest('label').hidden=!receiverTable;
        el('clutterNote').hidden=!mapped;
        el('clutterNote').textContent=receiverTable?'The entered receiver losses stay fixed when frequency or receiver height changes. Open ground has 0 dB receiver loss. The path uses the selected elevation data.':p1812?'P.1812 uses mapped heights along the path. Automatic mode uses terminal clutter corrections on Longley-Rice paths.':'ESA WorldCover 2021. From 30 MHz to 3 GHz, built-up and tree-covered cells use terminal corrections based on representative heights of 10 m and 15 m.';
        el('modelNote').textContent=notes[model];
      };
      controls.model.onchange=controls.mappedClutter.onchange=controls.p1812ClutterMode.onchange=hint;hint();
    }
    networksPanel(){
      const p=this.project,s=p.settings,networks=p.networks;
      const count=n=>p.sites.filter(tx=>networkOf(p,tx)===n.id).length;
      const rows=networks.map((n,i)=>'<tr><td><button type="button" class="tree-label" data-network="'+i+'">'+escape(n.name)+'</button></td><td>'+escape(carrierLabel(n))+'</td><td>'+count(n)+'</td></tr>').join('');
      const add=tools(...Object.keys(RF.rats).map(rat=>action('add-'+rat,'Add '+RF.rats[rat].short,'plus')));
      const method=s.indoorLossMethod||'traditional';
      const indoor=choices('indoorLossMethod','Buildings',[['traditional','Traditional, ITU-R P.2109'],['thermally-efficient','Thermally efficient, ITU-R P.2109'],['fixed','Fixed loss']],method)+
        field('indoorProbability','Buildings within the loss',s.indoorProbability??50,'%','min="1" max="99"')+
        field('indoorLossDb','Building entry loss',s.indoorLossDb??15,'dB','min="0" max="60"')+'<p class="prop-note" id="indoorNote"></p>';
      const commands=Object.fromEntries(Object.keys(RF.rats).map(rat=>['add-'+rat,()=>this.addNetwork(rat)]));
      this.display('Networks',groupBox('Networks','<table class="prop-table"><thead><tr><th>Network</th><th>Carrier</th><th>Sectors</th></tr></thead><tbody>'+rows+'</tbody></table>'+add+
          note('Each network is one carrier of one technology. Its sectors serve only its own phones. Best technology views combine all networks.'))+
        groupBox('Phone or CPE','<label class="prop-row"><span>Receiver</span><select name="receiverId">'+receiverOptions(s.receiverId)+'</select></label>'+
          field('receiverHeightM','Antenna height',s.receiverHeightM,'m','min=".1" max="1000"')+field('receiverGainDbi','Antenna gain',s.receiverGainDbi,'dBi','min="-40" max="60"')+
          '<p class="prop-note" id="receiverNote"></p>')+
        groupBox('Indoor coverage',indoor),commands,
        d=>{
          const receiver=Equipment.receiverOf(d.get('receiverId'));
          const settings={...s,...numeric(d,['receiverHeightM','receiverGainDbi','indoorProbability','indoorLossDb']),indoorLossMethod:d.get('indoorLossMethod')};
          if(receiver)settings.receiverId=receiver.id;else delete settings.receiverId;
          // Choosing another receiver replaces each network's gain and transmit power.
          const changed=(receiver?.id??null)!==(s.receiverId??null);
          this.commit({...p,settings,networks:changed?p.networks.map(n=>withReceiver(n,receiver,s.limitRegion??'')):p.networks});
        });
      this.body.querySelectorAll('[data-network]').forEach(b=>b.onclick=()=>this.select('network',networks[Number(b.dataset.network)].id));
      const form=this.body.querySelector('form'),controls=form.elements;
      let autoHeight=false;
      // A rooftop CPE starts at a typical mount height instead of a handheld phone's.
      controls.receiverId.addEventListener('change',()=>{
        const height=controls.receiverHeightM,cpe=Boolean(controls.receiverId.value);
        if(cpe&&height.valueAsNumber===RF.settings.receiverHeightM){height.value=cpeHeightM;autoHeight=true;}
        else if(!cpe&&(autoHeight||s.receiverId)&&height.valueAsNumber===cpeHeightM){height.value=RF.settings.receiverHeightM;autoHeight=false;}
      });
      const update=()=>{
        if(!form.isConnected)return;
        const receiver=Equipment.receiverOf(controls.receiverId.value);
        el('receiverNote').textContent=receiver?receiver.name+' ('+receiver.model+') on each network: '+receiverText(receiver,networks,s.limitRegion??'',receiver.id===s.receiverId)+
          (autoHeight?' Height set to '+cpeHeightM+' m, a typical rooftop mount; change it to suit.':'')+(receiver.note?' '+receiver.note:'')+
          ' The antenna height applies to all networks. Use outdoor service for a rooftop CPE. Indoor estimates use the same receiver with building entry loss.':
          'Each network sets the phone’s transmit power for its technology. Choose an outdoor CPE to use its antenna gain and power.';
        const fixed=controls.indoorLossMethod.value==='fixed';
        controls.indoorProbability.closest('label').hidden=fixed&&controls.indoorProbability.validity.valid;
        controls.indoorLossDb.closest('label').hidden=!fixed&&controls.indoorLossDb.validity.valid;
        let text='Enter the building values to see the loss.';
        if(controls.indoorProbability.validity.valid&&controls.indoorLossDb.validity.valid){
          const draft={...s,indoorLossMethod:controls.indoorLossMethod.value,indoorProbability:controls.indoorProbability.valueAsNumber,indoorLossDb:controls.indoorLossDb.valueAsNumber};
          const losses=networks.map(n=>RF.rats[n.rat].short+' '+pretty(RF.indoorLossDb(draft,n.frequencyMHz),1)+' dB');
          text=(fixed?'Phones indoors lose the same amount at every frequency: ':'Median building entry loss at horizontal incidence: ')+losses.join(', ')+
            '. A phone indoors needs the threshold after this loss, and its uplink loses the same at the uplink frequency.';
          if(!fixed)text=text.replace('Median','Loss not exceeded in '+pretty(draft.indoorProbability)+'% of buildings').replace(' building entry loss at horizontal incidence','');
        }
        el('indoorNote').textContent=text;
      };
      form.addEventListener('input',update);form.addEventListener('change',update);update();
    }
    addNetwork(rat){
      if(!this.flush())return;
      const p=this.project;
      if(p.networks.length>=RF.maxNetworks){this.host.toast('A project holds up to '+RF.maxNetworks+' networks.');return;}
      const network=withReceiver(Projects.network(rat,p.networks),Equipment.receiverOf(p.settings.receiverId),p.settings.limitRegion??'');
      this.expanded.add('networks');
      this.commit({...p,networks:[...p.networks,network]},'network',network.id);
      this.host.toast(network.name+' added. '+(p.sites.length?'Choose Add to every site to give your sites sectors on it.':'Add a site to place its sectors.'));
    }
    networkPanel(){
      const p=this.project,saved=p.networks.find(n=>n.id===this.key);
      if(!saved){this.select('networks','',true);return;}
      const n=this.networkDraft?.id===saved.id?this.networkDraft:saved;
      const rat=n.rat,tech=RF.rats[rat],fddOnly=rat==='gsm'||rat==='umts';
      const value=key=>n[key]??RF.ratDefaults[rat][key];
      const bandChoices=[...RF.bandsFor(rat).map(b=>[b.id,b.name+', '+b.duplex.toUpperCase()]),['','Other band']];
      const widths=RF.bandwidthsFor(rat,n.scsKHz,n.frequencyMHz).map(w=>[w,(w===0.2?'200 kHz':w+' MHz')]);
      const spectrum=choices('band','Band',bandChoices,n.band??'')+
        choices('duplexMode','Duplexing',fddOnly?[['fdd','FDD, paired uplink']]:[['fdd','FDD, paired uplink'],['tdd','TDD, shared channel']],n.duplexMode||'fdd')+
        field('frequencyMHz','Downlink centre',n.frequencyMHz,'MHz','min="30" max="100000"')+
        field('uplinkFrequencyMHz','Uplink centre',n.uplinkFrequencyMHz??n.frequencyMHz,'MHz','min="30" max="100000"')+
        (rat==='nr'?choices('scsKHz','Subcarrier spacing',RF.nrSpacings(n.frequencyMHz).map(scs=>[scs,scs+' kHz']),n.scsKHz??30):'')+
        (fddOnly?'':choices('bandwidthMHz','Channel width',widths,n.bandwidthMHz))+
        (rat==='lte'?choices('tddSpecialSubframe','Special subframe',subframeSymbols.map((symbols,i)=>[i,'Configuration '+i+', '+symbols+', up to '+pretty(RF.cellRangeKm({rat:'lte',duplexMode:'tdd',tddSpecialSubframe:i}),1)+' km']),n.tddSpecialSubframe??7):'')+
        (rat==='nr'?field('tddGuardSymbols','Guard symbols',n.tddGuardSymbols??2,'','min="1" max="12" step="1"'):'')+
        (rat==='umts'?field('cpichShareDb','CPICH power',value('cpichShareDb'),'dB of carrier','min="-20" max="0"'):'');
      const receiver=Equipment.receiverOf(p.settings.receiverId),cpe=n.receiverGainDbi!==undefined;
      const uplink=(cpe?field('receiverGainDbi',(receiver?receiver.name:'CPE')+' antenna gain',n.receiverGainDbi,'dBi','min="-40" max="60"'):'')+
        field('uePowerDbm',cpe?(receiver?receiver.name:'CPE')+' transmit power':'Phone transmit power',value('uePowerDbm'),'dBm','min="-20" max="43"')+
        (rat==='umts'?field('uplinkBitRateKbps','Uplink bit rate',value('uplinkBitRateKbps'),'kbps','min="1" max="2048"')+field('uplinkEbNoDb','Required Eb/No',value('uplinkEbNoDb'),'dB','min="-5" max="20"'):
          (rat==='gsm'?'':field('uplinkResourceBlocks','Uplink resource blocks',value('uplinkResourceBlocks'),'','min="1" step="1"'))+
          field('uplinkSinrDb',rat==='gsm'?'Required C/N':'Required SINR',value('uplinkSinrDb'),'dB','min="-10" max="30"'))+
        field('enbNoiseFigureDb','Base station noise figure',value('enbNoiseFigureDb'),'dB','min="0" max="20"')+
        field('uplinkInterferenceMarginDb',rat==='umts'?'Uplink noise rise':'Interference margin',value('uplinkInterferenceMarginDb'),'dB','min="0" max="30"');
      const members=p.sites.filter(tx=>networkOf(p,tx)===saved.id).length;
      const commands={everySite:()=>this.everySite(saved.id),deleteNetwork:()=>this.deleteNetwork(saved),
        view:()=>{this.host.setMode('service',saved.id);this.currentOnMap();}};
      this.display('Network',tools(...(this.locations.length?[action('everySite','Add to every site','plus')]:[]),action('view','Show coverage','layers'),...(p.networks.length>1?[action('deleteNetwork','Delete network','close')]:[]))+
        groupBox('Network',textField('name','Network name',n.name)+choices('rat','Technology',Object.entries(RF.rats).map(([id,r])=>[id,r.label]),rat)+
          table(['Sectors','Signal measure'],[[members,tech.metric]]))+
        groupBox('Spectrum',spectrum+'<p class="prop-note" id="spectrumNote"></p>')+
        groupBox('Coverage',field('thresholdDbm',tech.metric+' threshold',n.thresholdDbm,'dBm','min="-200" max="0"'))+
        groupBox(cpe?'CPE uplink':'Phone uplink',uplink+'<p class="prop-note" id="networkNote"></p>'),commands,d=>{
          const chosen=d.get('rat'),bandId=d.get('band')||null,band=bandId?RF.bandById(bandId):null;
          const duplexMode=band?band.duplex:(chosen==='gsm'||chosen==='umts')?'fdd':d.get('duplexMode');
          let next={id:saved.id,name:d.get('name').trim(),rat:chosen,band:bandId,duplexMode,frequencyMHz:Number(d.get('frequencyMHz')),
            bandwidthMHz:chosen==='gsm'?0.2:chosen==='umts'?5:Number(d.get('bandwidthMHz')),
            ...numeric(d,['thresholdDbm','uePowerDbm','enbNoiseFigureDb','uplinkInterferenceMarginDb'])};
          if(!next.name)throw Error('Enter a network name.');
          if(duplexMode==='fdd')next.uplinkFrequencyMHz=Number(d.get('uplinkFrequencyMHz'));
          if(chosen==='nr')next.scsKHz=Number(d.get('scsKHz'));
          if(duplexMode==='tdd'&&chosen==='lte')next.tddSpecialSubframe=Number(d.get('tddSpecialSubframe'));
          if(duplexMode==='tdd'&&chosen==='nr')next.tddGuardSymbols=Number(d.get('tddGuardSymbols'));
          if(chosen==='umts')Object.assign(next,numeric(d,['cpichShareDb','uplinkBitRateKbps','uplinkEbNoDb']));
          else next.uplinkSinrDb=Number(d.get('uplinkSinrDb'));
          if(chosen==='lte'||chosen==='nr')next.uplinkResourceBlocks=Number(d.get('uplinkResourceBlocks'));
          if(d.get('receiverGainDbi')!==null)next.receiverGainDbi=Number(d.get('receiverGainDbi'));
          // A CPE preset follows a new carrier or uplink allocation unless its gain or power was edited here.
          const untouched=Number(d.get('uePowerDbm'))===value('uePowerDbm')&&(!cpe||Number(d.get('receiverGainDbi'))===n.receiverGainDbi);
          const changed=['rat','band','duplexMode','frequencyMHz','bandwidthMHz','scsKHz','uplinkResourceBlocks','uplinkFrequencyMHz']
            .some(key=>(next[key]??null)!==(saved[key]??null));
          if(receiver){
            const region=p.settings.limitRegion??'',on=Equipment.receiverOn(receiver,next,region);
            // Never keep rooftop gain on a band the device cannot use, including simultaneous
            // band and power edits. Unrelated edits must preserve saved manual overrides.
            if(!on||(changed&&untouched))next=withReceiver(next,receiver,region);
            else if(!cpe)next.receiverGainDbi=on.gainDbi;
          }
          // Sectors with a radio preset must still be able to transmit the carrier.
          const stuck=p.sites.filter(tx=>networkOf(p,tx)===saved.id).map(tx=>Equipment.find(tx.equipmentId)?.variant).find(v=>v&&!Equipment.supportsCarrier(v,next));
          if(stuck)throw Error(Equipment.carrierProblem(stuck,next)+' Change those sectors to another model or to custom equipment first.');
          // A configured reference level means something else on another technology.
          const retuned=next.frequencyMHz!==saved.frequencyMHz||next.bandwidthMHz!==saved.bandwidthMHz;
          const sites=p.sites.map(tx=>{
            if(networkOf(p,tx)!==saved.id)return tx;
            if(chosen!==saved.rat&&tx.referenceSignalDbm!=null)return {...tx,referenceSignalDbm:null};
            return retuned?retuneSector(tx,saved,next):tx;
          });
          this.commit({...p,networks:p.networks.map(x=>x.id===saved.id?next:x),sites},'network',saved.id);
        });
      this.bindNetworkForm(n);
    }
    bindNetworkForm(network){
      const form=this.body.querySelector('form'),controls=form.elements,p=this.project,rat=network.rat;
      const row=name=>controls[name]?.closest('label');
      const show=(name,visible)=>{if(controls[name]){row(name).hidden=!visible;controls[name].disabled=!visible;}};
      controls.rat.onchange=()=>{
        // A new technology starts from its usual carrier. Keep a name the user chose.
        const next=controls.rat.value,custom=controls.name.value.trim()&&controls.name.value.trim()!==RF.rats[rat].label;
        this.networkDraft={...RF.networkDefaults(next),id:network.id,name:custom?controls.name.value.trim():RF.rats[next].label};
        this.renderPanel();this.dirty=true;
      };
      const band=()=>controls.band.value?RF.bandById(controls.band.value):null;
      const duplex=()=>band()?.duplex||controls.duplexMode.value;
      const width=()=>controls.bandwidthMHz?Number(controls.bandwidthMHz.value):rat==='gsm'?0.2:5;
      const pairUplink=()=>{
        const b=band();
        if(b&&b.duplex==='fdd'&&controls.frequencyMHz.validity.valid)controls.uplinkFrequencyMHz.value=RF.pairedUplinkMHz(b,controls.frequencyMHz.valueAsNumber);
      };
      const layout=()=>{
        const b=band(),tdd=duplex()==='tdd';
        controls.duplexMode.value=duplex();controls.duplexMode.disabled=!!b||rat==='gsm'||rat==='umts';
        row('duplexMode').hidden=rat==='gsm'||rat==='umts';
        row('frequencyMHz').firstElementChild.textContent=tdd?'Centre frequency':'Downlink centre';
        show('uplinkFrequencyMHz',!tdd);
        controls.uplinkFrequencyMHz.readOnly=!!b;
        show('tddSpecialSubframe',tdd&&rat==='lte');show('tddGuardSymbols',tdd&&rat==='nr');
      };
      controls.band.onchange=()=>{
        const b=band();
        if(b){
          const half=width()/2,f=controls.frequencyMHz.valueAsNumber;
          if(!(f-half>=b.dl[0]&&f+half<=b.dl[1]))controls.frequencyMHz.value=Number(((b.dl[0]+b.dl[1])/2).toFixed(1));
        }
        nrOptions();layout();pairUplink();
      };
      controls.duplexMode.onchange=layout;
      controls.frequencyMHz.addEventListener('input',pairUplink);
      // NR spacings and channel widths differ above 24.25 GHz (FR2).
      let fr2=RF.isFr2(controls.frequencyMHz.valueAsNumber);
      const nrOptions=()=>{
        if(!controls.scsKHz)return;
        const f=controls.frequencyMHz.valueAsNumber,spacings=RF.nrSpacings(f),picked=Number(controls.scsKHz.value);
        const scs=spacings.includes(picked)?picked:spacings.includes(30)?30:spacings.at(-1);
        controls.scsKHz.innerHTML=spacings.map(v=>'<option value="'+v+'"'+(v===scs?' selected':'')+'>'+v+' kHz</option>').join('');
        const current=Number(controls.bandwidthMHz.value),options=RF.bandwidthsFor('nr',scs,f);
        const chosen=options.includes(current)?current:options.reduce((a,b)=>Math.abs(b-current)<Math.abs(a-current)?b:a);
        controls.bandwidthMHz.innerHTML=options.map(w=>'<option value="'+w+'"'+(w===chosen?' selected':'')+'>'+w+' MHz</option>').join('');
        fr2=RF.isFr2(f);
      };
      if(controls.scsKHz){
        controls.scsKHz.onchange=nrOptions;
        controls.frequencyMHz.addEventListener('input',()=>{if(RF.isFr2(controls.frequencyMHz.valueAsNumber)!==fr2)nrOptions();});
      }
      const update=()=>{
        // A technology change replaces this form while its change event is still bubbling.
        if(!form.isConnected)return;
        const fields=[...form.querySelectorAll('input[type=number]:not(:disabled)')];
        const spectrum=el('spectrumNote'),summary=el('networkNote');
        if(!fields.every(input=>input.validity.valid)){spectrum.textContent='';summary.textContent='Enter valid values to see the cell range and the level a phone needs.';return;}
        const tdd=duplex()==='tdd';
        const draft={...network,rat,band:controls.band.value||null,duplexMode:duplex(),frequencyMHz:controls.frequencyMHz.valueAsNumber,bandwidthMHz:width(),
          ...Object.fromEntries(fields.map(input=>[input.name,input.valueAsNumber]))};
        if(controls.scsKHz)draft.scsKHz=Number(controls.scsKHz.value);
        if(controls.tddSpecialSubframe)draft.tddSpecialSubframe=Number(controls.tddSpecialSubframe.value);
        if(tdd)delete draft.uplinkFrequencyMHz;
        const study=RF.layerStudy(p.settings,draft),range=RF.cellRangeKm(study);
        const shift=RF.duplexLossDb(study);
        spectrum.textContent=(tdd?'Uplink and downlink share '+pretty(draft.frequencyMHz,1)+' MHz.':
          'The uplink at '+pretty(draft.uplinkFrequencyMHz,1)+' MHz has '+pretty(Math.abs(shift),1)+' dB '+(shift<0?'less':'more')+' path loss than the downlink.')+
          ' '+(Number.isFinite(range)?'Phones connect up to '+pretty(range,1)+' km from a sector'+(tdd&&rat!=='gsm'?', set by the guard period.':', set by the timing advance.'):'UMTS has no fixed cell range.');
        const floors=p.sites.filter(tx=>tx.enabled&&networkOf(p,tx)===network.id).map(tx=>RF.uplinkFloorDbm(tx,study)).filter(Number.isFinite);
        const metric=RF.rats[rat].metric,threshold=draft.thresholdDbm;
        const receiver=draft.receiverGainDbi!==undefined?Equipment.receiverOf(p.settings.receiverId):null;
        const device=receiver?receiver.name:draft.receiverGainDbi!==undefined?'CPE':'phone';
        let limits='';
        if(receiver){
          const on=Equipment.receiverOn(receiver,draft,p.settings.limitRegion??'');
          if(!on)limits+=' This carrier is outside the CPE bands. Applying it will restore the handheld gain and power.';
          if(on&&draft.uePowerDbm>on.maxPowerDbm+0.005)limits+=' '+receiver.name+' transmits at most '+pretty(on.maxPowerDbm,1)+' dBm.';
          if(on?.limit){
            const cap=Equipment.powerCap(on.limit,{powerDbm:draft.uePowerDbm,ports:1,gainDbi:draft.receiverGainDbi,lossDb:0},on.occupiedMHz);
            if(draft.uePowerDbm>cap+0.005)limits+=' '+on.limit.name+' ('+limitText(on.limit)+') allows at most '+pretty(Math.floor(cap*100)/100,2)+' dBm from this CPE in a '+pretty(on.occupiedMHz,2)+' MHz uplink.';
          }
        }
        if(!floors.length){summary.textContent='A '+pretty(draft.uePowerDbm,1)+' dBm '+device+' needs '+pretty(RF.uplinkSensitivityDbm(study),1)+' dBm at the base station. Add a sector to see the '+metric+' level this needs.'+limits;return;}
        const lo=Math.min(...floors),hi=Math.max(...floors);
        summary.textContent='A '+pretty(draft.uePowerDbm,1)+' dBm '+device+' reaches the site where planned '+metric+' is at least '+
          (hi-lo<0.05?pretty(lo,1):pretty(lo,1)+' to '+pretty(hi,1))+' dBm outdoors.'+(threshold<hi
            ?' Coverage starts where the signal meets both this requirement and the '+pretty(threshold,1)+' dBm threshold within cell range.'
            :' The signal threshold sets coverage within cell range.')+limits;
      };
      layout();
      form.addEventListener('input',update);form.addEventListener('change',update);update();
    }
    // Copy each site's sectors from its first network: same bearings, heights and antennas, typical power.
    everySite(networkId){
      if(!this.flush())return;
      const p=this.project,network=p.networks.find(n=>n.id===networkId);
      if(!network)return;
      const added=[];
      for(const location of this.locations){
        if(location.items.some(tx=>networkOf(p,tx)===networkId))continue;
        const source=p.networks.find(n=>location.items.some(tx=>networkOf(p,tx)===n.id));
        for(const tx of location.items.filter(item=>networkOf(p,item)===source.id)){
          const label=taggedLabel(sectorName(tx),network,p.networks);
          added.push({...RF.site,lat:tx.lat,lon:tx.lon,groupId:location.id,siteLabel:location.name,siteNotes:tx.siteNotes||'',
            heightM:tx.heightM,azimuth:tx.azimuth,tilt:tx.tilt,beamwidth:tx.beamwidth,verticalBeamwidth:tx.verticalBeamwidth??RF.site.verticalBeamwidth,
            gainDbi:tx.gainDbi,lossDb:tx.lossDb,enabled:tx.enabled,powerDbm:RF.sectorPowerDbm[network.rat],referenceSignalDbm:null,
            ...(tx.electricalTilt?{electricalTilt:tx.electricalTilt}:{}),...(tx.frontToBackDb!=null?{frontToBackDb:tx.frontToBackDb}:{}),
            id:Projects.uid(),networkId,sectorLabel:label,name:this.displaySectorName(location.name,label)});
        }
      }
      if(!added.length){this.host.toast('Every site already has a sector on '+network.name+'.');return;}
      if(p.sites.length+added.length>128){this.host.toast('Adding '+added.length+' sectors would exceed the limit of 128 sectors per project.');return;}
      this.commit({...p,sites:[...p.sites,...added]},'network',networkId);
      this.host.toast('Added '+added.length+(added.length===1?' sector':' sectors')+' on '+network.name+'. Each copies its site’s bearing and height.');
    }
    deleteNetwork(network){
      const p=this.project,members=p.sites.filter(tx=>networkOf(p,tx)===network.id).length;
      if(p.networks.length<2)return;
      this.host.confirm('Delete network','Remove '+network.name+(members?' and its '+members+(members===1?' sector':' sectors'):'')+' from this project?',()=>{
        const current=this.project;
        this.commit({...current,networks:current.networks.filter(n=>n.id!==network.id),sites:current.sites.filter(tx=>networkOf(current,tx)!==network.id)},'networks','');
      });
    }
    sitePanel(){
      const creating=this.node==='newsite',site=creating?this.draft:this.location;
      if(!site){this.select('sites','',true);return;}
      const p=this.project;
      const elevationM=Number.isFinite(site.lat)&&Number.isFinite(site.lon)?this.host.elevation(site.lat,site.lon):null;
      const actions=creating?'':tools(action('add','Add sector','plus'),action('move','Move on map','pin'),action('focus','Calculate around site','geo'),action('delete','Delete site','close'));
      const several=p.networks.length>1,networkName=tx=>p.networks.find(n=>n.id===networkOf(p,tx))?.name||'';
      const entries=creating?'':groupBox('Sectors','<table class="prop-table"><thead><tr><th>Sector</th>'+(several?'<th>Network</th>':'')+'<th>Azimuth (° true)</th><th>Tx height</th></tr></thead><tbody>'+site.items.map((tx,i)=>{
        const label=escape(sectorName(tx));
        return '<tr><td><button type="button" data-sector="'+i+'" class="tree-label">'+label+'</button></td>'+(several?'<td>'+escape(networkName(tx))+'</td>':'')+
          '<td><input class="site-azimuth" type="number" name="azimuth:'+escape(tx.id)+'" aria-label="'+label+' azimuth in degrees true" value="'+escape(tx.azimuth)+'" min="0" max="360" step="any" required></td>'+
          '<td>'+pretty(tx.heightM,1)+' m</td></tr>';
      }).join('')+'</tbody></table>');
      const details=SectorProperties.siteForm({...site,elevationM,sectorCount:site.items?.length});
      this.display(creating?'New Site':'Site Details',actions+details+(creating?radioFields(p,site.equipmentId,site.antennaId):entries),
        {add:()=>this.beginSector(site),move:()=>this.host.move(site.id),focus:()=>{if(this.flush())this.host.focusStudy(site);},delete:()=>this.remove(site)},(data,form)=>{
          const name=data.get('name').trim(),notes=data.get('notes').trim(),{lat,lon}=numeric(data,['lat','lon']);
          if(!name)throw Error('Enter a site name.');
          const key=creating?Projects.uid():site.id;
          const shared={groupId:key,siteLabel:name,siteNotes:notes,lat,lon};
          let sites,networks=p.networks;
          if(creating){
            let units;
            const picked=Equipment.find(data.get('equipmentId'));
            if(picked){
              const {variant}=picked,choice=data.get('targetNetwork')||'#new';
              let target=choice.startsWith('#')?null:networks.find(n=>n.id===choice);
              if(!target){
                const carrier=chosenCarrier(form,p,variant),problem=Equipment.carrierProblem(variant,carrier);
                if(problem)throw Error(problem);
                if(choice==='#takeover'){
                  // The empty starter network takes the radio's technology. Keep a name the user chose.
                  const old=networks[0],named=old.name!==RF.rats[old.rat].label;
                  target=withReceiver({...RF.networkDefaults(variant.rat,carrier),id:old.id,name:named?old.name:RF.rats[variant.rat].label},Equipment.receiverOf(p.settings.receiverId),p.settings.limitRegion??'');
                  networks=[target];
                }else{
                  if(networks.length>=RF.maxNetworks)throw Error('A project holds up to '+RF.maxNetworks+' networks.');
                  target=withReceiver(Projects.network(variant.rat,networks,carrier),Equipment.receiverOf(p.settings.receiverId),p.settings.limitRegion??'');networks=[...networks,target];
                }
              }
              const limit=Equipment.regulationById(data.get('limitId'));
              units=Equipment.sectors(Number(data.get('radioCount'))||1,Number(data.get('firstBearing')),variant.id,data.get('antennaId'),target.frequencyMHz)
                .map((radio,i)=>{
                  const unit={...radio,networkId:target.id,azimuth:i?Number(data.get('azimuth'+(i+1)))%360:radio.azimuth,
                    heightM:Number(data.get('mountHeight')),tilt:Number(data.get('mountTilt'))};
                  if(data.has('limitId'))unit.limitId=data.get('limitId');
                  if(limit){
                    unit.powerDbm=Math.min(unit.powerDbm,sectorCap(limit,unit,variant,target));
                    checkPower(limit,unit,variant,target);
                  }
                  return unit;
                });
            }else{
              const chosen=networks.length>1?data.getAll('siteNetworks'):[networks[0].id];
              if(!chosen.length)throw Error('Choose at least one network for this site.');
              units=networks.filter(n=>chosen.includes(n.id)).map(n=>({networkId:n.id,powerDbm:RF.sectorPowerDbm[n.rat]}));
            }
            if(p.sites.length+units.length>128)throw Error('This layout exceeds the limit of 128 sectors per project. Choose fewer radio units.');
            const byNetwork=new Map();
            sites=[...p.sites,...units.map(unit=>{
              const count=(byNetwork.get(unit.networkId)||0)+1;byNetwork.set(unit.networkId,count);
              const sectorLabel=taggedLabel('Sector '+count,networks.find(n=>n.id===unit.networkId),networks);
              return {...RF.site,...unit,...shared,id:Projects.uid(),sectorLabel,name:this.displaySectorName(name,sectorLabel)};
            })];
          }else{
            const siteChanged=name!==site.name||notes!==site.notes||lat!==site.lat||lon!==site.lon;
            sites=p.sites.map(tx=>{
              if(identity(tx)!==key)return tx;
              const azimuth=Number(data.get('azimuth:'+tx.id));
              if(siteChanged)return {...tx,...shared,name:this.displaySectorName(name,sectorName(tx)),sectorLabel:sectorName(tx),azimuth};
              return azimuth===tx.azimuth?tx:{...tx,azimuth};
            });
          }
          const next=this.relocateStudy({...p,networks},sites,lat,lon,creating||lat!==site.lat||lon!==site.lon);
          this.commit(next,'site',key,{fit:creating&&p.sites.length===0});
          this.host.map.setSelectedSite?.(this.location?.items[0].id);
        },creating?'Add site':'Apply');
      if(creating)bindRadioFields(this.body.querySelector('form'),p,site.equipmentId,site.antennaId);
      this.body.querySelectorAll('[data-sector]').forEach(b=>b.onclick=()=>this.select('sector',site.items[Number(b.dataset.sector)].id));
    }
    displaySectorName(siteName,label){
      // Preserve a useful name for both old one-sector studies and drive-test rows.
      return label==='Sector 1'?siteName:(siteName+' / '+label).slice(0,200);
    }
    sectorPanel(){
      const creating=this.node==='newsector',tx=creating?this.draft:this.sector;
      if(!tx){this.select('sites','',true);return;}
      const p=this.project,location=this.locations.find(s=>s.id===(creating?this.key:identity(tx)));
      const section=SectorProperties.sectorForm({...tx,name:creating?tx.name:sectorName(tx),networkId:networkOf(p,tx)},p.networks,p.settings);
      this.display(creating?'New Sector':'Sector Parameters',
        (creating?'':tools(action('add','Add sector','plus'),action('site','Site details','tower'),action('delete','Delete sector','close')))+groupBox('Base station',equipmentFields(tx.equipmentId)+'<div data-limit></div><p class="prop-note" data-eirp></p>')+section,
        {add:()=>this.beginSector(location),site:()=>this.select('site',location.id),delete:()=>this.remove(location,tx)},(data,form)=>{
          const label=data.get('name').trim(),id=data.get('id').trim();
          if(!label)throw Error('Enter a sector name.');
          const network=p.networks.find(n=>n.id===data.get('networkId'))||p.networks[0];
          const picked=Equipment.find(data.get('equipmentId'));
          const problem=picked&&Equipment.carrierProblem(picked.variant,network);
          if(problem)throw Error(problem+' Choose a network this radio can transmit, or open the network to change its carrier.');
          const reference=data.get('referenceSignalDbm'),frontToBack=data.get('frontToBackDb');
          const updated={...tx,...numeric(data,['heightM','powerDbm','gainDbi','lossDb','azimuth','beamwidth','tilt','verticalBeamwidth','electricalTilt']),
            id,sectorLabel:label,groupId:location.id,siteLabel:location.name,siteNotes:location.notes,lat:location.lat,lon:location.lon,
            name:this.displaySectorName(location.name,label),enabled:form.elements.enabled.checked,networkId:network.id,
            referenceSignalDbm:reference==null||reference===''?null:Number(reference)};
          if(!updated.electricalTilt)delete updated.electricalTilt;
          if(frontToBack==null||frontToBack==='')delete updated.frontToBackDb;
          else updated.frontToBackDb=Number(frontToBack);
          delete updated.limitId;
          if(picked?.variant.powerBasis)updated.powerBasis=picked.variant.powerBasis;
          else delete updated.powerBasis;
          if(picked){
            if(data.has('limitId'))updated.limitId=data.get('limitId');
            const limit=Equipment.regulationById(updated.limitId);
            if(limit)checkPower(limit,updated,picked.variant,network);
            const antennaId=picked.variant.antenna?Equipment.integratedId:data.get('antennaId');
            if(!Equipment.antennaFor(picked.variant,antennaId))throw Error('Choose a compatible antenna for this radio.');
            updated.equipmentId=picked.variant.id;updated.antennaId=antennaId;
            if(picked.variant.maxRangeKm!=null)updated.maxRangeKm=picked.variant.maxRangeKm;
            else delete updated.maxRangeKm;
          }else{
            delete updated.equipmentId;delete updated.antennaId;delete updated.maxRangeKm;
          }
          const sites=creating?[...p.sites,updated]:p.sites.map(v=>v.id===tx.id?updated:v);
          this.expanded.add('site:'+location.id);this.commit({...p,sites},'sector',id);this.host.map.setSelectedSite?.(id);
        },creating?'Add sector':'Apply');
      const form=this.body.querySelector('form');
      const setPowerBasis=SectorProperties.bindSector(form);
      const controls=form.elements,eirpNote=form.querySelector('[data-eirp]');
      const chosen=()=>Equipment.find(controls.equipmentId.disabled?'':controls.equipmentId.value);
      const networkNow=()=>p.networks.find(n=>n.id===controls.networkId.value)||p.networks[0];
      const powerLimits=()=>{
        const variant=chosen()?.variant;
        controls.powerDbm.min=variant?variant.minPowerDbm:-60;
        controls.powerDbm.max=variant?variant.powerDbm:100;
        const watts=form.querySelector('[data-watts]');
        // The watt control displays seven significant digits.
        watts.min=Number((10**((controls.powerDbm.min-30)/10)).toPrecision(7));
        watts.max=Number((10**((controls.powerDbm.max-30)/10)).toPrecision(7));
        setPowerBasis(variant?.powerBasis,!variant);
      };
      const showEirp=()=>{
        if(!form.isConnected)return;
        const values=['powerDbm','gainDbi','lossDb'].map(key=>controls[key].valueAsNumber);
        eirpNote.textContent=values.every(Number.isFinite)?eirpText({powerDbm:values[0],gainDbi:values[1],lossDb:values[2],equipmentId:chosen()?.variant.id},networkNow(),p.settings.limitRegion??''):'';
        const variant=chosen()?.variant,limit=Equipment.regulationById(controls.limitId?.value);
        if(variant?.powerBasis==='dual-eirp'){
          eirpNote.textContent=variant.powerDbm+' dBm maximum combined H+V at boresight. The watt value is equivalent radiated power and already includes array gain. '+
            'The 64-element array steers up to ±60°. The plot estimates the scan envelope. Vertical steering and off-axis loss are assumptions.';
        }
        if(variant&&limit&&!variant.regulations?.includes(limit.id)){
          eirpNote.textContent+=' Check '+variant.model+' certification for '+limit.name+' before deployment.';
        }
        eirpNote.hidden=!eirpNote.textContent;
      };
      // Store the chosen rule, including an explicit None. Keep it when changing an antenna.
      const limitBox=form.querySelector('[data-limit]');
      const setLimit=keep=>{
        const variant=chosen()?.variant,network=networkNow(),region=p.settings.limitRegion??'';
        const list=variant&&Equipment.supportsCarrier(variant,network)?Equipment.regulationsFor(network,'base',region):[];
        const selected=keep===''||list.some(rule=>rule.id===keep)?keep:Equipment.defaultRegulation(variant,network,region)?.id??'';
        if(variant)labelAntennas(form,variant,network.frequencyMHz);
        limitBox.innerHTML=limitMenu(list,selected);
      };
      const capPower=()=>{
        const variant=chosen()?.variant,limit=Equipment.regulationById(controls.limitId?.value);
        if(!limit||!variant)return;
        const unit=Object.fromEntries(['powerDbm','gainDbi','lossDb'].map(key=>[key,controls[key].valueAsNumber]));
        if(!Object.values(unit).every(Number.isFinite))return;
        const cap=sectorCap(limit,unit,variant,networkNow());
        controls.powerDbm.value=Math.max(variant.minPowerDbm,Math.min(unit.powerDbm,cap));
        controls.powerDbm.dispatchEvent(new Event('input',{bubbles:true}));
      };
      const fillPreset=()=>{
        powerLimits();
        const picked=chosen();
        if(picked){
          const network=networkNow(),unit=Equipment.sectors(1,0,picked.variant.id,controls.antennaId.value,network.frequencyMHz)[0];
          for(const key of ['powerDbm','gainDbi','lossDb','beamwidth','verticalBeamwidth'])controls[key].value=unit[key];
          controls.electricalTilt.value=unit.electricalTilt??0;
          controls.frontToBackDb.value=unit.frontToBackDb??'';
          controls.referenceSignalDbm.value='';
          capPower();
          controls.powerDbm.dispatchEvent(new Event('input',{bubbles:true}));
          controls.beamwidth.dispatchEvent(new Event('input',{bubbles:true}));
        }
        showEirp();
      };
      bindEquipment(form,tx.equipmentId,tx.antennaId,()=>[networkNow()],event=>{
        setLimit(event?.target===controls.antennaId?controls.limitId?.value:undefined);
        fillPreset();
      });
      setLimit(tx.limitId);
      limitBox.addEventListener('change',capPower);
      controls.networkId.addEventListener('change',()=>{
        setLimit(controls.limitId?.value);
        if(chosen()&&Equipment.supportsCarrier(chosen().variant,networkNow()))fillPreset();
      });
      form.addEventListener('input',showEirp);form.addEventListener('change',showEirp);
      powerLimits();showEirp();
    }
    remove(location,tx=null){
      const name=tx?sectorName(tx):location.name;
      const whole=!tx||location.items.length===1;
      this.host.confirm('Delete '+(tx?'sector':'site'),whole?'Remove '+location.name+' and its '+location.items.length+' sector(s) from this project?':'Remove '+name+' from '+location.name+'?',()=>{
        const p=this.project,sites=p.sites.filter(s=>tx?s.id!==tx.id:identity(s)!==location.id);
        this.commit({...p,sites},whole?'sites':'site',whole?'':location.id);
        this.host.map.setSelectedSite?.(null);
      });
    }
    relocateStudy(project,sites,lat,lon,changed){
      const next={...project,sites},view=project.calculationView;
      // On first placement use that site's location for the initial receiver.
      if(!project.sites.length && !project.measurements.length && project.receiver.lat===Projects.initialReceiver.lat && project.receiver.lon===Projects.initialReceiver.lon)next.receiver={lat,lon};
      const viewLon=view?lon+360*Math.round(((view.west+view.east)/2-lon)/360):lon;
      if(changed && view && (lat<view.south||lat>view.north||viewLon<view.west||viewLon>view.east)){
        next.calculationView={...Study.bounds([{lat,lon}],project.settings.radiusKm),gridM:project.settings.gridM};
      }
      return next;
    }
    moveTo(groupId,lat,lon){
      if(!this.flush())return;
      const p=this.project,sites=p.sites.map(tx=>identity(tx)===groupId?{...tx,lat,lon}:tx);
      this.commit(this.relocateStudy(p,sites,lat,lon,true),'site',groupId);this.host.toast('Site position updated.');
    }
    layerPanel(){
      const map=this.host.map,layers=map.layers;
      const names={base:'Base map',coverage:'Coverage prediction',markers:'Sites and sectors',measurements:'Measurement points'};
      this.display('Map Layers',groupBox('Visible layers',Object.entries(names).map(([key,name])=>'<label class="layer-choice"><input type="checkbox" data-layer-edit="'+key+'" '+(layers[key]?'checked':'')+'>'+name+'</label>').join(''))+
        groupBox('Coverage display','<label class="prop-row"><span>Coverage view</span>'+viewSelect(this.project,this.host.state())+'</label><label class="prop-row"><span>Opacity</span><input type="range" name="layerOpacity" min="10" max="90" value="'+Math.round(map.opacity*100)+'"><small>%</small></label>'));
      this.body.querySelectorAll('[data-layer-edit]').forEach(check=>check.onchange=()=>map.setLayer(check.dataset.layerEdit,check.checked));
      this.body.querySelector('[name=coverageView]').onchange=e=>{const [mode,network]=e.target.value.split('|');this.host.setMode(mode,network||undefined);};
      this.body.querySelector('[name=layerOpacity]').oninput=e=>map.setOpacity(Number(e.target.value)/100);
    }
    comparePanel(){
      const g=this.host.state().grid,b=this.baseline;
      let results=note('Calculate a study, keep its result as the reference, then change parameters and calculate again.');
      if(b&&g){
        const compatible=[g.width===b.width,g.height===b.height,Math.abs(g.west-b.west)<1e-10,Math.abs(g.south-b.south)<1e-10,Math.abs(g.stepLon-b.stepLon)<1e-10,Math.abs(g.stepLat-b.stepLat)<1e-10].every(Boolean);
        const technologies=r=>(r.networks||[]).map(n=>n.name).join(', ');
        const summary=[['Area',b.scope==='view'?'Selected map area':'Full study',g.scope==='view'?'Selected map area':'Full study'],['Model',Projects.names[b.settings.model],Projects.names[g.settings.model]],['Networks',technologies(b),technologies(g)],['Valid area (km²)',pretty(b.validAreaKm2,2),pretty(g.validAreaKm2,2)],['Outdoor service (km²)',pretty(b.coveredAreaKm2,2),pretty(g.coveredAreaKm2,2)],['Indoor service (km²)',pretty(b.indoorAreaKm2,2),pretty(g.indoorAreaKm2,2)]];
        // Census residents, where bundled census data covers both studies.
        const counted=r=>Boolean(r.people&&r.populationSources?.length),people=counted(b)&&counted(g);
        if(people)summary.push(['People with outdoor service',Results.residents(b.coveredPeople),Results.residents(g.coveredPeople)],
          ['People with indoor service',Results.residents(b.indoorPeople),Results.residents(g.indoorPeople)]);
        results=table(['Metric','Reference','Current'],summary);
        if(compatible){
          // A cell has service when any network serves it outdoors.
          const valid=(r,i)=>{for(let k=0;k<(r.layerCount||1);k++)if(r.owners[k*r.gridCount+i]>=0)return true;return false;};
          let gain=0,loss=0,paired=0,gainPeople=0,lossPeople=0,pairedPeople=0;
          for(let i=0;i<g.gridCount;i++){
            if(!valid(b,i)||!valid(g,i))continue;
            const area=g.rowAreasKm2[Math.floor(i/g.width)],residents=people?g.people[i]:0;paired+=area;pairedPeople+=residents;
            const now=g.technologyMask[i]>1,before=b.technologyMask[i]>1;
            if(now&&!before){gain+=area;gainPeople+=residents;}
            if(!now&&before){loss+=area;lossPeople+=residents;}
          }
          const rows=[['Both modelled',pretty(paired,2),pairedPeople],['Gained outdoor service',pretty(gain,2),gainPeople],['Lost outdoor service',pretty(loss,2),lossPeople]];
          results+=people?table(['Common grid','Area (km²)','People'],rows.map(([label,area,count])=>[label,area,Results.residents(count)])):
            table(['Common grid','Area (km²)'],rows.map(row=>row.slice(0,2)));
        }else results+=note('The grid geometry changed. Per-cell gain and loss require identical grids.');
      }
      this.display('Compare Coverage',groupBox('Reference prediction',tools(action('capture',b?'Replace reference':'Keep current result','results'),...(b?[action('clear','Clear reference','close')]:[]))+note(b?'Reference retained for this open study.':'Reference is kept until the project is closed.'))+groupBox('Calculation results',results),{
        capture:()=>{if(!g){this.host.toast('Calculate coverage before setting a reference.');return;}this.baseline=g;this.renderPanel();},
        clear:()=>{this.baseline=null;this.renderPanel();}
      });
      this.body.querySelector('[data-act=capture]').disabled=!g;
    }
  }
  Desktop.groups=groups;
  window.PlannerDesktop=Desktop;
})();
