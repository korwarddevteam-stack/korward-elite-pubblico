#!/usr/bin/env node
/* [giro 3246 · PO-3473] GUARDIANO salotto-3246 — `npm run salotto-3246`.
   Antonio 27/12: «le convocazioni in nazionale delle fasi finali devono essere epiche», «tipo sono a casa con la famiglia davanti alla TV
   e il mister mi convoca». Dalle porte vere della carriera, col 3D acceso, a 384x758 e guardando lo schermo:
   S  «Simula» dalla scheda della Nazione alla prima gara del Mondiale: salotto intero (gli otto stacchi), poi lista intera coi compagni, maglia, girone;
      dopo la gara e' simulata davvero, la chiamata e' segnata e la scena non torna alla gara dopo; la musica della cerimonia tace in salotto;
   G  «Gioca», il tasto grande della Home, col papa' e la mamma (nessuna compagna): stesso salotto, poi si entra in campo;
   X  «Salta»: in 1,2 s la scena e' chiusa e la gara va avanti, senza lista;
   K  il 3D si rompe: resta la scena di prima, intera;
   A  gli abbracci (figlio, genitori): mani e braccia appoggiate e non dentro i corpi, mani intere e polsi nel verso naturale nei passaggi, il bimbo salta coi gomiti piegati;
   I  infortunato con «Simula» e Q qualificazioni con «Simula»: nessuna scena.
   ROSSO window.__CPM_NO_G3246: su S niente scena (si simula in silenzio, com'era), su G la scena 2461 da sola; su A le prese spinte dentro i corpi.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node salotto-3246.mjs   (CPM_PARTE=verde|rosso · CPM_SOLO=S,G · CPM_FOTO=<cartella>) */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
import { abbracci3246, motiviAbbracci } from './lib/abbracci-3246.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto', FOTO = process.env.CPM_FOTO || null, [VW, VH] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const STACCHI = ['salotto', 'visi', 'tv', 'teso', 'nome', 'sente', 'festa', 'abbraccio'];
const em = o => ({ active: true, done: false, type: 'Mondiale', season: 2, phase: 'group', host: 'Germania', qualOpponents: ['Belgio', 'Croazia'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true,
  groupOpponents: ['Belgio', 'Croazia', 'Scozia'], groupMatchIdx: 0, groupPts: 0, groupResults: [], groupMatches: [], koResults: [], ...(o || {}) });
const base = o => ({ nationalCaps: 4, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: em(), life: { name: 'Giulia', stage: 'sposato', since: { s: 1, w: 1 } }, ...(o || {}) });
const CASI = [
  { k: 'S', nome: 'Mondiale simulato', via: 'simula', patch: base(), intera: true, amici: true },
  { k: 'G', nome: 'Mondiale giocato, coi genitori', via: 'gioca', patch: base({ life: {} }), init: { __CPM_DISCO502: 1, __CPM_MS2356: 500 }, intera: true, pronti: true },
  { k: 'X', nome: 'saltata', via: 'simula', patch: base(), salta: true },
  { k: 'K', nome: '3D rotto', via: 'simula', patch: base(), init: { __CPM_ROMPI3246: 1 }, ripiego: true },
  { k: 'I', nome: 'infortunato', via: 'simula', patch: base({ injured: true, injury: { type: 'Distorsione', severity: 'media', weeksRemaining: 4 }, injuryWeeks: 4 }), nessuna: true },
  { k: 'Q', nome: 'qualificazioni', via: 'simula', patch: base({ euroMondiale: em({ phase: 'qualificazioni', qualMatchIdx: 0, qualPts: 0, qualDone: false, qualQualified: false }) }), nessuna: true },
];
const SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null;
async function premi(page, via) { await page.evaluate(v => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab(v === 'gioca' ? 'dashboard' : 'nazionale'); }, via); await sleep(1100);
  return page.evaluate(v => { const b = v === 'gioca' ? document.querySelector('[data-cpm="gioca2794"]') : [...document.querySelectorAll('button')].find(x => /simula/i.test(x.innerText || '')); if (!b || b.disabled) return (b ? 'spento' : 'assente') + ' su: ' + document.body.innerText.replace(/\s+/g, ' ').slice(0, 200); b.click(); return 'ok'; }, via); }
