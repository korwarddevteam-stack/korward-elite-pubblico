/* GUARDIANO scambio-quadro-3643 (giro 3643 PO-3870): nello scambio col compagno il pallone resta nel quadro.
   Cinque azioni riuscite, seme 7, passo fisso: quota di fotogrammi da 0,4 a 1,8 s dell'esito col pallone fuori dallo schermo.
   Misurato: verde 0,01 · rosso (__CPM_NO_G3643) 0,30, fino a 0,60 in una scena (nel censimento, in altro ordine, 0,85): il compagno stava 20-30 u dietro l'eroe e il pallone andava dietro la camera. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = [186, 27, 180, 121, 37];
const braccio = fl => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'sq3643-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_GI: GI.join(), CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {}
    ok(GI.map(g => { const F = (S[g] || []).filter(x => x.ph === 'hl_result').slice(12, 54); return F.length < 42 ? null : F.filter(f => !(f.b && f.b[2] < 1 && Math.abs(f.b[0]) <= 1 && Math.abs(f.b[1]) <= 1)).length / F.length; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio(',__CPM_NO_G3643')]);
const m = A => A.reduce((s, x) => s + x, 0) / A.length, riga = A => GI.map((g, i) => `gi${g} ${A[i] == null ? 'manca' : A[i].toFixed(2)}`).join(' · ');
console.log('VERDE fuori quadro', riga(V)); console.log('ROSSO fuori quadro', riga(R));
const letti = [...V, ...R].every(x => x != null), ok = letti && m(V) <= 0.1, rosso = letti && m(R) >= 0.2;
console.log(!letti ? '❌ NON GIUDICATO: scene mancanti' : `${ok && rosso ? '✅' : '❌'} pallone fuori quadro: verde ${m(V).toFixed(2)} (<= 0,10), rosso ${m(R).toFixed(2)} (>= 0,20)`);
process.exit(ok && rosso ? 0 : 1);
