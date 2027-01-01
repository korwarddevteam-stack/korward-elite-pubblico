#!/usr/bin/env node
/* [giro 4027 · PO-4254, Antonio 31/12 «anche nelle altre partita, sarebbe carino sapere chi sono gli ex compagni o mister che affronta l'eroe»]
   GUARDIANO «chi ritrovi» in una partita di club. Carriera vera, Home vera e prepartita vera:
     A ex club: mister rimasto li', compagno ceduto a loro, compagni di allora ancora in rosa · M mister cambiato che oggi allena un altro club ·
     V salvataggio vecchio senza storico dei mister: solo i compagni · N nessuno in comune · P di quel club hai fatto solo la Primavera.
     1 la riga c'e' solo se c'e' qualcuno, coi nomi e i legami veri;  2 in Home una volta sola, e nella prepartita una volta sola;  3 tutti i tasti interi, niente
     scorrimento, a 384x758, 360x640 e 360x640 col testo +30 %;  4 il mister della riga e' quello che le formazioni mettono sulla loro panchina;  5 nessuna finestra in piu'.
   Rosso __CPM_NO_G4027: nel caso A niente riga. Uso: node ritrovi-4027.mjs (CPM_PARTE=verde|rosso · CPM_SOLO=A,M · CPM_FOTO=<cartella>) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, apriPrompt166, sleep } from './lib/partita-166.mjs';
const FOTO = process.env.CPM_FOTO || '', SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null, PARTE = process.env.CPM_PARTE || 'tutto';
const MIS = { a: [384, 758, 0], b: [360, 640, 0], c: [360, 640, 30], d: [1280, 800, 0] };
const CASI = [['A', 'a'], ['A', 'b'], ['A', 'c'], ['A', 'd'], ['M', 'a'], ['V', 'c'], ['N', 'a'], ['P', 'a']].filter(c => !SOLO || SOLO.includes(c[0]) || SOLO.includes(c.join('')));
/* scrive la storia nel salvataggio aperto e torna chi ci si aspetta */
const semina = k => { const C = window.__CPM_CAREER, s = C.snapshot(), md = C.thisWeekMd(), sn = 6;
  const opp = CLUBS.find(c => !c.isU18 && c.id === md.oppId), altro = CLUBS.find(c => !c.isU18 && c.lg === opp.lg && c.id !== opp.id && c.id !== s.club.id);
  const h = (season, c, o = {}) => ({ season, club: c.n, clubId: c.id, goals: 9, assists: 4, matches: 30, ovr: 70, league: c.lg, ...o }), m = (season, name, c, o = {}) => ({ name, style: 'Pressing', season, club: c.n, goals: 9, assists: 4, matches: 30, coachChanged: false, ...o });
  const p = { season: sn, history: [], coachHistory: [], exCompagni437: [], position: 'Attaccante', weekLived: true, coach: { name: 'Mister Oggi', style: 'Bilanciato', trustMod: 0 } }; let nome = null;
  if (k === 'A') { p.history = [h(3, opp), h(4, opp), h(5, opp)]; nome = 'Mister Ferrante'; p.coachHistory = [m(3, 'Mister Prima', opp, { coachChanged: true }), m(4, nome, opp), m(5, nome, opp)]; p.exCompagni437 = [{ nome: 'Ivo Brandi', arch: 'mentore', eta: 30, te: 24, tipo: 'ceduto', s: 5, da: opp.n, clubId: altro.id, club: altro.n }, { nome: 'Luca Sartori', arch: 'capitano', eta: 30, te: 24, tipo: 'ceduto', s: 5, da: altro.n, clubId: opp.id, club: opp.n }]; }
  if (k === 'M') { p.history = [h(4, altro), h(5, s.club)]; /* un nome che il mondo ha portato proprio sulla panchina di oggi */ for (let i = 0; i < 4000 && !nome; i++) { const n = 'Mister Prova' + i, q = { ...s, ...p, coachHistory: [m(4, n, altro, { coachChanged: true })] }, r = misterDiClub4027(opp, sn, q); if (r) { nome = n; p.coachHistory = q.coachHistory; } } }
  if (k === 'V') { p.history = [h(3, opp), h(4, opp), h(5, opp), h(5, altro)]; p.coachHistory = [{ name: 'Mister Ignoto', style: 'Pressing', season: 5 }]; }
  if (k === 'N') { p.history = [h(5, altro)]; p.coachHistory = [m(5, 'Mister Altrove', altro)]; }
  if (k === 'P') { p.history = [h(1, opp, { club: opp.n + ' Primavera', league: 'Primavera 1' })]; p.coachHistory = [m(1, 'Mister Giovani', { n: opp.n + ' Primavera' })]; }
  C.patch(p); const q = { ...s, ...p }, L = typeof ritrovi4027 === 'function' ? ritrovi4027(q, opp) : [], rosa = generateTeamRoster(opp, sn, true).map(x => x.name), di = p.history.filter(x => x.clubId === opp.id && !/Primavera/.test(x.league)).map(x => generateTeamRoster(opp, x.season, true).map(y => y.name));
  return { opp: opp.n, altro: altro.n, nome, L: L.map(x => ({ ...x, leg: legame4027(x) })), veri: rosa.filter(n => di.some(r => r.includes(n))), panca: (coachDiClub23(opp, sn, q) || {}).name }; };
