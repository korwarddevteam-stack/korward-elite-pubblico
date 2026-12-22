/* TEST LOGIC — PO-394 LA LOTTA PER NON RETROCEDERE COME STORIA (lottaSalvezza394 / dentroOFuori394, src/08).
   Idea approvata da Antonio il 21/12 alle 09:05 sul questionario («Sì, falla»). Si giudica in node, senza browser:
   - dentro la lotta: in zona retrocessione, oppure a due posti e quattro punti dalla zona; fuori quando il verdetto e' scritto;
   - umore della piazza: contestazione (in zona, 3+ punti dalla salvezza) · preoccupati (in zona) · fiato sospeso (appena sopra);
   - niente lotta in Primavera, in seconda divisione, in una lega di 6 squadre, prima di 6 giornate;
   - «dentro o fuori»: scontro diretto con chi sta in fondo, ogni partita delle ultime tre giornate;
   - rosso window.__CPM_NO_G394: nessuna lotta. */
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../lib/harness.mjs';

function carica(win) {
  const src = fs.readFileSync(path.join(ROOT, 'src', '08-panchina-derby-meteo-cori.jsx'), 'utf8');
  const a = src.indexOf('function _gVerd()'), b = src.indexOf("try{if(typeof window!=='undefined'&&_CPM_TEST){window.__CPM_L394");
  assert.ok(a > 0 && b > a, 'blocco PO-394 trovato');
  // eslint-disable-next-line no-new-func
  /* [giro 1207] dal giro 1207 src/08 ordina con la funzione unica della classifica (src/09, giro 259): la prendo da li' */
  const s09 = fs.readFileSync(path.join(ROOT, 'src', '09-audio-scout-anagrafiche.jsx'), 'utf8');
  const c = s09.indexOf('function ordinaClassifica259('), d = s09.indexOf('\n', s09.indexOf('return a.sort(', c));
  assert.ok(c > 0 && d > c, 'funzione unica della classifica trovata');
  const ord = Function('window', 'const _no259=()=>false;' + s09.slice(c, d) + '\nreturn ordinaClassifica259;')(win);
  return Function('window', 'LEAGUE_PAIRS', 'ordinaClassifica259', src.slice(a, b) + '\nreturn {lottaSalvezza394,dentroOFuori394};')(win, [['Lega A', 'Lega B']], ord);
}
const F = carica({});
const N = 20;
/* classifica: l'eroe (id 'io') con `pts` punti; le altre a punti fissi dall'alto in basso, con override per posizione */
function giocatore({ pos = 17, pts = 30, fondo = [29, 28, 27], giocate = 37, lg = 'Lega A', pro = 'pro', n = N, restano = 1 } = {}) {
  const altri = []; for (let i = 0; i < n - 1; i++) altri.push(60 - i * 2);
  const st = [];
  for (let i = 0, k = 0; i < n; i++) {
    if (i === pos - 1) { st.push({ id: 'io', n: 'Club Eroe', pts, played: giocate, gd: 0, gf: 30 }); continue; }
    st.push({ id: 'c' + i, n: 'Club ' + i, pts: altri[k++], played: giocate, gd: 0, gf: 30 });
  }
  /* le ultime posizioni (sotto l'eroe) prendono i punti del fondo */
  const sotto = st.slice(pos); sotto.forEach((t, j) => { if (fondo[j] != null) t.pts = fondo[j]; });
  /* quelle sopra hanno sempre piu' punti dell'eroe */
  st.slice(0, pos - 1).forEach((t, j) => { t.pts = Math.max(t.pts, pts + 1 + (pos - 2 - j)); });
  const cal = []; for (let w = 1; w <= 38; w++) if (w <= 38) cal.push({ week: w, matchday: w, opponentId: 'c' + ((w % (n - 1))), played: w <= 38 - restano });
  return { proStatus: pro, club: { id: 'io', n: 'Club Eroe', lg }, standings: st, calendar: cal, week: 38 - restano + 1, season: 3 };
}

