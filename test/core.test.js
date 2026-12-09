import test from 'node:test';import assert from 'node:assert/strict';import {hash,createSensors,evaluate} from '../public/core.js';
test('SHA-256 format and deterministic baseline',async()=>{const s=await createSensors();assert.equal((await hash(s[0].packet)).length,64);assert.equal(await hash(s[0].packet),s[0].expected);assert.equal((await evaluate(s)).released,true);});
test('tampering blocks even with four good packets',async()=>{const s=await createSensors();s[0].packet.reading++;assert.equal((await evaluate(s)).released,false);});
test('one offline tolerated, two block',async()=>{const s=await createSensors();s[0].online=false;assert.equal((await evaluate(s)).released,true);s[1].online=false;assert.equal((await evaluate(s)).released,false);});
test('reset restores baseline',async()=>{let s=await createSensors();s[0].packet.reading++;s=await createSensors();assert.equal((await evaluate(s)).released,true);});
test('nonfinite reading fails closed',async()=>{const s=await createSensors();s[0].packet.reading=NaN;assert.equal((await evaluate(s)).released,false);});
test('empty population blocked',async()=>assert.equal((await evaluate([])).released,false));
