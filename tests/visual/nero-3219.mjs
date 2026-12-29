/* [giro 3219 · PO-3446] AL TETTO DEI 12 S NON SI PASSA AL BUIO. Quattro partite dal provino insieme col processore x8 (telefono carico): il primo
   momento sfora il tetto del giro 2986 e si filmano i 6 s dopo l'ingresso nella scena 3D (4 s
   non bastavano: i ri-tagli di scena del giro 758 arrivano fino a 5,4 s dopo, e il rosso usciva a 0 una volta su due). Verde (due pagine): ogni pagina al buio per meno di 0,3 s
   e almeno una ha davvero passato i 12 s (altrimenti non giudicato). Rosso (due pagine con __CPM_NO_G3219): almeno una torna al buio. ~6 min.
   Copia ridotta di nero-2756 (sotto, il suo commento).
   [giro 2756 · PO-2983] NIENTE SCHERMO NERO MENTRE UNA SCENA 3D SI CARICA (Antonio, 25/12). Si filma cio' che il telefono compone (screencast, 384x758)
   dall'apertura fino alla rivelazione e si sommano i secondi in cui piu' del 93% dello schermo e' quasi nero (luminanza < 22/255).
   Scene fuori dal campo: --scene=a,b (predefinite autografi, firma, parata, spogliatoio). Partita: dal provino fino al primo highlight; si giudicano
   l'attesa del fischio e l'ingresso nell'highlight. Verde: ogni scena al buio per meno di 0,3 s. --rosso arma __CPM_NO_G2756 e deve fallire.
   Senza argomenti gioca i due bracci e pretende verde + rosso. Il banco va a meno di 10 fotogrammi al secondo: un singolo fotogramma vale fino a 0,2 s. */
import { PNG } from 'pngjs'; import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep, clickByText } from './lib/harness.mjs';
const A = process.argv.slice(2), SOLO = A.includes('--rosso') ? [1] : A.includes('--verde') ? [0] : [0, 1];
const NOMI = ((A.find(x => x.startsWith('--scene=')) || '').slice(8) || 'autografi,firma,parata,spogliatoio').split(','), TETTO = 0.3;
const OUT = process.env.CPM_OUT || 'out/nero-3219'; fs.mkdirSync(OUT, { recursive: true });
// le scene e i loro dati sono quelli del censimento 1029: una sola lista
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8');
const pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), URLG = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function film(page, ctx) { const cdp = await ctx.newCDPSession(page), fr = [];
  cdp.on('Page.screencastFrame', e => { fr.push([e.metadata.timestamp, e.data]); cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'png', maxWidth: 96, maxHeight: 190 }); return { fr, ferma: () => cdp.send('Page.stopScreencast').catch(() => {}) }; }
const nero = (d, y0, y1) => { const p = PNG.sync.read(Buffer.from(d, 'base64')); let n = 0, k = 0; const a = Math.round(p.height * y0), z = Math.round(p.height * y1);
  for (let y = a; y < z; y++) for (let x = 0; x < p.width; x++) { const i = (y * p.width + x) * 4; k++; if (.2126 * p.data[i] + .7152 * p.data[i + 1] + .0722 * p.data[i + 2] < 22) n++; } return n / k; };
/* secondi al buio fra t0 e t1: ogni fotogramma vale fino al successivo */
function buio(fr, t0, t1, y0, y1, soglia) { let s = 0, visti = 0; for (let i = 0; i < fr.length; i++) { const a = Math.max(fr[i][0], t0), z = Math.min(i + 1 < fr.length ? fr[i + 1][0] : t1, t1); if (z <= a) continue; visti++; if (nero(fr[i][1], y0, y1) > soglia) s += z - a; } return { s: +s.toFixed(2), visti }; }
async function pagina(b, rosso, altri) { const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([r, f]) => { Object.assign(window, f); if (r) window.__CPM_NO_G2756 = 1; }, [rosso, altri || {}]);
  await page.goto(URLG, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800); return { ctx, page, err }; }
