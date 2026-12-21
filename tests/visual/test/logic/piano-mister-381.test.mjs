/* [PO-381] Il piano del mister come sfida di partita: funzioni pure estratte dal frammento vero (src/09) e provate in node. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../src/09-audio-scout-anagrafiche.jsx');
const s = fs.readFileSync(SRC, 'utf8');
const i0 = s.indexOf('const _noPiano381='), i1 = s.indexOf('function testo381(');
const i2 = s.indexOf('\n', s.indexOf('return {titolo:"Piano del mister seguito a metà"', i1));
assert.ok(i0 > 0 && i1 > i0 && i2 > i1, 'funzioni del piano trovate nel sorgente');
const hashStr = (x) => { let h = 5381; for (let i = 0; i < x.length; i++) { h = ((h << 5) + h) ^ x.charCodeAt(i); h = h >>> 0; } return h; };
const F = new Function('hashStr', s.slice(i0, i2) + '\nreturn {PIANI381,PREMIO381,pianoMister381,inLinea381,prova381,giudica381,testo381};')(hashStr);
const prof = (dk, sk) => ({ defWeak: { key: dk }, gkWeak: { key: 'power' }, solid: { key: sk } });
const P = (o = {}) => ({ season: 2, week: 7, ...o });
const opp = { id: 'avv' };

test('il piano viene dal punto debole della loro difesa', () => {
  assert.equal(F.pianoMister381(prof('through', 'aerial'), P(), opp, 'career').key, 'profondita');
  assert.equal(F.pianoMister381(prof('dribble', 'aerial'), P(), opp, 'career').key, 'uomo');
  assert.equal(F.pianoMister381(prof('cross', 'aerial'), P(), opp, 'career').key, 'fasce');
  assert.equal(F.pianoMister381(prof('header', 'tackle'), P(), opp, 'career').key, 'fasce');
});
test('contro chi pressa alto a volte e\' palla a terra, sempre lo stesso per la stessa partita', () => {
  const ks = new Set(); for (let w = 1; w <= 30; w++) ks.add(F.pianoMister381(prof('through', 'press'), P({ week: w }), opp, 'career').key);
  assert.deepEqual([...ks].sort(), ['corto', 'profondita']);
  const a = F.pianoMister381(prof('through', 'press'), P(), opp, 'cup').key, b = F.pianoMister381(prof('through', 'press'), P(), opp, 'cup').key;
  assert.equal(a, b);
});
test('niente piano in provino e Nazionale, e niente piano col compito del big match', () => {
  for (const c of ['trial', 'national', 'nationsCup', 'euroMondiale_ko']) assert.equal(F.pianoMister381(prof('through', 'aerial'), P(), opp, c), null);
  assert.equal(F.pianoMister381(prof('through', 'aerial'), P({ compito876: { s: 2, w: 7 } }), opp, 'career'), null);
  assert.ok(F.pianoMister381(prof('through', 'aerial'), P({ compito876: { s: 2, w: 6 } }), opp, 'career'));
  assert.ok(F.pianoMister381(prof('through', 'aerial'), P({ compito876: { s: 2, w: 7, esito: { ok: true } } }), opp, 'career'));
});
test('la scena mette alla prova il piano solo se c\'e\' una scelta vera', () => {
  const p = F.PIANI381.uomo;
  assert.equal(F.prova381(p, [{ label: '🌀 Dribbling secco' }, { label: '🎯 Passaggio filtrante' }]), true);
  assert.equal(F.prova381(p, [{ label: '🦵 Tiro' }, { label: '🎯 Passaggio' }]), false);
  assert.equal(F.prova381(p, [{ label: '🌀 Dribbling' }, { label: '🌀 Finta e salta' }]), false);
  assert.equal(F.inLinea381(F.PIANI381.profondita, '🎯 Palla filtrante'), true);
  assert.equal(F.inLinea381(F.PIANI381.fasce, '📐 Cross teso dal fondo'), true);
  assert.equal(F.inLinea381(F.PIANI381.corto, '🔁 Uno-due veloce'), true);
});
test('il giudizio: rispettato, ignorato, a meta\', non messo alla prova', () => {
  assert.deepEqual(F.giudica381([]), { esito: 'nonprovato', seguite: 0, occasioni: 0, dT: 0, dV: 0 });
  assert.equal(F.giudica381([true]).esito, 'rispettato'); assert.equal(F.giudica381([true]).dT, 2); assert.equal(F.giudica381([true]).dV, 0.1);
  assert.equal(F.giudica381([true, false]).esito, 'rispettato');
  assert.equal(F.giudica381([true, true]).dV, 0.2);
  assert.equal(F.giudica381([true, true, true]).dT, 3);
  assert.equal(F.giudica381([true, false, false]).esito, 'parziale'); assert.equal(F.giudica381([true, false, false]).dT, 0);
  assert.equal(F.giudica381([false]).esito, 'parziale'); assert.equal(F.giudica381([false]).dT, 0);
  assert.equal(F.giudica381([false, false]).esito, 'ignorato'); assert.equal(F.giudica381([false, false]).dT, -1); assert.equal(F.giudica381([false, false]).dV, 0);
});
test('equilibrio: il premio sta sotto il compito del big match (fiducia +4) e il voto al massimo +0,2', () => {
  for (let m = 0; m < 64; m++) { const L = []; for (let b = 0; b < 6; b++) L.push(!!(m & (1 << b)));
    const g = F.giudica381(L); assert.ok(g.dT <= 3 && g.dT >= -1); assert.ok(g.dV <= 0.2 && g.dV >= 0); }
});
test('i testi dicono numeri veri, con la virgola', () => {
  const t = F.testo381(F.PIANI381.uomo, F.giudica381([true, true, false]));
  assert.match(t.riga, /seguito 2 volte su 3\. Fiducia del mister \+2, voto \+0,2\./);
  assert.match(F.testo381(F.PIANI381.uomo, F.giudica381([false, false])).riga, /mai seguito in 2 occasioni\. Fiducia del mister −1\./);
});
