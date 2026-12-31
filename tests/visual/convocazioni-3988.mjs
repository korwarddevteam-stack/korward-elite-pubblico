#!/usr/bin/env node
/* [giri 3988-3990 · PO-4215/4216/4217] GUARDIANO convocazioni-3988 — `npm run convocazioni-3988`.
   Antonio 31/12: «Anche le convocazioni all'europeo devono essere spettacolari, non solo ai mondiali, mentre per le altre competizioni tipo la Coppa delle Nazioni meno
   spettacolari ma sempre carine. Non deve partire una competizione senza la diramazione delle convocazioni e soprattutto quali compagni o ex compagni di squadra incontrerò nella competizione.»
   Dalla carriera vera a 384x758 (E anche a 360x640), con un compagno di oggi e degli ex nelle Nazionali avversarie presi dalle rose vere:
   E  Europeo · M Mondiale: sigla propria del torneo, lista col suo nome, girone, quadro «chi ritrovi» con le persone giuste sotto la Nazionale giusta;
   V  Europeo senza nessun conoscente: niente quadro, una frase sul girone;
   C  Coppa delle Nazioni giocata · S la stessa SIMULATA: versione breve (6-16 s), avversarie in ordine con chi ritrovi, poi la gara o la simulazione, e la seconda volta niente scena;
   I  Coppa delle Nazioni da infortunato · J Europeo da infortunato: lista senza di lui, col motivo; L lontano dalla soglia, in estate: lista per la Coppa delle Nazioni senza di lui;
   Q  prima gara di qualificazione · O ottavi di finale contro un ex compagno: solo il quadro;
   in tutte: niente esce dal quadro, «Salta» toccabile, volti presenti, nessun errore di pagina.
   ROSSO window.__CPM_NO_G3988 su E, C e S: com'era (nessuna sigla, nessun incontro, solo l'avviso o niente).
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node convocazioni-3988.mjs   (CPM_PARTE=verde|rosso · CPM_SOLO=E,C · CPM_FOTO=<cartella>) */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto', SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null, FOTO = process.env.CPM_FOTO || '';
const em = (type, o = {}) => ({ active: true, done: false, type, season: 6, phase: 'group', host: 'Germania', qualOpponents: ['Belgio', 'Olanda'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true, groupOpponents: ['Belgio', 'Francia', 'Spagna'], groupMatchIdx: 0, groupPts: 0, groupMatches: [], koResults: [], ...o });
const cdn = { active: true, done: false, season: 6, opponents: ['Francia', 'Portogallo', 'Inghilterra'], matchIdx: 0, pts: 0, matches: [] };
const male = { injured: true, injuryWeeks: 4, injury: { type: 'Distorsione', severity: 'media', weeksRemaining: 4 } };
const base = o => ({ season: 6, week: 39, weekLived: true, nation: 'Italia', nationalCaps: 12, ovr: 84, euroMondiale: null, nationsCupQueue: null, injured: false, injuryWeeks: 0, injury: null, convocazioni848: { prima: true, tornei: [] }, ...o });
const CASI = [
  { k: 'E', nome: 'Europeo', patch: base({ euroMondiale: em('Europeo') }), via: 'apriNaz55', beats: 'annuncio,lista,maglia,girone,incroci', sigla: 'Europeo', chi: 1 },
  { k: 'M', nome: 'Mondiale', patch: base({ euroMondiale: em('Mondiale') }), via: 'apriNaz55', beats: 'annuncio,lista,maglia,girone,incroci', sigla: 'Mondiale', chi: 1 },
  { k: 'V', nome: 'Europeo, nessuno che conosca', solo: 1, patch: base({ euroMondiale: em('Europeo') }), via: 'apriNaz55', beats: 'annuncio,lista,maglia,girone', sigla: 'Europeo', testo: /nessun tuo compagno/ },
  { k: 'C', nome: 'Coppa delle Nazioni', patch: base({ nationsCupQueue: cdn }), via: 'apriNC243', beats: 'apertura,reparto,incroci', breve: 1, chi: 1, chiave: 'Coppa delle Nazioni|6' },
  { k: 'S', nome: 'Coppa delle Nazioni simulata', patch: base({ nationsCupQueue: cdn }), via: 'simNC3988', beats: 'apertura,reparto,incroci', breve: 1, chi: 1, chiave: 'Coppa delle Nazioni|6', sim: 1 },
  { k: 'I', nome: 'Coppa delle Nazioni da infortunato', patch: base({ nationsCupQueue: cdn, ...male }), via: 'simNC3988', beats: 'apertura,reparto', breve: 1, fuori: /Sei infortunato/, sim: 1 },
  { k: 'J', nome: 'Europeo da infortunato', patch: base({ euroMondiale: em('Europeo'), ...male }), via: 'simulaEM', beats: 'apertura,reparto', breve: 1, fuori: /Sei infortunato/, chiave: 'Europeo|6|senza' },
  { k: 'L', nome: 'lontano, estate di Coppa delle Nazioni', patch: base({ season: 1, ovr: 58, nationalCaps: 0, convocazioni848: { prima: false, tornei: [] } }), via: null, beats: 'apertura,reparto', breve: 1, fuori: /valore di almeno 78: tu sei a 58/, chiave: 'Coppa delle Nazioni|1|fuori' },
  { k: 'Q', nome: 'prima gara di qualificazione', patch: base({ euroMondiale: em('Europeo', { phase: 'qualificazioni', qualOpponents: ['Belgio', 'Olanda'], qualMatchIdx: 0, qualDone: false }) }), via: 'apriNaz55', beats: 'apertura,reparto,incroci', breve: 1, chiave: 'Qualificazioni Europeo|6' },
  { k: 'O', nome: 'ottavi contro un ex', patch: base({ euroMondiale: em('Europeo', { phase: 'knockout', koPhase: 'quarti', koOpponent: 'Francia', groupMatchIdx: 3 }) }), via: 'apriNaz55', beats: 'incroci', breve: 1, chi: 1, chiave: 'Europeo|6|quarti' },
].filter(c => !SOLO || SOLO.includes(c.k));
async function giro(C, init = {}, vp = { width: 384, height: 758 }) {
  const A = await apriCarriera166({ init: { __CPM_SCENE3988: 1, __CPM_G2794: 1, ...init }, nome: 'Marco Collaudini', reseed: 3988, vp }), P = A.page, O = { k: C.k, nome: C.nome };
  try {
    /* il club di oggi e quelli di ieri si scelgono dalle rose vere: chi hanno Francia, Spagna e Portogallo quest'anno */
    O.att = await P.evaluate(({ patch, vuoto }) => { const snap = window.__CPM_CAREER.snapshot(), s = patch.season, naz = {}; for (const n of ['Francia', 'Spagna', 'Belgio', 'Inghilterra', 'Portogallo']) naz[n] = (generateTeamRoster(NAT_CLUB_DATA[n], s, true) || []).filter(x => x.clubId);
      const cl = id => CLUBS.find(c => c.id === id && !c.isU18), conta = {}; for (const n of ['Francia', 'Belgio']) for (const x of naz[n]) conta[x.clubId] = (conta[x.clubId] || 0) + 1;
      const pieni = new Set(Object.values(naz).flat().map(x => x.clubId)), lib = CLUBS.filter(c => !c.isU18 && !pieni.has(c.id));
      let oggi, ieri; if (vuoto) { oggi = lib[0]; ieri = lib[1]; } else { oggi = cl(naz.Francia[3].clubId); const q = [...naz.Spagna, ...naz.Francia, ...naz.Portogallo].find(x => x.clubId !== oggi.id && (generateTeamRoster(cl(x.clubId), s - 1, true) || []).some(y => y.name === x.name)); ieri = cl(q.clubId); }
      window.__CPM_CAREER.patch({ ...patch, position: 'Attaccante', proStatus: 'pro', club: { ...oggi, prestige: oggi.p, name: oggi.n }, history: vuoto || s < 2 ? [] : [{ season: s - 2, clubId: ieri.id, club: ieri.n, goals: 9, assists: 3, matches: 28, ovr: 76 }, { season: s - 1, clubId: ieri.id, club: ieri.n, goals: 9, assists: 3, matches: 28, ovr: 78 }] });
      return { oggi: oggi.n, ieri: ieri.n }; }, { patch: C.patch, vuoto: !!C.solo });
    await sleep(900);
    await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {}
      const V = window.__V3988 = { t0: null, t1: null, beats: [], fuori: [], nomi: {}, testi: '', persone: {}, mute: 0, salta: true, sigla: null };
      setInterval(() => { const f = document.querySelector('[data-cpm="festa2461"]'), t = performance.now(); if (!f) { if (V.t0 && !V.t1) V.t1 = t; return; } if (!V.t0) V.t0 = t; V.t1 = null;
        const k = (window.__CPM_SCENA2461 || {}).beat; if (k && V.beats[V.beats.length - 1] !== k) V.beats.push(k);
        const x = f.innerText.replace(/\s+/g, ' '); if (V.testi.length < 60000) V.testi += V.testi.endsWith(x) ? '' : ' | ' + x; const s = f.querySelector('[data-cpm="sigla3988"]'); if (s) V.sigla = s.dataset.torneo;
        const q0 = f.querySelector('[data-cpm="incroci3989"],[data-cpm="reparto3988"]'); if (q0) { const R = q0.getBoundingClientRect(), z = [...q0.children].filter(c => c.getAttribute('aria-hidden') == null).map(c => c.getBoundingClientRect()), a = Math.min(...z.map(r => r.top)), b = Math.max(...z.map(r => r.bottom)); if ((a < R.top - 2 || b > R.bottom + 2) && !V.fuori.some(x => x.startsWith('stretto ' + k))) V.fuori.push('stretto ' + k + ' ' + Math.round(R.top - a) + '/' + Math.round(b - R.bottom)); }
        f.querySelectorAll('[data-cpm="persona3989"]').forEach(q => { V.persone[q.dataset.nome] = q.dataset.naz; }); V.anche = [...f.querySelectorAll('[data-nomi]')].map(q => q.textContent).join() || V.anche;
        const W = innerWidth, H = innerHeight, b = f.querySelector('[data-cpm="salta2461"]') || [...f.querySelectorAll('button')].find(z => /salta/i.test(z.innerText)); 
        f.querySelectorAll('[data-cpm="avversarie3989"] *,[data-cpm="reparto3988"] *,[data-cpm="dopo3989"] *,[data-cpm="nessuno3989"]').forEach(q => { if (q.getAttribute('aria-hidden') != null) return; for (let n = q; n && n !== f; n = n.parentElement) if (n.getAnimations && n.getAnimations().some(a => a.playState === 'running')) return; const r = q.getBoundingClientRect(); if (!r.width) return; const lg = q.closest('[data-cpm="leggi"]'); if (lg && lg.scrollHeight > lg.clientHeight + 4) return;/* il quadro che scorre lo giudica leggi-4025 */
          const bb = b && b.getBoundingClientRect(); if (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1 || (bb && q.children.length === 0 && r.bottom > bb.top + 1 && r.top < bb.bottom - 1 && r.right > bb.left && r.left < bb.right)) { const z = k + ':' + (q.innerText || q.tagName).slice(0, 30) + ' ' + [r.left, r.top, r.right, r.bottom].map(Math.round); if (V.fuori.length < 6 && !V.fuori.includes(z)) V.fuori.push(z); } });
      }, 60); });
    if (C.via) O.via = await P.evaluate(v => { const c = window.__CPM_CAREER; return v === 'simulaEM' ? c.simEM3988() : c[v](); }, C.via); else await P.evaluate(() => window.__CPM_CAREER.goTab('dashboard'));
    const t0 = Date.now(), visti = {}; while (Date.now() - t0 < (init.__CPM_NO_G3988 ? 26000 : 60000)) { const v = await P.evaluate(() => ({ a: window.__V3988.t0, z: window.__V3988.t1, k: window.__V3988.beats.slice(-1)[0] }));
      if (FOTO && v.a && !v.z && v.k && !visti[v.k]) { visti[v.k] = 1; await sleep(v.k === 'incroci' ? 2300 : 1900); await P.screenshot({ path: `${FOTO}/${C.k}${vp.height < 700 ? 'p' : ''}-${Object.keys(visti).length}-${v.k}.jpg`, type: 'jpeg', quality: 80 }); }
      const ch = await P.$('[data-cpm="vai2461"]'); if (v.k === C.beats.split(',').pop() && ch && await ch.isVisible()) { await sleep(4500);/* la scena aspetta il tocco: qui si tocca oltre il minimo di 4 s, cosi' un quadro solo che si chiude da se' prima resta rosso */ if (await P.evaluate(() => { const b = document.querySelector('[data-cpm="vai2461"]'); return !!b && !/salta/i.test(b.innerText); })) await ch.click().catch(() => {}); }
      if (v.z) break; if (init.__CPM_NO_G3988 && !v.a && Date.now() - t0 > 6000) break; await sleep(120); }
    await sleep(900);
    Object.assign(O, await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); /* [Antonio 31/12] «non sono mai un centrocampista ma un attaccante!»: il reparto in cui sta l'eroe, con ogni scritta possibile del ruolo */
      const posti = p.euroMondiale ? ['Attaccante', 'ATT', '', 'Centravanti', 'Trequartista'].map(q => { const S = ((convocazione848({ ...p, position: q, injured: false, injury: null, convocazioni848: { prima: true, tornei: [] } }, { tipo: 'euroMondiale', opp: 'Belgio' }) || {}).dati || {}).scena2461; return S && S.gruppi ? S.gruppi.filter(g => g.l.some(x => x.eroe)).map(g => g.t).join('+') : null; }) : [];
      const SL = p.euroMondiale ? ((convocazione848({ ...p, injured: false, injury: null, convocazioni848: { prima: true, tornei: [] } }, { tipo: 'euroMondiale', opp: 'Belgio' }) || {}).dati || {}).scena2461 : null, nomi = SL ? SL.gruppi.flatMap(g => g.l.map(x => x.n)) : [], mancano = SL ? (SL.compagni || []).map(x => x.n || x.name).filter(n => !nomi.includes(n)) : [];
      return { mancano, quanti: SL ? (SL.compagni || []).length : 0, posti, V: window.__V3988, chiavi: (p.convocazioni848 || {}).tornei || [], idx: (p.nationsCupQueue || {}).matchIdx || 0, attese: incroci3989(p, (p.euroMondiale ? (p.euroMondiale.phase === 'knockout' ? [p.euroMondiale.koOpponent] : p.euroMondiale.phase === 'group' ? p.euroMondiale.groupOpponents : p.euroMondiale.qualOpponents) : (p.nationsCupQueue || {}).opponents) || []).map(x => [x.n, x.persone.map(y => y.n + '/' + y.tipo)]) }; }));
  } catch (e) { O.err = String(e.message || e).slice(0, 300); }
  O.errs = (A.errs || []).slice(0, 3); await A.b.close().catch(() => {}); A.srv.close(); return O; }