let r_P = null;
async function partita(rosso) { const b = await launchBrowser(), { ctx, page, err } = await pagina(b, rosso, { __CPM_COMEVERO703: 1, __CPM_CINE: 1, __CPM_PRESENT: 1, ...JSON.parse(process.env.CPM_FLAGS || '{}') });
  await clickByText(page, 'Nuova carriera'); await sleep(700);
  await page.evaluate(() => { const i = document.querySelector('input[type="text"],input:not([type])'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'Prova Rossi'); i.dispatchEvent(new Event('input', { bubbles: true })); });
  await clickByText(page, 'INIZIA I PROVINI'); await sleep(600);
  /* l'istante in cui la scena 3D prende il posto del campo dall'alto lo segna la pagina, dal suo stesso albero */
  await page.evaluate(() => { const S = window.__S2756 = { avvio: null, in3d: null, scelta: null }; new MutationObserver(() => { const q = document.querySelector('[data-cpm="vista2d"]'), f = window.__CPM_PHASE && window.__CPM_PHASE(), t = Date.now() / 1000; if (q && !S.avvio) S.avvio = t; if (S.avvio && !q && /^hl_/.test(f || '') && !S.in3d) S.in3d = t; }).observe(document.body, { childList: true, subtree: true }); });
  /* [giro 3279] per tela-3279: che cosa sta in mezzo allo schermo e di che formato e' la tela 3D, fotogramma per fotogramma, fino a 1,5 s dopo l'ingresso */
await page.evaluate(() => { const R = window.__DOM3219 = []; const g = () => { const S = window.__S2756; const t = Date.now() / 1000; if (S && S.in3d && t - S.in3d > 1.5) return; if (S && S.in3d) { const el = document.elementsFromPoint(192, 380).slice(0, 4).map(e => e.tagName + (e.dataset && Object.keys(e.dataset).join('.') ? '[' + Object.keys(e.dataset).join('.') + ']' : '') + '/' + getComputedStyle(e).opacity + '/' + (getComputedStyle(e).backgroundColor || '')); const cv = [...document.querySelectorAll('canvas')].filter(c => c.width > 50).map(c => c.width + 'x' + c.height + ' ' + (c.style.filter || '') + ' ' + getComputedStyle(c).visibility + ' ' + getComputedStyle(c).opacity); R.push([+(t - S.in3d).toFixed(2), el.join(' > '), cv.join(' | ')]); } requestAnimationFrame(g); }; requestAnimationFrame(g); });
  const cdpT = await ctx.newCDPSession(page); await cdpT.send('Emulation.setCPUThrottlingRate', { rate: +(process.env.CPM_CPU || 1) }); const F = await film(page, ctx); clickByText(page, 'Inizia il provino', 30000).catch(() => {});
  const ok = await page.waitForFunction(() => window.__S2756.in3d && Date.now() / 1000 - window.__S2756.in3d > 6, null, { timeout: +(process.env.CPM_TO || 110000), polling: 250 }).then(() => true, () => false);
  const S = await page.evaluate(() => window.__S2756); const P = await page.evaluate(() => window.__CPM_P2986 || null); r_P = P; await F.ferma();
  const r = ok ? { nome: 'ingresso-highlight', ...buio(F.fr, S.in3d, S.in3d + 6, .13, .74, .9), riv: true, resto: 0, err: err.length } : { nome: 'ingresso-highlight', s: null, visti: 0, riv: false, resto: 0, err: err.length };
  if (ok) { let k = 0; for (const [t, d] of F.fr) if (t > S.in3d - .3 && t < S.in3d + 2.5 && k++ % 4 === 0) fs.writeFileSync(`${OUT}/${rosso ? 'rosso' : 'verde'}-hl-${Math.round((t - S.in3d) * 1000)}.png`, Buffer.from(d, 'base64')); }
  if (ok) { const L = []; for (const [t, d] of F.fr) if (t > S.in3d - 3 && t < S.in3d + 6) L.push([+(t - S.in3d).toFixed(2), +nero(d, .13, .74).toFixed(2)]); console.log('TL', JSON.stringify(L)); } console.log('T3279', JSON.stringify(await page.evaluate(() => (window.__CPM_T3279 || []).map(([t, g]) => [+(t - window.__S2756.in3d).toFixed(2), g])))); console.log('DOM', JSON.stringify(await page.evaluate(() => window.__DOM3219)));
  console.log('P2986', JSON.stringify(P)); console.log('RIGA ' + JSON.stringify({ ...r, P: P && P[0] }), rosso ? 'rosso' : 'verde', err[0] || ''); await b.close(); return r; }

