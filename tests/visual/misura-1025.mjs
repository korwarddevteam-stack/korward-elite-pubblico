#!/usr/bin/env node
/* [giro 1025 PO-1214] SONDA DELLO SCAMBIO DI MAGLIA, fotogramma per fotogramma (corpi 3D accesi, 412x915).
   Apre il provino, arma lo scambio sul banco (__CPM_SI868 + __CPM_FORZA868), fischia 2-1 dal varco __CPM_FINE868, poi lascia correre la scena
   col passo fisso di 1/60 s (__CPM_DT60) e raccoglie il testimone __CPM_F1025 (ossa dei due corpi disegnati a ogni fotogramma).
   Stampa (e scrive in out/misura-1025/<braccio>.json) i numeri che il guardiano scambio-1025 giudica:
     salto   velocita' massima di una mano (u/s di scena) fuori dagli stacchi, e i 3 fotogrammi peggiori col loro gesto;
     petti   distanza minima fra i due petti (spine_03) e fra le due teste, per fase;
     faccia  distanza minima di una mano dalla testa DELL'ALTRO nell'abbraccio;
     schiena quota delle mani dietro il petto dell'altro nell'abbraccio (>0 = sulla schiena).
   Foto: CPM_FOTO="7.4,7.9" scatta a quei tempi di scena (pagina 412).
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node misura-1025.mjs   (CPM_ROSSO=1 col rosso __CPM_NO_G1025, CPM_TAG=nome) */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const OUT = 'out/misura-1025'; fs.mkdirSync(OUT, { recursive: true });
const ROSSO = !!process.env.CPM_ROSSO, TAG = process.env.CPM_TAG || (ROSSO ? 'rosso' : 'verde');
const FOTO = (process.env.CPM_FOTO || '').split(',').filter(Boolean).map(Number);
const VP = { width: 412, height: 915 };

export async function misuraScambio(b, port, { rosso = false, foto = [], tag = 'verde', fine = 9.2, raw = false, pioggia = !!process.env.CPM_PIOGGIA, no1031 = false, extra = null, flag = [], nuova = false } = {}) {
  if (!nuova) flag = [...flag, '__CPM_NO_G3940'];/* [giro 3940] i guardiani dei giri 1025-3691 giudicano la scena per cui sono nati; quella di oggi la giudica scambio-3940 (nuova: true) */
  const prepara = p => p.addInitScript(([r, pg, n31, fl]) => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1; if (r) window.__CPM_NO_G1025 = 1; if (n31) window.__CPM_NO_G1031 = 1; if (pg) { window.__CPM_WFX458 = 'rain'; window.__CPM_MIN866 = 90; window.__CPM_TOD = 'night'; } localStorage.setItem('cpm-match-speed', '2'); for (const k of fl) window[k] = 1; }, [rosso ? 1 : 0, pioggia ? 1 : 0, no1031 ? 1 : 0, flag]);
  const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Maglia868' }, { viewport: VP, prepara });
  try {
    await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
    await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false));
    await sleep(800);
    await page.evaluate(() => { window.__CPM_F1025 = []; window.__CPM_DT60 = 1; });
    const ok = await page.evaluate(() => window.__CPM_FINE868 ? window.__CPM_FINE868(2, 1) : false);
    if (!ok) return { err: 'varco __CPM_FINE868 assente' };
    const t0 = Date.now(); const scattate = new Set(); let ultimo = -1;
    while (Date.now() - t0 < 420000) {
      const o = await page.evaluate(() => { const L = window.__CPM_F1025 || []; const u = L[L.length - 1]; return { n: L.length, t: u ? u[0] : -1, ph: window.__CPM_PHASE() }; });
      if (o.ph === 'ceremony') { /* una festa prima dello scambio si salta */
        const f = await page.evaluate(() => !!document.querySelector('[data-cpm="maglia868"]'));
        if (!f && Date.now() - t0 > 4000) await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /^Salta/.test((e.textContent || '').trim())); if (x) x.click(); });
      }
      for (const tf of foto) if (!scattate.has(tf) && o.t >= tf) {
        scattate.add(tf); await page.evaluate(() => { window.__CPM_FROZEN = true; }); await sleep(400);
        await page.screenshot({ path: path.join(OUT, `${tag}-${String(tf).replace('.', '_')}-412.png`) });
        await page.evaluate(() => { window.__CPM_FROZEN = false; });
      }
      if (o.t >= fine || o.ph === 'ended') break;
      if (o.t === ultimo && Date.now() - t0 > 120000 && o.n === 0) break;
      ultimo = o.t; await sleep(400);
    }
    const L = await page.evaluate(() => window.__CPM_F1025 || []);
    if (process.env.CPM_RAW) fs.writeFileSync(path.join(OUT, tag + '-raw.json'), JSON.stringify(L));
    const R = analizza(L); if (raw) R.raw = L; if (extra) R.extra = await extra(page); return R;
  } finally { await page.context().close().catch(() => {}); await page.close().catch(() => {}); }
}

