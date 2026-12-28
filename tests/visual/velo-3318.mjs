#!/usr/bin/env node
/* [giro 3318 · PO-3545] GUARDIANO — SOTTO IL VELO «SI ENTRA IN CAMPO» IL GIRO 3D E' FERMO.

   DA DOVE VIENE. Col tocco subito su «Ingresso in campo» il velo resta su 25-26 s a CPU 4x, col filo principale sempre occupato.
   Il disegno era gia' spento sotto il velo (giro 1237), ma il giro 3D continuava: 3,6 s di filo principale (1,8 nei mixer dei corpi
   che nessuno vede) rubati alla preparazione. Dal giro 3318, dopo due fotogrammi col velo il giro si ferma come in pausa (giro 1944).
   Misurato a CPU 8x (dove conta il processore, come su un telefono lento): velo 39-43 s contro 44-47 s, 4 coppie alternate.
   A CPU 4x i due bracci stanno nel rumore: li' il banco aspetta la scheda grafica simulata. Non confermato sul telefono.

   COSA GIUDICA. Percorso vero senza banco (salvataggio fixtures/carriera-2483.json, tocchi veri: Continua, Gioca vs, Gioca la
   partita, Ingresso in campo SUBITO), CPU 4x, modelli accesi. Il testimone __CPM_W3318 conta i giri eseguiti (f) e fermati (s) sotto
   il velo, in entrambi i bracci; __CPM_I3283 dice che dopo il velo l'ingresso parte e la scena avanza.
   Verde: giri eseguiti sotto il velo <= 4, fermati >= 5, ingresso partito (>= 20 fotogrammi, >= 2 s di scena).

   BRACCI: verde = gioco com'e'; CPM_ROSSO=1 accende __CPM_NO_G3318 e PRETENDE che il guardiano fallisca (giri eseguiti >= 10).
     CPM_CHROME=… PLAYWRIGHT_BROWSERS_PATH=… node velo-3318.mjs [CPM_ROSSO=1]                                               */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 4);
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { if (!sessionStorage.getItem('v3318')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3318', '1'); } try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__CPM_W3283 = 1; if (r) window.__CPM_NO_G3318 = 1; }, [SAVE, ROSSO]);
let W = null, V = null, nota = '';
try {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const AV = /^[^A-Za-z]*(Salta la guida|Continua|Gioca vs|Gioca la partita|Ingresso in campo|Non ora|Rimanda a dopo|Ho capito|Chiudi|Diplomatico)/i;
  const tocca = () => page.evaluate((src) => { const R = new RegExp(src, 'i'); for (const e of document.querySelectorAll('button,[role=button]')) { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || e.disabled) continue; const t = (e.innerText || '').trim().replace(/\s+/g, ' '); if (!R.test(t)) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cy < 0 || cy > innerHeight) continue; const q = document.elementFromPoint(cx, cy); if (!(q && (q === e || e.contains(q) || q.contains(e)))) continue; return [t.slice(0, 40), cx, cy]; } return null; }, AV.source).catch(() => null);
  const ultimo = {}; let letto = false; const T0 = Date.now();
  while (Date.now() - T0 < 400000) {
    W = await page.evaluate(() => window.__CPM_I3283 ? { ...window.__CPM_I3283 } : null).catch(() => null);
    V = await page.evaluate(() => window.__CPM_W3318 ? { ...window.__CPM_W3318 } : null).catch(() => V);
    if (W && W.f > 20 && W.s > 2) break;
    if (!W) { const m = await tocca(); if (m && !(ultimo[m[0]] > Date.now() - 2500)) { ultimo[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } }
    await sleep(250);
  }
} catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();
console.log(`\n=== VELO 3318 · percorso vero, tocco subito, CPU ${CPU}x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3318' : ''} ===`);
let esito = 'cieco';
if (V && W && W.f > 20) {
  console.log(`  sotto il velo: ${V.f} giri eseguiti · ${V.s} fermati`);
  console.log(`  dopo il velo: ingresso ${W.f} fotogrammi · ${W.s.toFixed(1)} s di scena`);
  esito = V.f <= 4 && V.s >= 5 && W.s >= 2 ? 'ok' : 'ko';
  if (ROSSO && esito === 'ko' && V.f < 10) { console.log('  ⚠ braccio rosso con pochi giri eseguiti: non giudicato'); esito = 'cieco'; }
} else console.log(`  velo o ingresso non misurati ${nota} ${JSON.stringify(V)} ${JSON.stringify(W)}`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (esito === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (esito === 'ko') { console.log('\n✅ braccio rosso: senza la regola il giro 3D gira sotto il velo e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (esito !== 'ok' || errs.length) { console.log('\n❌ sotto il velo il giro 3D lavora, o l\'ingresso non parte'); process.exit(2); }
console.log('\n✅ sotto il velo il giro 3D e\' fermo e l\'ingresso parte dopo');
