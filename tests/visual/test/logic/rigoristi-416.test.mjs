/* TEST LOGIC — PO-416 LA GERARCHIA DEI TIRATORI (gerarchia416, src/14-motore-possesso.jsx).
   Idea approvata da Antonio il 21/12 alle 09:01 sul questionario («Sì, falla»): primo e secondo rigorista e battitore delle punizioni
   nella scheda Club, usati in partita; l'eroe scala la gerarchia con le prestazioni e quando e' primo tira lui.
   Si giudica in node, senza browser:
   - il primo COMPAGNO e' lo stesso di prima (giro 257 / giro PUN): la gerarchia sposta solo l'eroe;
   - l'eroe appena arrivato non e' primo; un eroe col tiro e i voti di un campione lo e'; migliorare non lo fa mai scendere;
   - patto col mister: primo comunque; Nazionale e provino: invariati (tira l'eroe), nessuna gerarchia;
   - il motore: eroe primo -> batte l'eroe; primo compagno espulso -> batte il SECONDO (anche l'eroe); eroe primo in panchina -> il secondo;
   - rosso window.__CPM_NO_G416: nessuna gerarchia, si torna alla regola di prima. */
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../../lib/harness.mjs';

function carica(win, premi) {
  const src = fs.readFileSync(path.join(ROOT, 'src', '14-motore-possesso.jsx'), 'utf8');
  const i = src.indexOf('/* CMAV-SRC-HEADER-END */');
  const code = src.slice(i + '/* CMAV-SRC-HEADER-END */'.length);
  // eslint-disable-next-line no-new-func
  return Function('decideExecution', 'window', 'premiMotore238', code + '\nreturn {gerarchia416,rigorista257,rigoristaXI257,punizionista,punizionistaXI,creaMotorePossesso};')(undefined, win, premi);
}
const F = carica({}, undefined);
const XI = [
  { name: 'Luca Porta', role: 'Portiere' }, { name: 'Marco Muro', role: 'Difensore' }, { name: 'Paolo Sasso', role: 'Difensore' },
  { name: 'Ivan Fascia', role: 'Terzino' }, { name: 'Ugo Corsa', role: 'Terzino' }, { name: 'Dino Diga', role: 'Mediano' },
  { name: 'Gianni Regia', role: 'Centrocampista' }, { name: 'Tito Fantasia', role: 'Trequartista' }, { name: 'Elia Vento', role: 'Ala' },
  { name: 'Remo Freccia', role: 'Ala' }, { name: 'Eroe Prova', role: 'Centravanti' }];
const eroe = (tiro, ment, voto, fid, forma) => ({ name: 'Eroe Prova', position: 'Attaccante', club: { id: 'c1' },
  stats: { tiro, 'mentalità': ment, tecnica: tiro }, coachTrust: fid, form: forma,
  matchHistory: voto == null ? [] : Array.from({ length: 8 }, () => ({ rating: voto })) });
const GIOVANE = eroe(66, 58, null, 60, 70), CAMPIONE = eroe(90, 84, 7.6, 88, 86);

test('il primo compagno della gerarchia e\' quello di prima (giro 257 / giro PUN)', () => {
  const G = F.gerarchia416(GIOVANE, 'career', XI);
  const r0 = G.rig.find(v => !v.eroe), p0 = G.pun.find(v => !v.eroe);
  assert.strictEqual(r0.i, F.rigoristaXI257(XI));
  assert.strictEqual(p0.i, F.punizionistaXI(XI));
  assert.ok(G.rig.length === 10 && G.pun.length === 10, 'nove compagni di movimento + l\'eroe');
  assert.ok(!G.rig.some(v => /Porta/.test(v.nome)), 'il portiere non e\' in gerarchia');
});

test('l\'eroe appena arrivato non e\' primo, il campione si', () => {
  const g = F.gerarchia416(GIOVANE, 'career', XI), c = F.gerarchia416(CAMPIONE, 'career', XI);
  assert.ok(g.eroeRig >= 3, 'giovane nei rigori: ' + g.eroeRig);
  assert.ok(g.eroePun >= 3, 'giovane nelle punizioni: ' + g.eroePun);
  assert.strictEqual(c.eroeRig, 1); assert.ok(c.eroePun <= 2, 'campione nelle punizioni: ' + c.eroePun);
  const r = F.rigorista257(CAMPIONE, 'career', XI);
  assert.ok(r.eroe && r.g416 && r.sec && !r.sec.eroe, JSON.stringify(r));
  const r2 = F.rigorista257(GIOVANE, 'career', XI);
  assert.ok(!r2.eroe && r2.g416 && r2.sec, JSON.stringify(r2));
});

