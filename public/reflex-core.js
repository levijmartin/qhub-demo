// Toy threshold controller, not a plant model or hardware safety controller.
export function reflex(readings) {
  if (!Array.isArray(readings) || readings.length !== 3 ||
      readings.some(v => typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 100)) {
    return {valid:false, command:null, median:null, reason:'Enter three finite readings from 0 to 100. Output inhibited.'};
  }
  const sorted=[...readings].sort((a,b)=>a-b);
  const median=sorted[1];
  // Require a pair within 5 demo units. This cannot identify common-mode faults.
  const agreement=Math.min(sorted[1]-sorted[0],sorted[2]-sorted[1]) <= 5;
  if (!agreement) return {valid:false,command:null,median,reason:'No agreeing pair within 5 units. Output inhibited.'};
  const command=median > 55 ? -1 : median < 45 ? 1 : 0;
  const outliers=readings.map((value,index)=>Math.abs(value-median)>5 ? index : -1).filter(i=>i>=0);
  return {valid:true,median,command,outliers,reason:command===-1?'Above target band: request decrease.':command===1?'Below target band: request increase.':'Within target band: hold.'};
}
