/* TEST LOGIC — PO-434 CAPITANO PER MERITO (meritoEroe434 / promozione434, src/18).
   Idea approvata da Antonio il 21/12 alle 09:09 sul questionario («Sì, falla»). Si giudica in node, senza browser:
   - il merito cresce con gli anni nel club, le presenze, i voti, l'intesa coi compagni e l'eta';
   - la fascia passa solo se il merito supera quello del capitano in carica, dopo 2 anni nel club e con la fiducia del mister;
   - mai in prestito, mai sul mercato, mai in Primavera, mai se sei gia' capitano;
   - rosso window.__CPM_NO_G434: nessuna promozione. */
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../lib/harness.mjs';

function carica(win, scala) {
  const src = fs.readFileSync(path.join(ROOT, 'src', '18-career-app.jsx'), 'utf8');
  const a = src.indexOf('function _g434()'), b = src.indexOf('function meritoCompagno434(');
  const c = src.indexOf('function promozione434('), d = src.indexOf('/* la rosa della scheda Club (eroe nello slot 10');
  assert.ok(a > 0 && b > a && c > b && d > c, 'blocco PO-434 trovato');
  // eslint-disable-next-line no-new-func
  return Function('window', 'anniClub352', 'scalaFascia434', src.slice(a, b) + src.slice(c, d) + '\nreturn {meritoEroe434,promozione434};')(win, p => p._anni | 0, scala);
}
const voti = (v, n = 8) => Array.from({ length: n }, () => ({ rating: v }));
const eroe = (o = {}) => ({ name: 'Io', club: { id: 'c' }, proStatus: 'pro', _anni: 3, matches: 20, history: [{ matches: 30 }, { matches: 30 }, { matches: 30 }],
  matchHistory: voti(7.2), teamChemistry: 70, coachTrust: 75, age: 29, isCaptain: false, ...o });

test('il merito sale con anni, voti e intesa', () => {
  const F = carica({}, () => null);
  const giovane = F.meritoEroe434(eroe({ _anni: 0, history: [], matches: 5, matchHistory: voti(6.2), teamChemistry: 45, age: 20 }));
  const bandiera = F.meritoEroe434(eroe());
  assert.ok(bandiera.tot > giovane.tot + 40, `bandiera ${bandiera.tot} contro giovane ${giovane.tot}`);
  assert.strictEqual(bandiera.anni, 4);
  assert.strictEqual(bandiera.pres, 110);
  const peggiori = F.meritoEroe434(eroe({ matchHistory: voti(5.8) }));
  assert.ok(peggiori.tot < bandiera.tot, 'voti bassi, meno merito');
});

const scalaCon = capM => (p) => ({ cap: 'Ricci', capM, io: { tot: 80 } });
const rosa = [{ name: 'Ricci', jerseyNum: 7 }, { name: 'Io', jerseyNum: 10 }];

test('promosso quando supera il capitano in carica', () => {
  const F = carica({}, scalaCon(70));
  assert.deepStrictEqual(F.promozione434(eroe(), rosa), { ex: 'Ricci', exNum: 7, merito: 80, capM: 70 });
});
test('niente fascia se il capitano ha ancora piu\' merito', () => {
  assert.strictEqual(carica({}, scalaCon(90)).promozione434(eroe(), rosa), null);
});
test('niente fascia con meno di 2 anni, fiducia bassa, prestito, mercato, Primavera o gia\' capitano', () => {
  const F = carica({}, scalaCon(70));
  for (const o of [{ _anni: 1 }, { coachTrust: 40 }, { loan: { club: 'x' } }, { transferListed: true }, { proStatus: 'u18' }, { isCaptain: true }])
    assert.strictEqual(F.promozione434(eroe(o), rosa), null, JSON.stringify(o));
});
test('rosso __CPM_NO_G434: nessuna promozione', () => {
  assert.strictEqual(carica({ __CPM_NO_G434: 1 }, scalaCon(70)).promozione434(eroe(), rosa), null);
});
