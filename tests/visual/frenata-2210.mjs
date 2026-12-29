#!/usr/bin/env node
/* [giro 2210 · PO-2437] GUARDIANO «a fine costruzione nessuno si ferma di colpo» (seguito di Antonio 24/12: «I piedi e le gambe non devono
   muoversi all'impazzata senza senso negli highlights»; coordinatore: «guarda partenze, frenate e cambi di direzione»).
   Misurato: nel fotogramma in cui la costruzione dell'azione finisce, gli attori che l'esecutore guidava (ciclo saltato per il giro 1722 o
   per la scena larga 364) non li guidava nessuno: corpo fermo per un fotogramma fra due fotogrammi di corsa (7,4 -> 0 -> 2,9 u/s).
   Misura: scene d'attacco forzate (film-1700, passo fisso 30 fps, corpi accesi; 42 di riscaldamento, poi 102, 120, 125, 130), solo fotogrammi
   dell'esito. Conta i corpi di movimento (ne' eroe ne' portieri) che correvano sopra 1,5 u/s, restano fermi un fotogramma (sotto 0,05 u/s) e
   ripartono sopra 0,5 u/s. Due bracci sulle stesse scene: verde (gioco) e rosso (window.__CPM_NO_G2210; dal giro 2331 anche __CPM_NO_G2331-2333).
   [giro 3267] aggiunte 100 e 121: col codice della 777 gi120-130 non mostrano piu' il difetto nemmeno col rosso (oggi 102, 100, 121).
   [27/12] Prima erano due partite vere (semi 1 e 6): coi salienti spostati il rosso ne vedeva uno solo e i corpi non bastavano.
   [giro 3680] dalla 804 il rosso ne vedeva 2 su 102-130: tolte 102, 125 e 130, aggiunte 27, 186, 24 e 84. Fuori di proposito gi91: li' un compagno si ferma un fotogramma mentre stacca di testa (24 cm per andare sul pallone), non e' questo difetto.
   [giro 3683] il rosso oscillava fra 2 e 3 (una volta su tre sotto soglia): censite 76 scene, tolte 121, 24, 84 e 120, aggiunte 83, 87, 16, 46 e 95. Soglie uguali.
   GIUDICA: verde 0 arresti · rosso almeno 3 in tutto e in almeno 2 scene. Meno di 1500 corpi-fotogrammi in un braccio = 2. ~40 secondi.
   USO: node frenata-2210.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__FREN2210A=[];(()=>{const g=()=>{requestAnimationFrame(g);try{if(window.__CPM_PHASE()!=='hl_result')return;const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[],o=[];
A.forEach((a,i)=>{if(!a||!a.root)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3)]);});
window.__FREN2210A.push({k:window.__CPM_G96().sk,o});}catch(e){}};requestAnimationFrame(g);})();`;
const SCENE = process.env.CPM_SCENE || '42,100,27,186,83,87,16,46,95';
const film = flags => new Promise(res => {
  const out = fs.mkdtempSync('/tmp/frenata-2210-');
  const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
    env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__FREN2210A', CPM_OUT: out, CPM_GI: SCENE, CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_FLAGS: flags } });
  let err = ''; p.stderr.on('data', d => { err += d; });
  const t = setTimeout(() => p.kill('SIGKILL'), 400000);
  p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
    if (code !== 0 || !fs.existsSync(f)) { console.log(`  ${flags ? 'rosso' : 'verde'}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
    const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
});
const mp = fr => new Map(fr.o.map(q => [q[0], q])), s = (a, b) => Math.hypot(a[3] - b[3], a[4] - b[4]) * 30;
function misura(A) {
  let n = 0, tot = 0; const ex = [], sc = new Set();
  for (let k = 2; k < A.length - 1; k++) { if (A[k - 2].k !== A[k + 1].k) continue; const PP = mp(A[k - 2]), P = mp(A[k - 1]), N = mp(A[k + 1]);
    for (const q of A[k].o) { const i = q[0]; if (q[1] || q[2] || !P.has(i) || !PP.has(i) || !N.has(i)) continue; tot++;
      const v0 = s(P.get(i), PP.get(i)), v = s(q, P.get(i)), v1 = s(N.get(i), q);
      if (v0 > 1.5 && v < 0.05 && v1 > 0.5) { n++; sc.add(A[k].k); if (ex.length < 6) ex.push(`${A[k].k} c${i} ${v0.toFixed(1)}->0->${v1.toFixed(1)}`); } } }
  return { n, tot, sc: sc.size, ex };
}
console.log('[frenata-2210] a fine costruzione nessuno si ferma di colpo');
const [V, R] = await Promise.all([film(''), film('__CPM_NO_G2210,__CPM_NO_G2331,__CPM_NO_G2332,__CPM_NO_G2333')]);
if (!V || !R) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const v = misura(V), r = misura(R);
console.log(`  verde ${v.n} arresti ${v.ex.join(' ')} · rosso ${r.n} arresti in ${r.sc} scene ${r.ex.join(' ')}`);
console.log(`  corpi-fotogrammi verde ${v.tot} · rosso ${r.tot}`);
if (v.tot < 1500 || r.tot < 1500) { console.log('NON GIUDICATO: troppo pochi corpi-fotogrammi'); process.exit(2); }
const okV = v.n === 0, okR = r.n >= 3 && r.sc >= 2;
console.log(`  rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde (0): ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
