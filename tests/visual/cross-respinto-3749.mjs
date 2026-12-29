/* GUARDIANO cross-respinto-3749 (giro 3749 PO-3976): il difensore respinge il cross e se ne va col pallone: eroe e pallone restano nel quadro, con la camera davanti ai cartelloni.
   Banco a passo fisso, gi96 «Cross al centro da fondo» fallito, highlight normale, semi 52, 61 e 7, partenza fissa. Ultimi 1,9 s dell'esito: quota di fotogrammi con pallone e testa dell'eroe dentro il quadro (verde >= 0,7 in ognuno: a tratti il pallone e' fuori per mezzo secondo mentre la camera gira,
   rosso __CPM_NO_G3749 <= 0,5 in almeno due su tre) e camera mai oltre x 49,9 (i cartelloni di fondo stanno a 50,2). */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = (seme, fl) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cr3749-'));
  execFile('node', ['film-1700.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_OUT: d, CPM_CASO: '1', CPM_SEME: seme, CPM_GI: '96', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + fl } }, () => {
    let S = []; try { S = JSON.parse(fs.readFileSync(d + '/scene.json'))['96'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(g => g && g.ph === 'hl_result' && g.b && g.hh && g.c).slice(-58), dentro = g => Math.abs(g.b[0]) < 0.97 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.95 && Math.abs(g.hh[1]) < 0.95;
    ok(T.length < 58 ? null : { q: T.filter(dentro).length / 58, x: Math.max(...T.map(g => g.c[0])) }); }); });
let ok = true, rossi = 0, letti = true;
for (const s of ['52', '61', '7']) { const [v, r] = await Promise.all([film(s, ''), film(s, ',__CPM_NO_G3749')]); if (!v || !r) { letti = false; continue; }
  console.log(`seme ${s}: insieme verde ${v.q.toFixed(2)} (>= 0,70) · rosso ${r.q.toFixed(2)} (<= 0,50) · camera verde fino a x ${v.x.toFixed(1)} (<= 49,9)`); if (v.q < 0.7 || v.x > 49.9) ok = false; if (r.q <= 0.5) rossi++; }
console.log(!letti ? '❌ NON GIUDICATO: scene incomplete' : `${ok && rossi > 1 ? '✅' : '❌'} cross respinto, eroe e pallone nel quadro: verde ${ok ? 'ok' : 'NO'}, rosso trovato ${rossi} volte su 3`);
process.exit(letti && ok && rossi > 1 ? 0 : 1);
