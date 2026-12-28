#!/usr/bin/env node
/* [giro 2335 · PO-2562] GUARDIANO «l'eroe che va all'affondo corre, non scivola» (Antonio 25/12: «ora concentriamoci sul realismo, la
   fluidita' dei movimenti»).
   Misurato (partite vere, «Chiusura immediata» inquadrata da vicino, semi 41, 42, 45): la clip allungo582 parte in piedi e ferma
   (l'affondo vero sta fra u 0,40 e 0,62) mentre la radice dell'eroe va verso il pallone a 1-2,6 u/s per 0,5-0,8 s, e dopo l'affondo
   riparte fino a 8 u/s con la posa ancora addosso: il corpo scivola sul prato a gambe ferme.
   Misura: film-1700 (scene forzate a passo fisso 30 fps, corpi accesi), fotogrammi d'esito (hl_result) in cui l'eroe suona l'allungo
   FUORI dall'affondo (u < 0,36 o u > 0,72: fino a 0,66 il giro 605 aspetta il piede sul pallone) e la sua radice va a piu' di 1,5 u/s (sotto, la corsa entra in miscela: allungo-605 vuole le gambe del gesto finche' il piede cerca il pallone): «a gambe ferme» se corsa + scatto pesano meno di 0,3.
   Due bracci sulle stesse scene: verde (gioco) e rosso (window.__CPM_NO_G2335).
   GIUDICA (strisce di almeno 4 fotogrammi a gambe ferme): verde al piu' 3 fotogrammi in tutto · rosso almeno 20. Meno di 20 fotogrammi d'allungo in moto in un braccio = 2.
   USO: node affondo-2335.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__AF2335=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];let r=null;
A.forEach(a=>{if(!a||!a.root||!a.proc||!a.proc._isHero)return;const g=a._gAct,c=g&&g.getClip&&g.getClip();
r=[+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),a._gName||'',c?+(g.time/Math.max(1e-3,c.duration)).toFixed(3):-1,
[...new Set([a.run,a._runFwd,a._spr252,...Object.values(a._locoActs||{})])].reduce((t,q)=>t+(q&&q.getEffectiveWeight&&q.isRunning()?q.getEffectiveWeight():0),0)/* [giro 3367] tutte le andature: al cambio fra corsa e passo indietro quella vecchia sfuma ancora */];});
window.__AF2335A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',r});}catch(e){}return 0;};
(()=>{window.__AF2335A=[];const l=()=>{window.__AF2335();requestAnimationFrame(l)};requestAnimationFrame(l)})();`;
/* [giro 3367] SCENE FORZATE invece di tre partite vere: su GitHub i film delle partite superavano i 9 minuti e il controllo non giudicava. Le quattro scene difensive in cui
   l'eroe va all'affondo e non ci arriva (azione 0, esito fallito): 65-70 fotogrammi d'allungo in moto, nel rosso tutti a gambe ferme. */
const SEMI = (process.env.CPM_SEMI || '157,33,45,132').split(',');
function film(gi, flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/affondo-2335-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__AF2335A', CPM_OUT: out, CPM_GI: gi, CPM_AZ: '0',
        CPM_ESITO: 'fail', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  scena ${gi}${flags.includes('2335') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  /* conta solo le strisce di almeno 4 fotogrammi (0,13 s) a gambe ferme: i primi 2-3 fotogrammi di una partenza sono la miscela che sale */
  let n = 0, f = 0, run = []; const ex = [];
  const chiudi = () => { if (run.length >= 4) { f += run.length; if (ex.length < 4) ex.push(run[0] + ` x${run.length}`); } run = []; };
  for (let k = 1; k < A.length; k++) { const a = A[k], b = A[k - 1];
    if (a.p !== 'hl_result' || b.p !== 'hl_result' || !a.r || !b.r || a.r[2] !== 'allungo' || (a.r[3] >= 0.36 && a.r[3] <= 0.72)) { chiudi(); continue; }
    const v = Math.hypot(a.r[0] - b.r[0], a.r[1] - b.r[1]) * 30; if (v <= 1.5 || v > 40) { chiudi(); continue; } n++;
    if (a.r[4] < 0.3) run.push(`f${k} u${a.r[3]} ${v.toFixed(1)} u/s gambe ${a.r[4].toFixed(2)}`); else chiudi(); }
  chiudi(); return { n, f, ex };
}
console.log('[affondo-2335] l\'eroe che va all\'affondo corre, non scivola, scene forzate');
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2335')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri()]); }/* due film alla volta */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, fV = 0, fR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; fV += v.f; fR += r.f;
  console.log(`  scena ${s}: verde ${v.f}/${v.n} a gambe ferme ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`); });
if (nV < 20 || nR < 20) { console.log(`NON GIUDICATO: troppo pochi fotogrammi d'allungo in moto (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV <= 3, okR = fR >= 20;
console.log(`  a gambe ferme verde ${fV} (<= 3) · rosso ${fR} (>= 20) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
