#!/usr/bin/env node
/* [giro 2615 · PO-2842] GUARDIANO «chi scappa di corsa guarda dove va».
   Misurato (partite vere, semi 64 hl 1 e 65 hl 2, contrasto dell'eroe fallito): il portatore che salta l'eroe correva a 8-11 u/s col corpo
   girato verso l'eroe fino a 146 gradi dalla corsa, per 15-21 fotogrammi: la regola del giro 650 (il portatore del duello guarda l'eroe)
   valeva anche mentre scappava.
   Misura: contrasti falliti forzati (film-1700, passo fisso 30 fps, corpi accesi; 33 di riscaldamento, poi 34, 35, 136, 138), solo
   fotogrammi dell'esito: ogni corpo di movimento senza gesto, oltre 7 u/s e col corpo a piu' di 100 gradi dalla corsa. Due bracci sulle
   stesse scene: verde e rosso (window.__CPM_NO_G2615). [27/12] Prima erano due partite vere: coi salienti spostati una non dava piu' il caso.
   GIUDICA solo i tratti di oltre 5 fotogrammi di fila (0,17 s) dello stesso corpo: verde al piu' 3 fotogrammi · rosso almeno 20. [giro 3270] Prima
   contava anche la svolta secca di 4 fotogrammi, il tempo che un corpo ci mette a girarsi quando inverte la corsa; il difetto durava 15-21. Meno di 60 fotogrammi di corsa veloce in un braccio = 2.
   USO: node spalle-2615.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__SP2615A=[];(()=>{const g=()=>{requestAnimationFrame(g);try{const p=window.__CPM_PHASE();if(p!=='hl_result')return;const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[],o=[];
A.forEach((a,i)=>{if(!a||!a.root||!a.proc||a._isGk||a._isRef)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),+a.root.rotation.y.toFixed(3),a._locoName||'',0,0,a._gName?1:0]);});
window.__SP2615A.push({p,s:window.__CPM_G96().sk,o});}catch(e){}};requestAnimationFrame(g);})();`;
const SCENE = process.env.CPM_SCENE || '33,34,35,136,138';
const film = flags => new Promise(res => {
  const out = fs.mkdtempSync('/tmp/spalle-2615-');
  const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
    env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__SP2615A', CPM_OUT: out, CPM_GI: SCENE, CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_FLAGS: flags } });
  let err = ''; p.stderr.on('data', d => { err += d; });
  const t = setTimeout(() => p.kill('SIGKILL'), 400000);
  p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
    if (code !== 0 || !fs.existsSync(f)) { console.log(`  ${flags ? 'rosso' : 'verde'}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
    const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
});
function misura(A) {
  let n = 0, f = 0; const ex = []; const prev = new Map(), tr = new Map();
  for (let k = 0; k < A.length; k++) { const fr = A[k]; const vivo = fr.p === 'hl_result';
    for (const r of fr.o) { const q = prev.get(r[0]); prev.set(r[0], { k, r });
      if (!vivo || !q || q.k !== k - 1 || A[k - 1].s !== fr.s || r[7]) continue;
      const vx = (r[1] - q.r[1]) * 30, vz = (r[2] - q.r[2]) * 30, v = Math.hypot(vx, vz); if (v <= 7 || v > 40) continue; n++;
      const off = Math.abs(Math.atan2(Math.sin(Math.atan2(vx, vz) - r[3]), Math.cos(Math.atan2(vx, vz) - r[3]))) * 57.3/* [27/12] col resto della divisione un corpo che aveva fatto piu' di un giro su se stesso leggeva 277 gradi */;
      if (off > 100) { const T = tr.get(r[0]); const m = T && T.k === k - 1 ? T.m + 1 : 1; tr.set(r[0], { k, m }); if (m === 6) f += 6; else if (m > 6) f++; if (ex.length < 4) ex.push(`f${k} c${r[0]} ${r[4]} ${v.toFixed(1)} u/s ${off.toFixed(0)}°`); } } }
  return { n, f, ex };
}
console.log('[spalle-2615] chi scappa di corsa guarda dove va');
const [V, R] = await Promise.all([film(''), film('__CPM_NO_G2615')]);
if (!V || !R) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const v = misura(V), r = misura(R);
console.log(`  verde ${v.f}/${v.n} di schiena alla corsa ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`);
if (v.n < 60 || r.n < 60) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di corsa (verde ${v.n}, rosso ${r.n})`); process.exit(2); }
const okV = v.f <= 3, okR = r.f >= 20;
console.log(`  rosso vede il difetto (>= 20): ${okR ? 'si' : 'NO'} · verde pulito (<= 3): ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
