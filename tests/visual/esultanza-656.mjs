#!/usr/bin/env node
/* [giro 656 PO-843 + PO-842 — FINE DELL'ESULTANZA PULITA E NESSUNO DAVANTI ALL'EROE] Guardiano, CORPI 3D ACCESI, vista telefono (412x600),
   di giorno. Seguito del giro 651. Tre gol decisivi forzati (intensita' 3, esultanza corale: corsa sotto la curva, stemma, aeroplano).
   Testimoni: __CPM_G656W (camera DISEGNATA a ogni fotogramma dalla prima esultanza corale al cambio di scena, con la quota dell'eroe coperta in
   3D) e __CPM_G651W (taglia dell'eroe).
   VERDE: (a) uscita: nei 2 s di scena dopo la fine dell'esultanza lo sguardo disegnato non gira mai piu' di 90 gradi al secondo (fotogrammi con
   intervallo <= 0,1 s), la dissolvenza c'e' (>= 10 fotogrammi con peso > 0) e finisce (peso 0 entro 2 s); (b) copertura: dopo 1,2 s di
   esultanza l'eroe ha almeno un punto coperto da un altro corpo in <= 10% dei fotogrammi e la quota media coperta e' <= 0,03; (c) la
   stretta del giro 651 resta: eroe mediana 2a meta' >= 0,24 e intero nel quadro >= 90%; nessun errore di pagina.
   ROSSO __CPM_NO_G656 (dissolvenza e lato in 3D spenti = giro 651): cade se il picco d'uscita supera 110 gradi al secondo su almeno un'esultanza.
   Misurato (giro 656): verde picco 1,1-3,5 gradi a fotogramma (22-70 gradi/s), coperto 0-8%; rosso picco 5-28 gradi a fotogramma (100-550
   gradi/s), coperto 1-27%.
   «Non giudicato» = rosso. Braccio e motivo stampati per ultimi.
   Uso: node esultanza-656.mjs · CPM_BRACCI=verde|rosso · CPM_FOTO=1 (fotogrammi attorno alla fine in out/foto-656/) */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); let N15 = !!process.env.CPM_NO15YY;/* [giro 1506 · PO-1746] il braccio base15 (verde senza la correzione) resta solo a mano: CPM_BRACCI=verde,rosso,base15. Corsa 51368393179 sul runner: copertura 0 con la correzione contro 0,06-0,07 senza */ const FOTO = !!process.env.CPM_FOTO;
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const CASI = (process.env.CPM_PICKS || 'run_to_crowd,badge_tap,airplane').split(',');
const SCATTI = [-0.4, 0.1, 0.25, 0.4, 0.6, 0.9, 1.3, 1.8];
if (FOTO) fs.mkdirSync('out/foto-656', { recursive: true });
const med = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
/* [giro 1040] UNA PAGINA NUOVA PER OGNI ESULTANZA (regola 7.483 «una pagina stanca non e' il gioco»). MISURATO (sonda e656, 4 corse):
   la prima esultanza della pagina non e' mai coperta (0 su 4), la seconda e la terza si' (fino al 24% dei fotogrammi): un avversario
   della scena forzata PRIMA, ancora in viaggio, attraversa la linea camera-eroe fra 1,2 e 2,3 s. Sul banco lo stacco fra due scene e'
   spento, nel gioco no. Soglie invariate. */
