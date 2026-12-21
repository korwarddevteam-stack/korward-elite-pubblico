#!/usr/bin/env node
/* [giro 1075 · PO-1305, provvisori] GUARDIANO: LA MISURA SUL TELEFONO VERO (src/19, misura1075).
   verde: aperta con ?misura=1 la pagina mostra il tasto «📊»; dopo il menu e 6 s di una scena 3D (firma) il riepilogo ha le righe
          «menu» e «scena 3D» con fotogrammi, la riga del telefono, e i tasti Copia/Azzera/Chiudi; ricaricata senza parametro resta
          accesa; con ?misura=0 il tasto non c'e' piu'.
   rosso (CPM_PROVA_ROSSO=1): senza ?misura=1 il tasto non compare e il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node misura-1075.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const base = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
const apri = async (suf) => { await page.goto(base + suf, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500); };
await apri(ROSSO ? '' : '&misura=1');
await sleep(3000);
await page.evaluate((props) => { const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:1'; document.body.appendChild(el); window.__m1075el = el; ReactDOM.createRoot(el).render(React.createElement(FirmaStage1019, props)); }, { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 });
await sleep(6000);
const tasto = await page.$('#m1075b');
let testo = '', tasti = [];
if (tasto) { await page.evaluate(() => document.getElementById('m1075b').click()); await sleep(300); const r = await page.evaluate(() => { const p = document.getElementById('m1075p'); return p ? { t: p.innerText, b: [...p.querySelectorAll('button')].map(x => x.textContent) } : null; }); if (r) { testo = r.t; tasti = r.b; } }
const riga = k => { const m = testo.split('\n').find(l => l.startsWith(k + ':')); return m ? +(m.match(/: (\d+) fot/) || [0, 0])[1] : 0; };
const ok1 = !!tasto && riga('menu') > 0 && riga('scena 3D') > 0 && /telefono: /.test(testo) && ['Copia', 'Azzera', 'Chiudi'].every(x => tasti.includes(x));
await apri(''); const resta = !!(await page.$('#m1075b'));
await apri('&misura=0'); const via = !(await page.$('#m1075b'));
await b.close(); srv.close();
console.log(testo.split('\n').slice(0, 8).join('\n'));
console.log(`tasto ${!!tasto} · menu ${riga('menu')} fot · scena 3D ${riga('scena 3D')} fot · tasti ${tasti.join('/')} · resta acceso ${resta} · spento con misura=0 ${via}${pe.length ? ' · ERR ' + pe[0] : ''}`);
const ok = ok1 && resta && via && !pe.length;
if (ROSSO) { if (!ok) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza ?misura=1 niente misura'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
