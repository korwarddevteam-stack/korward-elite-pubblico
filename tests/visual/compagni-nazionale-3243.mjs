#!/usr/bin/env node
/* [giri 3243-3244] GUARDIANO compagni-nazionale-3243 — `npm run compagni-nazionale-3243`.
   Antonio 27/12 «quando c'è qualche compagno o ex compagno di squadra convocato con me raccontalo» e «magari anche qualche nuovo
   acquisto di un ex compagno». Carriera vera salvata, rose del gioco. VERDE: A) i nomi raccontati stanno davvero nella rosa della
   Nazionale E nel tuo club / in quello dello storico; chi non ha nessuno non ha frasi; B) alla convocazione (amichevole in calendario)
   nasce una pagina di diario «In Nazionale con te»; C) a inizio stagione il club prende un ex compagno: entra in rosa, ha una pagina di
   diario, resta una volta sola e la sua vecchia rosa non ce l'ha piu'. ROSSO __CPM_NO_G3243 + __CPM_NO_G3244: A, B e C cadono. */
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
  } catch (e) { O.err = (O.err || '') + ' ' + String(e.message).slice(0, 200); }
  O.errs = (B.errs || []).slice(0, 3);
  await B.b.close().catch(() => {}); B.srv.close();
  return O;
}
let ok = true;
if (PARTE !== 'rosso') { const O = await giro({}); const v = !!O.a && !!O.b && !!O.c && !O.err && !O.errs.length; console.log('verde', JSON.stringify(O)); console.log(v ? 'VERDE: PASSA' : 'VERDE: NON PASSA'); ok = ok && v; }
if (PARTE !== 'verde') { const O = await giro({ __CPM_NO_G3243: true, __CPM_NO_G3244: true }); const cade = !O.a && !O.b && !O.c; console.log('rosso', JSON.stringify(O)); console.log(cade ? 'ROSSO: CADE come deve' : 'ROSSO: NON CADE'); ok = ok && cade; }
process.exit(ok ? 0 : 1);
