import test from 'node:test';
import assert from 'node:assert/strict';
test('reflex UI: presets, fault, invalid field and reset wire to outputs',async()=>{
 const element=()=>({textContent:'',dataset:{},listeners:{},classList:{toggle(){}},setAttribute(){},addEventListener(event,fn){this.listeners[event]=fn;}});
 const inputs=[49,50,51].map(value=>({...element(),value:String(value)}));
 const ids=Object.fromEntries(['reflex-median','reflex-command','reflex-reason','reflex-output','reflex-fault',...inputs.map((_,i)=>'reflex-label-'+i)].map(id=>[id,element()]));
 const presets=[[29,30,31],[69,70,71],[10,50,90],[49,50,51]].map(values=>({...element(),dataset:{reflexPreset:JSON.stringify(values)}}));
 globalThis.document={getElementById:id=>ids[id],querySelectorAll:selector=>selector==='.reflex-input'?inputs:presets};
 try {
 await import('../public/reflex.js');
 assert.equal(ids['reflex-command'].textContent,'0 / HOLD');
 // Browser inputs stringify assigned values.
 for(const input of inputs){let value=input.value;Object.defineProperty(input,'value',{get:()=>value,set:v=>value=String(v)});}
 presets[0].listeners.click();assert.equal(ids['reflex-command'].textContent,'+1 / INCREASE');
 ids['reflex-fault'].listeners.click();assert.equal(ids['reflex-command'].textContent,'+1 / INCREASE');
 presets[1].listeners.click();assert.equal(ids['reflex-command'].textContent,'−1 / DECREASE');
 presets[2].listeners.click();assert.equal(ids['reflex-command'].textContent,'INHIBITED');
 inputs[0].value='';inputs[0].listeners.input();assert.equal(ids['reflex-median'].textContent,'—');
 presets[3].listeners.click();assert.equal(ids['reflex-command'].textContent,'0 / HOLD');
 }finally{delete globalThis.document;}
});
