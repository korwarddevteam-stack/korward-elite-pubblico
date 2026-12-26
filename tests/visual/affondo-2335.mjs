#!/usr/bin/env node
/* [giro 2335 · PO-2562] GUARDIANO «l'eroe che va all'affondo corre, non scivola» (Antonio 25/12: «ora concentriamoci sul realismo, la
   fluidita' dei movimenti»).
   Misurato (partite vere, «Chiusura immediata» inquadrata da vicino, semi 41, 42, 45): la clip allungo582 parte in piedi e ferma
   (l'affondo vero sta fra u 0,40 e 0,62) mentre la radice dell'eroe va verso il pallone a 1-2,6 u/s per 0,5-0,8 s, e dopo l'affondo
   riparte fino a 8 u/s con la posa ancora addosso: il corpo scivola sul prato a gambe ferme.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), fotogrammi d'esito (hl_result) in cui l'eroe suona l'allungo
   FUORI dall'affondo (u < 0,36 o u > 0,72: fino a 0,66 il giro 605 aspetta il piede sul pallone) e la sua radice va a piu' di 1,5 u/s (sotto, la corsa entra in miscela: allungo-605 vuole le gambe del gesto finche' il piede cerca il pallone): «a gambe ferme» se corsa + scatto pesano meno di 0,3.
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2335).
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
(a.run?a.run.getEffectiveWeight():0)+(a._spr252?a._spr252.getEffectiveWeight():0)];});
window.__AF2335A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',r});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '41:1:shot:success:night,42:2:first:fail:day,45:1:shot:fail:day').split(',');
function film(seme, flags) {
  const [s, hl, pol, es, tod] = seme.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/affondo-2335-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__AF2335', CPM_ARRAY: '__AF2335A', CPM_OUT: out, CPM_SEME: s, CPM_HL: hl, CPM_POLITICA: pol,
        CPM_ESITO: es, CPM_TOD: tod, CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '170', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags.includes('2335') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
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
console.log('[affondo-2335] l\'eroe che va all\'affondo corre, non scivola, partita vera');
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2335')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, fV = 0, fR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; fV += v.f; fR += r.f;
  console.log(`  seme ${s}: verde ${v.f}/${v.n} a gambe ferme ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`); });
if (nV < 20 || nR < 20) { console.log(`NON GIUDICATO: troppo pochi fotogrammi d'allungo in moto (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV <= 3, okR = fR >= 20;
console.log(`  a gambe ferme verde ${fV} (<= 3) · rosso ${fR} (>= 20) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
