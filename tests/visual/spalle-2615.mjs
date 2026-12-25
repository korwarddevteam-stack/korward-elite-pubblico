#!/usr/bin/env node
/* [giro 2615 · PO-2842] GUARDIANO «chi scappa di corsa guarda dove va».
   Misurato (partite vere, semi 64 hl 1 e 65 hl 2, contrasto dell'eroe fallito): il portatore che salta l'eroe correva a 8-11 u/s col corpo
   girato verso l'eroe fino a 146 gradi dalla corsa, per 15-21 fotogrammi: la regola del giro 650 (il portatore del duello guarda l'eroe)
   valeva anche mentre scappava.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), nell'esito, ogni corpo di movimento senza gesto,
   oltre 7 u/s e col corpo a piu' di 100 gradi dalla corsa. Due bracci sulle stesse partite: verde e rosso (window.__CPM_NO_G2615).
   GIUDICA: verde al piu' 3 fotogrammi (una svolta vera) · rosso almeno 8. Meno di 60 fotogrammi di corsa veloce in un braccio = 2.
   USO: node spalle-2615.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__SP2615=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root||!a.proc||a._isGk||a._isRef)return;let vis=true;for(let q=a.root;q;q=q.parent)if(q.visible===false){vis=false;break;}if(!vis)return;
o.push([i,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),+a.root.rotation.y.toFixed(3),a._locoName||'',a._mx469?a._mx469.f:-1,a._mx469?a._mx469.c:-1,a._gName?1:0]);});
window.__SP2615A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',o});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '64:1:last:fail:day,65:2:first:fail:night').split(',');
function film(seme, flags) {
  const [s, hl, pol, es, tod] = seme.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/spalle-2615-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__SP2615', CPM_ARRAY: '__SP2615A', CPM_OUT: out, CPM_SEME: s, CPM_HL: hl, CPM_POLITICA: pol,
        CPM_ESITO: es, CPM_TOD: tod, CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '320', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags.includes('2615') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, f = 0; const ex = []; const prev = new Map();
  for (let k = 0; k < A.length; k++) { const fr = A[k]; const vivo = fr.p === 'hl_result';
    for (const r of fr.o) { const q = prev.get(r[0]); prev.set(r[0], { k, r });
      if (!vivo || !q || q.k !== k - 1 || r[7]) continue;
      const vx = (r[1] - q.r[1]) * 30, vz = (r[2] - q.r[2]) * 30, v = Math.hypot(vx, vz); if (v <= 7 || v > 40) continue; n++;
      const off = Math.abs(((Math.atan2(vx, vz) - r[3] + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 57.3;
      if (off > 100) { f++; if (ex.length < 4) ex.push(`f${k} c${r[0]} ${r[4]} ${v.toFixed(1)} u/s ${off.toFixed(0)}°`); } } }
  return { n, f, ex };
}
console.log('[spalle-2615] chi scappa di corsa guarda dove va, partita vera');
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2615')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, fV = 0, fR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; fV += v.f; fR += r.f;
  console.log(`  seme ${s}: verde ${v.f}/${v.n} di schiena alla corsa ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`); });
if (nV < 60 || nR < 60) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di corsa (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV <= 3, okR = fR >= 8;
console.log(`  di schiena alla corsa verde ${fV} (<= 3) · rosso ${fR} (>= 8) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
