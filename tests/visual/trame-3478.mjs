#!/usr/bin/env node
/* [giro 3478 · PO-3705] GUARDIANO — LA TRAMA DEI VESTITI SI DIPINGE UNA VOLTA SOLA, E RIPRESA E' IDENTICA (trama e maschera della pelle).

   DA DOVE VIENE. Profilo del velo «Si entra in campo» (percorso vero, gioco riaperto, CPU 8x): la panchina costava 6,9 s e la trama di
   giacca e pantaloni (_trama573) 1,3 s, identica a ogni apertura. Dal giro 3478 trama e maschera della pelle si conservano sul telefono
   (cpm-trame3478, due PNG) e la partita dopo le rilegge.

   COSA GIUDICA. Percorso vero senza banco (salvataggio fixtures/carriera-2483.json, tocchi veri fino all'ingresso in campo), CPU 4x,
   modelli accesi. Prima partita: si dipingono le trame (testimone __CPM_W3478 con l'impronta bit per bit di trama, maschera, conto dei
   punti vestiti e della mano). Poi il gioco si RIAPRE e si rientra in campo: le trame devono essere riprese, nessuna ridipinta, nessun
   ripiego, e ogni ripresa deve avere la stessa impronta di quella dipinta.

   BRACCI: verde = gioco com'e'; CPM_ROSSO=1 accende __CPM_NO_G3478 e PRETENDE che il guardiano fallisca (alla seconda apertura le
   trame si ridipingono).
     CPM_CHROME=… PLAYWRIGHT_BROWSERS_PATH=… node trame-3478.mjs [CPM_ROSSO=1]                                               */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 4);
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { if (!sessionStorage.getItem('c3478')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('c3478', '1'); } try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__CPM_W3283 = 1; if (r) window.__CPM_NO_G3478 = 1; }, [SAVE, ROSSO]);
const AV = /^[^A-Za-z]*(Salta la guida|Continua|Gioca vs|Gioca la partita|Ingresso in campo|Non ora|Rimanda a dopo|Ho capito|Chiudi|Diplomatico)/i;
const tocca = () => page.evaluate((src) => { const R = new RegExp(src, 'i'); for (const e of document.querySelectorAll('button,[role=button]')) { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || e.disabled) continue; const t = (e.innerText || '').trim().replace(/\s+/g, ' '); if (!R.test(t)) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cy < 0 || cy > innerHeight) continue; const q = document.elementFromPoint(cx, cy); if (!(q && (q === e || e.contains(q) || q.contains(e)))) continue; return [t.slice(0, 40), cx, cy]; } return null; }, AV.source).catch(() => null);
let cdp = null;
async function partita(prima) {
  if (!prima) { await page.evaluate(() => sessionStorage.removeItem('c3478')); await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); }
  else await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0 && window.__CPM_W3478; }, null, { timeout: 120000 });
  await page.evaluate(() => { window.__CPM_W3478.imp = []; });
  cdp = cdp || await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const ultimo = {}; const T0 = Date.now(); let W = null;
  while (Date.now() - T0 < 360000) {
    W = await page.evaluate(() => window.__CPM_I3283 ? { ...window.__CPM_I3283 } : null).catch(() => null);
    if (W && W.f > 20 && W.s > 2) break;
    if (!W) { const m = await tocca(); if (m && !(ultimo[m[0]] > Date.now() - 2500)) { ultimo[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } }
    await sleep(250);
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  if (prima) { const T1 = Date.now(); while (Date.now() - T1 < 30000) { const w = await page.evaluate(() => [window.__CPM_W3478.scritte | 0, window.__CPM_W3478.dipinte | 0]).catch(() => [0, 1]); if (w[0] >= w[1] && w[1] > 0) break; await sleep(500); } }
  return { W, C: await page.evaluate(() => { const w = window.__CPM_W3478; return { dipinte: w.dipinte, riprese: w.riprese, ripiego: w.ripiego, scritte: w.scritte, ms: w.ms, lat: w.lat, fine: w.fine, kb: w.kb, imp: w.imp }; }).catch(() => null) };
}
let A = null, B = null, nota = '';
try { A = await partita(true); B = await partita(false); } catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();
console.log(`\n=== TRAME 3478 · percorso vero, gioco riaperto, CPU ${CPU}x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3478' : ''} ===`);
let esito = 'cieco';
if (A && B && A.C && B.C && A.W && B.W && A.W.f > 20 && B.W.f > 20) {
  const d = new Map((A.C.imp || []).filter(x => x[0] === 'd').map(x => [x[1], x[2]]));
  const r = (B.C.imp || []).filter(x => x[0] === 'r'), ug = r.filter(x => d.get(x[1]) === x[2]).length;
  if (process.env.DBG) { console.log(JSON.stringify(A.C.imp)); console.log(JSON.stringify(B.C.imp)); }
  console.log(`  prima partita: ${A.C.dipinte} trame dipinte in ${A.C.ms.toFixed(0)} ms · ${A.C.scritte} scritte sul disco, ${A.C.kb} KB`);
  console.log(`  dopo la riapertura: ${B.C.riprese} riprese (${ug} identiche bit per bit, trama e maschera) (attesa piu' lunga ${B.C.lat.toFixed(0)} ms, ultima pronta a ${(B.C.fine/1000).toFixed(1)} s dall'apertura) · ${B.C.ripiego} ripieghi · ${B.C.dipinte} ridipinte in ${B.C.ms.toFixed(0)} ms`);
  if (ROSSO) esito = B.C.riprese === 0 && B.C.dipinte === 0 && B.C.ms > 50 ? 'ko' : (B.C.riprese > 0 ? 'ok' : 'cieco');
  else if (A.C.dipinte < 1) { console.log('  ⚠ nessuna trama dipinta nella prima partita'); esito = 'ko'; }
  else esito = B.C.riprese >= 1 && B.C.dipinte === 0 && B.C.ripiego === 0 && ug === r.length && r.length === B.C.riprese ? 'ok' : 'ko';
} else console.log(`  partite non arrivate all'ingresso ${nota} ${JSON.stringify(A && A.C)} ${JSON.stringify(B && B.C)}`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (esito === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (esito === 'ko') { console.log('\n✅ braccio rosso: senza la regola le trame si ridipingono a ogni apertura e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (esito !== 'ok' || errs.length) { console.log('\n❌ le trame non si riprendono, o riprese non sono identiche'); process.exit(2); }
console.log('\n✅ le trame si dipingono una volta e riprese sono identiche bit per bit');
