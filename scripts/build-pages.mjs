import {mkdirSync,writeFileSync,readFileSync,existsSync,copyFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import worker from '../worker/index.js';

export function pagesHTML(html){
 const old="async function api(path){const r=await fetch(path);const j=await r.json();if(!r.ok)throw Error(j.error||'Source unavailable');return j;}";
 const replacement=`async function api(path){const u=new URL(path,location.origin),file=u.pathname==='/api/news'?'news.json':u.pathname==='/api/constituents'?'constituents-'+u.searchParams.get('fund')+'.json':'quotes.json';const r=await fetch('./data/'+file+'?refresh='+Math.floor(Date.now()/60000),{cache:'no-store'});const j=await r.json();if(!r.ok||j.error)throw Error(j.error||'Data unavailable');if(file==='quotes.json'){const requested=(u.searchParams.get('symbols')||'TQQQ,TECL,HIMS,ORCL').split(',');return {...j,items:requested.map(symbol=>j.items.find(q=>q.symbol===symbol)||{symbol,error:'Quote unavailable'})};}return j;}`;
 if(!html.includes(old))throw Error('Browser API adapter changed; update the Pages exporter.');
 return html.replace(old,replacement).replace('href="/" class="brand"','href="./" class="brand"')
 .replace('<section id="watchlist"',`<section aria-labelledby="stream-title" style="margin:20px 0 34px"><div class="section-head"><h2 id="stream-title">Continuously updating market watch</h2><span class="tag">TradingView · delayed market data</span></div><p class="meta">TQQQ, TECL, HIMS and ORCL update automatically while this page is open. Stock quotes are delayed by the exchange; these are not guaranteed real-time prices. Check the widget’s own market status and delay indicators.</p><div id="stream-watch" style="min-height:260px"><p class="meta">Loading updating quotes…</p></div><p class="meta">If a widget is unavailable, <a href="https://www.tradingview.com/markets/stocks-usa/" target="_blank" rel="noopener noreferrer">view U.S. markets on TradingView</a> or use the dated snapshot below.</p></section><section id="watchlist"`)
 .replace('Your market watch','Latest collected snapshot')
 .replace('<div class="table-scroll">',`<section aria-labelledby="company-stream-title" style="margin:20px 0"><h3 id="company-stream-title">Updating quotes for this company page</h3><p class="meta">Delayed TradingView quotes for the companies shown below. Search, change funds or turn the page to update this view. Symbol availability and delays depend on TradingView and the exchange.</p><div id="stream-companies" style="min-height:260px"><p class="meta">Choose companies using the table below.</p></div></section><h3>Collected company-price snapshot</h3><div class="table-scroll">`)
 .replace('</body>','<script src="./market-widgets.js" defer></script></body>')
 .replace('USD · auto-refresh every 60 sec','USD · checks for updates every 60 sec')
 .replace('Data is fetched automatically on visits and refreshed while this page is open.','Data snapshots are refreshed by GitHub Actions every 30 minutes. This page checks for new snapshots every minute. Scheduled runs can be delayed; check source dates.')
 .replace('Constituent lists are refreshed from their source at least every six hours when requested.','Constituent lists are refreshed with each successful scheduled snapshot.')
 .replace('Source headlines from the last 48 hours. Publication dates appear on every story.','Latest collected U.S. headlines. Publication dates appear on every story.');
}
async function localAPI(path){const r=await worker.fetch(new Request('https://build.local'+path));const j=await r.json();if(!r.ok)throw Error(path+': '+j.error);return j;}
export async function buildPages({readAPI=localAPI,out='pages-dist',seed='data-snapshot'}={}){
 mkdirSync(out+'/data',{recursive:true});mkdirSync(seed,{recursive:true});
 const html=pagesHTML(await(await worker.fetch(new Request('https://build.local/'))).text());
 const files=['news.json','constituents-TQQQ.json','constituents-TECL.json','quotes.json'];
 const dataset={};let updateError=null;
 try{
  dataset['news.json']=await readAPI('/api/news');
  for(const fund of ['TQQQ','TECL'])dataset['constituents-'+fund+'.json']=await readAPI('/api/constituents?fund='+fund);
  const symbols=[...new Set(['TQQQ','TECL','HIMS','ORCL',...['TQQQ','TECL'].flatMap(f=>dataset['constituents-'+f+'.json'].items.map(s=>s.symbol))])];
  const items=[];
  for(let i=0;i<symbols.length;i+=12){const j=await readAPI('/api/quotes?symbols='+symbols.slice(i,i+12).join(','));items.push(...j.items);console.log('Fetched quotes '+Math.min(i+12,symbols.length)+'/'+symbols.length);}
  if(!['TQQQ','TECL','HIMS','ORCL'].every(s=>items.some(q=>q.symbol===s&&!q.error)))throw Error('Featured quotes incomplete');
  dataset['quotes.json']={items,fetchedAt:new Date().toISOString()};
  const good=items.filter(q=>!q.error).length;if(good<symbols.length*.8)throw Error('Too many quote source failures');
  for(const name of files)writeFileSync(seed+'/'+name,JSON.stringify(dataset[name]));
  console.log('Fresh snapshot: '+good+'/'+symbols.length+' quotes');
 }catch(e){
  if(!files.every(n=>existsSync(seed+'/'+n)))throw e;
  updateError='The latest automatic data collection failed. Displaying the last saved snapshot; check the dates below.';
  for(const name of files)dataset[name]=JSON.parse(readFileSync(seed+'/'+name,'utf8'));
  console.warn('Snapshot refresh failed; retaining prior source-dated data: '+e.message);
 }
 let page=html;
 if(updateError)page=page.replace('<main>','<main><div class="notice error" role="status">'+updateError+'</div>');
 // Source timestamps remain original even when a scheduled collection fails.
 for(const name of files)writeFileSync(out+'/data/'+name,JSON.stringify(dataset[name]));
 writeFileSync(out+'/index.html',page);writeFileSync(out+'/.nojekyll','');
 copyFileSync(new URL('../public/market-widgets.js',import.meta.url),out+'/market-widgets.js');
 writeFileSync(out+'/data/status.json',JSON.stringify({builtAt:new Date().toISOString(),updateError,dataAsOf:dataset['quotes.json'].fetchedAt}));
 console.log('GitHub Pages build ready in '+out);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await buildPages();