test('appena sopra la zona, un punto di margine, ultima giornata: lotta aperta, fiato sospeso', () => {
  const L = F.lottaSalvezza394(giocatore({ pos: 17, pts: 30, fondo: [29, 28, 27] }));
  assert.ok(L && L.attiva && !L.inZona && L.vicino, JSON.stringify(L));
  assert.strictEqual(L.distanza, 1); assert.strictEqual(L.umore, 'fiato sospeso'); assert.strictEqual(L.R, 1);
});
test('in zona a un punto: preoccupati; a quattro punti: contestazione', () => {
  const p = giocatore({ pos: 18, pts: 28, fondo: [27, 26], restano: 5 });
  const L = F.lottaSalvezza394(p);
  assert.ok(L && L.attiva && L.inZona, JSON.stringify(L)); assert.strictEqual(L.umore, 'preoccupati');
  const q = giocatore({ pos: 19, pts: 20, fondo: [19], restano: 6 });
  const L2 = F.lottaSalvezza394(q);
  assert.ok(L2 && L2.attiva && L2.inZona && L2.distanza >= 3, JSON.stringify(L2)); assert.strictEqual(L2.umore, 'contestazione');
});
test('salvezza gia\' certa o retrocessione gia\' certa: nessuna lotta', () => {
  const certa = F.lottaSalvezza394(giocatore({ pos: 17, pts: 40, fondo: [20, 19, 18] }));
  assert.ok(certa && !certa.attiva && certa.salvezzaCerta, JSON.stringify(certa));
  const retro = F.lottaSalvezza394(giocatore({ pos: 20, pts: 10, fondo: [] }));
  assert.ok(retro && !retro.attiva && retro.retroCerta, JSON.stringify(retro));
});
test('a meta\' classifica, lontano dal fondo: nessuna lotta', () => {
  const L = F.lottaSalvezza394(giocatore({ pos: 10, pts: 45, fondo: [], restano: 10 }));
  assert.ok(L && !L.attiva, JSON.stringify(L));
});
test('niente lotta dove non si retrocede: Primavera, seconda divisione, lega da 6, eroe U18, inizio stagione', () => {
  assert.strictEqual(F.lottaSalvezza394(giocatore({ lg: 'Lega B' })), null);
  assert.strictEqual(F.lottaSalvezza394(giocatore({ lg: 'Primavera A' })), null);
  assert.strictEqual(F.lottaSalvezza394(giocatore({ pro: 'u18' })), null);
  assert.strictEqual(F.lottaSalvezza394(giocatore({ n: 6, pos: 5, fondo: [29] })), null);
  assert.strictEqual(F.lottaSalvezza394(giocatore({ giocate: 4 })), null);
});
test('dentro o fuori: ultime tre giornate e scontro diretto', () => {
  const p = giocatore({ pos: 17, pts: 30, fondo: [29, 28, 27], restano: 3 });
  const rim = p.calendar.filter(m => !m.played);
  rim.forEach((m, i) => { m.opponentId = 'c' + (2 + i); });/* avversari d'alta classifica */
  assert.strictEqual(F.dentroOFuori394(p, rim[0]), 'ultime');
  const q = giocatore({ pos: 17, pts: 30, fondo: [29, 28, 27], restano: 8 });
  const r = q.calendar.filter(m => !m.played);
  const ultima = q.standings[N - 1].id; r[0].opponentId = ultima; r[1].opponentId = q.standings[2].id;
  assert.strictEqual(F.dentroOFuori394(q, r[0]), 'scontro');
  assert.strictEqual(F.dentroOFuori394(q, r[1]), null, 'contro la terza, a otto giornate dalla fine: partita normale');
  assert.strictEqual(F.dentroOFuori394(q, { ...r[0], type: 'cup' }), null, 'la coppa non e\' dentro o fuori');
});
test('rosso __CPM_NO_G394: nessuna lotta, nessuna etichetta', () => {
  const R = carica({ __CPM_NO_G394: 1 });
  const p = giocatore({ pos: 18, pts: 28, fondo: [27, 26], restano: 2 });
  assert.strictEqual(R.lottaSalvezza394(p), null);
  assert.strictEqual(R.dentroOFuori394(p, p.calendar.find(m => !m.played)), null);
});
