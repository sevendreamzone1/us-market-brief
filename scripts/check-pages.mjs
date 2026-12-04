import assert from 'node:assert/strict';
const base='https://sevendreamzone1.github.io/us-market-brief/';
for(const path of ['', 'market-widgets.js','data/status.json','data/quotes.json','data/news.json','data/constituents-TQQQ.json','data/constituents-TECL.json']){
 const r=await fetch(base+path);assert.equal(r.status,200,path);const body=await r.text();
 if(!path){assert.ok(body.includes('Stay ahead of the day.'));assert.ok(body.includes("fetch('./data/'"));assert.ok(body.includes('id="stream-watch"'));assert.ok(body.includes('delayed market data'));console.log('Website with delayed streaming widgets: HTTP 200');}
 else if(path.endsWith('.js')){assert.ok(body.includes('embed-widget-market-quotes.js'));console.log('Widget integration script: HTTP 200');}
 else{const j=JSON.parse(body);console.log(path,JSON.stringify(path==='data/status.json'?j:{count:j.items.length,available:j.items.filter(x=>!x.error).length,fetchedAt:j.fetchedAt}));if(path==='data/quotes.json')assert.ok(['TQQQ','TECL','HIMS','ORCL'].every(s=>j.items.some(q=>q.symbol===s&&!q.error)));}
}
