import {reflex} from './reflex-core.js';
const inputs=[...document.querySelectorAll('.reflex-input')];
const $=id=>document.getElementById(id);
function render(){
  const values=inputs.map(input=>input.value.trim()===''?NaN:Number(input.value));
  const result=reflex(values);
  $('reflex-median').textContent=result.median===null?'—':String(result.median);
  $('reflex-command').textContent=!result.valid?'INHIBITED':result.command===1?'+1 / INCREASE':result.command===-1?'−1 / DECREASE':'0 / HOLD';
  $('reflex-reason').textContent=result.reason;
  $('reflex-output').classList.toggle('inhibited',!result.valid);
  inputs.forEach((input,i)=>{
    const state=!Number.isFinite(values[i])||values[i]<0||values[i]>100?'INVALID':result.valid&&result.outliers.includes(i)?'OUTLIER':'INPUT';
    $('reflex-label-'+i).textContent=state;
    input.setAttribute('aria-invalid',String(state==='INVALID'));
  });
}
inputs.forEach(input=>input.addEventListener('input',render));
for(const button of document.querySelectorAll('[data-reflex-preset]'))button.addEventListener('click',()=>{
  const values=JSON.parse(button.dataset.reflexPreset);
  inputs.forEach((input,i)=>input.value=values[i]);render();
});
$('reflex-fault').addEventListener('click',()=>{inputs[2].value=100;render();});
render();