async function caso(C, init) {
  const A = await apriCarriera166({ init: { __CPM_SCENE2569: 1, __CPM_G2794: 1, __CPM_TETTO1050: 90000, ...(C.init || {}), ...init }, nome: 'Marco Collaudini', reseed: 3246, vp: { width: VW, height: VH }, glb: true });
  const O = { k: C.k, nome: C.nome };
  try {
    if (!A.W) throw new Error('nessuna settimana con giornata di lega');
    await A.page.evaluate(({ w, p }) => window.__CPM_CAREER.patch({ week: 39, weekLived: true, ...p }), { p: C.patch }); await sleep(900);
    await A.page.evaluate(() => { const V = window.__V3246 = { sal: null, salFine: null, lista: null, chiusa: null, beats: [], larga: 0, amici: '', eroe: false, mus: [], velo: null };
      setInterval(() => { const t = performance.now(), s = document.querySelector('[data-cpm="salotto3246"]'), f = document.querySelector('[data-cpm="festa2461"]');
        if (s && V.sal == null) V.sal = t; if (!s && V.sal != null && V.salFine == null) V.salFine = t;
        if (s) { const v = window.__CPM_VELO1029; if (V.velo == null && v && v.velate > 0 && v.rivelate >= v.velate) V.velo = t; }
        if (f) { if (V.lista == null) V.lista = t; const b = window.__CPM_SCENA2461; if (b && V.beats[V.beats.length - 1] !== b.beat) V.beats.push(b.beat);
          const a = f.querySelector('[data-cpm="amici3246"]'); if (a) V.amici = a.innerText; if (f.querySelector('[data-cpm="eroe2461"]')) V.eroe = true; }
        const r = s || f; if (r) { V.chiusa = null; r.querySelectorAll('[data-cpm="lista3246"] *,[data-cpm="nome3246"] div,[data-cpm="messaggi3246"] div,[data-cpm="amici3246"] *').forEach(x => { for (let n = x; n; n = n.parentElement) if (n.getAnimations && n.getAnimations().some(a => a.playState === 'running')) return;/* lo zoom del nome mentre entra non conta */ const q = x.getBoundingClientRect(); if (q.width && q.right > V.larga) V.larga = Math.round(q.right); }); }
        else if (V.sal != null || V.lista != null) { if (V.chiusa == null) V.chiusa = t; } }, 60); });
    /* i compagni di club in lista (la lista vera la da' il ramo dei compagni convocati): qui due nomi della rosa vera della Nazione */
    if (C.amici) O.finti = await A.page.evaluate(() => { const f = window.scena2461; if (typeof f !== 'function') return false; window.scena2461 = function () { const s = f.apply(this, arguments); if (s && s.gruppi && !(s.compagni || []).length) { const L = s.gruppi.flatMap(g => g.l).filter(x => !x.eroe); s.compagni = [{ n: L[0].n, tipo: 'compagno', club: 'FC Werkstadt', frase: 'gioca con te al club' }, { n: L[4].n, tipo: 'ex', club: 'FC Werkstadt', frase: 'eravate insieme al FC Werkstadt' }]; } return s; }; return true; });
    /* sulla Home, prima ancora di premere, partono i volti del CT e del papa' */
    if (C.pronti) { await A.page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); }); for (let i = 0; i < 60 && !O.volti; i++) { await sleep(250); O.volti = await A.page.evaluate(() => window.__CPM_F3246 || null); } }
    /* «Gioca» e' il tasto grande della Home, «Simula» sta nella scheda della Nazione */
    O.tasto = await premi(A.page, C.via);
    const visti = new Set(); const t0 = Date.now(); let tocco = null;
    while (Date.now() - t0 < 240000) { const v = await A.page.evaluate(() => ({ V: window.__V3246, g: window.__CPM_G3246 || null, em: (window.__CPM_CAREER.snapshot().euroMondiale || {}), sc: (window.__CPM_G3246 || {}).visti || [] })).catch(() => null); if (!v) { await sleep(200); continue; }
      const ora = v.sc[v.sc.length - 1]; if (FOTO && ora && !visti.has(ora) && v.V.salFine == null) { visti.add(ora); await sleep(700); await A.page.screenshot({ path: `${FOTO}/3246-${C.k}-${visti.size}-${ora}.jpg`, type: 'jpeg', quality: 88 }).catch(() => {}); }
      if (FOTO && v.V.beats.length && !visti.has('b' + v.V.beats.length)) { visti.add('b' + v.V.beats.length); await sleep(1300); await A.page.screenshot({ path: `${FOTO}/3246-${C.k}-dopo-${v.V.beats.length}.jpg`, type: 'jpeg', quality: 88 }).catch(() => {}); }
      if (C.salta && tocco == null && v.V.velo != null) { await sleep(900); tocco = await A.page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /salta/i.test(x.innerText || x.getAttribute('aria-label') || '')); if (!b) return null; b.click(); return performance.now(); }); if (tocco == null) { O.err = 'nessun Salta'; break; } }
      const mossa = C.via === 'gioca' ? (v.V.chiusa != null) : (v.em.groupMatchIdx > 0 || v.em.qualMatchIdx > (C.patch.euroMondiale.qualMatchIdx || 0));
      if (mossa && (v.V.chiusa != null || (v.V.sal == null && v.V.lista == null)) && Date.now() - t0 > 4000) { await sleep(1500); break; } await sleep(120); }
    O.tocco = tocco; Object.assign(O, await A.page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), g = window.__CPM_G3246 || {}; return { V: window.__V3246, visti: g.visti || [], fine: g.fine, rip: g.ripiego, idx: (p.euroMondiale || {}).groupMatchIdx, q: (p.euroMondiale || {}).qualMatchIdx, chiavi: ((p.convocazioni848 || {}).tornei || []).join(','), campo: !document.querySelector('.cpm-nav-bar') }; }));
    if (C.k === 'S') { await A.page.evaluate(() => { window.__V3246.sal = window.__V3246.lista = null; }); O.secondo = await premi(A.page, 'simula'); await sleep(2500); O.torna = await A.page.evaluate(() => window.__V3246.sal != null || window.__V3246.lista != null); }
  } catch (e) { O.err = String(e.message || e).slice(0, 200); }
  O.errs = (A.errs || []).filter(x => !(C.ripiego && /3246 rotta/.test(x))).slice(0, 3); await A.b.close().catch(() => {}); A.srv.close(); return O; }
