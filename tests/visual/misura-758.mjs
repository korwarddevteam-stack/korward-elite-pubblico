/* [giro 758 PO-931] SONDA: lo scatto di scena del pallone (scrittore `scena`) nell'apertura degli highlight, partite vere.
   Per ogni fotogramma di `hl_intro` registra (testimone `__CPM_SC758`, solo sonde): chi ha scritto il pallone, di quanto,
   da quanti ms e' partito lo stacco nero, chiave di scena. Variabili: CPM_SCENES (6), CPM_DT758=1 (tempo di scena reale,
   `__CPM_DTREAL`), CPM_CPU (3), CPM_BUDGET_MS (420000), CPM_JSON (file), CPM_NO_G758=1 (braccio rosso). */
/* [giro 2493] salto-scena-1231, braccio rosso: spegne anche il 1979 (ingresso gia' a nero pieno), che da solo copre lo scatto. Misurato: rosso senza 1979 spento 0 scoperti su 5 scatti, con 1979 spento 4 su 6 e 2 su 4. Soglie invariate. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, matchPhase } from './lib/harness.mjs';
import fs from 'node:fs';
const TARGET = +(process.env.CPM_SCENES || 6), BUDGET = +(process.env.CPM_BUDGET_MS || 420000);
const DT = process.env.CPM_DT758 === '1', CPU = +(process.env.CPM_CPU || 3), NO = process.env.CPM_NO_G758 === '1';
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: +(process.env.CPM_DSF || 1) });
await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
if (CPU > 1) { const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
/* [giro 1231] CPM_FLAGS=a,b: bandiere di pagina (es. __CPM_PROV1231 provoca lo scatto del pallone un fotogramma dopo l'apertura, __CPM_NO_G1231 il rosso) */
await page.addInitScript((fl) => { for (const k of fl) window[k] = 1; }, (process.env.CPM_FLAGS || '').split(',').filter(Boolean));
await page.addInitScript(([dt, no]) => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_REC = true; window.__CPM_SC758 = []; window.__CPM_BJMIN = 2; if (dt) window.__CPM_DTREAL = 1; if (no) window.__CPM_NO_G758 = 1; try { localStorage.setItem('cpm-devtools', '1'); localStorage.setItem('cpm-match-speed', '2'); } catch (e) {} }, [DT, NO]);
let righe = [], partita = 1, attese = [];
const raccogli = async () => { try { const r = await page.evaluate(() => ({ a: (window.__CPM_SC758 || []).splice(0), b: (window.__CPM_P758 || []).splice(0) })); righe = righe.concat(r.a.map(x => ({ ...x, p: partita }))); attese = attese.concat(r.b); } catch (e) {} };
await openMatch(page, port, { skipLoadAll: true }); await sleep(700);
let scene = 0; const t0 = Date.now();
/* [giro 1238] il numero di ri-tagli per sei scene cambia da corsa a corsa (0-3): il verde usciva «cieco» (exit 2) e il braccio rosso senza SCOPERTI (exit 2 al posto di 1) per puro caso, su runner lento. Si continua oltre le sei scene finche' i ri-tagli giudicati sono 2 (la stessa soglia del verdetto), fino a 2x le scene e al budget. Soglie del verdetto invariate. */
const rsOra = () => righe.filter(r => !r.ap && r.rs).length;
/* [giro 3889] CPM_PALLE=n: continua anche finche' non ha visto n spostamenti del pallone d'apertura (salto-punto-3887: quali scene capitano dipende dal carico) */
const PALLE = +(process.env.CPM_PALLE || 0), palleOra = () => righe.filter(r => !r.ap && !r.rs && (process.env.CPM_PALLE_SCOP ? /(^|\+)scena(\+|$)/.test(r.src) && !(r.op >= 0.9) : /(^|\+)(scena|velo1565)(\+|$)/.test(r.src)) && r.d >= 2).length;/* CPM_PALLE_SCOP=1: conta solo gli scatti scoperti (braccio rosso) */
while ((PALLE ? (palleOra() < PALLE || scene < +(process.env.CPM_SCENE_MIN || 1)) : (scene < TARGET || (rsOra() < 2 && scene < 2 * TARGET))) && Date.now() - t0 < BUDGET) {
  const ph = await matchPhase(page);
  if (ph === 'ended' || ph === 'ceremony' || ph === 'shootout' || ph == null) { await raccogli(); partita++; await openMatch(page, port, { skipLoadAll: true }); await sleep(700); continue; }
  if (ph === 'playing') await page.evaluate(() => { window.__CPM_QUEUE_REACTIVE && window.__CPM_QUEUE_REACTIVE(); });
  let ok = false, tMove = 0; const tW = Date.now();
  while (Date.now() - tW < 30000) {
    const f = await matchPhase(page);
    if (f === 'hl_choose') { ok = true; break; }
    if (f === 'ended' || f === 'ceremony' || f === 'shootout' || f == null) break;
    if (f === 'hl_move') { if (!tMove) tMove = Date.now(); else if (Date.now() - tMove > 9000) { await page.keyboard.press('0').catch(() => {}); tMove = 0; } } else tMove = 0;
    await sleep(250);
  }
  if (!ok) { await sleep(600); continue; }
  await page.evaluate(() => window.__CPM_RESOLVE && window.__CPM_RESOLVE(0)).catch(() => {});
  await page.waitForFunction(() => { try { return !window.__CPM_PHASE || window.__CPM_PHASE() !== 'hl_result'; } catch (e) { return true; } }, { timeout: 25000 }).catch(() => {});
  scene++; await sleep(250); await raccogli();
}
await raccogli(); await b.close(); srv.close();
/* Il giudice e' l'OPACITA' VERA del nero a fine fotogramma (getComputedStyle sullo stacco `blackCut`), non la finestra
   `max(300, durata)` del censimento, che conta come coperta anche la dissolvenza d'uscita (opaco solo fra 18% e 52%).
   Si giudicano: il fotogramma del ri-taglio dei corpi (`rs`) e quello dello scatto del pallone (`scena`, >= 2 u),
   tranne la prima immagine della scena (`ap`: il fotogramma prima non era a schermo). Coperto = opacita' >= 0,9. */
