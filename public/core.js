export async function hash(packet) {
  const bytes = new TextEncoder().encode(JSON.stringify([packet.id, packet.sequence, packet.reading]));
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), b => b.toString(16).padStart(2,'0')).join('');
}
export async function createSensors() {
  return Promise.all(Array.from({length:5},async (_,i)=> {
    const packet={id:'S0'+(i+1),sequence:1,reading:20+i};
    return {packet,expected:await hash(packet),online:true};
  }));
}
export async function evaluate(sensors) {
  const checks=await Promise.all(sensors.map(async s=>({...s,valid:Number.isFinite(s.packet.reading)&&await hash(s.packet)===s.expected})));
  const online=checks.filter(s=>s.online); const valid=online.filter(s=>s.valid).length;
  const fault=online.some(s=>!s.valid);
  return {checks,valid,released:!fault&&valid>=4,reason:fault?'Altered packet detected. Restore the baseline to proceed.':valid<4?'Insufficient simulated quorum: four valid online sensors required.':'Integrity checks passed; simulated quorum met.'};
}