const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export function analizza(L) {
  const R = { fotogrammi: L.length, tMax: L.length ? L[L.length - 1][0] : 0, salto: 0, peggiori: [], petti: {}, teste: {}, faccia: null, schiena: null, saltiN: 0 };
  const V = [];
  for (let i = 1; i < L.length; i++) {
    const a = L[i - 1], b = L[i]; const dt = b[0] - a[0];
    if (!(dt > 0.008 && dt < 0.03)) continue;/* passo fisso 1/60: fuori da li' c'e' un salto di tempo, non di corpo */
    for (const j of [3, 4]) { if (!a[j] || !b[j]) continue; for (const k of ['hl', 'hr']) { const v = d3(a[j][k], b[j][k]) / dt; V.push([v, b[0], b[1], j === 3 ? 'eroe' : 'avv', k]); } }
  }
  V.sort((x, y) => y[0] - x[0]);
  R.salto = V.length ? +V[0][0].toFixed(2) : null; R.peggiori = V.slice(0, 4).map(x => `${x[0].toFixed(2)} u/s a t ${x[1]} (${x[2]}, ${x[3]} ${x[4]})`);
  R.saltiN = V.filter(x => x[0] > 3).length;
  const Vs = V.filter(x => x[1] >= 0.1); R.saltoScena = Vs.length ? +Vs[0][0].toFixed(2) : null;/* i primi 0,1 s sono la messa in scena (i due arrivano sul cerchio) */
  let fM = null, sM = null;
  for (const r of L) {
    const [t, g, f, e, o] = r; if (!e || !o) continue;
    const dp = d3(e.pe, o.pe), dt = d3(e.te, o.te);
    R.petti[f] = Math.min(R.petti[f] ?? 9, +dp.toFixed(3)); R.teste[f] = Math.min(R.teste[f] ?? 9, +dt.toFixed(3));
    if (f === 'abbraccio' && t >= 7.1) {/* abbraccio montato (entra a 6,6) */
      for (const [A, B] of [[e, o], [o, e]]) for (const k of ['hl', 'hr']) {
        const df = d3(A[k], B.te); fM = fM == null ? df : Math.min(fM, df);
        /* asse da A verso B (in pianta): quanto la mano sta oltre il petto di B */
        const ax = B.pe[0] - A.pe[0], az = B.pe[2] - A.pe[2], n = Math.hypot(ax, az) || 1;
        const oltre = ((A[k][0] - B.pe[0]) * ax + (A[k][2] - B.pe[2]) * az) / n; sM = sM == null ? oltre : Math.min(sM, oltre);
      }
    }
  }
  R.ik = L.filter(r => r[2] === 'abbraccio').map(r => r[5] && r[5].ik).reduce((a, x) => Math.max(a, x || 0), 0); R.errIk = (L.find(r => r[5] && r[5].e) || [])[5]?.e || null;
  R.faccia = fM == null ? null : +fM.toFixed(3); R.schiena = sM == null ? null : +sM.toFixed(3);
  for (const k in R.petti) R.petti[k] = +R.petti[k].toFixed(3);
  return R;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  try {
    const R = await misuraScambio(b, port, { rosso: ROSSO, foto: FOTO, tag: TAG, no1031: !!process.env.CPM_NO1031, nuova: !!process.env.CPM_NUOVA });
    fs.writeFileSync(path.join(OUT, TAG + '.json'), JSON.stringify(R, null, 1));
    console.log(TAG.toUpperCase(), JSON.stringify(R));
  } finally { await b.close().catch(() => {}); srv.close(); }
}
