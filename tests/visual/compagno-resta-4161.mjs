#!/usr/bin/env node
/* [giro 4161 · PO-4388] GUARDIANO compagno-resta-4161 — `npm run compagno-resta-4161`.
   Antonio 02/01 «Non ho capito, non era già in squadra con me??»: un compagno ceduto a fine stagione tornava «nuovo acquisto» una settimana dopo.
   Le cessioni sono quelle VERE del gioco (applicaPartenze437 sulle rose dei club), non inventate. VERDE: A) su tutti i club e 12 stagioni,
   nessun ceduto torna l'estate stessa, ne' al suo club ne' in un altro; qualcuno torna dopo almeno una stagione (la funzione vive);
   B) un salvataggio col falso ritorno, caricato nel gioco: il giocatore resta in rosa una volta sola, stesso posto, coi suoi anni; via dal diario
   e dai saluti solo le pagine false; resto identico; un ritorno vero non si tocca. ROSSO __CPM_NO_G4161: A e B cadono. */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const PARTE = process.env.CPM_PARTE || 'tutto';
async function giro(init) {
  const A = await apriCarriera166({ init, nome: 'Marco Collaudini', reseed: 4161, vp: { width: 384, height: 758 } });
  const O = {};
  try {
    const caso = await A.page.evaluate(() => {
      const C = window.__CPM_CAREER, base = C.snapshot(), X = window.__CPM_AZZ3243, R = { cessioni: 0, subito: 0, altrove: 0, dopo: 0 }; let caso = null;
      const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
      for (const mio of it) for (let sn = 2; sn <= 13; sn++) {
        X.registra([]); const rosa = generateTeamRoster(mio, sn, true), nuova = new Set(generateTeamRoster(mio, sn + 1, true).map(q => q.name));
        const t = rosa.find((q, i) => i > 0 && i < 10 && !nuova.has(q.name)); if (!t) continue;
        const storia = [Math.max(1, sn - 1), sn].map(s => ({ season: s, club: mio.n, clubId: mio.id, mates: [t.name] }));
        const p0 = { ...base, name: 'Prova ' + sn, season: sn, week: 38, proStatus: 'pro', loan: null, club: mio, teammates: [{ name: t.name, archetype: 'amico', bond: 50 }], exCompagni437: [], exArrivi: [], exArriviS: null, diary: [], history: storia };
        const q = applicaPartenze437(p0, sn + 1, []); if (!(q.exCompagni437 || []).some(x => x.tipo === 'ceduto')) continue; R.cessioni++;
        const p1 = { ...p0, season: sn + 1, week: 1, teammates: [], exCompagni437: q.exCompagni437, saluti437: q.saluti437, diary: q.diario };
        const a = X.acquisto(p1);
        if (a && a.rec && a.rec.nome === t.name) R.subito++;
        const altro = it[(it.indexOf(mio) + 5) % it.length], b = X.acquisto({ ...p1, club: altro });
        if (b && b.rec && b.rec.nome === t.name && !b.rec.gia) R.altrove++;
        const d = X.acquisto({ ...p1, season: sn + 2, exArriviS: null }); if (d && d.rec && d.rec.nome === t.name) R.dopo++;
        /* il salvataggio di chi c'e' gia' passato: il ritorno falso si scrive con le funzioni del gioco, come allora */
        if (!caso) { const g = window.__CPM_NO_G4161; window.__CPM_NO_G4161 = true; const f = X.acquisto(p1);
          if (f && f.rec && f.rec.nome === t.name) { const s = X.applica(p1, f);
            caso = { nome: t.name, slot: f.rec.slot, sn: sn + 1, patch: { season: s.season, week: 3, proStatus: 'pro', loan: null, club: mio, history: storia, exCompagni437: s.exCompagni437, saluti437: s.saluti437, exArriviS: s.exArriviS,
              exArrivi: [{ ...f.rec, nome: 'Ritorno Vero', slot: f.rec.slot === 1 ? 2 : 1, s: sn - 1 }, ...s.exArrivi], diary: [{ season: 1, week: 5, type: 'story', headline: 'Pagina mia', body: 'x' }, ...s.diary] } }; }
          window.__CPM_NO_G4161 = g; } }
      window.__R4161 = R; return caso; });
    O.a = await A.page.evaluate(() => window.__R4161);
    if (!caso) O.err = 'nessun falso ritorno prodotto: non giudicato';
    else {
      await A.page.evaluate(x => window.__CPM_CAREER.patch(x), caso.patch); await sleep(2500);
      O.b = await A.page.evaluate(({ nome, slot, sn }) => { const p = window.__CPM_CAREER.snapshot(), X = window.__CPM_AZZ3243, L = generateTeamRoster(p.club, sn, true).map(q => q.name);
        return { nome, volte: L.filter(n => n === nome).length, posto: L.indexOf(nome) === slot, anni: X.anni(p.club, sn, slot), falsi: (p.diary || []).filter(d => String(d.headline || '').includes(nome)).length, mia: (p.diary || []).some(d => d.headline === 'Pagina mia'),
          saluti: ((p.saluti437 || {}).list || []).filter(x => x.nome === nome).length, mercato: X.dellAnno(p).length, vero: (p.exArrivi || []).some(r => r.nome === 'Ritorno Vero' && !r.resta), righe: (p.exArrivi || []).length }; }, caso);
      /* dopo il giro del salvataggio non cambia piu' nulla */
      O.b.fermo = await A.page.evaluate(() => { const p = JSON.parse(JSON.stringify(window.__CPM_CAREER.snapshot())); return window.__CPM_AZZ3243.ripara(p) === p; });
    }
  } catch (e) { O.err = String(e.message).slice(0, 200); }
  O.errs = A.errs.slice(0, 3); await A.b.close().catch(() => {}); A.srv.close(); return O;
}
const okA = O => !!O.a && O.a.cessioni >= 20 && O.a.subito === 0 && O.a.altrove === 0 && O.a.dopo > 0;
const okB = O => !!O.b && O.b.volte === 1 && O.b.posto && O.b.anni >= 3 && O.b.falsi === 0 && O.b.mia && O.b.saluti === 0 && O.b.mercato === 0 && O.b.vero && O.b.righe === 2 && O.b.fermo;
let ok = true;
if (PARTE !== 'rosso') { const O = await giro({}), v = okA(O) && okB(O) && !O.err && !O.errs.length; console.log('verde', JSON.stringify(O)); console.log(v ? 'VERDE: PASSA' : 'VERDE: NON PASSA'); ok = ok && v; }
if (PARTE !== 'verde') { const O = await giro({ __CPM_NO_G4161: true }), cade = !O.err && !okA(O) && O.a.subito > 0 && !okB(O) && O.b.falsi > 0; console.log('rosso', JSON.stringify(O)); console.log(cade ? 'ROSSO: CADE come deve' : 'ROSSO: NON CADE'); ok = ok && cade; }
process.exit(ok ? 0 : 1);
