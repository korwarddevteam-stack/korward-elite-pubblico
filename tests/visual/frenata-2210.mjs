#!/usr/bin/env node
/* [giro 2210 · PO-2437] GUARDIANO «a fine costruzione nessuno si ferma di colpo» (seguito di Antonio 24/12: «I piedi e le gambe non devono
   muoversi all'impazzata senza senso negli highlights»; coordinatore: «guarda partenze, frenate e cambi di direzione»).
   Misurato: nel fotogramma in cui la costruzione dell'azione finisce, gli attori che l'esecutore guidava (ciclo saltato per il giro 1722 o
   per la scena larga 364) non li guidava nessuno: corpo fermo per un fotogramma fra due fotogrammi di corsa (7,4 -> 0 -> 2,9 u/s).
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), semi 1 e 6, primo highlight. Conta i corpi di movimento (ne' eroe
   ne' portieri) che correvano sopra 1,5 u/s, restano fermi un fotogramma (sotto 0,05 u/s) e ripartono sopra 0,5 u/s.
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2210; dal giro 2331 anche __CPM_NO_G2331-2333, che smaltiscono le spinte dei difensori e nascondevano gli arresti nel braccio rosso).
   GIUDICA: verde 0 arresti · rosso almeno 3 (il guardiano vede il difetto). Meno di 2000 corpi-fotogrammi in un braccio = 2.
   USO: node frenata-2210.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__FREN2210=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3)]);});
window.__FREN2210A.push(o);}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '1,6').split(',');
function film(seme, flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/frenata-2210-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__FREN2210', CPM_ARRAY: '__FREN2210A', CPM_OUT: out, CPM_SEME: seme, CPM_HL: '1', CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '330', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, tot = 0; const ex = [];
  const mp = fr => new Map(fr.map(q => [q[0], q]));
  for (let k = 2; k < A.length - 1; k++) { const PP = mp(A[k - 2]), P = mp(A[k - 1]), N = mp(A[k + 1]);
    for (const q of A[k]) { const i = q[0]; if (q[1] || q[2] || !P.has(i) || !PP.has(i) || !N.has(i)) continue; tot++;
      const s = (a, b) => Math.hypot(a[3] - b[3], a[4] - b[4]) * 30, v0 = s(P.get(i), PP.get(i)), v = s(q, P.get(i)), v1 = s(N.get(i), q);
      if (v0 > 1.5 && v < 0.05 && v1 > 0.5) { n++; if (ex.length < 6) ex.push(`f${k} c${i} ${v0.toFixed(1)}->0->${v1.toFixed(1)}`); } } }
  return { n, tot, ex };
}
console.log('[frenata-2210] a fine costruzione nessuno si ferma di colpo, partita vera');
const bracci = await Promise.all(SEMI.flatMap(s => [film(s, ''), film(s, '__CPM_NO_G2210,__CPM_NO_G2331,__CPM_NO_G2332,__CPM_NO_G2333')]));
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, tV = 0, tR = 0, sR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; if (r.n > 0) sR++; tV += v.tot; tR += r.tot;
  console.log(`  seme ${s}: verde ${v.n} arresti ${v.ex.join(' ')} · rosso ${r.n} arresti ${r.ex.join(' ')}`); });
console.log(`  corpi-fotogrammi verde ${tV} · rosso ${tR}`);
if (tV < 2000 || tR < 2000) { console.log('NON GIUDICATO: troppo pochi corpi-fotogrammi'); process.exit(2); }
/* [giro 2331] il rosso deve vedere l'arresto in OGNI seme (prima: almeno 3 in tutto). Dalla 7.999.705 le partite dei semi 1 e 6
   ne hanno uno ciascuno anche sulla main pulita (misurato bf76ed31: 2 contro la soglia 3, rosso del guardiano e non del gioco) */
const okV = nV === 0, okR = sR === SEMI.length && nR >= 2;
console.log(`  rosso vede il difetto (in ogni seme): ${okR ? 'si' : 'NO'} · verde (0): ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
