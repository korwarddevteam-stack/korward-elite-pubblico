#!/usr/bin/env node
/* [giro 4088 · PO-4315, Antonio 01/01 «la parata con i tifosi del club, dopo una stagione di trofei, deve avvenire prima della competizione con la nazionale e non dopo»]
   GUARDIANO: negli anni col torneo estivo della Nazionale la parata del club viene alla W.39 PRIMA della lista del CT, una volta sola; negli altri anni niente cambia.
   Carriera vera, interfaccia vera (tasto grande della Home, Continua della parata, fine stagione aperta dalla sonda).
     E scudetto + Europeo (convocato)          → tasto «parata», poi la parata, poi «Segui le convocazioni»; a fine stagione la parata NON si ripete
     F scudetto + Europeo, non convocato       → tasto «parata»
     C scudetto e coppa europea + Coppa Nazioni → tasto «parata», titolo «CAMPIONI D'EUROPA!»
     N scudetto, nessun torneo                  → tasto «Chiudi la stagione», parata a fine stagione (come prima)
     M scudetto, torneo gia' cominciato (salvataggio di prima) → niente parata ora, parata a fine stagione (non sparisce)
     V parata gia' vista (salvataggio ricaricato) → tasto «Segui le convocazioni», niente parata a fine stagione (non si ripete)
     X nessun trofeo + Europeo                  → tasto «Segui le convocazioni» (come prima)
     R la parata vista, la pagina si ricarica    → dopo il ricaricamento niente parata, ne' sulla Home ne' a fine stagione
   Rosso __CPM_NO_G4088: come prima (E dice «Segui le convocazioni» e la parata arriva a fine stagione).
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node parata-4088.mjs (CPM_SOLO=E,N · CPM_PARTE=verde|rosso · CPM_FOTO=<cartella>) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const FOTO = process.env.CPM_FOTO || '', SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null;
/* [giro 4157 · PO-4384, Antonio 02/01 «non deve nemmeno spoilerare eventuale convocazione»] prima della lista ne' il tasto ne' la parata ne' registro e diario nominano la Nazionale o il torneo */
const SPOILER = /Nazional|Europeo|Mondiale|Coppa delle Nazioni|Sudamerica|\bCT\b|convoca|si parte|prima d[ei]/i;
const em = (o = {}) => ({ active: true, done: false, type: 'Europeo', season: 6, phase: 'group', host: 'Germania', qualOpponents: ['Belgio', 'Olanda'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true, groupOpponents: ['Belgio', 'Francia', 'Spagna'], groupMatchIdx: 0, groupPts: 0, groupDone: false, koPhase: null, koOpponent: null, koResult: null, matches: [], ...o });
const base = o => ({ position: 'Attaccante', proStatus: 'pro', season: 6, week: 39, weekLived: true, nation: 'Italia', nationalCaps: 12, ovr: 84, euroMondiale: null, nationsCupQueue: null, cammino440: null, injured: false, injuryWeeks: 0, injury: null, lista4026: null, convocazioni848: { prima: true, tornei: [] }, parata4088: null, seasonClosedAt: 5, euro: null, ...o });
const CASI = [
  { k: 'E', patch: base({ euroMondiale: em() }), primo: /parata/i, poi: /Segui le convocazioni/i, fine: false },
  { k: 'F', patch: base({ ovr: 60, nationalCaps: 3, cammino440: 'chiuso' }), primo: /parata/i, poi: /Segui le convocazioni/i, fine: false },
  { k: 'C', patch: base({ euro: { active: false, champion: true, competition: 'UCL' }, nationsCupQueue: { active: true, done: false, season: 6, opponents: ['Francia', 'Portogallo', 'Inghilterra'], matchIdx: 0, pts: 0, matches: [] } }), primo: /parata/i, poi: /Segui le convocazioni/i, titolo: /CAMPIONI D'EUROPA/, fine: false },
  { k: 'N', patch: base({}), primo: /Chiudi la stagione/i, fine: true },
  { k: 'M', patch: base({ euroMondiale: em({ groupMatchIdx: 1, groupPts: 3, matches: [{ opp: 'Belgio', res: [2, 0] }] }) }), primo: /^(?!.*parata)/i, fine: true },
  { k: 'V', patch: base({ euroMondiale: em(), parata4088: 6 }), primo: /Segui le convocazioni/i, fine: false },
  { k: 'X', patch: base({ euroMondiale: em() }), secondo: 1, primo: /Segui le convocazioni/i, fine: false },
  { k: 'R', patch: base({ euroMondiale: em() }), primo: /parata/i, poi: /Segui le convocazioni/i, ricarica: 1, fine: false },
].filter(c => !SOLO || SOLO.includes(c.k));
async function giro(C, rosso) {
  const no = [], dice = (c, t) => { if (!c) no.push(t); }, O = { k: C.k };
  const A = await apriCarriera166({ init: { __CPM_SCENE3988: 1, __CPM_SCENE4026: 1, __CPM_G2794: 1, __CPM_NO_G4088: rosso }, nome: 'Marco Collaudini', reseed: 4088, vp: { width: 384, height: 758 } }), P = A.page;
  const foto = n => FOTO ? P.screenshot({ path: `${FOTO}/${rosso ? 'r-' : ''}${C.k}-${n}.png` }) : null;
  const tasto = () => P.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="barra2794"] button,button[data-cpm="vivi2794"],button')].filter(x => x.getBoundingClientRect().bottom > innerHeight * .75 && x.getBoundingClientRect().width > innerWidth * .4).pop(); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
  const home = async () => { await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); }); await sleep(1500);
    for (let i = 0; i < 10; i++) { const c = await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const b = [...document.querySelectorAll('button')].find(x => /^(chiudi|ok|continua|avanti|ho capito)$/i.test((x.innerText || '').trim()) && x.getBoundingClientRect().width > 8 && !x.closest('[data-cpm="parata4088"]')); if (b && window.__CPM_CAREER.screen() === 'dashboard' && document.querySelector('[role="dialog"],[data-modale]')) { b.click(); return true; } return false; }); if (!c) break; await sleep(600); } };
  const parataAFine = async () => { await P.evaluate(() => window.__CPM_CAREER.apriFine302()); await sleep(2500); const t = await P.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); await foto('4-fine'); return /LA PARATA/.test(t); };
  try {
    await P.evaluate(({ patch, secondo }) => { const c = window.__CPM_CAREER, s = c.snapshot(); if (patch.cammino440 === 'chiuso') { const m = creaCammino440('Italia', 'Europeo', 6); patch.cammino440 = { ...m, turni: m.turni.map(t => ({ ...t, ris: [2, 1], altraRis: t.altra ? [1, 0] : null, altreRis: (t.altre || []).map(() => [1, 0]) })), fatto: true, esito: { pos: 1, q: true, pt: 24 } }; }
      const id = s.club && s.club.id; let st = (s.standings || []).map((t, i) => ({ ...t, played: 34, pts: 40 + ((i * 7) % 30), gd: 0, gf: 30, ga: 30 })); const me = st.findIndex(t => t.id === id); if (me >= 0) st[me] = { ...st[me], pts: secondo ? 10 : 95, gd: 40 };
      c.patch({ ...patch, standings: st, calendar: (s.calendar || []).filter(m => m && m.type !== 'national').map(m => m.played ? m : { ...m, played: true, result: m.result || { homeScore: 1, awayScore: 0, won: true } }) }); }, C); await sleep(900);
    await home(); O.tasto = await tasto(); await foto('1-home');
    dice(C.primo.test(O.tasto), `tasto «${O.tasto}»`); if (C.poi && !rosso) dice(!SPOILER.test(O.tasto), `il tasto anticipa la Nazionale: «${O.tasto}»`);
    if (C.poi && !rosso) {
      const ok = await P.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => /parata/i.test(x.innerText) && x.getBoundingClientRect().width > innerWidth * .4).pop(); if (b) b.click(); return !!b; });
      dice(ok, 'manca il tasto della parata');
      const vista = await P.waitForSelector('[data-cpm="parata4088"]', { timeout: 20000 }).then(() => 1, () => 0); dice(vista, 'il tasto non apre la parata');
      await sleep(3000); O.par = await P.evaluate(() => (document.querySelector('[data-cpm="parata4088"]') || {}).innerText || ''); await foto('2-parata');
      dice(/LA PARATA/.test(O.par) && !SPOILER.test(O.par), 'la parata non c\'e\' o anticipa la Nazionale: ' + O.par.replace(/\s+/g, ' ').slice(0, 200));
      if (C.titolo) dice(C.titolo.test(O.par), 'titolo: ' + O.par.replace(/\s+/g, ' ').slice(0, 120));
      await P.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="parata4088"] button')].find(x => /Continua/i.test(x.innerText)); if (b) b.click(); }); await sleep(1500);
      O.schermo = await P.evaluate(() => window.__CPM_CAREER.screen()); dice(O.schermo === 'dashboard', 'dopo la parata: ' + O.schermo);
      O.snap = await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { f: p.parata4088, log: (p.log || [])[0], dia: (d => (d.headline || '') + ' ' + (d.body || ''))((p.diary || []).slice(-1)[0] || {}) }; });
      dice(O.snap.f === 6, 'la parata vista non e\' segnata: ' + JSON.stringify(O.snap)); dice(/parata/i.test(O.snap.log || ''), 'registro senza la parata: ' + O.snap.log); dice(/parata/i.test(O.snap.dia) && !SPOILER.test(O.snap.dia + O.snap.log), 'registro o diario anticipano la Nazionale: ' + O.snap.log + ' / ' + O.snap.dia);
      if (C.ricarica) { await sleep(1500); await P.reload({ waitUntil: 'load' }); await P.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1500);
        try { await P.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {} await P.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
        O.dopoRic = await P.evaluate(() => window.__CPM_CAREER.snapshot().parata4088); dice(O.dopoRic === 6, 'dopo il ricaricamento la parata non e\' piu\' segnata: ' + O.dopoRic); }
      await home(); O.tasto2 = await tasto(); await foto('3-dopo'); dice(C.poi.test(O.tasto2), `dopo la parata il tasto dice «${O.tasto2}»`);
    }
    if (!rosso) { O.fine = await parataAFine(); dice(O.fine === C.fine, C.fine ? 'a fine stagione la parata non c\'e\' (sparita)' : 'a fine stagione la parata si ripete'); }
    else { O.fine = await parataAFine(); }
  } catch (e) { no.push('errore: ' + String(e.message).slice(0, 300)); } finally { if (A.errs.length) no.push('errori di pagina ' + A.errs.join()); O.no = no; await A.b.close(); A.srv.close(); }
  return O; }
let v = true, r = true; const dico = (O, b) => console.log(`  ${b} ${O.k} · tasto «${O.tasto}»${O.tasto2 ? ' → «' + O.tasto2 + '»' : ''} · parata a fine stagione: ${O.fine} ${O.no.length ? 'NO: ' + O.no.join(' | ') : 'ok'}`);
if (process.env.CPM_PARTE !== 'rosso') for (let i = 0; i < CASI.length; i += 3) for (const O of await Promise.all(CASI.slice(i, i + 3).map(c => giro(c, false)))) { dico(O, 'verde'); v = v && !O.no.length; }
if (process.env.CPM_PARTE !== 'verde') for (const O of await Promise.all(CASI.filter(c => c.k === 'E').map(c => giro(c, true)))) { dico(O, 'rosso'); r = r && /Segui le convocazioni/i.test(O.tasto) && O.fine === true; }
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