const legge = () => { const v4037 = document.querySelector('[data-v4037]'), riga = document.querySelectorAll('[data-cpm="ritrovi4027"]'), volto = document.querySelector('[data-cpm="loro4037"][data-rit]'), r = v4037 ? [...(volto ? [volto] : [])] : riga/* [giro 4037] il primo di «chi ritrovi» e' il volto grande, gli altri la riga «Ritrovi anche» */, pp = document.querySelector('[data-cpm="prepartita23"]'), sc = pp && (pp.closest('.cpm-scroll') || document.scrollingElement), t = x => (x.innerText || '').replace(/\s+/g, ' ').trim();
  const B = pp ? [...pp.querySelectorAll('button')].filter(b => b.getBoundingClientRect().width > 0) : [];
  const rr = riga[0]; return { n: r.length, t: (r[0] ? t(r[0]) : '') + (v4037 && rr ? ' ' + t(rr) : ''), corta: !!(v4037 ? rr && rr.dataset.corta : r[0] && r[0].dataset.corta), volti: (v4037 ? pp : r[0] || document.createElement('i')).querySelectorAll('img,svg,canvas').length, liv: window.__CPM_LIV1256, ecc: sc ? sc.scrollHeight - sc.clientHeight : 99, tasti: B.map(t), fuori: B.filter(b => { const q = b.getBoundingClientRect(); return q.top < -1 || q.bottom > innerHeight + 1 || q.right > innerWidth + 1; }).map(t), larga: document.documentElement.scrollWidth > innerWidth + 1, tutto: pp ? t(pp) : '' }; };