const sc = righe.filter(r => !r.ap && (r.rs || (/(^|\+)scena(\+|$)/.test(r.src) && r.d >= 2)));
let scop = 0;
/* [giro 3889] CPM_LENTO=1: sotto i 6 fotogrammi al secondo (almeno 160 ms fra due fotogrammi, misurati) il gioco, dopo aver atteso il nero, smette di aspettarlo (regole 1289 e 2372,
   `_h1231.lento`): nessun fotogramma cade nel nero. Quello scatto si dichiara e non si giudica, ma solo se la scena aveva atteso almeno 0,8 s: uno scatto subito resta scoperto. */
const lento = r => { if (!process.env.CPM_LENTO || r.rs) return 0; const S = righe.filter(q => q.p === r.p && q.pk === r.pk), i = S.indexOf(r); return i > 0 && r.t - S[i - 1].t >= 160 && r.t - S[0].t >= 800 ? r.t - S[i - 1].t : 0; };
for (const r of sc) { const ms = r.op != null && r.op < 0.9 && r.d >= 0.5 ? lento(r) : 0; if (ms) { console.log(`  p${r.p} sk ${r.pk} · pallone, macchina lenta · ${r.d} u · nero ${r.op} · fotogramma di ${ms} ms, attesa finita: non giudicato`); continue; } const v = r.d < 0.5/* [giro 3305] un ri-taglio che non sposta nessuno (0 u) non ha niente da coprire: sul runner lento il nero non c'era e la prova usciva rossa su uno spostamento di 0 u */ || r.op != null && r.op >= 0.9; if (!v) scop++; console.log(`  p${r.p} sk ${r.pk} · ${r.rs ? 'ri-taglio corpi' : 'scatto pallone '} · ${String(r.d).padStart(5)} u · nero ${r.op} · stacco da ${String(r.cut).padStart(6)} ms (dur ${r.cd}) · ${v ? 'coperto' : 'SCOPERTO'} · dt ${r.dt}`); }
/* [giro 3889] mentre lo scatto aspetta il nero, il pallone lontano ce lo porta la regola del velo (1565/2372): stesso nero, altro scrittore */
const velo = righe.filter(r => !r.ap && !r.rs && /velo1565/.test(r.src) && r.d >= 2);
if (PALLE) for (const r of velo) console.log(`  p${r.p} sk ${r.pk} · portato dal velo · ${r.d} u · nero ${r.op} · stacco da ${r.cut} ms (dur ${r.cd})`);
if (attese.length) console.log(`attese del ri-taglio: ${attese.length} · ${attese.map(a => a.att + ' ms/' + a.r + (a.pieno ? '' : ' FORZATO')).join(' · ')}`);
const nRs = sc.filter(r => r.rs).length, nBall = sc.length - nRs;
console.log(`\nri-tagli dei corpi ${nRs} · scatti del pallone ${nBall} · SCOPERTI ${scop} · fotogrammi d'apertura ${righe.length} · scene ${scene} · partite ${partita}${NO ? ' · BRACCIO ROSSO' : ''}${DT ? ' · tempo di scena reale' : ''} · errori ${errs.length}`);
if (process.env.CPM_JSON) fs.writeFileSync(process.env.CPM_JSON, JSON.stringify(righe));
process.exit(scop ? 1 : nRs < 2 ? 2 : 0); /* [giro 3366] un salto scoperto si e' visto anche se i ri-tagli dei corpi sono meno di 2 (braccio rosso di salto-scena-1231 su GitHub: 4 scoperti, 0 ri-tagli) */
