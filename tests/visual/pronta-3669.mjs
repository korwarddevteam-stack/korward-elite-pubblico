#!/usr/bin/env node
/* [giro 3669 · PO-3896, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] IL SALOTTO DELLA CONVOCAZIONE SI APRE PRONTO.
   La scena piu' attesa dell'anno (la lista del CT vista da casa, giro 3246) era l'unica ancora montata al tocco. Ora si monta dietro la Home quando la prima gara della fase finale e' la prossima cosa da fare.
     A · dalla Home, poi «Simula» dalla scheda della Nazione: scena viva entro il tetto, preparata prima, e gli stacchi partono dall'inizio
     B · la scena preparata FINISCE DA SOLA e si va avanti (regola del 3538: il timer della copia nascosta non vale)
     C · nessuna fase finale: niente salotto preparato
     O · [giro 3702 · PO-3929] aperta senza preparazione (sotto il velo): quando si scopre l'orologio e' ancora all'inizio, il primo stacco non si perde. CPM_ROSSO=3702 (__CPM_NO_G3702) deve bocciare O
   Uso: npm run pronta-3669 · CPM_ROSSO=1 (__CPM_NO_G3669) deve bocciare A · CPM_CPU=2 · CPM_HOME=secondi di Home · CPM_FOTO=cartella */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_ROSSO === '1', R02 = process.env.CPM_ROSSO === '3702', CPU = +(process.env.CPM_CPU || 2), HOME = +(process.env.CPM_HOME || 25), TETTO = 1.5, SOLO = process.env.CPM_SOLO || (R02 ? 'O' : ROSSO ? 'ABC' : 'ABCO'), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const em = { active: true, done: false, type: 'Mondiale', season: 2, phase: 'group', host: 'Germania', qualOpponents: ['Belgio', 'Croazia'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true, groupOpponents: ['Belgio', 'Croazia', 'Scozia'], groupMatchIdx: 0, groupPts: 0, groupResults: [], groupMatches: [], koResults: [] };
const base = { week: 39, weekLived: true, nationalCaps: 4, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: em, life: { name: 'Giulia', stage: 'sposato', since: { s: 1, w: 1 } } };
async function apri(patch, piu) {
  const A = await apriCarriera166({ init: { __CPM_SCENE2569: 1, __CPM_G2794: 1, __CPM_TETTO1050: 90000, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, ...(ROSSO ? { __CPM_NO_G3669: 1 } : {}), ...(piu || {}) }, nome: 'Marco Collaudini', reseed: 3246, vp: { width: 384, height: 758 }, glb: true });
  if (CPU > 1) { const c = await A.page.context().newCDPSession(A.page); await c.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
  await A.page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await A.page.evaluate(p => window.__CPM_CAREER.patch(p), patch); await A.page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  return A;
}
let ec = 1;
try {
  if (/[AB]/.test(SOLO)) {
    const A = await apri(base), p = A.page; const t0 = Date.now(); let pr = null;
    while (Date.now() - t0 < HOME * 1000) { const w = await p.evaluate(() => (window.__CPM_W3441 || {}).salotto || null); if (w && w.pronta && !pr) { pr = ((Date.now() - t0) / 1000).toFixed(1); if (!process.env.CPM_HOME) break; } await sleep(250); }
    await p.evaluate(() => window.__CPM_CAREER.goTab('nazionale')); await sleep(1100);
    const r = await p.evaluate(() => new Promise(fin => { const b = [...document.querySelectorAll('button')].find(x => /simula/i.test(x.innerText || '')); if (!b) return fin({ no: document.body.innerText.slice(0, 200) }); window.__CPM_G3246 = null; const t = performance.now(); let vista = 0; b.click();
      const g = () => { const s = document.querySelector('[data-cpm="salotto3246"]'), W = window.__CPM_G3246, v = [...document.querySelectorAll('[data-att2756]')].some(e => e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[data-pronta3441="attesa"]')); if (s && !vista) vista = performance.now() - t;
        if (s && W && W.visti.length && !v || performance.now() - t > 40000) return fin({ s: (performance.now() - t) / 1000, vista: vista / 1000, visti: W && W.visti, nome: window.__CPM_VITA2570 && window.__CPM_VITA2570.nome, presa: !!document.querySelector('[data-pronta3441="presa"]') }); requestAnimationFrame(g); }; g(); }));
    ok('A', !r.no && r.s <= TETTO && r.presa && r.visti[0] === 'salotto', `dal tocco alla scena ${r.no || r.s.toFixed(2) + ' s'} (tetto ${TETTO}), preparata in ${pr || 'mai'} s di Home, ${JSON.stringify(r)}`);
    if (process.env.CPM_FOTO) await p.screenshot({ path: process.env.CPM_FOTO + `/salotto-${ROSSO ? 'rosso' : 'verde'}.png` });
    if (SOLO.includes('B') && !r.no) { const f = await p.waitForFunction(() => !document.querySelector('[data-cpm="salotto3246"]') && window.__CPM_G3246 && window.__CPM_G3246.fine, null, { timeout: 60000, polling: 200 }).then(() => true).catch(() => false); const g = await p.evaluate(() => window.__CPM_G3246); ok('B', f && g.fine === 'tempo' && g.visti.join() === 'salotto,visi,tv,teso,nome,sente,festa,abbraccio', `finita «${g.fine}», stacchi ${g.visti}`); }
    await A.chiudi?.(); try { await p.context().close(); } catch (e) {}
  }
  if (SOLO.includes('C')) { const A = await apri({ ...base, euroMondiale: null }); await sleep(9000); const k = await A.page.evaluate(() => typeof _PR3441 !== 'undefined' && _PR3441.has('salotto')); ok('C', !k, `senza fase finale salotto preparato: ${k}`); try { await A.page.context().close(); } catch (e) {} }
  if (SOLO.includes('O')) { const A = await apri(base, { __CPM_NO_G3669: 1, ...(R02 ? { __CPM_NO_G3702: 1 } : {}) }), p = A.page; await p.evaluate(() => window.__CPM_CAREER.goTab('nazionale')); await sleep(1100); await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /simula/i.test(x.innerText || '')); b.click(); });
    const o = await p.waitForFunction(() => { const v = window.__CPM_VITA2570; return v && v.o3702 != null ? { t: v.o3702 } : null; }, null, { timeout: 60000, polling: 100 }).then(h => h.jsonValue()).catch(() => null); ok('O', o && o.t <= 0.25, `orologio quando la scena si scopre ${o ? o.t.toFixed(2) + ' s' : 'mai scoperta'} (tetto 0,25)`); try { await p.context().close(); } catch (e) {} }
  ec = ko.join() === (ROSSO ? 'A' : R02 ? 'O' : '') ? 0 : 1; console.log(R02 ? `${ec ? 'FAIL' : 'PASS'} [rosso 3702] attesa O, falliti: ${ko.join() || 'nessuno'}` : ec ? `FAIL [${ROSSO ? 'rosso] attesa A' : 'verde]'}, falliti: ${ko.join() || 'nessuno'}` : ROSSO ? 'PASS [rosso] senza il 3669 il salotto si monta al tocco' : 'PASS [verde] il salotto della convocazione si apre pronto');
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
process.exit(ec);