const motivi = (C, O) => { const m = [], V = O.V || {}, no = (c, t) => { if (!c) m.push(t); }; no(!O.err, 'errore: ' + O.err); no(!O.errs.length, 'errori di pagina: ' + O.errs.join(' · ')); if (O.err) return m;
  no(V.t0, 'nessuna scena'); if (!V.t0) return m; const beats = V.beats.filter(b => b !== 'ritrovo').join(), dur = Math.round((V.t1 - V.t0) / 100) / 10;
  no(beats === C.beats, 'quadri ' + beats); no(!V.fuori.length, 'esce dal quadro: ' + V.fuori.join(' · ')); if (C.breve) no(dur >= 4 && dur <= 30, 'durata ' + dur + ' s'); if (C.sigla) no(V.sigla === C.sigla, 'sigla ' + V.sigla);
  if (C.fuori) { no(C.fuori.test(V.testi), 'motivo non mostrato'); no(!/Collaudini/i.test(V.testi), 'il suo nome compare nella lista'); } else if (!C.beats.startsWith('incroci')) no(/Collaudini/i.test(V.testi), 'il suo nome non compare');
  if (C.sigla) no(O.posti.length === 5 && O.posti.every(x => x === 'Attaccanti'), 'eroe fuori dagli attaccanti: ' + O.posti.join());
  no(!O.mancano.length, 'con te in Nazionale ma non in lista: ' + O.mancano.join());
  if (C.testo) no(C.testo.test(V.testi), 'frase mancante'); if (C.chiave) no(O.chiavi.includes(C.chiave), 'chiave non segnata: ' + O.chiavi.join()); if (C.sim) no(O.idx === 1, 'gara non simulata: ' + O.idx);
  if (C.chi) { const att = O.attese.flatMap(([n, L]) => L.map(x => [x.split('/')[0], n])); no(att.length > 0, 'nessun conoscente nel caso di prova'); no(att.some(([x]) => V.persone[x]), 'nessuna persona mostrata'); for (const [x] of att) no(V.persone[x] || (V.anche || '').includes(x.split(' ').slice(1).join(' ')), x + ' non compare'); for (const [x, n] of Object.entries(V.persone)) no(att.some(([a, b]) => a === x && b === n), x + ' sotto ' + n + ': non torna'); }
  return m; };