test('migliorare non fa mai scendere (tiro, voti, fiducia)', () => {
  let ult = 99;
  for (let t = 55; t <= 95; t += 5) { const p = F.gerarchia416(eroe(t, 70, 7, 70, 75), 'career', XI).eroeRig; assert.ok(p <= ult, 'tiro ' + t); ult = p; }
  ult = 99;
  for (let v = 5.8; v <= 8.2; v += 0.3) { const p = F.gerarchia416(eroe(82, 75, v, 70, 75), 'career', XI).eroeRig; assert.ok(p <= ult, 'voto ' + v); ult = p; }
});

test('patto col mister: primo comunque; Nazionale e provino invariati', () => {
  const Fp = carica({}, (p, c) => /^(national|nationsCup|euroMondiale|trial)/.test(c) ? null : { rig: true, piaz: true });
  const G = Fp.gerarchia416(GIOVANE, 'career', XI);
  assert.ok(G.eroeRig === 1 && G.eroePun === 1 && G.patto.rig);
  for (const c of ['national', 'nationsCup', 'euroMondiale_group', 'trial']) {
    assert.strictEqual(F.gerarchia416(GIOVANE, c, XI), null, c);
    assert.ok(F.rigorista257(GIOVANE, c, XI).eroe, c);
  }
});

test('rosso __CPM_NO_G416: niente gerarchia, la regola di prima', () => {
  const R = carica({ __CPM_NO_G416: 1 }, undefined);
  assert.strictEqual(R.gerarchia416(CAMPIONE, 'career', XI), null);
  const r = R.rigorista257(CAMPIONE, 'career', XI);
  assert.ok(!r.eroe && !r.g416 && r.i === R.rigoristaXI257(XI), JSON.stringify(r));
});

/* il motore: chi va sul dischetto */
const NOMI = ['PORTA', 'MURO', 'SASSO', 'FASCIA', 'CORSA', 'DIGA', 'REGIA', 'FANTASIA', 'VENTO', 'FRECCIA'];
const gio = () => [[8, 50, 1], [18, 12], [18, 38], [18, 62], [18, 88], [38, 25], [38, 50], [38, 75], [55, 22], [55, 78]]
  .map((p, i) => ({ team: 'home', gk: !!p[2], name: NOMI[i], rl: i === 0 ? 'GK' : i <= 4 ? 'DF' : i <= 7 ? 'MF' : 'AT', x: p[0], y: p[1] }))
  .concat([[95, 50, 1], [82, 12], [82, 38], [82, 62], [82, 88], [62, 25], [62, 50], [62, 75], [48, 20], [48, 50], [48, 80]]
    .map((p, i) => ({ team: 'away', gk: !!p[2], name: 'A' + i, rl: i === 0 ? 'GK' : i <= 4 ? 'DF' : i <= 7 ? 'MF' : 'AT', x: p[0], y: p[1] })));
function dischetto(Fm, rig257, opz = {}) {
  const M = Fm.creaMotorePossesso({ v2: true, seed: 4161, giocatori: gio(), eroe: { name: 'EROE', x: 58, y: 50, ovr: 80, attivo: opz.attivo !== false, rig257 }, forza: { home: 70, away: 66 } });
  M.tick({ min: 1 });
  if (opz.rosso != null) { M._S.cartellini = M._S.cartellini || {}; M._S.cartellini[opz.rosso] = { r: 1 }; }
  M.chiedi.piazzato({ kind: 'pen', x: 89, y: 50 });
  const b = M._S.fermo ? M._S.fermo.batt : null;
  return b === M.HERO ? 'EROE' : (b != null ? M._g[b].name : null);
}
test('motore: il dischetto segue la gerarchia', () => {
  assert.strictEqual(dischetto(F, { eroe: true, g416: true, sec: { i: 9, cog: 'FRECCIA' } }), 'EROE', 'eroe primo');
  assert.strictEqual(dischetto(F, { eroe: true, g416: true, sec: { i: 9, cog: 'FRECCIA' } }, { attivo: false }), 'FRECCIA', 'eroe primo in panchina -> il secondo');
  assert.strictEqual(dischetto(F, { i: 7, cog: 'FANTASIA', g416: true, sec: { eroe: true } }), 'FANTASIA', 'compagno primo');
  assert.strictEqual(dischetto(F, { i: 7, cog: 'FANTASIA', g416: true, sec: { eroe: true } }, { rosso: 7 }), 'EROE', 'primo espulso -> l\'eroe secondo');
  assert.strictEqual(dischetto(F, { i: 7, cog: 'FANTASIA', g416: true, sec: { i: 5, cog: 'DIGA' } }, { rosso: 7 }), 'DIGA', 'primo espulso -> il compagno secondo');
  const R = carica({ __CPM_NO_G416: 1 }, undefined);
  assert.notStrictEqual(dischetto(R, { eroe: true, g416: true, sec: { i: 9, cog: 'FRECCIA' } }, { attivo: false }) === 'FRECCIA' &&
    dischetto(R, { i: 7, cog: 'FANTASIA', g416: true, sec: { i: 5, cog: 'DIGA' } }, { rosso: 7 }) === 'DIGA', true, 'col rosso il secondo non vale');
});
