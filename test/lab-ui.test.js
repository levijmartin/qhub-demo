import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('lab UI wiring: presets, validation, quality, reset and geometry controls',async()=>{
 const element=()=>{let value='';return {textContent:'',children:[],listeners:{},dataset:{},checked:true,hidden:false,get value(){return value;},set value(v){value=String(v);},append(...items){this.children.push(...items);},replaceChildren(){this.children=[];},setAttribute(){},checkValidity(){return true;},addEventListener(name,fn){this.listeners[name]=fn;}};};
 const html=readFileSync(new URL('../public/lab.html',import.meta.url),'utf8');
 const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,element()]));
 const xyz=Object.fromEntries(['x','y','z'].map(k=>[k,element()]));xyz.x.value='.3';xyz.y.value='.3';xyz.z.value='.2';ids['geometry-form'].elements={namedItem:k=>xyz[k]};
 const presets=['conservative','middle','optimistic'].map(k=>Object.assign(element(),{dataset:{preset:k}}));
 const previous=globalThis.document;globalThis.document={getElementById:id=>ids[id],querySelectorAll:()=>presets,createElement:element};
 try{
  await import('../public/lab.js');
  assert.equal(ids['cards'].children.length,3);assert.equal(ids['racks'].children.length,20);assert.equal(ids['energy-error'].textContent,'');assert.match(ids['geometry-results'].textContent,/INPUT REJECTED/);
  presets[0].listeners.click();assert.equal(ids.recovery.value,'0.5');assert.equal(ids['energy-error'].textContent,'');
  ids.watts.value='';ids['energy-form'].listeners.input();assert.equal(ids['energy-results'].hidden,true);assert.notEqual(ids['energy-error'].textContent,'');
  ids['reset-lab'].listeners.click();assert.equal(ids['energy-results'].hidden,false);assert.equal(ids.recovery.value,'0.841');
  ids.quality.checked=false;ids['energy-form'].listeners.input();assert.match(ids['quality-note'].textContent,/withheld/);
  ids['unsafe-intent'].listeners.click();assert.match(ids['geometry-results'].textContent,/OUTPUT INHIBITED/);assert.match(ids['geometry-results'].textContent,/null/);
  ids['geometry-form'].listeners.submit({preventDefault(){},currentTarget:ids['geometry-form']});assert.match(ids['geometry-results'].textContent,/GEOMETRY CHECK PASSED/);
  xyz.x.value='2';xyz.y.value='2';xyz.z.value='2';ids['geometry-form'].listeners.submit({preventDefault(){},currentTarget:ids['geometry-form']});assert.match(ids['geometry-results'].textContent,/INPUT REJECTED/);
  ids.watts.value='0';ids.otherKW.value='0';ids['energy-form'].listeners.input();assert.equal(ids['energy-error'].textContent,'');
 }finally{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;}
});
