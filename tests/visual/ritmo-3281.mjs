#!/usr/bin/env node
/* [giro 3281 · PO-3508] GUARDIANO — I MINUTI DEL CAMPO VANNO ALLA VELOCITA' SCELTA DAL PRIMO ALL'ULTIMO.
   [giro 3972 · PO-4199] L'attesa e' CAMBIATA per decisione di Antonio, 30/12: «Devi diminuire la velocità in modalità campo… sarà il giocatore
   a scegliere la velocità 1 per 1,5 o 2 per». Fino al 3281 i minuti prima del primo highlight correvano a 2x (850 ms): quella corsa e' ora il braccio rosso.

   COSA GIUDICA. Una partita di carriera vera (salvataggio save-194, lib/partita-v2.mjs), con la velocita' del giocatore a 1x.
   Si campiona l'orologio ogni 30 ms e si sommano SOLO i tratti in `playing` (l'orologio e' fermo negli highlight, lezione del
   match-speed-test). Due finestre:
     · PRIMA del primo highlight: ms per minuto attesi 1700, banda ±15%;
     · DOPO il primo highlight (forzato con __CPM_FORCE_SIT e chiuso): attesi 1700, banda ±15%: la corsa non resta accesa.
   BRACCI: verde = gioco com'e'; rosso CPM_ROSSO=1 accende __CPM_NO_G3972 e PRETENDE che la prima finestra torni a ~850
   (esce 0 se il guardiano diventa rosso, 2 se resta verde). Una finestra con meno di 3 minuti misurati = cieca = rosso.

     CPM_CHROME=… PLAYWRIGHT_BROWSERS_PATH=… node ritmo-3281.mjs [CPM_ROSSO=1]                                            */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriPartitaV2 } from './lib/partita-v2.mjs';

const ROSSO = process.env.CPM_ROSSO === '1', BANDA = 15;
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser(); const errs = [];
const campiona = (page) => page.evaluate(() => { window.__T3281 = []; window.__IV3281 = setInterval(() => { try { const p = window.__CPM_PROBE && window.__CPM_PROBE(); if (p) window.__T3281.push([performance.now(), p.clock, window.__CPM_PHASE ? window.__CPM_PHASE() : p.phase]); } catch (e) {} }, 30); });
const leggi = async (page) => { const c = await page.evaluate(() => { clearInterval(window.__IV3281); return window.__T3281; }); let ms = 0, min = 0;
  for (let i = 1; i < c.length; i++) { const a = c[i - 1], z = c[i]; if (a[2] === 'playing' && z[2] === 'playing') { ms += z[0] - a[0]; if (z[1] > a[1]) min += z[1] - a[1]; } } return { ms, min, x: min ? ms / min : null }; };
let prima = null, dopo = null, nota = '';
try {
  /* il campionatore parte dal caricamento: in questa partita il primo highlight arriva presto (4'), e apriPartitaV2 rende la pagina
     a 'playing' gia' avanzata di 1,5 s */
  const _np = b.newContext.bind(b); b.newContext = async (o) => { const c = await _np(o); await c.addInitScript(() => { try { localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} window.__T3281 = []; window.__IV3281 = setInterval(() => { try { const p = window.__CPM_PROBE && window.__CPM_PROBE(); if (p) window.__T3281.push([performance.now(), p.clock, window.__CPM_PHASE ? window.__CPM_PHASE() : p.phase]); } catch (e) {} }, 30); }); return c; };
  const { ctx, page } = await apriPartitaV2(b, port, { k: 'telefono', w: 412, h: 915 }, { errs, rossi: ROSSO ? ['__CPM_NO_G3972'] : [] });
  b.newContext = _np;
  /* fino al primo highlight vero, o 25 s di gioco */
  await page.waitForFunction(() => window.__CPM_PHASE && /^hl_/.test(window.__CPM_PHASE()), null, { timeout: 25000, polling: 100 }).catch(() => {});
  prima = await leggi(page);
  /* dopo: se il gioco non ha ancora dato un highlight lo si forza, lo si chiude e si misura il ritmo del secondo tratto */
  if (!/^hl_/.test(await page.evaluate(() => window.__CPM_PHASE()))) { await page.evaluate(() => window.__CPM_FORCE_SIT(4, true)); await sleep(2500); }
  for (let i = 0; i < 80 && /^hl_/.test(await page.evaluate(() => window.__CPM_PHASE())); i++) { await page.evaluate(() => { try { window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(); } catch (e) {} const x = [...document.querySelectorAll('button')].find(q => /Continua|Avanti/.test(q.textContent || '')); if (x) x.click(); }); await sleep(500); }
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 30000 }).catch(() => { nota = 'highlight non chiuso'; });
  await campiona(page); await sleep(14000); dopo = await leggi(page);
  await ctx.close();
} catch (e) { nota = String(e.message).slice(0, 160); }
await b.close(); srv.close();

const giud = (n, m, att) => { if (!m || m.min < 3) { console.log(`  ${n}: CIECO (${m ? m.min : 0} minuti misurati)`); return 'cieco'; }
  const sc = 100 * (m.x - att) / att, ok = Math.abs(sc) <= BANDA; console.log(`  ${n}: ${m.x.toFixed(0)} ms/minuto su ${m.min} minuti · atteso ${att} (${sc >= 0 ? '+' : ''}${sc.toFixed(0)}%) ${ok ? '✅' : '❌'}`); return ok ? 'ok' : 'ko'; };
console.log(`\n=== RITMO 3281 · carriera, velocita' scelta 1x${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3972' : ''} ===`);
const a = giud('prima del 1° highlight', prima, 1700), z = giud('dopo il 1° highlight  ', dopo, 1700);
if (nota) console.log('  ⚠ ' + nota); for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (a === 'cieco' || z === 'cieco') { console.log('\n❌ non giudicato'); process.exit(2); }
const verde = a === 'ok' && z === 'ok';
if (ROSSO) { if (!verde && a === 'ko') { console.log('\n✅ braccio rosso: con la corsa a 2x di prima il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (!verde) { console.log('\n❌ il ritmo della carriera non e\' quello scelto dal giocatore'); process.exit(2); }
console.log('\n✅ 1x dal primo minuto, come scelto');
