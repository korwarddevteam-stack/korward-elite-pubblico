#!/usr/bin/env node
/* [giro 3247 · PO-3474] GUARDIANO fuori-3247 — `npm run fuori-3247`.
   Antonio 28/12: «Fai anche la versione da non convocato, dispiaciuto ma carico a convincere il CT per le prossime convocazioni!»
   Dalla carriera vera, col 3D acceso, a 384x758: la Nazione e' qualificata, e' estate e l'eroe non e' nel gruppo.
   F  sotto la soglia del CT: dalla Home parte il salotto coi suoi otto stacchi, il motivo mostrato e' quello vero (la soglia e il suo valore), il suo nome non e'
      nella lista, poi si torna alla Home, una riga di diario, chiamata segnata, e la scena non torna;
   P  una sola presenza, valore sopra la soglia: stessa scena coi genitori, motivo = le presenze; «Salta» la chiude entro 1,2 s;
   I  infortunato · L lontano dalla Nazionale (mai chiamato, molto sotto) · N Nazione non qualificata · C convocato (fase finale in corso) · V edizione gia' vista: niente.
   Il CT ha un volto solo: quello della lista e' quello in panchina con la Nazionale, per tutti e quattro gli anni del suo incarico (Antonio 28/12).
   ROSSO window.__CPM_NO_G3247 su F: estate in silenzio, com'era.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node fuori-3247.mjs   (CPM_PARTE=verde|rosso · CPM_SOLO=F,P) */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto', SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null;
const STACCHI = 'salotto,visi,tv,teso,altro,spento,conforto,carica';
const cam = q => ({ sT: 2, tipo: 'Mondiale', nation: 'Italia', fatto: true, visto: true, turni: [], squadre: ['Italia', 'Belgio', 'Croazia', 'Scozia', 'Galles'], esito: { q, pos: q ? 1 : 4, pt: q ? 19 : 8 } });
const base = o => ({ nation: 'Italia', nationalCaps: 0, ovr: 75, euroMondiale: null, nationsCupQueue: null, injured: false, injuryWeeks: 0, cammino440: cam(true), convocazioni848: { prima: false, tornei: [] }, life: { name: 'Giulia', stage: 'sposato', since: { s: 1, w: 1 } }, ...(o || {}) });
const CASI = [
  { k: 'F', nome: 'sotto la soglia', patch: base(), scena: true, motivo: /valore di almeno 78: tu sei a 75/ },
  { k: 'P', nome: 'una presenza, coi genitori', patch: base({ ovr: 80, nationalCaps: 1, life: {} }), scena: true, salta: true, motivo: /solo 1 presenza/ },
  { k: 'I', nome: 'infortunato', patch: base({ injured: true, injuryWeeks: 4, injury: { type: 'Distorsione', severity: 'media', weeksRemaining: 4 } }) },
  { k: 'L', nome: 'lontano dalla Nazionale', patch: base({ ovr: 58 }) },
  { k: 'N', nome: 'Nazione non qualificata', patch: base({ cammino440: cam(false) }) },
  { k: 'C', nome: 'convocato', patch: base({ nationalCaps: 4, euroMondiale: { active: true, done: false, type: 'Mondiale', season: 2, phase: 'group', host: 'Germania', qualOpponents: ['Belgio'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true, groupOpponents: ['Belgio', 'Croazia', 'Scozia'], groupMatchIdx: 0, groupPts: 0, groupResults: [], groupMatches: [], koResults: [] } }) },
  { k: 'V', nome: "gia' vista", patch: base({ convocazioni848: { prima: false, tornei: ['Mondiale|2|fuori'] } }) },
].filter(c => !SOLO || SOLO.includes(c.k));
async function giro(C, init) {
  const A = await apriCarriera166({ init: { __CPM_SCENE2569: 1, __CPM_G2794: 1, __CPM_TETTO1050: 90000, ...init }, nome: 'Marco Collaudini', reseed: 3247, vp: { width: 384, height: 758 }, glb: true }), P = A.page, O = { k: C.k, nome: C.nome };
  const casa = () => P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); });
  try {
    await P.evaluate(() => { const V = window.__V3247 = { sal: null, fine: null, testi: '', larga: 0, tocco: null };
      setInterval(() => { const s = document.querySelector('[data-cpm="salotto3246"]'), t = performance.now(); if (s) { if (V.sal == null) V.sal = t; V.fine = null; const x = s.innerText.replace(/\s+/g, ' '); if (!V.testi.includes(x)) V.testi += ' | ' + x;
        s.querySelectorAll('[data-cpm="altro3247"] div,[data-cpm="carica3247"] div,[data-cpm="lista3246"] *').forEach(q => { for (let n = q; n; n = n.parentElement) if (n.getAnimations && n.getAnimations().some(a => a.playState === 'running')) return; const r = q.getBoundingClientRect(); if (r.width) V.larga = Math.max(V.larga, Math.round(r.right)); }); }
      else if (V.sal != null && V.fine == null) V.fine = t; }, 60); });
    await P.evaluate(p => window.__CPM_CAREER.patch({ week: 39, weekLived: true, ...p }), C.patch); await sleep(500); await casa();
    const t0 = Date.now(); while (Date.now() - t0 < (C.scena && !init.__CPM_NO_G3247 ? 240000 : 7000)) { const v = await P.evaluate(() => ({ V: window.__V3247, w: window.__CPM_VELO1029 })); if (v.V.fine != null) { await sleep(1200); break; }
      if (C.salta && v.V.tocco == null && v.V.sal != null && v.w && v.w.velate > 0 && v.w.rivelate >= v.w.velate) { await sleep(900); await P.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /salta/i.test(x.innerText || '')); if (b) { b.click(); window.__V3247.tocco = performance.now(); } }); } await sleep(150); }
    Object.assign(O, await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), g = window.__CPM_G3246 || {}; return { V: window.__V3247, visti: (g.visti || []).join(), fine: g.fine, ct: (() => { const f = [1, 2, 3, 4].map(q => { const c = misterInPartita({ ...p, season: q }, 'euroMondiale_ko').name, s = staff553(c, 'x'); return [(aspettoFigurina225(c, 'mister') || {}).n, s && s.casaM && s.casaM.fg.n]; }).flat(); return f[0] != null && f.every(x => x === f[0]); })(), chiavi: ((p.convocazioni848 || {}).tornei || []).join(), diario: (p.diary || []).filter(d => d.type === 'fuori3247').map(d => d.headline + ': ' + d.body), casa: !!document.querySelector('.cpm-nav-bar'), qui: document.body.innerText.replace(/\s+/g, ' ').slice(0, 120) }; }));
    if (C.k === 'F' && O.V.sal != null) { await P.evaluate(() => { window.__V3247.sal = null; window.__V3247.fine = null; }); await casa(); await sleep(4000); O.torna = await P.evaluate(() => window.__V3247.sal != null); }
  } catch (e) { O.err = String(e.message || e).slice(0, 200); }
  O.errs = (A.errs || []).slice(0, 3); await A.b.close().catch(() => {}); A.srv.close(); return O; }
