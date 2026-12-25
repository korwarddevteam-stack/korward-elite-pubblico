#!/usr/bin/env node
/* [giro 2461 · PO-2688] GUARDIANO convocati-2461 — `npm run convocati-2461`.
   Antonio 25/12: «Le convocazioni in nazionale in particolare per le fasi finali di un torneo devono essere molto coinvolgenti e
   scenografiche!». Gioca dalle porte vere (scheda Nazione per il Mondiale, finestra della settimana per la prima chiamata) a 384x758
   (il telefono di Antonio) e guarda lo schermo, non il sorgente.
   VERDE: A) Mondiale, prima gara della fase finale: la scena passa per annuncio → lista → maglia → girone, nella lista c'e' il TUO
      nome evidenziato e la lista si ferma su di lui, niente esce dai 384 px, alla fine si entra in campo;
      B) prima chiamata: telefono → lista del reparto col tuo nome → maglia, poi in campo;
      C) il tasto «Salta» chiude la scena entro 1,2 s e si entra in campo.
   ROSSO window.__CPM_NO_G2461 (la festa breve di prima): sui casi A e B la scena non compare. «Non giudicato» = rosso.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node convocati-2461.mjs   (CPM_PARTE=verde|rosso, CPM_FOTO=<cartella>, CPM_SOLO=D,E)
   [giro 2462] D vigilia della semifinale ed E della finale: notte prima → cammino coi risultati veri → CT → tifosi; F finale gia' vista: niente. Rosso D con __CPM_NO_G2462. */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