/* il ritrovo coi compagni convocati (giro 3243) compare solo quando ce ne sono: sta fra la lista e la maglia. Dal giro 3988 la sigla apre e il quadro «chi ritrovi» chiude: li giudica convocazioni-3988 */
const giri = V => (V.beats || []).join().replace('lista,ritrovo,maglia', 'lista,maglia').replace(/^sigla,/, '').replace(/,incroci$/, '');
const motivi = (C, O) => { const m = [], V = O.V || {}, no = (c, t) => { if (!c) m.push(t); }; no(!O.err, 'errore: ' + O.err); no(!O.errs.length, 'errori di pagina: ' + O.errs.join(' · ')); no(O.tasto === 'ok', 'tasto ' + O.tasto);
  if (C.nessuna) { no(V.sal == null && V.lista == null, 'una scena e\' comparsa'); no(O.idx > 0 || O.q > 0, 'gara non simulata'); return m; }
  if (!C.ripiego) no(V.sal != null, 'niente salotto'); no(V.larga <= VW, 'esce a destra: ' + V.larga); if (C.via === 'simula') no(O.idx === 1, 'gara non simulata'); else no(O.campo, 'non si entra in campo'); no(/Mondiale\|2/.test(O.chiavi || ''), 'chiamata non segnata');
  if (C.intera) { no(JSON.stringify(O.visti) === JSON.stringify(STACCHI), 'stacchi ' + O.visti.join('>')); no(O.fine === 'tempo', 'finita per ' + O.fine + (O.rip ? ' (' + O.rip + ')' : '')); no(giri(V) === 'lista,maglia,girone', 'dopo: ' + V.beats.join('>')); no(V.eroe, 'il tuo nome manca nella lista'); }
  if (C.pronti) no((O.volti || []).length === 2, 'volti non preparati dalla Home: ' + JSON.stringify(O.volti)); if (C.amici) no(/Con te in Nazionale[\s\S]*·[\s\S]*·/i.test(V.amici), 'compagni non raccontati'); if (C.k === 'S') no(O.torna === false && O.secondo === 'ok', 'la scena torna alla seconda gara');
  if (C.salta) { no(V.lista == null, 'dopo Salta compare la lista'); no(O.tocco != null && V.chiusa - O.tocco <= 1200, 'chiusa ' + Math.round(V.chiusa - O.tocco) + ' ms dopo Salta'); }
  if (C.ripiego) no(giri(V) === 'annuncio,lista,maglia,girone', 'ripiego: ' + V.beats.join('>'));
  return m; };
