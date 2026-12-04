import assert from 'node:assert/strict';
import worker from '../worker/index.js';
for(const p of ['/api/news','/api/quotes','/api/constituents?fund=TQQQ','/api/constituents?fund=TECL']){const r=await worker.fetch(new Request('https://test.local'+p));const j=await r.json();console.log(p,r.status,JSON.stringify(j).slice(0,550));assert.equal(r.status,200);assert.ok(j.items.length);if(p==='/api/quotes')assert.equal(j.items.filter(x=>!x.error).length,4);}