import { percorri707 } from './misura-707.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto'; const FOTO = process.env.CPM_FOTO || null;
const EM = { nationalCaps: 4, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: { active: true, done: false, type: 'Mondiale', season: 2, phase: 'group', host: 'Germania',
  qualOpponents: ['Belgio', 'Croazia'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true,
  groupOpponents: ['Belgio', 'Croazia', 'Scozia'], groupMatchIdx: 0, groupPts: 0, groupResults: [], groupMatches: [], koResults: [] } };
const KO = (fase, tornei) => ({ nationalCaps: 9, convocazioni848: { prima: true, tornei }, nationsCupQueue: null, euroMondiale: { ...EM.euroMondiale, phase: 'ko', groupMatchIdx: 3, groupPts: 7, groupDone: true, qualified: true,
  koPhase: fase, koOpponent: 'Francia', koResults: [{ phase: 'r16', opp: 'Svizzera', won: true, homeScore: 2, awayScore: 1 }, { phase: 'quarti', opp: 'Olanda', won: true, homeScore: 1, awayScore: 1, penalties: true }].concat(fase === 'final' ? [{ phase: 'semi', opp: 'Spagna', won: true, homeScore: 3, awayScore: 2 }] : []) } });
const CASI = [
  { k: 'A', nome: 'Mondiale · fase finale', porta: 'lobby', patch: EM, beats: ['annuncio', 'lista', 'maglia', 'girone'], foto: 'mondiale' },
  { k: 'B', nome: 'prima chiamata', porta: 'prompt', patch: { nationalCaps: 0, convocazioni848: null }, beats: ['telefono', 'lista', 'maglia'], foto: 'prima' },
  { k: 'C', nome: 'Mondiale · saltata', porta: 'lobby', patch: EM, salta: true },
  /* [giro 2462 · PO-2689] la vigilia di semifinale e finale */
  { k: 'D', nome: 'vigilia della semifinale', porta: 'lobby', patch: KO('semi', ['Mondiale|2']), beats: ['notte', 'cammino', 'ct', 'tifosi'], foto: 'semi', vig: true, rossoG: '__CPM_NO_G2462' },
  { k: 'E', nome: 'vigilia della finale', porta: 'lobby', patch: KO('final', ['Mondiale|2', 'Mondiale|2|semi']), beats: ['notte', 'cammino', 'ct', 'tifosi'], foto: 'finale', vig: true },
  /* [giro 2463 · PO-2690] la prima del girone e' stata simulata: la scena arriva alla prima gara giocata, col «La prossima» */
  { k: 'M', nome: 'Mondiale · prima del girone simulata', porta: 'lobby', patch: { ...EM, euroMondiale: { ...EM.euroMondiale, groupMatchIdx: 1, groupPts: 3, groupMatches: [{ opp: 'Belgio', won: true, homeScore: 1, awayScore: 0 }] } }, beats: ['annuncio', 'lista', 'maglia', 'girone'], rossoG: '__CPM_NO_G2463' },
  /* [giro 2513 · PO-2740] la vigilia della finale di coppa col club: Coppa Nazionale e Champions Cup; una volta sola */
  { k: 'V', nome: 'club · vigilia finale di Coppa', porta: 'coppa', md: { type: 'cup', cupRound: 4, cupRoundName: 'Finale' }, patch: { cup: { active: true, round: 4, eliminated: false, champion: false, results: [{ round: 1, name: 'Ottavi di Finale', opponent: 'FC Ponente', homeScore: 2, awayScore: 0, won: true }, { round: 2, name: 'Quarti di Finale', opponent: 'AC Collina', homeScore: 1, awayScore: 1, won: true, penalties: true }, { round: 3, name: 'Semifinale', opponent: 'Real Marina', homeScore: 3, awayScore: 1, won: true }] }, convocazioni848: { prima: true, tornei: [] } }, beats: ['notte', 'cammino', 'ct', 'tifosi'], vig: true, foto: 'coppa', rossoG: '__CPM_NO_G2513' },
  { k: 'W', nome: 'club · vigilia finale di Champions Cup', porta: 'coppa', md: { type: 'euro', euroPhase: 'final', competition: 'UCL', cupRoundName: 'Finale' }, patch: { euro: { active: true, competition: 'UCL', phase: 'final', groupResults: [{ won: true }, { won: true }, { drew: true }, { won: true }, { won: false }, { won: true }], koResults: [{ phase: 'r16', opp: 'Nord United', homeScore: 2, awayScore: 1, won: true }, { phase: 'quarti', opp: 'Sporting Valle', homeScore: 0, awayScore: 0, won: true, penalties: true }, { phase: 'sf', opp: 'Olympique Rive', homeScore: 2, awayScore: 0, won: true }] }, convocazioni848: { prima: true, tornei: [] } }, beats: ['notte', 'cammino', 'ct', 'tifosi'], vig: true, foto: 'champions' },
  { k: 'X', nome: 'club · finale di Coppa gia\' vista', porta: 'coppa', md: { type: 'cup', cupRound: 4, cupRoundName: 'Finale' }, patch: { cup: { active: true, round: 4, results: [] }, convocazioni848: { prima: true, tornei: ['club|1|cup', 'club|2|cup', 'club|3|cup'] } }, nessuna: true },
  { k: 'F', nome: 'finale gia\' vista', porta: 'lobby', patch: KO('final', ['Mondiale|2', 'Mondiale|2|final']), nessuna: true },
];
const SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null; if (SOLO) CASI.splice(0, CASI.length, ...CASI.filter(c => SOLO.includes(c.k)));
async function settimana(page, W, X) {
  await page.evaluate(({ w, x }) => { const C = window.__CPM_CAREER, p = C.snapshot(); const o = (p.calendar || []).find(m => m.week === w && !m.type);
    const md = x ? { ...o, matchday: 997, played: false, result: null, opponentName: 'Atletico Faro', opponentId: o.opponentId, ...x } : { ...o, matchday: 996, played: false, result: null, type: 'national', opponentName: 'Francia', opponentId: 'nat_francia' };
    C.patch({ week: w, weekLived: false, nationsCupQueue: null, euroMondiale: null, calendar: [...(p.calendar || []).filter(m => m.week !== w), md] }); }, { w: W, x: X || null });
  for (let i = 0; i < 25; i++) { const ok = await page.evaluate((w) => { const C = window.__CPM_CAREER; return !!C.thisWeekMd() && C.snapshot().week === w; }, W).catch(() => false); if (ok) break; await sleep(200); }
}
async function caso(C, init) {
  /* [giro 2524 · PO-2751] CPM_GRANDE=1: telefono stretto (360x758) col testo al 200%; CPM_NO2524=1 arma il rosso __CPM_NO_G2524 (lanciati da testo-2524.mjs) */
  const A = await apriCarriera166({ init: { ...init, ...(process.env.CPM_NO2524 ? { __CPM_NO_G2524: true } : {}), ...(process.env.CPM_NO2525 ? { __CPM_NO_G2525: true } : {}) }, nome: 'Marco Collaudini', reseed: 2461, ...(process.env.CPM_GRANDE ? { vp: { width: 360, height: 758 }, mobile: true, dsf: 1 } : { vp: { width: 384, height: 758 }, dsf: FOTO ? 2 : 1 }) });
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
    if (!A.W) throw new Error('nessuna settimana con giornata di lega');
    if (C.porta === 'prompt' || C.porta === 'coppa') { await settimana(A.page, A.W, C.md); await A.page.evaluate(p => window.__CPM_CAREER.patch(p), C.patch); await sleep(500); }
    else { await A.page.evaluate(({ w, p }) => window.__CPM_CAREER.patch({ week: w, weekLived: true, ...p }), { w: A.W, p: C.patch }); await sleep(600); }
    /* testimone: i momenti visti, il nome dell'eroe evidenziato, la larghezza, la chiusura (orologio della pagina) */
    await A.page.evaluate(() => { const V = window.__V2461 = { vista: null, chiusa: null, beats: [], eroe: false, sosta: false, larga: 0, vw: innerWidth, nome: '' };
      setInterval(() => { const el = document.querySelector('[data-cpm="festa2461"]'); const t = performance.now();
        if (el) { if (V.vista == null) V.vista = t; const s = window.__CPM_SCENA2461; if (s && V.beats[V.beats.length - 1] !== s.beat) V.beats.push(s.beat);
          const e = el.querySelector('[data-cpm="eroe2461"]'); if (e && getComputedStyle(e).opacity > 0.9) { V.eroe = true; V.nome = e.innerText; }
          if (/C'È IL TUO NOME/i.test(el.innerText)) V.sosta = true;
          const cm = el.innerText.match(/Il cammino fin qui/i) ? (el.innerText.match(/Girone|Ottavi|Quarti|Semifinale|Finale/gi) || []).length : 0; V.cammino = Math.max(V.cammino | 0, cm);
          if (!(window.__G2524M && document.getAnimations().some(a => a.playState === 'running' && /^cpm2461(Zoom|In)/.test(a.animationName || '')))) el.querySelectorAll('*').forEach(x => { if (x.tagName === 'SPAN' && x.style.position === 'absolute') return; if (x.closest('[clip-path]')) return; if (x.closest('[style*="overflow: hidden"]') && x.style.position === 'absolute') return; const r = x.getBoundingClientRect(); if (r.width > 0 && r.right > V.larga) { V.larga = Math.round(r.right); V.chi = (x.tagName + ' ' + (x.innerText || '').slice(0, 30)); } }); }
        if (!el && V.vista != null && V.chiusa == null) V.chiusa = t; }, 60); });
    if (C.porta === 'prompt') await A.page.evaluate(() => window.__CPM_CAREER.apriPartita('starter', 'national'));
    else if (C.porta === 'coppa') { await A.page.evaluate(t => window.__CPM_CAREER.apriPartita('starter', t), C.md.type);
      /* in Coppa il mister puo' far ruotare la rosa: il tasto diventa «Gioca · parti dalla panchina», che il percorso comune non preme */
      for (let i = 0; i < 6; i++) { await sleep(500); const b = await A.page.$$('button'); let fatto = false;
        for (const x of b) { const t = (await x.innerText().catch(() => '')).trim(); if (/^Gioca la partita/i.test(t) || /^GIOCA\s*·\s*PARTI/i.test(t)) { await x.click().catch(() => {}); fatto = true; break; } }
        if (!fatto) break; } }
    else await A.page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('nazionale'); });
    await sleep(500);
    let tocco = null; const fatte = new Set();
    const guarda = (async () => { for (let i = 0; i < 600; i++) { const v = await A.page.evaluate(() => ({ V: window.__V2461, s: window.__CPM_SCENA2461 || null, tuo: /C'È IL TUO NOME/i.test((document.querySelector('[data-cpm="festa2461"]') || {}).innerText || '') })).catch(() => null);
      if (v && v.V.vista != null && v.V.chiusa == null) {
        if (FOTO && C.foto && v.s) { const key = v.s.beat + (v.tuo && v.s.beat === 'lista' ? '-tuo' : ''); if (!fatte.has(key)) { fatte.add(key); await sleep(v.s.beat === 'lista' && !v.tuo ? 0 : 1100); try { await A.page.screenshot({ path: `${FOTO}/2461-${C.foto}-${key}.png` }); } catch (e) {} } }
        if (C.salta && tocco == null && v.V.beats.length) { await sleep(800); tocco = await A.page.evaluate(() => performance.now()); await A.page.click('[data-cpm="salta2461"]').catch(() => {}); } }
      if (v && v.V.chiusa != null) return; await sleep(70); } })();
    Object.assign(O, await percorri707(A.page, 'g2461', null));
    await Promise.race([guarda, sleep(1500)]);
    const r = await A.page.evaluate(() => ({ V: window.__V2461 }));
    O.V = r.V; O.tocco = tocco;
  } catch (e) { O.err = String(e.message).slice(0, 160); }
  if (process.env.CPM_GRANDE) O.G = await A.page.evaluate(() => window.__G2524 || null).catch(() => null);
  O.errs = A.errs ? A.errs.slice(0, 3) : [];
  await A.b.close().catch(() => {}); A.srv.close();
  return O;
}
const _g2524 = (O) => { const G = O.G; const ok = !!G && G.visti > 3 && G.vai <= 0 && G.sovra <= 1 && G.taglio === 0 && !G.ripete; if (process.env.CPM_GRANDE) console.log(`    testo 200% a 360 px: G2524 ${ok ? 'ok' : 'NO'} · fotogrammi fermi ${G ? G.visti : 0} · fuori schermo ${G ? G.vai : '?'} px · titolo schiacciato o corpo fuori ${G ? G.sovra : '?'} px · tagli ${G ? G.taglio : '?'} · ripetuto ${G ? (G.ripete || 0) : '?'}${G && G.chi ? ' · ' + G.chi : ''}`); return ok; };
const giudica = (C, O) => { if (process.env.CPM_GRANDE && !_g2524(O)) return false; const V = O.V || {}; const base = !!O.arrivo && !O.err && !(O.errs || []).length && V.vista != null && V.chiusa != null && V.larga <= V.vw;
  if (C.nessuna) return !!O.arrivo && !O.err && !(O.errs || []).length && V.vista == null;
  if (!base) return false;
  if (C.vig) return JSON.stringify(V.beats) === JSON.stringify(C.beats) && V.cammino >= 3;
  if (C.salta) return O.tocco != null && V.chiusa - O.tocco <= 1200;
  return JSON.stringify(V.beats) === JSON.stringify(C.beats) && V.eroe && V.sosta && /Collaudini/i.test(V.nome); };
const riga = (n, O) => { const V = O.V || {}; return `  ${n} · ${O.nome}: scena ${V.vista != null ? 'SI' : 'no'} · momenti ${JSON.stringify(V.beats || [])} · tuo nome ${V.eroe ? '«' + (V.nome || '').trim() + '»' : 'no'} · sosta ${V.sosta} · cammino ${V.cammino | 0} · larga ${V.larga}/${V.vw} px${V.larga > V.vw ? ' (' + V.chi + ')' : ''} · aperta ${V.vista != null && V.chiusa != null ? Math.round(V.chiusa - V.vista) + ' ms' : '—'}${O.tocco != null && V.chiusa != null ? ' · chiusa ' + Math.round(V.chiusa - O.tocco) + ' ms dopo Salta' : ''} · arrivo ${O.arrivo || 'NON GIUDICATO'} · errori ${JSON.stringify([O.errs, O.err || null])}`; };
let verde = null, rosso = null;
if (PARTE !== 'rosso') { verde = true; for (const C of CASI) { const O = await caso(C, {}); const ok = giudica(C, O); console.log(riga('verde ' + C.k, O) + ` → ${ok ? 'ok' : 'NO'}`); verde = verde && ok; } }
if (PARTE !== 'verde') { rosso = true; for (const C of CASI.filter(c => !c.salta && !c.nessuna && (c.k !== 'E' && c.k !== 'W'))) { const O = await caso(C, { [C.rossoG || '__CPM_NO_G2461']: true }); const cade = !!O.arrivo && !(O.V && O.V.vista != null);
  console.log(riga('rosso ' + C.k, O) + ` → ${cade ? 'scena assente (cade)' : 'NON cade'}`); rosso = rosso && cade; } }
if (verde !== null) console.log(`VERDE: ${verde ? 'PASSA (lista dei convocati in diretta col tuo nome, maglia, girone; saltabile; 384 px)' : 'NON PASSA'}`);
if (rosso !== null) console.log(`ROSSO: ${rosso ? 'CADE come deve (__CPM_NO_G2461: la festa breve di prima)' : 'NON CADE come deve — il guardiano e\' cieco'}`);
process.exit((verde === null || verde) && (rosso === null || rosso) ? 0 : 1);
