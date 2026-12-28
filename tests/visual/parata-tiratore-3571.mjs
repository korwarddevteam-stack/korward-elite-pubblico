/* [giro 3571 · PO-3798] ASSIST PARATO: VISTA LA PARATA LA CAMERA TORNA SU CHI HA TIRATO.
   Partita vera a passo fisso (film-1700, seme 704, primo saliente, di giorno), un braccio verde e uno rosso. Testimone __CPM_W1807 (fotogramma disegnato): negli ultimi 30 fotogrammi da 33 ms del quadro sul compagno si conta
   la quota col tiratore dentro lo schermo (|x| <= 0,9) e con almeno un palo in vista. Verde: tutte e due >= 0,95, e prima il portiere si e' visto parare (primo mezzo secondo dopo la respinta, >= 0,95).
   Rosso (__CPM_NO_G3571): tiratore <= 0,1. Meno di 60 fotogrammi dopo la respinta = non giudicato = rosso. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3571-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '704', CPM_HL: '1', CPM_POLITICA: 'last', CPM_TOD: 'day', CPM_SEC: '6', CPM_OGNI: '400', CPM_ARRAY: '__CPM_W1807', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + flag }, timeout: 170000 }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  A = A.filter(a => a.on); const i = A.findIndex(a => a.pa === 'deflect'); if (i < 0 || A.length - i < 60) return ok({ n: i < 0 ? 0 : A.length - i });
  const F = A.slice(-30), q = (L, f) => +(L.filter(f).length / L.length).toFixed(2), v = p => p && p[2] < 1 && Math.abs(p[0]) <= .9;
  ok({ n: A.length - i, tiratore: q(F, a => a.m && v(a.m[0]) && v(a.m[1])), palo: q(F, a => v(a.p[0]) || v(a.p[1])), parata: q(A.slice(i, i + 15), a => v(a.g)) }); }); });
const [v, r] = await Promise.all([film(''), film(',__CPM_NO_G3571')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (v.n < 60) E.push('verde: non giudicato'); else { if (v.tiratore < .95 || v.palo < .95) E.push('verde: tiratore o porta fuori quadro'); if (v.parata < .95) E.push('verde: la parata non si vede'); } if (r.n < 60) E.push('rosso: non giudicato'); else if (r.tiratore > .1) E.push('rosso: CIECO');
console.log(E.length ? '❌ parata-tiratore-3571: ' + E.join(' · ') : '✅ parata-tiratore-3571'); process.exit(E.length ? 1 : 0);
