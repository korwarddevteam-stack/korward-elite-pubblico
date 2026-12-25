#!/usr/bin/env node
/* [giro 2464 · PO-2691] GUARDIANO chiusura-2464 — `npm run chiusura-2464`.
   La fine di un Europeo o di un Mondiale giocato: prima c'era solo un avviso in alto e la Home. Ora la fine vera della gara
   (onMatchEnd, dal gancio di collaudo __CPM_CAREER.fine2464) apre la scena di chiusura a 384x758 (il telefono di Antonio).
   VERDE: G) finale vinta → «Campioni del mondo»; H) finale persa → «Finale persa»; I) fuori ai quarti; J) fuori ai gironi:
      ogni volta i momenti fine → cammino → numeri → tifosi, niente esce dai 384 px, «Torna al club» riporta alla Home, e dopo la
      chiusura la scena non scrive piu' niente (il suo orologio e' fermato: memoria liberata);
      K) un turno vinto prima della finale NON apre la chiusura (il torneo continua).
   ROSSO window.__CPM_NO_G2464 (la fine di prima: solo l'avviso): su G la scena non compare. «Non giudicato» = rosso.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node chiusura-2464.mjs   (CPM_PARTE=verde|rosso, CPM_FOTO=<cartella>, CPM_SOLO=G,H) */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto'; const FOTO = process.env.CPM_FOTO || null;
