#!/usr/bin/env node
/* [giro 1006 · PO-1160] GUARDIANO partita-1006 — `npm run partita-1006`. Gioca, non legge il sorgente.
   Scelta di Antonio sulla scheda (15/12 20:01 UTC): «Toglila del tutto» → niente finestra pre-partita (Settimana N · avversario · Sei
   titolare · Come l'ultima volta/Cambia/Gioca/Simula/Non ora): si va dritti alla partita, il modo si cambia dalle Formazioni.
   Carriera da professionista al telefono 412x915 (salvataggio sintetico di lib/partita-166). Fra due partite la pagina si ricarica.
   VERDE:
     V1 prima partita: «⚽ Gioca» della Home → pre-partita (fase matchday) con «Torna alla home» (= il vecchio «Non ora»), MAI la finestra;
        scelta «Gioca la partita» → il salvataggio ricorda «intera»;
     V2 seconda partita: «⚽ Gioca» → pre-partita (giro 1027: mai saltata), mai la finestra; la pre-partita ha
        «Gioca solo i momenti salienti» e «Salta formazioni e ingresso» (il modo si cambia da li'); scelta «Salta» → salvato «salta»;
     V3 «Simula» della Home → la settimana avanza, mai la finestra, nessuna partita aperta;
     V4 non convocato (gancio di collaudo __CPM_CD229): «⚽ Gioca» → la settimana si simula, mai la finestra (testimone az non_convocato);
     V5 nessun errore di pagina.
   ROSSO window.__CPM_NO_G1006: «⚽ Gioca» deve far comparire di nuovo la finestra → BOCCIATO.
   «Non giudicato» = rosso. Verde e rosso stampati per ultimi. Uso: node partita-1006.mjs (CPM_PARTE=verde|rosso) */
import { sleep } from './lib/harness.mjs';
import { apriCarriera166 } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto';
const J = x => JSON.stringify(x);
const fase = p => p.evaluate(() => (typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null)).catch(() => null);
const clic = (p, sel, re) => p.evaluate(([sel, re]) => { const r = re ? new RegExp(re) : null;
  const x = [...document.querySelectorAll(sel || 'button')].filter(b => b.offsetParent).find(b => !r || r.test((b.textContent || '').trim())); if (!x) return false; x.click(); return true; }, [sel, re]).catch(() => false);
const snap = p => p.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { modo: s.modoPartita903, week: s.week, season: s.season }; }).catch(() => null);
/* sentinella: segna se la finestra compare anche solo per un fotogramma */
const arma = p => p.evaluate(() => { window.__F1006 = 0; clearInterval(window.__F1006T); window.__F1006T = setInterval(() => { if (document.querySelector('[data-cpm="partita23"]')) window.__F1006++; }, 30); });
const vista = p => p.evaluate(() => window.__F1006 | 0).catch(() => -1);

