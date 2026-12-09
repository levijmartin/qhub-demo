import test from 'node:test';import assert from 'node:assert/strict';import {readdirSync,readFileSync} from 'node:fs';
const root=new URL('../public/',import.meta.url);
function files(dir,prefix=''){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(new URL(e.name+'/',dir),prefix+e.name+'/'):[prefix+e.name]);}
test('public artifact contains only approved presentation files',()=>{assert.deepEqual(files(root).sort(),['chip-background.svg','index.html','lab.css','lab.html','style.css']);});
test('no executable scripts, forms, inline handlers or technical model content',()=>{for(const f of files(root)){const s=readFileSync(new URL(f,root),'utf8');assert.doesNotMatch(s,/<script|<form|on(?:click|load|error)=|barycentric|Lyapunov|84[.]1|0[.]841|eligibleFraction|tokensPerSecond/i);}});
test('landing redirects to lab and referenced assets exist',()=>{assert.match(readFileSync(new URL('index.html',root),'utf8'),/url=lab.html/);const html=readFileSync(new URL('lab.html',root),'utf8');for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g))assert.ok(files(root).includes(match[1]));assert.match(html,/not a working hardware demonstration/);});
