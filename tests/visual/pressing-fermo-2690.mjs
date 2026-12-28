#!/usr/bin/env node
/* [giro 2690 · PO-2917] GUARDIANO «chi fa pressing da fermo non corre sul posto».
   Misurato (banco gi14 «Cross basso teso», seme 42, esito riuscito, 7.999.721): il difensore accanto al pallone libero monta pressing582
   per 6 s quasi fermo (0-0,6 u/s); la clip ha per base la corsetta, il giro 2617 ne tiene il ritmo almeno a 0,5: le gambe calciano l'aria.
   Testimone del gioco __CPM_G2690 (solo banco): fotogrammi del gesto col corpo sotto 0,6 u/s (fermo) e somma del peso del gesto su quei
   fotogrammi (gambe). Bracci: verde e rosso (window.__CPM_NO_G2690), un film ciascuno (il caso e' provocato).
   GIUDICA: peso medio da fermo, verde <= 0,1 e rosso >= 0,5. Meno di 10 fotogrammi da fermo in un braccio = non giudicato.
   USO: node pressing-fermo-2690.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
// Nel gioco il pressing da fermo capita in una corsa su quattro: il banco lo chiede (__CPM_OST2690, il primo corpo fermo monta pressing582), uguale nei due bracci.
const INIT = 'window.__CPM_OST2690=1;window.__G2690A=[];(function L(){try{const W=window.__CPM_G2690;window.__G2690A[0]=W?{n:W.n,fermo:W.fermo,gambe:W.gambe}:null;}catch(e){};requestAnimationFrame(L)})();';
function film(flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/pressing-fermo-2690-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__G2690A', CPM_OUT: out, CPM_SEME: '42', CPM_GI: '14', CPM_ESITO: 'success',
        CPM_SEC: '6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.4', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  film${flags ? ' rosso' : ''} uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true });
      res((A && A[0]) || { n: 0, fermo: 0, gambe: 0 }); });
  });
}
console.log('[pressing-fermo-2690] pressing da fermo: gambe alla posa da fermo, banco gi14 seme 42');
const LAVORI = [() => film(''), () => film('__CPM_NO_G2690')];
const B = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; B[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta */
if (B.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const T = [{ f: 0, g: 0 }, { f: 0, g: 0 }];
B.forEach((b, j) => { const t = T[j % 2]; t.f += b.fermo; t.g += b.gambe; console.log(`  film ${j >> 1} ${j % 2 ? 'rosso' : 'verde'}: gesto ${b.n} fotogrammi, da fermo ${b.fermo}, peso medio da fermo ${b.fermo ? (b.gambe / b.fermo).toFixed(2) : '-'}`); });
if (T[0].f < 10 || T[1].f < 10) { console.log(`NON GIUDICATO: troppo pochi fotogrammi da fermo (verde ${T[0].f}, rosso ${T[1].f})`); process.exit(2); }
const mV = T[0].g / T[0].f, mR = T[1].g / T[1].f, ok = mV <= 0.1 && mR >= 0.5;
console.log(`  peso medio da fermo verde ${mV.toFixed(2)} (<= 0,1) · rosso ${mR.toFixed(2)} (>= 0,5): ${ok ? 'si' : 'NO'}`);
console.log(ok ? 'VERDE' : 'ROSSO'); process.exit(ok ? 0 : 1);