const riga = (n, O) => { const V = O.V || {}; return `  ${n} · ${O.nome}: salotto ${V.sal != null ? 'SI' : 'no'}${V.velo ? ` (aperto dopo ${Math.round(V.velo - V.sal)} ms, durato ${Math.round((V.salFine || 0) - V.velo)} ms)` : ''} · ${(O.visti || []).join('>') || '—'} · dopo ${(V.beats || []).join('>') || '—'}${V.amici ? ' · con te: ' + V.amici.replace(/\n/g, ' / ') : ''} · gara ${O.idx}/${O.q} · ${O.chiavi || 'nessuna chiave'}`; };
let v = true, r = true; const scelti = CASI.filter(c => !SOLO || SOLO.includes(c.k));
if (PARTE !== 'rosso') for (const C of scelti) { const O = await caso(C, {}), m = motivi(C, O); console.log(riga('verde ' + C.k, O) + ` → ${m.length ? 'NO: ' + m.join(' · ') : 'ok'}`); v = v && !m.length; }
if (PARTE !== 'verde') for (const C of scelti.filter(c => c.k === 'S' || c.k === 'G')) { const O = await caso(C, { __CPM_NO_G3246: true }), V = O.V || {}, cade = !O.err && O.tasto === 'ok' && V.sal == null && (C.k === 'S' ? V.lista == null && O.idx === 1 : giri(V) === 'annuncio,lista,maglia,girone');
  console.log(riga('rosso ' + C.k, O) + ` → ${cade ? 'cade come deve (com\'era)' : 'NON cade ' + (O.err || '')}`); r = r && cade; }
if (!SOLO || SOLO.includes('A')) { const srv = await startServer(), b = await launchBrowser();
  for (const [ro, salta] of [[false, 'rosso'], [true, 'verde']]) if (PARTE !== salta) { /* il figlio cresce con le stagioni: a 3, 8 e 12 anni e' alto da 0,98 a 1,50 m e l'abbraccio cambia (con una sola eta' in prova le altre avevano le mani dentro i corpi) */
    const PROVE = ro ? [['figlio', 9], ['genitori', 9]] : [['figlio', 4], ['figlio', 9], ['figlio', 13], ['genitori', 9]], esiti = []; for (let i = 0; i < PROVE.length; i += 2) esiti.push(...await Promise.all(PROVE.slice(i, i + 2).map(([k, s]) => abbracci3246(b, srv, k, ro, s))));
    for (const [i, [k, stag]] of PROVE.entries()) { const O = esiti[i], m = motiviAbbracci(O), cade = !O.err && m.length >= (k === 'figlio' ? 11 : 10);
    console.log(`  ${ro ? 'rosso' : 'verde'} A · abbracci, ${k} alla stagione ${stag}: ${O.fondi} punti affondati, braccio di lui in lei ${O.passa || 0} cm · polso al massimo ${O.polso}° · mani cancellate ${O.tagliate} · busti a ${O.petti} cm, teste a ${O.teste} (quota ${O.quote}), occhi ${O.occhi ? 'chiusi' : 'aperti'}, dondolio ${O.dondola} cm, mano ${O.manoMuove} cm, chi arriva a ${O.terzo} cm · foglio del CT tagliato da ${O.taglia} triangoli (pollice perso ${O.pollice}, dita ${O.ditaZ}) · alzandosi mani a ${O.maniTesta} cm dalla testa e ${O.salita}% della salita in 0,25 s${O.gomito != null ? ` · gomito ${O.gomito}° · braccio ${O.braccio} della statura` : ''} → ${ro ? (cade ? 'cade come deve' : 'NON cade ' + (O.err || '')) : m.length ? 'NO: ' + m.join(' · ') + ' · ' + O.dove.join(' · ') : 'ok'}`); if (ro) r = r && cade; else v = v && !m.length; } }
  await b.close(); srv.close(); }
if (PARTE !== 'rosso') console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); if (PARTE !== 'verde') console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`);
process.exit((PARTE === 'rosso' || v) && (PARTE === 'verde' || r) ? 0 : 1);