import { spawn } from 'node:child_process';
if (A.includes('--una')) { await partita(A.includes('--r') ? 1 : 0); srv.close(); process.exit(0); }
srv.close();
const uno = rosso => new Promise(res => { const c = spawn(process.execPath, [new URL(import.meta.url).pathname, '--una', ...(rosso ? ['--r'] : [])], { env: { ...process.env, CPM_CPU: process.env.CPM_CPU || '8', CPM_TO: '300000', CPM_FLAGS: rosso ? '{"__CPM_NO_G3219":1}' : '{}' } });
  let o = ''; c.stdout.on('data', d => o += d); c.stderr.on('data', d => o += d); const t = setTimeout(() => c.kill('SIGKILL'), 480000);
  c.on('close', () => { clearTimeout(t); const m = o.match(/RIGA (.*) (verde|rosso)/); res(m ? JSON.parse(m[1]) : { s: null, riv: false, errore: o.slice(-200) }); }); });
const R = await Promise.all([uno(0), uno(1), uno(0), uno(1)]), V = [R[0], R[2]], Ro = [R[1], R[3]];
for (const [i, r] of R.entries()) console.log(i % 2 ? 'rosso' : 'verde', 'buio', r.s, 's · attesa', r.P && r.P.attesa, 'ms · fotogrammi al passaggio', r.P && r.P.quadri, r.errore || '', process.env.CPM_DETTAGLI ? JSON.stringify(r.P) : '');
const fin = V.filter(r => r.P && !r.P.vista3219 && r.P.attesa >= 25000);/* al tetto finale dei 25 s la scena non si e' ancora vista: si dichiara e si giudica lo stesso (8 fotogrammi tranquilli in 600 ms sono fuori portata del processore x8) */
if (fin.length) console.log('ℹ️ ' + fin.length + ' pagina verde al tetto finale dei 25 s (buio ' + fin.map(r => r.s).join(' / ') + ' s): giudicata come le altre: e\' cio\' che vede chi gioca');
const giudicati = V.filter(r => r.riv && r.visti >= 5 && r.P), oltre = giudicati.filter(r => r.P.attesa > 12000);
let esito = 0;
if (!oltre.length) { console.log('❌ NON GIUDICATO: nessuna pagina verde ha passato i 12 s (banco troppo scarico: alzare CPM_CPU)'); esito = 1; }
else if (giudicati.some(r => r.s > 0.3)) { console.log('❌ VERDE fallito: buio ' + giudicati.map(r => r.s).join(' / ') + ' s'); esito = 1; } else console.log('✅ VERDE: oltre il tetto nessun buio (' + giudicati.map(r => r.s).join(' / ') + ' s)');
if (!Ro.some(r => r.s > 0.3)) { console.log('❌ ROSSO: senza il giro nessuna pagina torna al buio (' + Ro.map(r => r.s).join(' / ') + ' s)'); esito = 1; } else console.log('✅ ROSSO: senza il giro il buio torna (' + Ro.map(r => r.s).join(' / ') + ' s)');
console.log(esito ? '❌ FAIL nero-3219' : '✅ PASS nero-3219'); process.exit(esito);