async function giro([k, mis], rosso) {
  const [w, h, tg] = MIS[mis], no = [], dice = (c, t) => { if (!c) no.push(t); }, O = { k: k + mis, no };
  const A = await apriCarriera166({ init: { __CPM_G2794: 1, ...(rosso ? { __CPM_NO_G4027: 1 } : {}), __TG4027: tg }, nome: 'Marco Collaudini', reseed: 4027, vp: { width: w, height: h }, mobile: w < 700, dsf: 2 }), P = A.page;
  try {
    if (tg) await P.evaluate(z => { localStorage.setItem('cpm-testo-grande', String(z)); applicaTesto234(z); window.dispatchEvent(new CustomEvent('cpm-testo234')); }, tg);
    const S = O.S = await P.evaluate(semina, k); await sleep(1500);
    for (let i = 0; i < 8; i++) { await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); const b = [...document.querySelectorAll('button')].find(x => /^Tienila per dopo/i.test(x.innerText.trim())); if (b) b.click(); }); await sleep(600); }
    const H = O.home = await P.evaluate(() => { const r = document.querySelectorAll('[data-cpm="ritrovi4027-home"]'), v = document.querySelector('[data-cpm="excompagno437"]'), s = document.querySelector('[data-cpm="simula-v2"]'), q = s && s.getBoundingClientRect(); return { n: r.length, t: r[0] ? r[0].innerText : '', vecchia: v ? v.innerText : '', simula: q ? Math.round(q.bottom) + '/' + innerHeight : null }; });
    if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${k}${mis}-home.png` });
    await apriPrompt166(P); await P.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /^Gioca la partita/.test((x.textContent || '').trim())); if (b) b.click(); });
    let su = 0; for (let i = 0; i < 60 && !su; i++) { await sleep(500); su = await P.evaluate(() => { if (document.querySelector('[data-cpm="prepartita23"]')) return 1; const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && /^(Continua|Avanti|Chiudi|OK)/i.test((x.textContent || '').trim())); if (b) b.click(); return 0; }); }
    dice(su, 'prepartita non raggiunta'); await sleep(3500); const R = O.pp = await P.evaluate(legge); if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${k}${mis}-pre.png` });
    if (rosso) { dice(!R.n && !H.n, 'la riga c\'e\' anche col rosso'); return O; }
    dice(R.ecc <= 1 && !R.fuori.length && !R.larga && R.tasti.length >= 4, `schermata: eccesso ${R.ecc}, fuori ${R.fuori.join()}, tasti ${R.tasti.length}`); dice(!H.vecchia, 'in Home resta anche la riga di prima');
    if ('NP'.includes(k)) { dice(!S.L.length && !R.n && !H.n, 'compare una riga senza nessuno: ' + JSON.stringify(S.L)); dice(!S.veri.length || k === 'P', 'caso mal scelto'); return O; }
    dice(H.n === 1 && /Ritrovi/.test(H.t), 'manca la riga in Home'); dice(R.n === 1 || (mis === 'c' && R.liv >= 13), 'righe nella prepartita: ' + R.n);
    const ex = S.L.filter(x => x.tipo === 'ex' && !x.arch).map(x => x.n); dice(ex.every(n => S.veri.includes(n)) && ex.length === S.veri.length, 'ex compagni diversi dalle rose di allora');
    if (k === 'V') { dice(!S.L.some(x => x.tipo === 'mister') && S.L.length > 0, 'mister inventato o nessun compagno'); return O; }
    dice(S.L[0].tipo === 'mister' && S.L[0].n === S.nome && S.panca === S.nome, `mister ${JSON.stringify(S.L[0])} · panchina ${S.panca}`); if (R.n) dice(R.t.includes(S.nome), 'il mister non si legge');
    if (k === 'A') { dice(S.L[1].n === 'Luca Sartori' && !S.L.some(x => x.n === 'Ivo Brandi'), 'compagni ceduti sbagliati'); if (R.n && !R.corta) dice(/lì per 2 stagioni/.test(R.t) && R.volti >= 2, 'legame o volti mancanti: ' + R.t); }
    if (k === 'M') dice(S.L[0].club === S.altro && (R.corta || R.t.includes(S.altro.replace(/^FC /, ''))), 'non dice dove ti allenava: ' + R.t);
  } catch (e) { no.push('errore: ' + String(e.message).slice(0, 300)); } finally { if (A.errs.length) no.push('errori di pagina ' + A.errs.join()); await A.b.close(); A.srv.close(); }
  return O; }
const dico = (O, b) => console.log(`  ${b} ${O.k} · Home «${(O.home || {}).t || ''}» Simula ${(O.home || {}).simula} · prepartita liv ${(O.pp || {}).liv} «${(O.pp || {}).t || ''}» ${O.no.length ? 'NO: ' + O.no.join(' | ') : 'ok'}`);
let v = true, r = true;
if (PARTE !== 'rosso') for (let i = 0; i < CASI.length; i += 3) for (const O of await Promise.all(CASI.slice(i, i + 3).map(c => giro(c, false)))) { dico(O, 'verde'); v = v && !O.no.length; }
if (PARTE !== 'verde') { const O = await giro(['A', 'a'], true); dico(O, 'rosso'); r = !O.no.length; }
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
