import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker,{parseRSS,constituents} from '../worker/index.js';
test('RSS text is decoded without treating headline markup as HTML',()=>{const r=parseRSS('<item><title><![CDATA[A &amp; B <b>report</b>]]></title><link>https://example.com/story</link><pubDate>Fri, 04 Dec 2026 06:00:00 GMT</pubDate><source>Example</source></item>','Business');assert.equal(r[0].title,'A & B report');assert.equal(r[0].category,'Business');});
test('RSS rejects unsafe link schemes',()=>assert.equal(parseRSS('<item><title>Bad</title><link>javascript:alert(1)</link></item>','Top').length,0));
test('constituent parser refuses partial or changed tables',()=>assert.throws(()=>constituents('<table id="constituents"><tr><th>Changed schema</th></tr></table>','TECL')));
test('API rejects malformed symbols and excess requests before any upstream call',async()=>{for(const path of ['/api/quotes?symbols=A%3Bbad','/api/quotes?symbols='+Array.from({length:13},(_,i)=>'A'+i).join(','),'/api/constituents?fund=OTHER'])assert.equal((await worker.fetch(new Request('https://site.test'+path))).status,400);});
test('homepage and health route respond',async()=>{const r=await worker.fetch(new Request('https://site.test/'));assert.equal(r.status,200);const html=await r.text();for(const s of ['TQQQ','TECL','HIMS','ORCL','Delayed / last reported'])assert.ok(html.includes(s));assert.deepEqual(await(await worker.fetch(new Request('https://site.test/health'))).json(),{ok:true});});