const BASE = { active: true, done: false, type: 'Mondiale', season: 2, host: 'Germania', qualOpponents: ['Belgio', 'Croazia'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true,
  groupOpponents: ['Belgio', 'Croazia', 'Scozia'] };
const GM = [{ opp: 'Belgio', won: true, drew: false, homeScore: 2, awayScore: 0, goals: 1 }, { opp: 'Croazia', won: false, drew: true, homeScore: 1, awayScore: 1, goals: 0 }, { opp: 'Scozia', won: true, drew: false, homeScore: 3, awayScore: 1, goals: 1 }];
const KOR = [{ phase: 'r16', opp: 'Svizzera', won: true, homeScore: 2, awayScore: 1, goals: 1 }, { phase: 'quarti', opp: 'Olanda', won: true, homeScore: 1, awayScore: 1, penalties: true }, { phase: 'semi', opp: 'Spagna', won: true, homeScore: 3, awayScore: 2 }];
const KO = (fase) => ({ nationalCaps: 9, euroMondiale: { ...BASE, phase: 'ko', groupMatchIdx: 3, groupPts: 7, groupDone: true, qualified: true, groupMatches: GM, groupResults: [],
  koPhase: fase, koOpponent: 'Francia', koResults: KOR.slice(0, ['r16', 'quarti', 'semi', 'final'].indexOf(fase)) } });
const GIR = { nationalCaps: 5, euroMondiale: { ...BASE, phase: 'group', groupMatchIdx: 2, groupPts: 0, groupResults: [], koResults: [],
  groupMatches: [{ opp: 'Belgio', won: false, drew: false, homeScore: 0, awayScore: 2, goals: 0 }, { opp: 'Croazia', won: false, drew: false, homeScore: 1, awayScore: 3, goals: 1 }] } };
const CUP = { cup: { active: true, round: 4, eliminated: false, champion: false, results: [{ round: 1, name: 'Ottavi di Finale', opponent: 'FC Ponente', homeScore: 2, awayScore: 0, won: true }, { round: 2, name: 'Quarti di Finale', opponent: 'AC Collina', homeScore: 1, awayScore: 1, won: true, penalties: true }, { round: 3, name: 'Semifinale', opponent: 'Real Marina', homeScore: 3, awayScore: 1, won: true }] } };
const UCL = { euro: { active: true, competition: 'UCL', phase: 'final', groupResults: [{ won: true }, { won: true }, { drew: true }], koResults: [{ phase: 'r16', opp: 'Nord United', homeScore: 2, awayScore: 1, won: true }, { phase: 'quarti', opp: 'Sporting Valle', homeScore: 0, awayScore: 0, won: true, penalties: true }, { phase: 'sf', opp: 'Olympique Rive', homeScore: 2, awayScore: 0, won: true }] } };
const CASI = [
  { k: 'G', nome: 'finale vinta', patch: KO('final'), r: { won: true, homeScore: 2, awayScore: 1, goals: 1 }, titolo: /Campioni del mondo/i, foto: 'campione' },
  { k: 'H', nome: 'finale persa', patch: KO('final'), r: { won: false, homeScore: 0, awayScore: 1 }, titolo: /Finale persa/i, foto: 'finale' },
  { k: 'I', nome: 'fuori ai quarti', patch: KO('quarti'), r: { won: false, homeScore: 1, awayScore: 2 }, titolo: /Fuori ai quarti/i, foto: 'quarti' },
  { k: 'J', nome: 'fuori ai gironi', patch: GIR, r: { won: false, homeScore: 0, awayScore: 2, opponent: 'Scozia', context: 'euroMondiale_group' }, titolo: /Fuori ai gironi/i, foto: 'gironi' },
  /* [giro 2514 · PO-2741] le finali di coppa col club: persa = argento e cammino; vinta = la premiazione c'e' gia', niente titolo */
  { k: 'Y', nome: 'club · finale di Coppa persa', club: 'cup', patch: CUP, r: { won: false, homeScore: 0, awayScore: 1, goals: 0, opponent: 'FC Koln', context: 'career', mt: 'cup' }, titolo: /Finale persa/i, foto: 'coppa', rossoG: '__CPM_NO_G2514' },
  { k: 'Z', nome: 'club · finale di Champions Cup vinta', club: 'euro', patch: UCL, r: { won: true, homeScore: 2, awayScore: 1, goals: 1, opponent: 'Olympique Rive', context: 'euro_ko', mt: 'euro' }, titolo: /coppa alzata/i, beats: ['cammino', 'numeri', 'tifosi'], foto: 'champions' },
  { k: 'K', nome: 'quarti vinti (si continua)', patch: KO('quarti'), r: { won: true, homeScore: 2, awayScore: 0 }, nessuna: true },
];
const BEATS = ['fine', 'cammino', 'numeri', 'tifosi'];
const SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null; if (SOLO) CASI.splice(0, CASI.length, ...CASI.filter(c => SOLO.includes(c.k)));
async function caso(C, init) {
  /* [giro 2524 · PO-2751] CPM_GRANDE=1: telefono stretto (360x758) col testo al 200%; CPM_NO2524=1 arma il rosso __CPM_NO_G2524 (lanciati da testo-2524.mjs) */
  const A = await apriCarriera166({ init: { ...init, ...(process.env.CPM_NO2524 ? { __CPM_NO_G2524: true } : {}), ...(process.env.CPM_NO2525 ? { __CPM_NO_G2525: true } : {}) }, nome: 'Marco Collaudini', reseed: 2464, ...(process.env.CPM_GRANDE ? { vp: { width: 360, height: 758 }, mobile: true, dsf: 1 } : { vp: { width: 384, height: 758 }, dsf: FOTO ? 2 : 1 }) });
  if (process.env.CPM_GRANDE) await A.page.addStyleTag({ content: 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}' });
    if (process.env.CPM_GRANDE) await A.page.evaluate(() => { window.__G2524M = 1; const G = window.__G2524 = { visti: 0, vai: 0, sovra: 0, taglio: 0, chi: '' };
      setInterval(() => { const el = document.querySelector('[data-cpm="festa2461"]'); if (!el) return;
        const anim = document.getAnimations().some(a => a.playState === 'running' && /^cpm2461(Zoom|In)/.test(a.animationName || '')); if (!anim) G.visti++;
        const H = innerHeight, testa = el.children[1], corpo = [...el.children].find(c => c.style && c.style.flex && String(c.style.flex).startsWith('1'));
        const vai = document.querySelector('[data-cpm="vai2461"]'); if (vai) { const r = vai.getBoundingClientRect(); const f = Math.round(r.bottom - H - (vai.getAnimations().some(a => a.playState === 'running') ? 16 : 0)); if (f > G.vai) { G.vai = f; G.chi = 'Torna/Verso fuori di ' + f + ' px'; } }
        if (testa && corpo && getComputedStyle(corpo).overflowY === 'visible') { const cr = corpo.getBoundingClientRect(); let mn = 1e9, mx = -1e9; for (const c of corpo.children) { if (getComputedStyle(c).position === 'absolute') continue; const r = c.getBoundingClientRect(); if (r.height > 0) { mn = Math.min(mn, r.top); mx = Math.max(mx, r.bottom); } }
          const s = Math.round(Math.max(cr.top - mn, mx - cr.bottom)); if (s > 16 && s > G.sovra) { G.sovra = s; G.chi = 'il corpo esce dal suo spazio di ' + s + ' px'; } }
        { let mx = -1e9; for (const c of el.children) { if (c.tagName === 'STYLE' || getComputedStyle(c).position === 'absolute') continue; const r = c.getBoundingClientRect(); if (r.height > 0) mx = Math.max(mx, r.bottom); }
          const f = Math.round(mx - H - (anim ? 16 : 0)); if (f > G.vai) { G.vai = f; G.chi = 'la scena esce dallo schermo di ' + f + ' px'; } }
        if (testa && testa.scrollHeight > testa.clientHeight + 2) { const s = testa.scrollHeight - testa.clientHeight; if (s > G.sovra) { G.sovra = s; G.chi = 'titolo schiacciato di ' + s + ' px'; } }
        if (anim) return;
        const sc = window.__CPM_SCENA2461; if (sc && sc.beat === 'fine' && testa && corpo) { const m = /FINE DELL?A? (.+?)( ·|$)/i.exec((testa.innerText || '').replace(/\s+/g, ' ')); if (m && (corpo.innerText || '').toUpperCase().includes(m[1].toUpperCase())) { G.ripete = (G.ripete || 0) + 1; G.chi = '«' + m[1] + '» ripetuto sotto il titolo'; } }
        el.querySelectorAll('span,div').forEach(x => { const st = getComputedStyle(x); if (st.textOverflow === 'ellipsis' && x.scrollWidth > x.clientWidth + 1 && x.children.length === 0) { G.taglio++; G.chi = 'tagliato «' + x.innerText.slice(0, 20) + '»'; } });
      }, 120); });
  const O = { k: C.k, nome: C.nome };
  try {
    await A.page.evaluate(({ p, club }) => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const C0 = window.__CPM_CAREER, s = C0.snapshot();
      let extra = {}; if (club) { const w = s.week || 1, o = (s.calendar || []).find(m => m.week === w && !m.type) || { week: w };
        const md = club === 'cup' ? { ...o, matchday: 997, played: false, result: null, type: 'cup', cupRound: 4, cupRoundName: 'Finale' } : { ...o, matchday: 998, played: false, result: null, type: 'euro', euroPhase: 'final', competition: 'UCL' };
        extra = { calendar: [...(s.calendar || []).filter(m => !(m.week === w && m.type === md.type)), md] }; }
      C0.patch({ weekLived: true, ...p, ...extra }); }, { p: C.patch, club: C.club || null }); await sleep(600);
    await A.page.evaluate(() => { const V = window.__V2464 = { vista: null, chiusa: null, beats: [], larga: 0, vw: innerWidth, testo: '' };
      setInterval(() => { const el = document.querySelector('[data-cpm="festa2461"]'); const t = performance.now();
        if (el) { if (V.vista == null) V.vista = t; const s = window.__CPM_SCENA2461; if (s && s.tipo === 'chiusura' && V.beats[V.beats.length - 1] !== s.beat) V.beats.push(s.beat);
          if (V.testo.length < 4000) V.testo += ' ' + el.innerText;
          if (!(window.__G2524M && document.getAnimations().some(a => a.playState === 'running' && /^cpm2461(Zoom|In)/.test(a.animationName || '')))) el.querySelectorAll('*').forEach(x => { if (x.tagName === 'SPAN' && x.style.position === 'absolute') return; if (x.closest('[clip-path]')) return; if (x.closest('[style*="overflow: hidden"]') && x.style.position === 'absolute') return; const r = x.getBoundingClientRect(); if (r.width > 0 && r.right > V.larga) { V.larga = Math.round(r.right); V.chi = (x.tagName + ' ' + (x.innerText || '').slice(0, 30)); } }); }
        if (!el && V.vista != null && V.chiusa == null) { V.chiusa = t; V.ref = window.__CPM_SCENA2461; } }, 60); });
    O.fine = await A.page.evaluate(r => window.__CPM_CAREER.fine2464(r), C.r);
    await sleep(800);
    const fatte = new Set();
    for (let i = 0; i < 260; i++) {
      const v = await A.page.evaluate(() => ({ V: window.__V2464, s: window.__CPM_SCENA2461 || null, vai: !!document.querySelector('[data-cpm="vai2461"]') })).catch(() => null);
      if (!v) { await sleep(100); continue; }
      if (C.nessuna && i > 25) break;
      if (v.V.chiusa != null) break;
      if (v.V.vista != null && v.s) {
        if (FOTO && !fatte.has(v.s.beat)) { fatte.add(v.s.beat); await sleep(1300); try { await A.page.screenshot({ path: `${FOTO}/2464-${C.foto}-${v.s.beat}.jpg`, quality: 80 }); } catch (e) {} }
        if (v.vai) { await sleep(500); await A.page.click('[data-cpm="vai2461"]').catch(() => {}); }
        else if (i % 12 === 11) await A.page.click('[data-cpm="festa2461"]', { position: { x: 192, y: 300 } }).catch(() => {});
      }
      await sleep(120);
    }
    await sleep(1200);
    O.R = await A.page.evaluate(() => ({ V: window.__V2464, ferma: window.__CPM_SCENA2461 === window.__V2464.ref, screen: window.__CPM_CAREER.screen(), ult: window.__CPM_ULT2464 || null }));
  } catch (e) { O.err = String(e.message).slice(0, 160); }
  if (process.env.CPM_GRANDE) O.G = await A.page.evaluate(() => window.__G2524 || null).catch(() => null);
  O.errs = A.errs ? A.errs.slice(0, 3) : [];
  await A.b.close().catch(() => {}); A.srv.close();
  return O;
}
const _g2524 = (O) => { const G = O.G; const ok = !!G && G.visti > 3 && G.vai <= 0 && G.sovra <= 1 && G.taglio === 0 && !G.ripete; if (process.env.CPM_GRANDE) console.log(`    testo 200% a 360 px: G2524 ${ok ? 'ok' : 'NO'} · fotogrammi fermi ${G ? G.visti : 0} · fuori schermo ${G ? G.vai : '?'} px · titolo schiacciato o corpo fuori ${G ? G.sovra : '?'} px · tagli ${G ? G.taglio : '?'} · ripetuto ${G ? (G.ripete || 0) : '?'}${G && G.chi ? ' · ' + G.chi : ''}`); return ok; };
const giudica = (C, O) => { if (process.env.CPM_GRANDE && !_g2524(O)) return false; const R = O.R || {}, V = R.V || {}; if (O.fine !== true || O.err || (O.errs || []).length) return false;
  if (C.nessuna) return V.vista == null && R.ult && R.ult.scena === false;
  return V.vista != null && V.chiusa != null && JSON.stringify(V.beats) === JSON.stringify(C.beats || BEATS) && C.titolo.test(V.testo) && V.larga <= V.vw && R.screen === 'dashboard' && R.ferma === true; };
const riga = (n, O) => { const R = O.R || {}, V = R.V || {}; return `  ${n} · ${O.nome}: scena ${V.vista != null ? 'SI' : 'no'} · momenti ${JSON.stringify(V.beats || [])} · larga ${V.larga}/${V.vw} px${V.larga > V.vw ? ' (' + V.chi + ')' : ''} · aperta ${V.vista != null && V.chiusa != null ? Math.round(V.chiusa - V.vista) + ' ms' : '—'} · dopo ${R.screen || '?'} · orologio fermo ${R.ferma} · fine ${JSON.stringify(R.ult)} · errori ${JSON.stringify([O.errs, O.err || null, O.fine === true ? null : O.fine])}`; };
let verde = null, rosso = null;
if (PARTE !== 'rosso') { verde = true; for (const C of CASI) { const O = await caso(C, {}); const ok = giudica(C, O); console.log(riga('verde ' + C.k, O) + ` → ${ok ? 'ok' : 'NO'}`); verde = verde && ok; } }
if (PARTE !== 'verde') { rosso = true; for (const C of CASI.filter(c => c.k === 'G' || c.k === 'Y')) { const O = await caso(C, { [C.rossoG || '__CPM_NO_G2464']: true }); const R = O.R || {}; const cade = O.fine === true && !!R.V && R.V.vista == null && !O.err;
  console.log(riga('rosso ' + C.k, O) + ` → ${cade ? 'scena assente (cade)' : 'NON cade'}`); rosso = rosso && cade; } }
if (verde !== null) console.log(`VERDE: ${verde ? 'PASSA (chiusura del torneo: trionfo, finale persa, eliminazione; cammino, numeri, tifosi; torna al club; orologio fermo)' : 'NON PASSA'}`);
if (rosso !== null) console.log(`ROSSO: ${rosso ? 'CADE come deve (__CPM_NO_G2464: solo l\'avviso di prima)' : 'NON CADE come deve — il guardiano e\' cieco'}`);
process.exit((verde === null || verde) && (rosso === null || rosso) ? 0 : 1);
