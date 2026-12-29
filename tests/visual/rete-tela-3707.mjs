#!/usr/bin/env node
/* [seguito del giro 3707] GUARDIANO — LA RETE DEL 3D NON SALTA UNA SCENA SANA APERTA SUBITO DOPO UN'ALTRA.
   Difetto: la tela passa da una scena all'altra (giro 3033); il disegnatore della scena chiusa risultava ancora a schermo sulla stessa tela, fermo, e dopo 8 s la rete toccava «Salta» sulla scena nuova.
   A · pullman chiuso, spogliatoio aperto 0,6 s dopo sulla stessa tela: 14 s con la scena che disegna, la rete non deve toccare niente
   B · poi quella scena smette davvero di disegnare: la rete deve toccare «Salta»
   Pagina COME IN GIOCO (senza ?cpmtest=1, dove la rete e' spenta). Uso: npm run rete-tela-3707 · CPM_ROSSO=1 (__CPM_NO_G3707B): A viene saltata · CPM_CPU=1 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 1), srv = await startServer(), b = await launchBrowser(); let ec = 0;
const dico = (ok, t) => { if (!ok) ec = 1; console.log(`  ${ok ? '✓' : '✗'} ${t}`); };
try {
  const page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3707B = 1; }, ROSSO);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
  if (CPU > 1) await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const apri = n => page.evaluate(([comp, props]) => { const el = document.createElement('div'); el.id = 'b3707'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__SALTI = 0; const f = () => { window.__SALTI++; };
    window.__RR = ReactDOM.createRoot(el); window.__RR.render(React.createElement(eval(comp), { ...props, onDone: f, onClose: f, onFine: f, onContinue: f, onChiudi: f })); }, SCENE[n]);
  const disegna = min => page.waitForFunction(m => { const c = document.querySelector('#b3707 canvas'), r = c && [..._R3707].filter(x => x.domElement === c).pop(); return !!r && (r.__n3707 | 0) >= m && !_veloAttivo1029(); }, min, { timeout: 90000, polling: 200 });
  await apri('pullman'); await disegna(40); await page.evaluate(() => { window.__TELA = document.querySelector('#b3707 canvas'); window.__RR.unmount(); document.getElementById('b3707').remove(); }); await sleep(600);
  await apri('spogliatoio'); await disegna(30); const stessa = await page.evaluate(() => document.querySelector('#b3707 canvas') === window.__TELA);
  let mosse = null; for (let i = 0; i < 14 && !mosse; i++) { await sleep(1000); mosse = await page.evaluate(() => { const L = window.__CPM_G3707.log; return L.length ? L.map(x => x.perche + ' ' + x.ms + ' ms [' + x.tasto + ']').join() : null; }); }
  dico(stessa, `la seconda scena usa la tela della prima${stessa ? '' : ': NO, prova non valida'}`);
  dico(ROSSO ? !!mosse : !mosse, `A scena sana dopo un'altra: rete ${mosse || 'mai'}`);
  if (!ROSSO) { await page.evaluate(() => { const c = document.querySelector('#b3707 canvas'), r = [..._R3707].find(x => x.domElement === c); r.render = () => {}; });
    const t0 = Date.now(), ok = await page.waitForFunction(() => window.__CPM_G3707.log.some(x => /^Salta/.test(x.tasto)), null, { timeout: 30000, polling: 200 }).then(() => true, () => false); dico(ok, `B la scena smette di disegnare: ${ok ? '«Salta» dopo ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s' : 'la rete non interviene'}`); }
} catch (e) { dico(false, 'errore: ' + String(e.message).slice(0, 200)); }
console.log(ROSSO ? (ec ? 'FAIL [rosso]' : 'PASS [rosso] com\'era: la scena sana viene saltata') : ec ? 'FAIL [verde]' : 'PASS [verde] la scena sana resta, quella ferma va avanti');
await b.close(); srv.close(); process.exit(ec);