const motivi = (C, O) => { const m = [], V = O.V || {}, no = (c, t) => { if (!c) m.push(t); }; no(!O.err, 'errore: ' + O.err); no(!O.errs.length, 'errori di pagina: ' + O.errs.join(' · ')); if (O.err) return m;
  if (!C.scena) { no(V.sal == null, 'la scena e\' comparsa'); no(!O.diario.length, 'riga di diario di troppo'); return m; }
  no(O.ct, 'il CT della lista e quello in panchina hanno volti diversi nello stesso ciclo');
  no(V.sal != null, 'niente scena, si vede: ' + O.qui); no(O.chiavi === 'Mondiale|2|fuori', 'chiamata non segnata: ' + O.chiavi); no(O.diario.length === 1 && C.motivo.test(O.diario[0]), 'diario: ' + O.diario.join(' / ')); no(O.casa, 'non si torna alla Home'); no(V.larga <= 384, 'esce a destra: ' + V.larga);
  if (C.salta) no(V.tocco != null && V.fine - V.tocco <= 1200, 'Salta: chiusa dopo ' + Math.round(V.fine - V.tocco) + ' ms');
  else { no(O.visti === STACCHI, 'stacchi ' + O.visti); no(O.fine === 'tempo', 'finita per ' + O.fine); no(C.motivo.test(V.testi), 'motivo non mostrato'); no(!/Collaudini/i.test(V.testi), 'il suo nome compare nella lista'); no(/Il tuo nome non c'è/.test(V.testi), 'non dice che manca il nome'); no(O.torna === false, 'la scena torna'); }
  return m; };
const riga = O => { const V = O.V || {}; return `${O.k} · ${O.nome}: scena ${V.sal != null ? 'SI' : 'no'} · ${O.visti || '—'} · ${O.diario && O.diario[0] || 'nessun diario'}`; };
let v = true, r = true;
if (PARTE !== 'rosso') for (const C of CASI) { const O = await giro(C, {}), m = motivi(C, O); console.log(`  verde ${riga(O)} → ${m.length ? 'NO: ' + m.join(' · ') : 'ok'}`); v = v && !m.length; }
if (PARTE !== 'verde') for (const C of CASI.filter(c => c.k === 'F')) { const O = await giro(C, { __CPM_NO_G3247: true }), cade = !O.err && O.V.sal == null && !O.diario.length; console.log(`  rosso ${riga(O)} → ${cade ? "cade come deve (com'era)" : 'NON cade ' + (O.err || '')}`); r = r && cade; }
if (PARTE !== 'rosso') console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); if (PARTE !== 'verde') console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`);
process.exit((PARTE === 'rosso' || v) && (PARTE === 'verde' || r) ? 0 : 1);
