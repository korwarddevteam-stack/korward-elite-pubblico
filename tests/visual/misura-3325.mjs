/* [giro 3325] sonda: quanto le braccia entrano nel busto dell'altro nello scambio di maglia (CPM_FLAG=__CPM_NO_G3325,...) */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
const srv = await startServer(); const b = await launchBrowser();
const FL = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
const R = await misuraScambio(b, srv.address().port, { flag: ['__CPM_PEN3325', ...FL], extra: p => p.evaluate(() => { const L = window.__CPM_LIB3325 || []; console.log; window.__lib = L.length ? [L.length, L.filter(x => x[0] > 0).length, Math.min(...L.map(x => x[1]))] : null; return window.__CPM_P3325 || []; }) });
const P = R.extra; const peg = [];
for (const [t, a, o] of P) for (const [chi, L] of [['eroe', a], ['avv', o]]) if (Array.isArray(L)) for (const [l, d, k] of L) peg.push({ t, chi, l, d, k });
peg.sort((x, y) => y.d - x.d);
console.log('campioni', P.length, 'errori', P.filter(r => typeof r[1] === 'string').slice(0, 2).map(r => r[1]));
console.log(peg.filter(x=>x.d>0.04).sort((a,b)=>a.t-b.t).filter((x,i)=>i%4==0).slice(0,40).map(x => `${x.t} ${x.chi}-${x.l} ${(x.d * 100).toFixed(1)}cm p${x.k}`).join(' | '));console.log(peg.slice(0, 3).map(x => `${x.t} ${x.chi}-${x.l} ${(x.d * 100).toFixed(1)}cm p${x.k}`).join('\n'));
const fasce = {}; for (const x of peg) { const f = Math.floor(x.t * 2) / 2; const K = f + ' ' + x.chi + '-' + x.l; fasce[K] = Math.max(fasce[K] ?? -9, x.d); }
console.log(Object.entries(fasce).filter(([, d]) => d > 0.02).map(([k, d]) => k + ':' + (d * 100).toFixed(0)).join(' · '));
await b.close(); srv.close();
