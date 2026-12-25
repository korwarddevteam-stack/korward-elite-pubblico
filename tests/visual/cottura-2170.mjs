#!/usr/bin/env node
/* [giro 2170 · PO-2397] GUARDIANO: I VOLTI NON SI CUOCIONO MENTRE L'AZIONE SI MUOVE. Banco, corpi accesi, notte. Si apre la partita, si
   aspetta che la coda dei volti lavori (__CPM_COTTURA496.inCoda > 0) e si forzano due scene di fila con la coda piena: per ognuna scelta
   (hl_choose, 2,5 s) → esito (hl_result, 5 s). Il contatore dei ms di cottura (__CPM_COTTURA496.ms, sorgente unica della coda) si campiona
   ogni 100 ms con la fase. A cottura nei primi 8 s delle fasi in movimento (hl_intro/hl_move/hl_result) al massimo 25 ms in tutto (una
   fetta gia' partita al cambio di fase) · B la coda riprende nella scelta (cottura in hl_choose > 0) · C testimone __CPM_C2170 con attese.
   Rosso: CPM_ROSSO2170=1 (gioco con __CPM_NO_G2170) deve fallire su A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2170 === '1', braccio = ROSSO ? 'rosso' : 'verde';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (r) window.__CPM_NO_G2170 = 1;
  window.__K2170 = []; setInterval(() => { try { const c = window.__CPM_COTTURA496; window.__K2170.push([performance.now(), c ? c.ms : 0, String(window.__CPM_FASE496 || ''), c ? c.inCoda : 0]); } catch (e) {} }, 100); }, ROSSO); };
let esito = 1, motivo = '';
try {
  const { page } = await apriPartita780(b, port, { name: 'Cottura2170' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => { const c = window.__CPM_COTTURA496; return c && c.inCoda > 0; }, null, { timeout: 120000 }).catch(() => {});
  let scene = 0;
  for (const gi of [14, 50]) {
    const piena = await page.evaluate(() => { const c = window.__CPM_COTTURA496; return !!(c && c.inCoda > 0); }); if (!piena) break;
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).catch(() => {});
    await sleep(2500); await page.evaluate(() => { try { window.__CPM_RESOLVE(0); } catch (e) {} }); await sleep(5000); scene++; }
  const r = await page.evaluate(() => { const K = window.__K2170; let mov = 0, sce = 0, tMov = 0, tSce = 0, fase = '', t0 = 0;
    for (let i = 1; i < K.length; i++) { const f = K[i][2], d = K[i][1] - K[i - 1][1], dt = K[i][0] - K[i - 1][0]; if (f !== fase) { fase = f; t0 = K[i][0]; }
      if (/^hl_(intro|move|result)$/.test(f) && K[i][0] - t0 < 8000) { mov += d; tMov += dt; } else if (f === 'hl_choose') { sce += d; tSce += dt; } }
    return { mov: Math.round(mov), tMov: Math.round(tMov / 100) / 10, sce: Math.round(sce), tSce: Math.round(tSce / 100) / 10, c: window.__CPM_C2170 || null }; });
  console.log(`  scene con la coda piena ${scene} · cottura in movimento ${r.mov} ms in ${r.tMov} s · nella scelta ${r.sce} ms in ${r.tSce} s · testimone ${JSON.stringify(r.c)}`);
  if (scene < 1 || r.tMov < 2) motivo = 'nessuna scena con la coda piena: non giudicato';
  else { const A = r.mov <= 25, B = r.sce > 0, C = ROSSO || !!(r.c && r.c.attese > 0);
    motivo = [A ? '' : `A cottura in movimento ${r.mov} ms`, B ? '' : 'B la coda non riprende nella scelta', C ? '' : 'C testimone senza attese'].filter(Boolean).join(' · '); }
  if (ROSSO) { esito = /^A /.test(motivo) ? 0 : 1; console.log(esito === 0 ? `PASS [rosso] senza 2170 il guardiano boccia (${motivo})` : `FAIL [rosso] ${motivo || 'il gioco senza 2170 passa: il guardiano non vede'}`); }
  else { esito = motivo ? 1 : 0; console.log(motivo ? `FAIL [verde] ${motivo}` : `PASS [verde] i volti aspettano mentre l'azione si muove e riprendono nella scelta`); }
} catch (e) { console.log(`FAIL [${braccio}] errore della sonda: ${String(e.message).slice(0, 200)}`); esito = 1; }
await b.close(); srv.close(); process.exit(esito);
