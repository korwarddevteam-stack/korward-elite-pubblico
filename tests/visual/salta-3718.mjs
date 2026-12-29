#!/usr/bin/env node
/* [giro 3718 · PO-3945] GUARDIANO — CHI SALTA L'INGRESSO NON ASPETTA LA PROVA DEL 3D, E LA PRIMA AZIONE 3D E' COMUNQUE PRONTA.
   DA DOVE VIENE. «Salta formazioni e ingresso» porta al campo dall'alto: la prova dei materiali 3D (la voce piu' grande dell'attesa) si faceva prima di
   far partire la partita. Dal giro 3718 la finisce la passata rimandata, dietro il campo, e dal 3' il battito aspetta che abbia finito.
   COSA GIUDICA. Percorso vero (carriera-2483), CPU 2x: oggetti rimandati (> 500), passata finita PRIMA che si apra una scena 3D, tutta nell'angolo dello
   schermo (nessun disegno su un bersaglio a parte). Conta e ordina, non cronometra.
   BRACCI: CPM_ROSSO=1 accende __CPM_NO_G3718 e pretende zero oggetti rimandati.   npm run salta-3718 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2);
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { if (!sessionStorage.getItem('v3718')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3718', '1'); } try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__CPM_W720 = { n: 0, prove: [] }; if (r) window.__CPM_NO_G3718 = 1; }, [SAVE, ROSSO]);
let W = null, V = null, nota = '', scena = 0, dopo = 0;
try {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const AV = /^[^A-Za-z]*(Salta la guida|Salta formazioni e ingresso|Continua|Gioca vs|Gioca la partita|Non ora|Rimanda a dopo|Ho capito|Chiudi|Diplomatico)/i;
  const tocca = () => page.evaluate((src) => { const S = document.querySelector('[data-cpm="salta-336"]'); if (S) S.scrollIntoView({ block: 'center' }); const R = new RegExp(src, 'i'); for (const e of [...(S ? [S] : []), ...document.querySelectorAll('button,[role=button]')]) { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || e.disabled) continue; const t = (e.innerText || '').trim().replace(/\s+/g, ' '); if (!R.test(t)) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cy < 0 || cy > innerHeight) continue; const q = document.elementFromPoint(cx, cy); if (!(q && (q === e || e.contains(q) || q.contains(e)))) continue; return [t.slice(0, 40), cx, cy]; } return null; }, AV.source).catch(() => null);
  const ultimo = {}; let letto = false; const T0 = Date.now();
  while (Date.now() - T0 < 240000) {
    V = await page.evaluate(() => { const S = window.__CPM_STATE && window.__CPM_STATE(), P = window.__CPM_P3718 || {}, T = window.__CPM_T2920 || {}, A = window.__CPM_ATT703V || {}; return { salta: !!(A.dest === 'playing' || A.salta3718), partita: !!A.tolta, fase: window.__CPM_PHASE ? window.__CPM_PHASE() : S && S.phase, resto: P.resto | 0, tenuta: P.tenuta | 0, fine: T.fine | 0, w: window.__CPM_W3058 || {} }; }).catch(() => V);
    if (V && V.partita && !V.salta) { nota = 'ingresso non saltato'; break; }
    W = V && V.partita; if (W && /^hl_/.test(V.fase || '')) { scena = 1; break; } if (W && V.fine && (dopo = dopo || Date.now()) && Date.now() - dopo > 1500) break;
    if (!W) { const m = await tocca(); if (m && !(ultimo[m[0]] > Date.now() - 2500)) { ultimo[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } }
    await sleep(250);
  }
} catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();
console.log(`\n=== SALTA 3718 · percorso vero, tocco subito, CPU ${CPU}x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3718' : ''} ===`);
let esito = 'cieco';
if (W && V.salta && (V.fine || scena)) {
  console.log(`  oggetti rimandati a partita iniziata: ${V.resto} · passata ${V.fine ? 'finita' : 'NON finita'} ${scena ? 'e scena 3D gia\' aperta' : 'prima di ogni scena 3D'} · disegni fuori schermo: ${V.w.fuori | 0} · battito tenuto ${V.tenuta} ms`);
  esito = V.resto > 500 && V.fine && !(V.w.fuori | 0) ? 'ok' : 'ko'; if (ROSSO && V.resto) esito = 'cieco';
} else console.log(`  partita non raggiunta o senza salto ${nota} ${JSON.stringify(V)}`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (esito === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (esito === 'ko') { console.log('\n✅ braccio rosso: tutta la prova sotto attesa e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (esito !== 'ok' || errs.length) { console.log('\n❌ chi salta aspetta ancora la prova del 3D, o la scena si apre prima che sia finita'); process.exit(2); }
console.log('\n✅ chi salta gioca subito e il 3D resta pronto prima della prima azione');