async function aHome(page, iniziale) {
  if (!iniziale) {
    await page.reload({ waitUntil: 'load', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(600);
    for (let i = 0; i < 12; i++) { const n = await page.evaluate(() => (window.__CPM_CAREER.openingPending() || []).length); if (!n) break; await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(300); }
  }
  await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(800);
}
const aspettaFase = (p, ok, ms = 30000) => p.waitForFunction((ok) => typeof window.__CPM_PHASE === 'function' && ok.includes(window.__CPM_PHASE()), ok, { timeout: ms, polling: 100 }).then(() => true).catch(() => false);
/* dalla fase corrente al calcio d'inizio, premendo il tasto di ogni schermata */
async function finoAlCalcio(page) {
  const t0 = Date.now();
  while (Date.now() - t0 < 150000) {
    const f = await fase(page); if (f === 'playing' || /^hl_/.test(f || '')) return true;
    if (f === 'formations') { await sleep(600); if (await clic(page, 'button', '^Ingresso in campo')) { await page.waitForFunction(() => window.__CPM_PHASE() !== 'formations', null, { timeout: 30000, polling: 100 }).catch(() => {}); continue; } }
    if (f === 'walkout') { if (await clic(page, 'button', '^Salta ingresso')) { await page.waitForFunction(() => window.__CPM_PHASE() !== 'walkout', null, { timeout: 30000, polling: 100 }).catch(() => {}); continue; } }
    await sleep(300);
  }
  return false;
}

async function braccioVerde() {
  const esiti = []; const ck = (nome, v, msg) => { esiti.push({ nome, v: !!v }); console.log(`  ${v ? 'OK ' : 'NO '} ${nome}: ${msg}`); };
  console.log('== VERDE');
  const A = await apriCarriera166({ mobile: true, dsf: 2 });
  await A.page.addInitScript(() => { try { localStorage.removeItem('cpm-match-resume'); } catch (e) {} });
  await aHome(A.page, true);
  /* V1 */
  await arma(A.page);
  const g1 = await clic(A.page, 'button', '^⚽ Gioca');
  const pp1 = g1 && await aspettaFase(A.page, ['matchday']);
  await sleep(800);
  const tasti1 = await A.page.evaluate(() => [...document.querySelectorAll('[data-cpm="prepartita23"] button')].map(b => (b.textContent || '').trim().slice(0, 40))).catch(() => []);
  const f1 = await vista(A.page);
  const via1 = await clic(A.page, '[data-cpm="gioca-336"]', null);
  const k1 = via1 && await finoAlCalcio(A.page);
  await sleep(1500); const s1 = await snap(A.page);
  ck('V1 prima partita', g1 && pp1 && f1 === 0 && tasti1.some(t => /^Torna alla home/.test(t)) && k1 && s1 && s1.modo === 'intera', `finestra vista ${f1} · pre-partita ${pp1} · tasti ${J(tasti1)} · calcio ${k1} · salvato ${J(s1)}`);
  /* V2 */
  await aHome(A.page, false); await arma(A.page);
  const g2 = await clic(A.page, 'button', '^⚽ Gioca');
  /* [giro 1040] dal giro 1027 (PO-1216, «la pre-partita non si salta MAI quando decidi di giocare») anche la seconda partita apre la
     pre-partita: il modo si cambia da li'. Prima: Formazioni dirette e «← Indietro» alla pre-partita (giro 903, ora solo col rosso 1027). */
  const pp2 = g2 && await aspettaFase(A.page, ['matchday']); const fo2 = false, ind = null;
  await sleep(800);
  const tasti2 = await A.page.evaluate(() => [...document.querySelectorAll('[data-cpm="prepartita23"] button')].map(b => (b.textContent || '').trim().slice(0, 40))).catch(() => []);
  const f2 = await vista(A.page);
  const sal = await clic(A.page, '[data-cpm="salta-336"]', null);
  const k2 = sal && await finoAlCalcio(A.page);
  await sleep(1500); const s2 = await snap(A.page);
  ck('V2 seconda partita: pre-partita (giro 1027), il modo si cambia da li\'', g2 && f2 === 0 && pp2 && tasti2.some(t => /^Gioca solo i momenti salienti/.test(t)) && tasti2.some(t => /^Salta formazioni/.test(t)) && k2 && s2 && s2.modo === 'salta', `finestra vista ${f2} · formazioni ${fo2} · indietro ${ind} → pre-partita ${pp2} · tasti ${J(tasti2)} · salvato ${J(s2)}`);
  /* V3 */
  await aHome(A.page, false); await arma(A.page);
  const w3 = await snap(A.page);
  const g3 = await clic(A.page, '[data-cpm="simula-v2"]', null);
  const av3 = g3 && await A.page.waitForFunction((w) => { const s = window.__CPM_CAREER.snapshot(); return (s.week !== w.week || s.season !== w.season); }, w3, { timeout: 30000, polling: 150 }).then(() => true).catch(() => false);
  await sleep(800); const f3 = await vista(A.page); const fa3 = await fase(A.page); const s3 = await snap(A.page);
  ck('V3 Simula della Home', g3 && av3 && f3 === 0 && !fa3, `finestra vista ${f3} · settimana ${w3 && w3.week} → ${s3 && s3.week} · fase partita ${fa3}`);
  ck('V5a errori di pagina', A.errs.length === 0, J(A.errs.slice(0, 4)));
  await A.b.close(); A.srv.close();
  /* V4 */
  const N = await apriCarriera166({ mobile: true, dsf: 2, nome: 'Collaudo Panca', init: { __CPM_CD229: 'not_called' } });
  await aHome(N.page, true); await arma(N.page);
  const w4 = await snap(N.page);
  const g4 = await clic(N.page, 'button', '^⚽ Gioca');
  const av4 = g4 && await N.page.waitForFunction((w) => { const s = window.__CPM_CAREER.snapshot(); return (s.week !== w.week || s.season !== w.season); }, w4, { timeout: 30000, polling: 150 }).then(() => true).catch(() => false);
  await sleep(800); const f4 = await vista(N.page); const t4 = await N.page.evaluate(() => (window.__CPM_G1006 || []).slice(-1)[0] || null).catch(() => null);
  ck('V4 non convocato: si simula', g4 && av4 && f4 === 0 && t4 && t4.az === 'non_convocato', `finestra vista ${f4} · avanzata ${av4} · testimone ${J(t4)}`);
  ck('V5b errori di pagina', N.errs.length === 0, J(N.errs.slice(0, 4)));
  await N.b.close(); N.srv.close();
  return { ok: esiti.every(e => e.v), esiti };
}

async function braccioRosso() {
  console.log('== ROSSO · __CPM_NO_G1006');
  const R = await apriCarriera166({ mobile: true, dsf: 2, init: { __CPM_NO_G1006: true } });
  await aHome(R.page, true); await arma(R.page);
  const g = await clic(R.page, 'button', '^⚽ Gioca');
  await sleep(2500);
  const f = await vista(R.page);
  await R.b.close(); R.srv.close();
  console.log(`  tasto ${g} · finestra vista ${f}`);
  return { giudicabile: !!g, bocciato: !!g && f > 0 };
}

let verde = null, rosso = null;
if (PARTE !== 'rosso') verde = await braccioVerde();
if (PARTE !== 'verde') rosso = await braccioRosso();
let ok = true;
if (verde) { console.log(`VERDE: ${verde.ok ? 'PASSA' : 'BOCCIATO'} (${verde.esiti.filter(e => e.v).length}/${verde.esiti.length})`); ok = ok && verde.ok; }
if (rosso) { console.log(`ROSSO (__CPM_NO_G1006): ${!rosso.giudicabile ? 'NON GIUDICATO' : rosso.bocciato ? 'BOCCIATO come atteso' : 'PASSA (il guardiano non vede la finestra)'}`); ok = ok && rosso.giudicabile && rosso.bocciato; }
console.log(ok ? 'partita-1006: VERDE' : 'partita-1006: ROSSO');
process.exit(ok ? 0 : 1);
