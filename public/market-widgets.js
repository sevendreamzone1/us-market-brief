(function(global){
 'use strict';
 const scriptURL='https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js';
 const featured=[{symbol:'TQQQ',exchange:'NASDAQ',name:'ProShares UltraPro QQQ'},{symbol:'TECL',exchange:'AMEX',name:'Direxion Technology Bull 3X'},{symbol:'HIMS',exchange:'NYSE',name:'Hims & Hers Health'},{symbol:'ORCL',exchange:'NYSE',name:'Oracle'}];
 function symbolName(item,fund){
  if(!/^[A-Z][A-Z0-9-]{0,7}$/.test(item.symbol||''))return null;
  const e=String(item.exchange||'').toUpperCase();
  const exchange=e.startsWith('NASDAQ')?'NASDAQ':e==='NYSE'?'NYSE':['AMEX','NYSE ARCA','NYSEARCA','NYSE-ARCA'].includes(e)?'AMEX':fund==='TQQQ'?'NASDAQ':null;
  return exchange?exchange+':'+item.symbol:null;
 }
 function config(items,title,fund){return {title,width:'100%',height:Math.max(260,Math.min(580,items.length*38+100)),locale:'en',showSymbolLogo:true,isTransparent:false,colorTheme:'dark',backgroundColor:'#141c27',symbolsGroups:[{name:title,symbols:items.map(item=>({name:symbolName(item,fund),displayName:item.symbol+' · '+item.name})).filter(x=>x.name)}]};}
 function mount(host,items,title,fund){
  const options=config(items,title,fund),symbols=options.symbolsGroups[0].symbols,key=JSON.stringify(symbols);
  if(host.dataset.symbols===key)return;
  host.dataset.symbols=key;host.replaceChildren();
  if(!symbols.length){host.textContent='No supported symbols on this page. Try another company or page.';return;}
  const container=document.createElement('div');container.className='tradingview-widget-container';
  const widget=document.createElement('div');widget.className='tradingview-widget-container__widget';container.append(widget);
  const attribution=document.createElement('div');attribution.className='tradingview-widget-copyright';
  const link=document.createElement('a');link.href='https://www.tradingview.com/markets/?utm_source=us-market-brief&utm_medium=widget_new&utm_campaign=market-quotes';link.target='_blank';link.rel='noopener noreferrer nofollow';link.textContent='Market data by TradingView';attribution.append(link);container.append(attribution);
  const script=document.createElement('script');script.type='text/javascript';script.src=scriptURL;script.async=true;script.textContent=JSON.stringify(options);
  script.addEventListener('error',()=>{const p=document.createElement('p');p.className='meta error';p.textContent='The updating market widget could not load. Use the TradingView link below or the source-dated snapshot.';host.prepend(p);});
  container.append(script);host.append(container);
 }
 function start(){
  const top=document.querySelector('#stream-watch'),companies=document.querySelector('#stream-companies'),rows=document.querySelector('#rows');
  if(!top||!companies||!rows)return;
  mount(top,featured,'Featured tickers');
  let metadata=new Map(),timer;
  function sync(){const fund=document.querySelector('[data-fund][aria-selected="true"]')?.dataset.fund||'TQQQ';const items=Array.from(rows.querySelectorAll('tr')).map(row=>{const cells=row.querySelectorAll('td');const symbol=cells[0]?.textContent.trim();return {symbol,name:cells[1]?.textContent.trim()||symbol,exchange:metadata.get(symbol)?.exchange};}).filter(item=>symbolName(item,fund));mount(companies,items,'Companies on this page',fund);}
  new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(sync,200);}).observe(rows,{childList:true,subtree:true});
  async function load(){try{const r=await fetch('./data/quotes.json?refresh='+Math.floor(Date.now()/60000),{cache:'no-store'});if(!r.ok)throw Error('Metadata unavailable');const j=await r.json();metadata=new Map(j.items.map(q=>[q.symbol,q]));}catch{}sync();}
  load();setInterval(()=>{if(!document.hidden)load();},60000);
 }
 global.MarketWidgets={symbolName,config};
 if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();}
})(globalThis);
