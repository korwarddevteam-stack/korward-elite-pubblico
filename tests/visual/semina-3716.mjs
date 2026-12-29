#!/usr/bin/env node
/* [giro 3716 · PO-3943] GUARDIANO — MENTRE SI MONTANO I CORPI LA SCHEDA GRAFICA E' GIA' AL LAVORO.
   DA DOVE VIENE. Chi tocca subito aspettava prima il montaggio dei corpi (scheda grafica ferma) e poi la prova dei materiali (filo fermo).
   Dal giro 3716 i materiali partono a gruppi durante il montaggio, senza aspettarli, con la tela nascosta sotto l'attesa.
   COSA GIUDICA. Percorso vero (carriera-2483, tocchi subito), CPU 2x: quante combinazioni restano da provare alla fine (__CPM_W720.prove), quante ne ha
   mandate la semina (__CPM_W3716.n), e che a ingresso partito la tela si veda. Conta, non cronometra. Verde: seminate >= 40, restano <= 20.
   BRACCI: CPM_ROSSO=1 accende __CPM_NO_G3716 e pretende il fallimento (restano >= 40).   npm run semina-3716 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2);
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { if (!sessionStorage.getItem('v3716')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3716', '1'); } try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__CPM_W3283 = 1; window.__CPM_W720 = { n: 0, prove: [] }; if (r) window.__CPM_NO_G3716 = 1; }, [SAVE, ROSSO]);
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
    V = await page.evaluate(() => ({ n: (window.__CPM_W3716 || {}).n | 0, giri: (window.__CPM_W3716 || {}).giri | 0, restano: Math.max(0, ...(window.__CPM_W720.prove || []).map(p => p[0])), prove: (window.__CPM_W720.prove || []).length, tela: [...document.querySelectorAll('[data-cpm="vista3d-box"] canvas')].map(c => getComputedStyle(c).visibility).join() })).catch(() => V);
    if (W && W.f > 20 && W.s > 2) break;
    if (!W) { const m = await tocca(); if (m && !(ultimo[m[0]] > Date.now() - 2500)) { ultimo[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } }
    await sleep(250);
  }
} catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();
console.log(`\n=== SEMINA 3716 · percorso vero, tocco subito, CPU ${CPU}x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3716' : ''} ===`);
let esito = 'cieco';
if (V && V.prove && W && W.f > 20) {
  console.log(`  mandate durante il montaggio: ${V.n} in ${V.giri} gruppi · restano alla prova finale: ${V.restano} · tela: ${V.tela || '?'}`);
  esito = V.n >= 40 && V.restano <= 20 && /visible/.test(V.tela) && !/hidden/.test(V.tela) ? 'ok' : 'ko';
  if (ROSSO && esito === 'ko' && V.restano < 40) esito = 'cieco';
} else console.log(`  attesa o ingresso non misurati ${nota} ${JSON.stringify(V)} ${JSON.stringify(W)}`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (esito === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (esito === 'ko') { console.log('\n✅ braccio rosso: tutto resta alla prova finale e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (esito !== 'ok' || errs.length) { console.log('\n❌ i materiali non partono durante il montaggio, o la tela non torna'); process.exit(2); }
console.log('\n✅ i materiali partono durante il montaggio e la scena si vede');
