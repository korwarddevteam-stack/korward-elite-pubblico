#!/usr/bin/env node
/* [giri 3243-3244] GUARDIANO compagni-nazionale-3243 — `npm run compagni-nazionale-3243`.
   Antonio 27/12 «quando c'è qualche compagno o ex compagno di squadra convocato con me raccontalo» e «magari anche qualche nuovo
   acquisto di un ex compagno». Carriera vera salvata, rose del gioco. VERDE: A) i nomi raccontati stanno davvero nella rosa della
   Nazionale E nel tuo club / in quello dello storico; chi non ha nessuno non ha frasi; B) alla convocazione (amichevole in calendario)
   nasce una pagina di diario «In Nazionale con te»; C) a inizio stagione il club prende un ex compagno: entra in rosa, ha una pagina di
   diario, resta una volta sola e la sua vecchia rosa non ce l'ha piu'; D) su molte carriere dalla 3a alla 14a stagione (con giro del salvataggio) niente doppioni,
   numeri di maglia diversi e stabili, mai oltre i 35 anni, mai ritirati, conto invariato, salvataggi vecchi senza errori. ROSSO __CPM_NO_G3243 + __CPM_NO_G3244: A, B e C cadono. */
import fs from 'fs';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
import { percorri707 } from './misura-707.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const PARTE = process.env.CPM_PARTE || 'tutto';
async function giro(init) {
  const A = await apriCarriera166({ init, nome: 'Marco Collaudini', reseed: 3243, vp: { width: 384, height: 758 } });
  const O = {};
  try {
    /* A — scelgo dalle rose vere un club e uno storico che diano convocati italiani */
    Object.assign(O, await A.page.evaluate(() => {
      const C = window.__CPM_CAREER, p = C.snapshot(), X = window.__CPM_AZZ3243;
      const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
      const naz = generateTeamRoster(NAT_CLUB_DATA.Italia, 3, true);
      const da = [...new Set(naz.filter(q => q.clubId).map(q => q.clubId))].map(id => it.find(c => c.id === id)).filter(Boolean);
      const mio = da[0], vecchio = da[1];
      const base = { ...p, nation: 'Italia', proStatus: 'pro', season: 3, club: mio, history: [{ season: 1, club: vecchio.n, clubId: vecchio.id }, { season: 2, club: vecchio.n, clubId: vecchio.id }] };
      const L = X.convocati(base), F = X.frasi(base, 'Francia');
      const nomi = new Set(naz.map(q => q.name)), qui = new Set(generateTeamRoster(mio, 3, true).map(q => q.name)), la = new Set([1, 2].flatMap(s => generateTeamRoster(vecchio, s, true).map(q => q.name)));
      const veri = L.club.length > 0 && L.club.every(x => nomi.has(x.nome) && qui.has(x.nome)) && L.ex.every(x => nomi.has(x.nome) && la.has(x.nome));
      const nessuno = X.frasi({ ...base, proStatus: 'u18' }, 'Francia').length === 0;
      return { a: veri && L.ex.length > 0 && F.length === 2 && nessuno, frasi: F, mio: mio.id, vecchio: vecchio.id };
    }));
    /* B — la convocazione vera: amichevole in calendario, dal tasto della settimana */
    const W = A.W; const club = await A.page.evaluate(id => CLUBS.find(c => c.id === id), O.mio || 'b04');
    await A.page.evaluate(({ w, club }) => { const C = window.__CPM_CAREER, p = C.snapshot(); const o = (p.calendar || []).find(m => m.week === w && !m.type);
      C.patch({ week: w, weekLived: false, nation: 'Italia', proStatus: 'pro', season: 3, club, nationalCaps: 4, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: null,
        calendar: [...(p.calendar || []).filter(m => m.week !== w), { ...o, matchday: 996, played: false, result: null, type: 'national', opponentName: 'Francia', opponentId: 'nat_francia' }] }); }, { w: W, club });
    await sleep(1200); await A.page.evaluate(() => window.__CPM_CAREER.apriPartita('starter', 'national')); await sleep(600); O.strada = await percorri707(A.page, 'g3243', null); await sleep(600);
    O.ult = await A.page.evaluate(() => window.__CPM_ULT848 || null);
    O.b = await A.page.evaluate(() => (window.__CPM_CAREER.snapshot().diary || []).filter(d => d.headline === 'In Nazionale con te').map(d => d.body)[0] || null);
  } catch (e) { O.err = String(e.message).slice(0, 200); }
  await A.b.close().catch(() => {}); A.srv.close();
  /* C — carriera nuova: un ex ceduto, inizio stagione */
  const B = await apriCarriera166({ init, nome: 'Marco Collaudini', reseed: 3244, vp: { width: 384, height: 758 } });
  try {
    const scelta = await B.page.evaluate(() => {
      const C = window.__CPM_CAREER, p = C.snapshot(), X = window.__CPM_AZZ3243;
      const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
      for (const mio of it) for (const vec of it) { if (mio.id === vec.id || (vec.p || 60) > (mio.p || 60)) continue;
        const R = generateTeamRoster(vec, 2, true); const t = R[9]; if (!t) continue;
        const patch = { week: 1, season: 3, proStatus: 'pro', club: mio, loan: null, exArrivi: [], exArriviS: null, teammates: [], history: [{ season: 2, club: vec.n, clubId: vec.id, mates: [t.name] }], exCompagni437: [] };
        const q = X.acquisto({ ...p, ...patch });
        if (q && q.rec && q.rec.nome === t.name) return { patch, nome: t.name, mio: mio.id, vec: vec.id }; }
      return null;
    });
    if (!scelta) O.c = false;
    else {
      await B.page.evaluate(x => window.__CPM_CAREER.patch(x), scelta.patch); await sleep(2500);
      O.c = await B.page.evaluate(({ nome, mio, vec }) => { const p = window.__CPM_CAREER.snapshot(); const c = id => CLUBS.find(x => x.id === id);
        const dentro = generateTeamRoster(c(mio), 3, true).filter(q => q.name === nome).length === 1;
        const fuori = !generateTeamRoster(c(vec), 3, true).some(q => q.name === nome);
        const diario = (p.diary || []).filter(d => String(d.body || '').includes(nome)).length === 1;
        return dentro && fuori && diario && (p.exArrivi || []).length === 1; }, scelta);
      O.arrivato = scelta.nome;
    }
    /* D — piu' stagioni e salvataggi vecchi: le stesse funzioni del gioco su molte carriere */
    O.d = await B.page.evaluate(() => {
      const C = window.__CPM_CAREER, base = C.snapshot(), X = window.__CPM_AZZ3243;
      const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
      const R = { carriere: 0, arrivi: 0, viaDaRosa: 0, stagioni: 0, eta: [], guasti: [] };
      const nomi = (c, s) => generateTeamRoster(c, s, true).map(q => q.name);
      const doppi = L => L.length - new Set(L).size;
      const nelMondo = (n, s) => it.reduce((t, c) => t + nomi(c, s).filter(x => x === n).length, 0);
      const male = (k, m) => { if (R.guasti.length < 8) R.guasti.push(k + ': ' + m); else R.altri = (R.altri || 0) + 1; };
      /* salvataggio vecchio: nessuno dei campi nuovi, storico senza compagni */
      for (const vecchio of [{ history: undefined, exCompagni437: undefined }, { history: [{ season: 1, club: it[0].n }], exCompagni437: [] }]) {
        try { X.registra([]); const p = { ...base, ...vecchio, exArrivi: undefined, exArriviS: undefined, season: 4, week: 1, proStatus: 'pro', loan: null, club: it[1] };
          X.registra(X.partenze(p)); const q = X.acquisto(p); if (q && q.rec) male('vecchio', 'arrivo senza storia ' + q.rec.nome); if (X.convocati(p).ex.length) male('vecchio', 'ex senza storia'); }
        catch (e) { male('vecchio', String(e.message).slice(0, 80)); } }
      for (let k = 0; k < 60 && R.arrivi < 14; k++) {
        const mio = it[(k * 7) % it.length], vec = it[(k * 11 + 3) % it.length]; if (mio.id === vec.id) continue;
        X.registra([]);
        const ceduto = k % 3 === 0;
        /* un ceduto vero (partenze437) e' gia' fuori dalla rosa del club di prima nella stagione nuova */
        const resta = new Set(nomi(vec, 3));
        const t = ceduto ? generateTeamRoster(vec, 2, true).find((q, i) => i > 0 && i !== 10 && !resta.has(q.name)) : generateTeamRoster(vec, 2, true)[1 + (k % 9)]; if (!t) continue;
        let p = { ...base, name: 'Prova ' + k, season: 3, week: 1, proStatus: 'pro', loan: null, club: mio, teammates: [], exArrivi: [], exArriviS: null, diary: [], bankBalance: 1234,
          history: [{ season: 2, club: vec.n, clubId: vec.id, mates: ceduto ? [] : [t.name] }],
          exCompagni437: [{ nome: 'Ritirato Vecchio ' + k, tipo: 'ritiro', eta: 36, s: 2, da: vec.n }, { nome: 'Troppo Grande ' + k, tipo: 'ceduto', eta: 33, s: 2, da: vec.n, clubId: it[2].id, club: it[2].n },
            ...(ceduto ? [{ nome: t.name, tipo: 'ceduto', eta: 24, s: 2, da: vec.n, clubId: it[(k * 5 + 9) % it.length].id, club: it[(k * 5 + 9) % it.length].n }] : [])] };
        R.carriere++;
        let rec = null;
        for (let sn = 3; sn <= 14; sn++) {
          p = { ...p, season: sn, week: 1 }; p = JSON.parse(JSON.stringify(p)); /* il giro del salvataggio */
          X.registra(X.partenze(p));
          const q = X.acquisto(p);
          if (q) { const prima = p.bankBalance; p = X.applica(p, q); if (X.applica(p, q) !== p) male(k, 'applicato due volte'); if (p.bankBalance !== prima) male(k, 'conto cambiato');
            if (q.rec) { R.arrivi++; if (/Ritirato|Troppo/.test(q.rec.nome)) male(k, 'preso ' + q.rec.nome); if (q.rec.eta > 33) male(k, 'eta ' + q.rec.eta); if (!rec) rec = q.rec; } }
          X.registra(X.partenze(p));
          for (const r of p.exArrivi || []) {
            const c = it.find(x => x.id === r.cl), eta = r.eta + (sn - r.s), L = nomi(c, sn), n = L.filter(x => x === r.nome).length;
            if (doppi(L)) male(k, 's' + sn + ' doppioni in rosa ' + r.cl);
            if (n > 1) male(k, 's' + sn + ' due volte ' + r.nome);
            if (n === 1 && L.indexOf(r.nome) === r.slot) { R.stagioni++; R.eta.push(eta); if (eta > 35) male(k, 'ancora in rosa a ' + eta); }
            if (sn === r.s && (n !== 1 || L.indexOf(r.nome) !== r.slot)) male(k, 'non entrato ' + r.nome);
            if (r.daId) { const d = it.find(x => x.id === r.daId); R.viaDaRosa++; if (nomi(d, sn).includes(r.nome)) male(k, 's' + sn + ' ancora nel club di prima ' + r.nome); }
            if (sn === r.s) { X.registra([]); const senza = nelMondo(r.nome, sn); X.registra(X.partenze(p)); const con = nelMondo(r.nome, sn); if (con > senza + (r.daId ? 0 : 1)) male(k, 'nel mondo ' + con + ' ' + r.nome); }
            /* numeri di maglia: tutti diversi e uguali dopo la ricarica (memoria svuotata) */
            const num = () => generateTeamRoster(c, sn).map(q => q.num);
            const a = num(); if (doppi(a)) male(k, 's' + sn + ' numeri doppi'); _maglieBase600._c = new Map(); const b = num(); if (a.join() !== b.join()) male(k, 's' + sn + ' numeri cambiano alla ricarica');
          }
        }
      }
      X.registra(X.partenze(C.snapshot()));
      R.etaMax = R.eta.length ? Math.max(...R.eta) : 0; delete R.eta;
      return R;
    });
  } catch (e) { O.err = (O.err || '') + ' ' + String(e.message).slice(0, 200); }
  O.errs = (B.errs || []).slice(0, 3);
  await B.b.close().catch(() => {}); B.srv.close();
  return O;
}
let ok = true;
if (!/^\s*try\{eroeClubNaz947\(/m.test(fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8'))) { console.log('la chiamata eroeClubNaz947 di CareerApp non e\' viva'); ok = false; }
if (PARTE !== 'rosso') { const O = await giro({}); const v = !!O.a && !!O.b && !!O.c && !!O.d && O.d.arrivi >= 8 && O.d.viaDaRosa > 0 && !O.d.guasti.length && !O.err && !O.errs.length; console.log('verde', JSON.stringify(O)); console.log(v ? 'VERDE: PASSA' : 'VERDE: NON PASSA'); ok = ok && v; }
if (PARTE !== 'verde') { const O = await giro({ __CPM_NO_G3243: true, __CPM_NO_G3244: true }); const cade = !O.a && !O.b && !O.c; console.log('rosso', JSON.stringify(O)); console.log(cade ? 'ROSSO: CADE come deve' : 'ROSSO: NON CADE'); ok = ok && cade; }
process.exit(ok ? 0 : 1);
