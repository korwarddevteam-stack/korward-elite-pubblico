#!/usr/bin/env node
/* [giro 3283 · PO-3510] GUARDIANO — L'INGRESSO IN CAMPO DURA I SUOI SECONDI ANCHE A POCHI FOTOGRAMMI.

   DA DOVE VIENE. Il passo di scena ha un tetto di 0,05 s per fotogramma (src/12): sotto i 20 fps tutta la scena rallenta in
   proporzione. Misurato sul percorso vero a CPU 4x (3,2 fps): l'ingresso, 9 s di scena, durava 56 s d'orologio. Dal giro 3283,
   solo durante l'ingresso, il tetto e' 0,12 s.

   COSA GIUDICA. Percorso vero senza banco (salvataggio fixtures/carriera-2483.json, tocchi veri: Continua, Gioca vs, Gioca la
   partita, Ingresso in campo dopo 15 s di lettura delle formazioni), CPU 4x, modelli accesi. Il testimone __CPM_I3283 (acceso da
   __CPM_W3283) conta orologio, fotogrammi e secondi di scena dell'ingresso. La grandezza e' adimensionale: secondi di scena per
   secondo d'orologio diviso min(1, 0,12 x fps). Verde >= 0,85 (la scena avanza col tempo vero fino a ~8 fps); col tetto vecchio vale
   circa 0,05/0,12 = 0,42. Sopra 20 fps i due bracci coincidono e la misura non giudica: dichiarato «non giudicato» = rosso.

   BRACCI: verde = gioco com'e'; CPM_ROSSO=1 accende __CPM_NO_G3283 e PRETENDE che il guardiano fallisca.
     CPM_CHROME=… PLAYWRIGHT_BROWSERS_PATH=… node ingresso-3283.mjs [CPM_ROSSO=1]                                          */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 4), SOGLIA = 0.85;
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { if (!sessionStorage.getItem('i3283')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('i3283', '1'); } try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__CPM_W3283 = 1; if (r) window.__CPM_NO_G3283 = 1; }, [SAVE, ROSSO]);
let W = null, nota = '';
try {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const AV = /^[^A-Za-z]*(Salta la guida|Continua|Gioca vs|Gioca la partita|Ingresso in campo|Non ora|Rimanda a dopo|Ho capito|Chiudi|Diplomatico)/i;
  const tocca = () => page.evaluate((src) => { const R = new RegExp(src, 'i'); for (const e of document.querySelectorAll('button,[role=button]')) { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || e.disabled) continue; const t = (e.innerText || '').trim().replace(/\s+/g, ' '); if (!R.test(t)) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cy < 0 || cy > innerHeight) continue; const q = document.elementFromPoint(cx, cy); if (!(q && (q === e || e.contains(q) || q.contains(e)))) continue; return [t.slice(0, 40), cx, cy]; } return null; }, AV.source).catch(() => null);
  const ultimo = {}; let letto = false; const T0 = Date.now();
  while (Date.now() - T0 < 400000) {
    W = await page.evaluate(() => window.__CPM_I3283 ? { ...window.__CPM_I3283 } : null).catch(() => null);
    if (W && performance.now && W.f > 20) { const fermo = await page.evaluate((t1) => performance.now() - t1, W.t1).catch(() => 0); if (fermo > 3000) break; }
    if (!W) { const m = await tocca(); if (m && !(ultimo[m[0]] > Date.now() - 2500)) { if (/Ingresso in campo/i.test(m[0]) && !letto) { letto = true; await sleep(15000); } ultimo[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } }
    await sleep(250);
  }
} catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();
console.log(`\n=== INGRESSO 3283 · percorso vero, CPU ${CPU}x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3283' : ''} ===`);
let esito = 'cieco';
if (W && W.f > 20) {
  const muro = (W.t1 - W.t0) / 1000, fps = W.f / muro, atteso = Math.min(1, 0.12 * fps), r = (W.s / muro) / atteso;
  console.log(`  ingresso: ${muro.toFixed(1)} s d'orologio · ${W.f} fotogrammi (${fps.toFixed(1)} fps) · ${W.s.toFixed(1)} s di scena`);
  console.log(`  scena/orologio ${(W.s / muro).toFixed(3)} · atteso ${atteso.toFixed(3)} · rapporto ${r.toFixed(2)} (soglia ${SOGLIA})`);
  if (fps >= 18) console.log('  ⚠ troppi fotogrammi: i due bracci coincidono, non giudicato'); else esito = r >= SOGLIA ? 'ok' : 'ko';
} else console.log(`  nessun ingresso misurato ${nota}`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (esito === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (esito === 'ko') { console.log('\n✅ braccio rosso: col tetto vecchio il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (esito !== 'ok') { console.log('\n❌ l\'ingresso rallenta coi pochi fotogrammi'); process.exit(2); }
console.log('\n✅ l\'ingresso avanza col tempo vero');
