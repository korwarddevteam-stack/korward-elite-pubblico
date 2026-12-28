#!/usr/bin/env node
/* [giro 2337 · PO-2564] GUARDIANO «il disappunto dell'eroe si fa da fermo» (Antonio 25/12: «ora concentriamoci sul realismo, la
   fluidita' dei movimenti»).
   Misurato (partite vere, tiro sbagliato, semi 57 hl 2 e 59 hl 3): durante il gesto «miss» (mani alla testa, gambe ferme dal giro 1029)
   la radice dell'eroe continuava a inseguire il suo punto a 1,0-1,4 u/s, spesso all'indietro; finito il gesto scivolava ancora a 0,6 u/s
   con le gambe del riposo.
   Misura: film-1700 (scene del catalogo 8, 11 e 16 con tiro sbagliato, passo fisso 30 fps, corpi accesi; dal giro 3137: i semi 57 e 59 oggi
   danno altre azioni, 0 fotogrammi di disappunto su uno dei due, e il controllo durava 13 minuti invece di 1), fotogrammi d'esito (hl_result) dell'eroe col gesto «miss» (dal
   quarto in poi: i primi tre smaltiscono lo slancio) o subito dopo (corsa + scatto sotto 0,3) con la radice oltre 0,4 u/s.
   Due bracci sulle stesse scene: verde (gioco) e rosso (window.__CPM_NO_G2337).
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
window.__DS2337A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',r});}catch(e){}return 0;};(function(){function st(){requestAnimationFrame(st);window.__DS2337();}requestAnimationFrame(st);})();`;
const SCENE = process.env.CPM_SCENE || '8,11,16';
function film(flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/disappunto-2337-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__DS2337A', CPM_OUT: out, CPM_SEME: '1', CPM_GI: SCENE, CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_SEC: '8', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  ${flags.includes('2337') ? 'rosso' : 'verde'}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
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
console.log('[disappunto-2337] il disappunto dell\'eroe si fa da fermo');
const bracci = await Promise.all([film('__CPM_J469'), film('__CPM_J469,__CPM_NO_G2337')]);
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const [v, r] = bracci.map(misura), nV = v.n, nR = r.n, fV = v.f, fR = r.f;
console.log(`  scene ${SCENE}: verde ${fV}/${nV} in moto ${v.ex.join(' · ')} | rosso ${fR}/${nR} ${r.ex.slice(0, 2).join(' · ')}`);
if (nV < 15 || nR < 15) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di disappunto (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV <= 3, okR = fR >= 12;
console.log(`  in moto verde ${fV} (<= 3) · rosso ${fR} (>= 12) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
