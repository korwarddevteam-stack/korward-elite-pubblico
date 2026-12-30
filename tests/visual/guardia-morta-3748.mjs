/* GUARDIANO guardia-morta-3748 (giro 3748 PO-3975): a esito mostrato, col pallone uscito o ormai degli avversari, nessun avversario resta accovacciato in guardia.
   Due partite vere a passo fisso (semi 448 e 441). Media degli avversari di movimento con la posa di guardia sopra meta' peso negli ultimi fotogrammi della scena:
   «assist parato» (448 hl 2, 441 hl 3) gli ultimi 12, tiro alto (448 hl 4) gli ultimi 60. Verde <= 0,7, rosso (__CPM_NO_G3748) >= 2,5. Se il motore cambia e il rosso non trova piu' il caso, cercare altri semi. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const PARTITE = [['448', 'seeded', 'Difensore', 4, { 2: 12, 4: 60 }], ['441', 'shot', 'Attaccante', 3, { 3: 12 }]];
const INIT = `(function(){let n=0,era=0;function s(){requestAnimationFrame(s);try{const ph=window.__CPM_PHASE();if(!window.__GU)return;const hl=/^hl_/.test(ph);if(hl&&!era)n++;era=hl;if(ph!=='hl_result')return;const O=window.__CPM_AV1029().filter(a=>a&&a.root&&a.proc&&!a._isGk&&!a._isRef&&a._team==='away');window.__GU.push([n,O.length,O.filter(a=>a._idleDif&&a._idleDif.getEffectiveWeight()>.5).length])}catch(e){}}requestAnimationFrame(s)})()`;
const gioca = ([seme, pol, ruolo, hl], fl) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'gm3748-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_POLITICA: pol, CPM_RUOLO: ruolo, CPM_HL: String(hl), CPM_OGNI: '0', CPM_TETTO: '200000', CPM_INIT: INIT, CPM_ARRAY: '__GU', CPM_W: '412', CPM_H: '915', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = []; try { S = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(Array.isArray(S) ? S : S.__GU || []); }); });
let ok = true, rosso = true, letti = true;
for (const p of PARTITE) { const [V, R] = await Promise.all([gioca(p, ''), gioca(p, ',__CPM_NO_G3748')]);
  for (const [n, k] of Object.entries(p[4])) { const m = S => { const F = S.filter(f => f[0] === +n); return F.length < 60 || F[F.length - 1][1] < 8 ? null : F.slice(-k).reduce((a, f) => a + f[2], 0) / k; }, v = m(V), r = m(R);
    console.log(`seme ${p[0]} hl ${n}: in guardia verde ${v?.toFixed(1)} (<= 0,7) · rosso ${r?.toFixed(1)} (>= 2,5)`); if (v == null || r == null) { letti = false; continue; } if (v > 0.7) ok = false; if (r < 2.5) rosso = false; } }
console.log(!letti ? '❌ NON GIUDICATO: partite incomplete' : `${ok && rosso ? '✅' : '❌'} azione finita, nessuno in guardia: verde ${ok ? 'ok' : 'NO'}, rosso ${rosso ? 'trovato' : 'NON trovato'}`);
process.exit(letti && ok && rosso ? 0 : 1);
