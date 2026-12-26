#!/usr/bin/env node
/* [giro 1251 · PO-1478] GUARDIANO: LA SCENA SI PREPARA GIA' SUL PRE-PARTITA (src/15, _fasePre1251 accanto al giro 714).
   Percorso vero (banco v2 412x915, processore x2, corpi accesi, __CPM_COMEVERO703 + __CPM_WALKTEST74): pre-partita per 6 s, «Gioca la
   partita», formazioni per 3 s, «Ingresso in campo». Si leggono i pezzi della preparazione (_w720 in __CPM_W720.log) prima e dopo il
   tocco e la fase in cui parte la scena nascosta (__CPM_PRE714V).
   verde: la scena nascosta parte sul pre-partita; corpi («formazione»), panchina e compilazione finiscono TUTTI prima del tocco (dopo
          il tocco solo la prova); col pullman in arrivo (__CPM_PUL1020_ON + _FORZA) la scena sul pre-partita NON parte; nessun errore.
   rosso (CPM_PROVA_ROSSO=1 → __CPM_NO_G1251): la scena parte solo sulle formazioni e corpi/panchina/compilazione cadono dopo il tocco.
   Misurato alla nascita: attesa «Si entra in campo» 6,2-8,6 s contro 9,9-10,2 s del rosso (non e' un criterio: la prova a fine attesa
   e' la scheda grafica simulata del banco).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node avvio-1251.mjs */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errs = [];
async function prepara(extra) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate(([R, X]) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1;
    window.__CPM_W720 = { n: 0, log: [] }; if (R) window.__CPM_NO_G1251 = 1; for (const k of X) window[k] = 1;
    window.__F1251 = null; setInterval(() => { if (window.__CPM_PRE714V && window.__F1251 == null) { try { window.__F1251 = window.__CPM_PHASE(); } catch (e) {} } }, 50); }, [ROSSO, extra]);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  const sulPre = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).then(() => true, () => false);
  return { ctx, page, sulPre };
}
const clic = (page, re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, re.source);
/* C: col pullman in arrivo la scena non parte sul pre-partita */
let C = { sulPre: false, fase: null };
if (!ROSSO) { const { ctx, page, sulPre } = await prepara(['__CPM_PUL1020_ON', '__CPM_PUL1020_FORZA']); await sleep(6000); C = { sulPre, fase: await page.evaluate(() => window.__F1251) }; await ctx.close(); }
/* A: percorso vero */
const { ctx, page, sulPre } = await prepara([]);
/* [giro 3089 · PO-3316] si aspetta l'EVENTO «compilazione finita», non 6 s fissi: sul runner di GitHub la preparazione dura piu' di quei
   secondi e il controllo giudicava la velocita' della macchina. Il giudizio e' lo stesso: sul pre-partita corpi, panchina e compilazione
   finiscono, e dopo il tocco non ne resta. Il tempo si stampa. Col rosso sul pre-partita non parte niente: restano i 6 s di sempre. */
let tPrep = null;
if (ROSSO) await sleep(6000);
else { const t0 = Date.now(); const q = () => page.evaluate(() => { const s = new Set(window.__CPM_W720.log.map(x => x[0])); return { ok: ['formazione', 'panchina', 'compila'].every(k => s.has(k)), n: window.__CPM_W720.log.length }; });
  let fermo = 0, n = -1; while (Date.now() - t0 < 90000) { const v = await q(); if (v.ok && v.n === n) fermo++; else fermo = 0; n = v.n; if (fermo >= 4) { tPrep = (Date.now() - t0) / 1000; break; } await sleep(500); } }
for (let k = 0; k < 40; k++) { const f = await page.evaluate(() => window.__CPM_PHASE()).catch(() => null); if (f === 'formations') break; await clic(page, /Gioca la partita|Vedi le formazioni/); await sleep(500); }
await sleep(3000);
const TC = await page.evaluate(() => performance.now()); await clic(page, /Ingresso in campo/);
await page.waitForFunction(() => { const v = window.__CPM_ATT703V; return v && v.tolta != null; }, null, { timeout: 120000, polling: 200 }).catch(() => {});
const r = await page.evaluate((TC) => { const pr = {}, dp = {}; for (const [k, ms, t] of window.__CPM_W720.log) { const o = t < TC ? pr : dp; o[k] = (o[k] || 0) + ms; } const v = window.__CPM_ATT703V || {}; return { pr, dp, fase: window.__F1251, att: v.tolta != null ? (v.tolta - v.clic) / 1000 : null }; }, TC);
await ctx.close(); await b.close(); srv.close();
const dopo = ['formazione', 'panchina', 'compila'].filter(k => (r.dp[k] || 0) > 0);
const prima = ['formazione', 'panchina', 'compila'].filter(k => (r.pr[k] || 0) > 0);
console.log(`A pre-partita ${sulPre} · scena nascosta partita in «${r.fase}» · prima del tocco ${JSON.stringify(r.pr)} · dopo ${JSON.stringify(r.dp)} · attesa ${r.att} s${ROSSO ? '' : ` · preparazione finita sul pre-partita in ${tPrep == null ? 'PIU\' DI 90' : tPrep.toFixed(1)} s`}`);
if (!ROSSO) console.log(`C pullman in arrivo: pre-partita ${C.sulPre} · scena nascosta sul pre-partita ${C.fase === 'matchday'}`);
if (errs.length) console.log('ERR', errs.slice(0, 3).join(' | '));
const okA = sulPre && r.fase === 'matchday' && prima.length === 3 && !dopo.length && r.att != null;
const okC = C.sulPre && C.fase !== 'matchday';
if (ROSSO) { const caduto = r.fase !== 'matchday' && dopo.length > 0; console.log(caduto ? 'braccio ROSSO · PROVA DEL ROSSO RIUSCITA: la scena parte solo sulle formazioni e ' + dopo.join('/') + ' cadono dopo il tocco' : 'braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(caduto ? 0 : 1); }
const ok = okA && okC && !errs.length;
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'} (A ${okA} · C ${okC})`); process.exit(ok ? 0 : 1);
