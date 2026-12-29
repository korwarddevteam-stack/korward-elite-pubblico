/* GUARDIANO intercetto-quadro-3734 (giro 3734 PO-3961): passaggio intercettato, nel finale si vedono insieme l'eroe e il pallone portato via.
   Cinque passaggi, esito imposto «intercepted», seme 7, passo fisso: quota degli ultimi 60 fotogrammi dell'esito col pallone (e con l'eroe) dentro lo schermo.
   Misurato: verde pallone 0,97-1,00 in ogni scena · rosso (__CPM_NO_G3734) media 0,00-0,40. Eroe sempre dentro. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = [25, 60, 24, 26, 57];
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const braccio = fl => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'iq3734-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_CASO: '1', CPM_GI: GI.join(), CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {}
    ok(GI.map(g => { const F = (S[g] || []).filter(x => x.ph === 'hl_result').slice(-60); return F.length < 60 ? null : { g, palla: F.filter(f => d(f.b)).length / 60, eroe: F.filter(f => d(f.hf) && d(f.hh)).length / 60 }; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio(',__CPM_NO_G3734')]);
const m = (A, k) => A.reduce((s, x) => s + x[k], 0) / A.length, riga = A => A.map(x => x ? `gi${x.g} ${x.palla.toFixed(2)}` : 'manca').join(' · ');
console.log('VERDE pallone', riga(V)); console.log('ROSSO pallone', riga(R));
const letti = V.every(Boolean) && R.every(Boolean), ok = letti && m(V, 'palla') >= 0.9 && Math.min(...V.map(x => x.palla)) >= 0.7 && Math.min(...V.map(x => x.eroe)) >= 0.95, rosso = letti && m(R, 'palla') <= 0.6;
console.log(!letti ? '❌ NON GIUDICATO: scene mancanti' : `${ok && rosso ? '✅' : '❌'} pallone nel quadro: verde ${m(V, 'palla').toFixed(2)} (>= 0,90), rosso ${m(R, 'palla').toFixed(2)} (<= 0,60) · eroe ${m(V, 'eroe').toFixed(2)}`);
process.exit(ok && rosso ? 0 : 1);
