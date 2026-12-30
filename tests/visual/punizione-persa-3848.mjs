/* GUARDIANO punizione-persa-3848 (giro 3848 PO-4075): punizione messa in area e presa da loro, nel finale si vedono insieme l'eroe e il pallone portato via.
   Banco a passo fisso, gi13 e gi51 (terza azione), esito imposto «intercepted», due partenze: quota degli ultimi 60 fotogrammi dell'esito col pallone (e con l'eroe) dentro lo schermo.
   Misurato: verde pallone 0,82-0,88 (la camera gira in circa 0,3 s) ed eroe 1,00 · rosso (__CPM_NO_G3848) pallone 0,02-0,05. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = [13, 51], CASI = ['1', '2'];
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = (caso, fl) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3848-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_CASO: caso, CPM_GI: GI.join(), CPM_AZ: '2', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {}
    ok(GI.map(g => { const F = (S[g] || []).filter(x => x.ph === 'hl_result').slice(-60); return F.length < 60 ? null : { n: `gi${g}/${caso}`, palla: F.filter(f => d(f.b)).length / 60, eroe: F.filter(f => d(f.hf) && d(f.hh)).length / 60 }; })); }); });
const V = [], R = []; for (const c of CASI) { const [v, r] = await Promise.all([film(c, ''), film(c, ',__CPM_NO_G3848')]); V.push(...v); R.push(...r); }
const riga = A => A.map(x => x ? `${x.n} pallone ${x.palla.toFixed(2)} eroe ${x.eroe.toFixed(2)}` : 'manca').join(' · ');
console.log('VERDE', riga(V)); console.log('ROSSO', riga(R));
const letti = V.every(Boolean) && R.every(Boolean), ok = letti && V.every(x => x.palla >= 0.75 && x.eroe >= 0.95), rosso = letti && R.reduce((s, x) => s + x.palla, 0) / R.length <= 0.6;
console.log(!letti ? '❌ NON GIUDICATO: scene mancanti' : `${ok && rosso ? '✅' : '❌'} punizione-persa-3848: verde ${ok ? 'buono' : 'NO'} (pallone >= 0,75, eroe >= 0,95 in ogni scena), rosso ${rosso ? 'separa' : 'NON separa'} (media pallone <= 0,60)`);
process.exit(ok && rosso ? 0 : 1);
