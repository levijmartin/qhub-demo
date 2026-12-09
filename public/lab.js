import {defaults,energyModel,geometryBatch} from './lab-core.js';
const $=id=>document.getElementById(id), fmt=(n,d=2)=>n.toLocaleString('en-US',{maximumFractionDigits:d});
const presets={conservative:{eligible:.2,recovery:.5,overhead:.05,throughput:.8,reduction:.05},middle:{eligible:.4,recovery:.841,overhead:.03,throughput:.95,reduction:.15},optimistic:{eligible:.6,recovery:.95,overhead:.02,throughput:1,reduction:.25}};
function fill(values){for(const [key,value] of Object.entries(values)) $(key).value=value;}
function render(){
  $('energy-error').textContent='';
  try{
    if(!$('energy-form').checkValidity()) throw new Error('Enter valid numbers within the displayed field limits.');
    const values=Object.fromEntries(Object.keys(defaults).map(key=>[key,$(key).value.trim()===''?NaN:Number($(key).value)]));
    const m=energyModel(values), comparable=$('quality').checked;
    $('energy-results').hidden=false;
    $('workload').textContent=fmt(m.workloadTokens,0)+' tokens per comparison workload. Baseline GPU-only daily energy at 24-hour operation: '+fmt(m.gpuKW*24/1000)+' MWh.';
    $('cards').replaceChildren();
    for(const s of [m.baseline,m.efficiency,m.research]){
      const card=document.createElement('article');card.className='lab-card';
      const title=document.createElement('h3');title.textContent=s.name;card.append(title);
      const mw=document.createElement('strong');mw.textContent=fmt(s.facilityKW/1000)+' MW';card.append(mw);
      const dl=document.createElement('dl');
      const pairs=[['Workload duration',fmt(s.duration)+' hours'],['Facility energy',fmt(s.kWh/1000)+' MWh'],['Electricity cost','$'+fmt(s.cost)],['Energy per token',fmt(s.joulesPerToken,5)+' J'],['Gross useful heat',fmt(s.heatKWh/1000)+' MWh thermal'],['Energy change vs baseline',comparable?fmt((s.kWh/m.baseline.kWh-1)*100)+'%':'Not comparable']];
      // Zero baseline power has no meaningful relative saving.
      if(m.baseline.kWh===0) pairs[pairs.length-1][1]='Undefined (zero baseline)';
      for(const [key,val] of pairs){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=val;dl.append(dt,dd);}card.append(dl);
      const meter=document.createElement('meter');meter.min=0;meter.max=Math.max(m.baseline.kWh,m.efficiency.kWh,m.research.kWh,1);meter.value=s.kWh;meter.setAttribute('aria-label',s.name+' workload energy');card.append(meter);$('cards').append(card);
    }
    $('quality-note').textContent=comparable?'Equal quality assumed, not validated. Negative energy change means less electricity; positive means more. Lower power can still use more energy if execution is slower.':'Quality equivalence is not assumed: arithmetic is visible, but efficiency comparisons are withheld.';
    $('ledger').textContent='Custom GPU power ledger (kW): '+fmt(m.nonrecoverableKW)+' nonrecoverable + '+fmt(m.eligibleKW)+' eligible − '+fmt(m.research.recoveredKW)+' hypothetically recovered + '+fmt(m.research.overheadKW)+' recovery overhead = '+fmt(m.research.gpuKW)+'. Add '+fmt(values.otherKW)+' other IT + '+fmt(m.research.coolingKW)+' facility overhead = '+fmt(m.research.facilityKW)+' grid input. Internal recovery is already subtracted once.';
    $('rack-caption').textContent='20 illustrative blocks represent '+fmt(values.gpus,0)+' GPUs total (not a physical rack design or live utilization map).';
  }catch(e){$('energy-results').hidden=true;$('energy-error').textContent=e.message;}
}
function geometry(points,intents){
  $('geometry-error').textContent='';
  try {const rows=geometryBatch(points,intents);const nl=String.fromCharCode(10);$('geometry-results').textContent=rows.map((r,i)=>['Row '+(i+1)+' · '+r.status,'Point: '+JSON.stringify(points[i]),'Input valid: '+r.inputValid,'Barycentric: '+(r.weights?r.weights.map(x=>x.toFixed(5)).join(', '):'invalid geometry/input'),'Ternary encoding: '+JSON.stringify(r.encoding),'Simulated command: '+JSON.stringify(r.command)].join(nl)).join(nl+nl);}
  catch(e){$('geometry-results').textContent='';$('geometry-error').textContent=e.message;}
}
function mixed(){geometry([[.3,.3,.2],[.4,.3,.15],[2,2,2]],[[.1,0,0],[.05,.05,0],[.2,.2,.2]]);}
$('energy-form').addEventListener('submit',e=>{e.preventDefault();render();});
$('energy-form').addEventListener('input',render);
for(const button of document.querySelectorAll('[data-preset]'))button.addEventListener('click',()=>{fill(presets[button.dataset.preset]);render();});
$('reset-lab').addEventListener('click',()=>{fill(defaults);$('quality').checked=true;render();});
$('geometry-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;const point=['x','y','z'].map(k=>form.elements.namedItem(k).value.trim()===''?NaN:Number(form.elements.namedItem(k).value));geometry([point],[[.1,0,0]]);});
$('mixed-batch').addEventListener('click',mixed);
$('unsafe-intent').addEventListener('click',()=>geometry([[.3,.3,.2]],[[3,3,3]]));
for(let i=0;i<20;i++){const block=document.createElement('div');block.className='rack';block.setAttribute('aria-hidden','true');$('racks').append(block);}
fill(defaults);render();mixed();