const riga = O => { const V = O.V || {}; return `${O.k} · ${O.nome}: ${V.t0 ? ((V.t1 - V.t0) / 1000).toFixed(1) + ' s' : 'nessuna scena'} · ${(V.beats || []).join()} · ${Object.entries(V.persone || {}).map(x => x.join(' ')).join(', ') || 'nessuno'}`; };
let v = true, r = true;
if (PARTE !== 'rosso') { for (const C of CASI) { const O = await giro(C), m = motivi(C, O); console.log(`  verde ${riga(O)} → ${m.length ? 'NO: ' + m.join(' · ') : 'ok'}`); v = v && !m.length; }
  for (const C of CASI.filter(c => c.k === 'E' || c.k === 'C')) { const O = await giro(C, {}, { width: 360, height: 640 }), m = motivi(C, O); console.log(`  verde 360x640 ${riga(O)} → ${m.length ? 'NO: ' + m.join(' · ') : 'ok'}`); v = v && !m.length; } }
if (PARTE !== 'verde') for (const C of CASI.filter(c => 'ECS'.includes(c.k))) { const O = await giro(C, { __CPM_NO_G3988: true }), V = O.V || {}, cade = !O.err && !V.sigla && !Object.keys(V.persone || {}).length && (C.k === 'E' ? !!V.t0 : !V.t0); console.log(`  rosso ${riga(O)} → ${cade ? "cade come deve (com'era)" : 'NON cade ' + (O.err || '')}`); r = r && cade; }
if (PARTE !== 'verde') { const O = await giro(CASI[0], { __CPM_NO_GRUOLO3990: true }), cade = !O.err && (O.posti || [])[1] === 'Centrocampisti'; console.log(`  rosso ruolo · ${(O.posti || []).join()} → ${cade ? "cade come deve (com'era)" : 'NON cade ' + (O.err || '')}`); r = r && cade; }
if (PARTE !== 'rosso') console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); if (PARTE !== 'verde') console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`);
process.exit((PARTE === 'rosso' || v) && (PARTE === 'verde' || r) ? 0 : 1);
