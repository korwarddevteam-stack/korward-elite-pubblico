#!/usr/bin/env node
/* [giro 2337 · PO-2564] GUARDIANO «il disappunto dell'eroe si fa da fermo» (Antonio 25/12: «ora concentriamoci sul realismo, la
   fluidita' dei movimenti»).
   Misurato (partite vere, tiro sbagliato, semi 57 hl 2 e 59 hl 3): durante il gesto «miss» (mani alla testa, gambe ferme dal giro 1029)
   la radice dell'eroe continuava a inseguire il suo punto a 1,0-1,4 u/s, spesso all'indietro; finito il gesto scivolava ancora a 0,6 u/s
   con le gambe del riposo.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), fotogrammi d'esito (hl_result) dell'eroe col gesto «miss» (dal
   quarto in poi: i primi tre smaltiscono lo slancio) o subito dopo (corsa + scatto sotto 0,3) con la radice oltre 0,4 u/s.
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2337).
   GIUDICA: verde al piu' 3 fotogrammi · rosso almeno 12. Meno di 15 fotogrammi di disappunto in un braccio = 2.
   USO: node disappunto-2337.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__DS2337=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];let r=null;
A.forEach(a=>{if(!a||!a.root||!a.proc||!a.proc._isHero)return;const g=a._gAct,c=g&&g.getClip&&g.getClip();
r=[+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),a._gName||'',c?+(g.time/Math.max(1e-3,c.duration)).toFixed(3):-1,
(a.run?a.run.getEffectiveWeight():0)+(a._spr252?a._spr252.getEffectiveWeight():0)];});
window.__DS2337A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',r});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '57:2:shot:fail:night,59:3:last:success:dusk').split(',');
function film(seme, flags) {
  const [s, hl, pol, es, tod] = seme.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/disappunto-2337-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__DS2337', CPM_ARRAY: '__DS2337A', CPM_OUT: out, CPM_SEME: s, CPM_HL: hl, CPM_POLITICA: pol,
        CPM_ESITO: es, CPM_TOD: tod, CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '230', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags.includes('2337') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, f = 0, inMiss = 0, dopo = 0; const ex = [];
  for (let k = 1; k < A.length; k++) { const a = A[k], b = A[k - 1];
    if (a.p !== 'hl_result' || b.p !== 'hl_result' || !a.r || !b.r) { inMiss = 0; dopo = 0; continue; }
    const v = Math.hypot(a.r[0] - b.r[0], a.r[1] - b.r[1]) * 30; if (v > 40) continue;
    let conta = false;
    if (a.r[2] === 'miss') { inMiss++; dopo = 1; if (inMiss > 3) { n++; conta = true; } }
    else { inMiss = 0; if (dopo && !a.r[2] && a.r[4] < 0.3) { n++; conta = true; } else dopo = 0; }
    if (conta && v > 0.4) { f++; if (ex.length < 4) ex.push(`f${k} ${a.r[2] || 'dopo'} ${v.toFixed(1)} u/s`); } }
  return { n, f, ex };
}
console.log('[disappunto-2337] il disappunto dell\'eroe si fa da fermo, partita vera');
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2337')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, fV = 0, fR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; fV += v.f; fR += r.f;
  console.log(`  seme ${s}: verde ${v.f}/${v.n} in moto ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`); });
if (nV < 15 || nR < 15) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di disappunto (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV <= 3, okR = fR >= 12;
console.log(`  in moto verde ${fV} (<= 3) · rosso ${fR} (>= 12) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