async function braccio(rosso) {
  const ris = [], errors = [];
  for (const pick of CASI) { const r = await braccio1(rosso, pick); ris.push(...r.ris); errors.push(...r.errors); }
  return { ris, errors };
}
async function braccio1(rosso, solo) {
  const CASI1 = [solo];
  const page = await b.newPage({ viewport: { width: 412, height: 600 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, n15]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_G637W = {}; window.__CPM_G651W = {}; window.__CPM_G656W = {}; if (r) { window.__CPM_NO_G656 = 1; window.__CPM_NO_G2112A = 1; } if (n15) window.__CPM_NO_G1506 = 1; }, [rosso, N15]);/* [hl-credibili 21/12] il rosso e' il giro 651 intero: anche l'abbraccio di prima (col coro stretto attorno all'eroe la camera non frusta piu' all'uscita neanche senza dissolvenza: misurato picco 19-33 gradi/s) */
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await openMatch(page, port, { name: rosso ? 'Esulta656r' : 'Esulta656' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; for (let i = 0; i < S.length; i++) { const s = S[i]; if (s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def) return i; } return -1; });
  await page.evaluate(() => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; };
    const o = window.pickCelebration; window.pickCelebration = (c, opt) => { const id = window.__G656_PICK; return (id && (window.CELEBRATIONS || []).find(y => y.id === id)) || o(c, opt); }; });
  const ris = [];
  for (const pick of CASI1) {
    if (gi < 0) break;
    await page.evaluate(([g, p]) => { window.__CPM_G637W = {}; window.__CPM_G651W = {}; window.__CPM_G656W = {}; window.__CPM_W15 = []; window.__G656_PICK = p; window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, [gi, pick]);
    await sleep(700);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
    const t0 = Date.now(); let tf = null, si = 0, tDur = null;
    while (Date.now() - t0 < 240000) {
      const st = await page.evaluate(() => { const e = window.__CPM_G656W.e, f = e && e.f, l = f && f[f.length - 1]; let te = null; if (f) for (let i = 1; i < f.length; i++) if (!f[i][1] && f[i - 1][1]) { te = f[i][0]; break; } return { fine: window.__CPM_CELDONE84 === 1, t: l ? l[0] : 0, te, d: window.__CPM_CELEB && window.__CPM_CELEB.dur }; });
      if (FOTO && st.d && si < SCATTI.length) { const tgt = (st.te != null ? st.te : (st.d + 0.9)) + SCATTI[si]; /* prima della fine: stima dalla durata del piano */
        if (st.t >= tgt) { await page.screenshot({ path: `out/foto-656/${rosso ? 'rosso' : 'verde'}-${pick}-${si}.png` }); si++; } }
      if (st.te != null && tf == null) tf = st.te; if (tf != null && st.t > tf + 2.3 && (!FOTO || si >= SCATTI.length)) break; await sleep(FOTO ? 30 : 100);
    }
    const W = await page.evaluate(() => ({ f: window.__CPM_G656W.e ? window.__CPM_G656W.e.f : [], e: window.__CPM_G651W.e || null, c: window.__CPM_CELEB, fine: window.__CPM_CELDONE84 === 1 }));
    const F = W.f; const iE = F.findIndex((x, i) => i > 0 && !x[1] && F[i - 1][1]);
    let picco = null, nW = 0, wFine = null, nOk = 0;
    if (iE > 0) { picco = 0; for (let i = iE; i < F.length && F[i][0] - F[iE][0] <= 2.0; i++) { const a = F[i - 1], c = F[i], dt = c[0] - a[0]; if (c[3] > 0) nW++; if (dt <= 0 || dt > 0.1) continue; nOk++;
        const ang = Math.acos(Math.min(1, a[7] * c[7] + a[8] * c[8] + a[9] * c[9])) * 180 / Math.PI / dt; if (ang > picco) picco = ang; }
      const j = F.findIndex((x, i) => i > iE && x[3] === 0); wFine = j > 0 ? +(F[j][0] - F[iE][0]).toFixed(2) : null; }
    const C = F.filter(x => x[1]), tc0 = C.length ? C[0][0] : 0, C2 = C.filter(x => x[0] - tc0 > 1.2);
    /* [esultanza su dispositivi lenti, testimone W15] il compagno del posto 0 fra 1,6 e 3 s di esultanza: t, distanza, posizione e bersaglio (avanti/lato
       rispetto alla camera), mosso qui, mosso FUORI da qui, velocita', passo di scena */ { const w = await page.evaluate(() => window.__CPM_W15 || []); const w0 = w.filter(x => x.s === 0 && x.t >= 1.6 && x.t <= 3); if (w.length) console.log(`  ${rosso ? "rosso" : "verde"} ${pick} W15 n=${w.length} posti=${[...new Set(w.map(x => x.s))].join(",")} p0: ` + w0.map(x => `${x.t}:${x.d}:${x.p.join(",")}>${x.tg.join(",")}:${x.mv}/${x.fu}:${x.v}:${x.dt}`).join(" ")); }
    /* [rossi del treno 23/12] diagnosi sul runner: i fotogrammi coperti dopo 1,2 s (tempo di scena, quota, il corpo piu vicino alla linea: scarto di lato, frazione camera-eroe, chi, salita della camera) */ { const cc = C.filter(x => x[0] - tc0 > 1.2 && x[13] > 0); if (cc.length) console.log(`  ${rosso ? "rosso" : "verde"} ${pick} coperti: ` + cc.slice(0, 24).map(x => `${(x[0] - tc0).toFixed(2)}:${x[13]}:${Array.isArray(x[14]) ? x[14].join("/") : ""}`).join(" ")); }
    const e = W.e, h2 = e ? e.h.slice(Math.floor(e.h.length / 2)) : [];
    const r = { pick, fine: W.fine, coro: !!(W.c && W.c.coro), n: F.length, nOk, picco: picco == null ? null : +picco.toFixed(1), nW, wFine, tenuta: iE > 0 && F.slice(iE).every(x => x[3] > 0.99), /* [giro 1700] il primo piano resta fino allo stacco: niente ritorno, quindi niente dissolvenza da finire */
      cop: C2.length ? +(C2.filter(x => x[13] > 0).length / C2.length).toFixed(3) : null, copMed: C2.length ? +(C2.reduce((s, x) => s + Math.max(0, x[13]), 0) / C2.length).toFixed(3) : null, nC2: C2.length,
      med2: med(h2), dentro: e && e.n ? +(e.dentro / e.n).toFixed(3) : null };
    ris.push(r); console.log(`  ${rosso ? 'rosso' : 'verde'} ${JSON.stringify(r)}`);
  }
  await page.close();
  return { ris, errors };
}
const out = {};
for (const br of BR) { const rosso = br === 'rosso'; N15 = br === 'base15' || !!process.env.CPM_NO15YY; console.log(`\n── ${rosso ? 'ROSSO __CPM_NO_G656' : 'VERDE'} ──`); out[br] = await braccio(rosso); }
await Promise.race([b.close(), sleep(5000)]); srv.close();
for (const br of ['verde', 'base15']) if (out[br]) console.log(`  CONFRONTO15 ${br} ` + out[br].ris.map(r => `${r.pick} cop ${r.cop} med ${r.copMed} stretta ${r.med2}`).join(' · '));
console.log('');
if (out.verde) { const v = out.verde.ris;
  ok(v.length === CASI.length && v.every(r => r.fine && r.coro && r.picco != null && r.nOk >= 15 && r.nC2 >= 30), `VERDE giudicato: ${v.map(r => `${r.pick} fine ${r.fine} coro ${r.coro} uscita ${r.nOk} fotogrammi, esultanza ${r.nC2}`).join(' · ')}`);
  ok(v.length && v.every(r => r.picco <= 90), `VERDE uscita senza frustata: picco ${v.map(r => r.picco).join(', ')} gradi/s (<= 90)`);
  ok(v.length && v.every(r => r.nW >= 10 && (r.tenuta || (r.wFine != null && r.wFine <= 2.0))), `VERDE dissolvenza (o primo piano tenuto fino allo stacco: ${v.map(r => r.tenuta).join(', ')}): fotogrammi ${v.map(r => r.nW).join(', ')} (>= 10), finita a ${v.map(r => r.wFine).join(', ')} s (<= 2)`);
  ok(v.length && v.every(r => r.cop != null && r.cop <= 0.10 && r.copMed <= 0.03), `VERDE nessuno davanti all'eroe: fotogrammi con un punto coperto ${v.map(r => r.cop).join(', ')} (<= 0,10), quota media ${v.map(r => r.copMed).join(', ')} (<= 0,03)`);
  ok(v.length && v.every(r => r.med2 >= 0.24 && r.dentro >= 0.90), `VERDE stretta del 651: mediana ${v.map(r => r.med2).join(', ')} (>= 0,24), eroe dentro ${v.map(r => r.dentro).join(', ')} (>= 0,90)`);
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}${out.verde.errors.length ? ': ' + out.verde.errors[0] : ''}`); }
if (out.rosso) { const r = out.rosso.ris;
  ok(r.length === CASI.length && r.every(x => x.fine && x.coro && x.picco != null && x.nOk >= 15) && r.some(x => x.picco > 110), `ROSSO cade: picco d'uscita ${r.map(x => x.picco).join(', ')} gradi/s (almeno uno > 110), coperto ${r.map(x => x.cop).join(', ')}`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ ESULTANZA-656: FALLITO' : '\n✅ ESULTANZA-656: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
