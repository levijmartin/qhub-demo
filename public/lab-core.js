// Scenario arithmetic, not hardware measurement or actuator control.
export const defaults = Object.freeze({gpus:10000, watts:500, otherKW:1000, pue:1.2, hours:24, price:0.12, tokensPerSecond:1000000, reduction:0.15, throughput:0.95, eligible:0.4, recovery:0.841, overhead:0.03, heatFraction:0.25});
const ranges = {gpus:[1,1000000],watts:[0,5000],otherKW:[0,10000000],pue:[1,3],hours:[0.01,8760],price:[0,100],tokensPerSecond:[1,1e12],reduction:[0,1],throughput:[0.01,2],eligible:[0,1],recovery:[0,1],overhead:[0,1],heatFraction:[0,1]};
export function energyModel(input) {
  const p={...defaults,...input};
  for(const [key,[min,max]] of Object.entries(ranges)) if(!Number.isFinite(p[key])||p[key]<min||p[key]>max) throw new Error(key+' is outside its supported range');
  if(!Number.isInteger(p.gpus)) throw new Error('GPU count must be an integer');
  const gpuKW=p.gpus*p.watts/1000;
  const workloadTokens=p.tokensPerSecond*p.hours*3600;
  function scenario(name,gpu,rate,recoveredKW=0,overheadKW=0) {
    const duration=p.hours/rate, itKW=gpu+p.otherKW, facilityKW=itKW*p.pue;
    const kWh=facilityKW*duration;
    return {name,gpuKW:gpu,itKW,facilityKW,coolingKW:facilityKW-itKW,duration,kWh,cost:kWh*p.price,joulesPerToken:kWh*3.6e6/workloadTokens,recoveredKW,overheadKW,heatKWh:itKW*duration*p.heatFraction};
  }
  const baseline=scenario('Conventional baseline',gpuKW,1);
  const efficiency=scenario('Efficiency assumption',gpuKW*(1-p.reduction),p.throughput);
  const eligibleKW=gpuKW*p.eligible, recoveredKW=eligibleKW*p.recovery, overheadKW=gpuKW*p.overhead;
  const research=scenario('Custom-silicon hypothesis',gpuKW-recoveredKW+overheadKW,p.throughput,recoveredKW,overheadKW);
  return {params:p,workloadTokens,gpuKW,eligibleKW,nonrecoverableKW:gpuKW-eligibleKW,baseline,efficiency,research};
}
export const regularTetrahedron=[[0,0,0],[1,0,0],[0.5,Math.sqrt(3)/2,0],[0.5,Math.sqrt(3)/6,Math.sqrt(6)/3]];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-b[0]*(a[1]*c[2]-a[2]*c[1])+c[0]*(a[1]*b[2]-a[2]*b[1]);
const vector=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);
export function barycentric(point,vertices=regularTetrahedron) {
  if(!vector(point)||!Array.isArray(vertices)||vertices.length!==4||!vertices.every(vector)) return null;
  const [v0,v1,v2,v3]=vertices,a=sub(v1,v0),b=sub(v2,v0),c=sub(v3,v0),d=sub(point,v0);
  const determinant=det(a,b,c), scale=Math.max(...[a,b,c].map(v=>Math.hypot(...v)));
  if(!Number.isFinite(determinant)||scale===0||Math.abs(determinant)<=1e-12*scale**3) return null;
  const w=[det(d,b,c)/determinant,det(a,d,c)/determinant,det(a,b,d)/determinant];
  const result=[1-w.reduce((s,x)=>s+x,0),...w];
  return result.every(Number.isFinite)?result:null;
}
export function classify(point,vertices=regularTetrahedron,tolerance=1e-8) {
  if(!Number.isFinite(tolerance)||tolerance<0) throw new Error('Invalid tolerance');
  const weights=barycentric(point,vertices);
  return {weights,valid:weights!==null&&weights.every(w=>w>=-tolerance&&w<=1+tolerance)};
}
export function ternary(values,threshold=0.33) {
  if(!vector(values)||!Number.isFinite(threshold)||threshold<0) return null;
  return values.map(v=>v>threshold?1:v< -threshold?-1:0);
}
export function geometryBatch(points,intents,vertices=regularTetrahedron) {
  if(!Array.isArray(points)||!Array.isArray(intents)||points.length!==intents.length) throw new Error('Matching point and intent arrays required');
  return points.map((point,i)=>{
    const input=classify(point,vertices), intent=intents[i];
    const candidate=input.valid&&vector(intent)?point.map((v,j)=>0.3*v+0.7*intent[j]):null;
    const output=candidate?classify(candidate,vertices):{valid:false};
    return {inputValid:input.valid,weights:input.weights,encoding:ternary(point),command:output.valid?candidate:null,status:!input.valid?'INPUT REJECTED':!output.valid?'OUTPUT INHIBITED':'GEOMETRY CHECK PASSED'};
  });
}
