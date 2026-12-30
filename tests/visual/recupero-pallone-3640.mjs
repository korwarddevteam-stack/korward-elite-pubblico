/* GUARDIANO recupero-pallone-3640 (giro 3640 PO-3867): pallone vinto e finito a un compagno, nel finale si vedono insieme eroe e pallone.
   Sei azioni difensive riuscite, seme 7, passo fisso: quota degli ultimi 60 fotogrammi dell'esito col pallone (e con l'eroe) dentro lo schermo.
   Misurato: verde pallone 1,00 (36 scene su 36 con cinque semi) · rosso (__CPM_NO_G3640) 0,57. Eroe sempre dentro in tutti e due i bracci.
   [giro 3735] Orologio di partenza fisso (CPM_CASO=8): prima la scena cambiava da un giro all'altro. Terzo braccio __CPM_NO_G3735: in gi35 il compagno cambia lato e senza previsione il pallone resta fuori (0,68 contro 0,98). */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = [189, 190, 155, 35, 138, 137];
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const braccio = fl => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'rp3640-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_CASO: '8', CPM_GI: GI.join(), CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {}
    ok(GI.map(g => { const F = (S[g] || []).filter(x => x.ph === 'hl_result').slice(-60); return F.length < 60 ? null : { g, palla: F.filter(f => d(f.b)).length / 60, eroe: F.filter(f => d(f.hf) && d(f.hh)).length / 60 }; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio(',__CPM_NO_G3640')]);
const C = await braccio(',__CPM_NO_G3735,__CPM_NO_G3800')/* giro 3800: la camera che parte prima riporta il pallone nel quadro anche senza la previsione, nel terzo braccio si spegne anche lei */, c35 = A => (A.find(x => x && x.g === 35) || { palla: 9 }).palla;
const m = (A, k) => A.reduce((s, x) => s + x[k], 0) / A.length, riga = A => A.map(x => x ? `gi${x.g} ${x.palla.toFixed(2)}` : 'manca').join(' · ');
console.log('VERDE pallone', riga(V)); console.log('ROSSO pallone', riga(R));
const letti = V.every(Boolean) && R.every(Boolean), ok = letti && m(V, 'palla') >= 0.9 && Math.min(...V.map(x => x.palla)) >= 0.7 && Math.min(...V.map(x => x.eroe)) >= 0.95, rosso = letti && m(R, 'palla') <= 0.75;
console.log(!letti ? '❌ NON GIUDICATO: scene mancanti' : `${ok && rosso ? '✅' : '❌'} pallone nel quadro: verde ${m(V, 'palla').toFixed(2)} (>= 0,90), rosso ${m(R, 'palla').toFixed(2)} (<= 0,75) · eroe ${m(V, 'eroe').toFixed(2)}`);
const g35 = c35(V) >= 0.9 && c35(C) <= 0.8; console.log(`${g35 ? '✅' : '❌'} gi35, compagno che cambia lato: verde ${c35(V).toFixed(2)} (>= 0,90), rosso 3735 ${c35(C).toFixed(2)} (<= 0,80)`);
process.exit(ok && rosso && g35 ? 0 : 1);
