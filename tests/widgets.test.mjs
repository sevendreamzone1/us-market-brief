import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const context=vm.createContext({});vm.runInContext(readFileSync(new URL('../public/market-widgets.js',import.meta.url),'utf8'),context);
const {symbolName,config}=context.MarketWidgets;
test('widgets use quote exchange metadata and avoid guessing unknown TECL exchanges',()=>{assert.equal(symbolName({symbol:'MSFT',exchange:'NASDAQ-GS'}),'NASDAQ:MSFT');assert.equal(symbolName({symbol:'ORCL',exchange:'NYSE'}),'NYSE:ORCL');assert.equal(symbolName({symbol:'TECL',exchange:'NYSE Arca'}),'AMEX:TECL');assert.equal(symbolName({symbol:'MSFT'},'TQQQ'),'NASDAQ:MSFT');assert.equal(symbolName({symbol:'IBM'},'TECL'),null);assert.equal(symbolName({symbol:'<script>',exchange:'NYSE'}),null);});
test('widget watchlist is bounded to valid symbols and matches selected page',()=>{const c=config([{symbol:'ORCL',exchange:'NYSE',name:'Oracle'},{symbol:'UNKNOWN',name:'Unknown'}],'Companies on this page','TECL');assert.equal(c.symbolsGroups[0].symbols.length,1);assert.equal(c.symbolsGroups[0].symbols[0].name,'NYSE:ORCL');assert.equal(c.colorTheme,'dark');assert.ok(c.height>=260&&c.height<=580);});
