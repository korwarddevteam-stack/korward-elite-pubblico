/* [PO-392] Lo studio dell'avversario che paga: funzioni pure estratte dal frammento vero (src/09) e provate in node. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../src/09-audio-scout-anagrafiche.jsx');
const s = fs.readFileSync(SRC, 'utf8');
const i0 = s.indexOf('const _noStudio392='), i1 = s.indexOf('const _noPiano381=');
assert.ok(i0 > 0 && i1 > i0, 'funzioni dello studio trovate nel sorgente');
const vecchio = (a, p) => ({ mod: (p.defWeak.rx.test(a.label) ? 0.09 : 0), cause: 'vecchio' });
const F = new Function('scoutActionMod', 'window', s.slice(i0, i1).replace(/\/\* \[PO-381[\s\S]*$/, '') + '\nreturn {STUDIO392,FRASI392,studiato392,esploitDi392,suggerimento392,scoutMod392};');
const W = {}; const S = F(vecchio, W);
const prof = { defWeak: { key: 'dribble', rx: /dribbl|punta|finta/i, tip: 'x' }, gkWeak: { key: 'power', rx: /potente|bomba/i, tip: 'y' }, solid: { key: 'aerial', rx: /testa/i } };
const az = [{ label: 'Finta e cambio di passo' }, { label: 'Uno-due con ROSSI' }, { label: 'Tiro da fuori' }];

test('studiato: analisi aperta, oppure studio fatto nella stessa settimana', () => {
  assert.equal(S.studiato392({ season: 2, week: 7 }, true), true);
  assert.equal(S.studiato392({ season: 2, week: 7, studio392: { s: 2, w: 7 } }, false), true);
  assert.equal(S.studiato392({ season: 2, week: 8, studio392: { s: 2, w: 7 } }, false), false);
  assert.equal(S.studiato392({ season: 2, week: 7 }, false), false);
});
test('suggerimento solo se studiato, solo se c\'e\' una scelta vera, al massimo due a partita, fisso per scena', () => {
  assert.equal(S.suggerimento392({}, 0, az, prof, false, 1), null);
  const m = {};
  const g = S.suggerimento392(m, 0, az, prof, true, 1);
  assert.equal(g.label, 'Finta e cambio di passo'); assert.match(g.testo, /^Dallo studio: /);
  assert.equal(S.suggerimento392(m, 0, az, prof, true, 99), g);
  assert.equal(S.suggerimento392(m, 1, [{ label: 'Finta' }, { label: 'Dribbling secco' }], prof, true, 1), null, 'tutte in linea: nessuna scelta vera');
  assert.ok(S.suggerimento392(m, 2, az, prof, true, 1));
  assert.equal(S.suggerimento392(m, 3, az, prof, true, 1), null, 'terzo: tetto di due');
});
test('premio: suggerita +10%, punto debole +4%, reparto forte -5%; senza studio il punto debole vale +4%', () => {
  const g = { key: 'dribble', label: 'Finta e cambio di passo' };
  assert.equal(S.scoutMod392(az[0], prof, g).mod, 0.10);
  assert.equal(S.scoutMod392(az[0], prof, null).mod, 0.04);
  assert.equal(S.scoutMod392({ label: 'Punta il terzino' }, prof, g).mod, 0.04, 'solo la giocata indicata vale il premio pieno');
  assert.equal(S.scoutMod392({ label: 'Colpo di testa' }, prof, null).mod, -0.05);
  assert.equal(S.scoutMod392({ label: 'Uno-due' }, prof, g).mod, 0);
});
test('ogni punto debole ha due frasi concrete', () => {
  for (const k of ['through', 'dribble', 'cross', 'header', 'power', 'finesse']) { assert.equal(S.FRASI392[k].length, 2); for (const f of S.FRASI392[k]) assert.ok(f.length > 20 && f.length < 90, f); }
});
test('col rosso __CPM_NO_STUDIO392 torna tutto come prima', () => {
  W.__CPM_NO_STUDIO392 = 1;
  try {
    assert.equal(S.studiato392({ season: 2, week: 7 }, true), false);
    assert.equal(S.scoutMod392(az[0], prof, { key: 'dribble', label: az[0].label }).cause, 'vecchio');
  } finally { delete W.__CPM_NO_STUDIO392; }
});
