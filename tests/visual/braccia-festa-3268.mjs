#!/usr/bin/env node
/* [giro 3268 · PO-3495] GUARDIANO «le braccia di chi abbraccia non scattano». Gol forzati con film-1700 (corpi accesi, orologio a passo fisso): gi0, gi1, gi5 a intensita' 3 (coro) e gi6, gi45,
   gi78, gi64 a intensita' 1 (gol normale). Per ogni compagno disegnato entro 1,8 u dall'eroe: rotazione dei due omeri rispetto al bacino fra due fotogrammi di fila (1/30 s).
   Verde: mai oltre 45 gradi (misurato 34). Rosso (__CPM_NO_G3268): oltre 90 (misurato 145). Meno di 150 letture in un film = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SONDA = `(()=>{window.__AR=[];const S={};const g=()=>{requestAnimationFrame(g);try{if(window.__CPM_PHASE()!=='hl_result')return;const A=window.__CPM_AV1029(),t=window.__CPM_SCENET,H=A[0].proc.position;
A.forEach((a,i)=>{if(!i||!a||!a.proc||a._team!=='home'||a._isGk)return;const r=a.visualRoot||a.root;if(!r||!r.visible||!a.root.visible||Math.hypot(a.root.position.x-H.x,a.root.position.z-H.z)>1.8)return;
let o=S[i];if(!o||o.r!==r){let sk=null;r.traverseVisible(x=>{if(!sk&&x.isSkinnedMesh&&x.skeleton)sk=x.skeleton;});if(!sk)return;const b=n=>sk.bones.find(q=>q.name===n);o=S[i]={r,P:b('pelvis'),U:[b('upperarm_l'),b('upperarm_r')],p:[null,null],t:-1};}
r.updateMatrixWorld(true);const q1=o.P.getWorldQuaternion(new THREE.Quaternion()).invert();
const an=o.U.map((u,k)=>{const q=q1.clone().multiply(u.getWorldQuaternion(new THREE.Quaternion())),v=o.p[k]&&t>o.t&&t-o.t<0.1?q.angleTo(o.p[k])*57.3:0;o.p[k]=q;return v;});o.t=t;
window.__AR.push([window.__CPM_CURSIT().gi,t,i,an[0],an[1]]);});}catch(e){}};requestAnimationFrame(g);})()`;
const film = (gi, heat, flag) => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'braccia3268-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: 'success', CPM_HEAT: String(heat), CPM_SEC: '8', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_INIT: SONDA, CPM_ARRAY: '__AR', CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); ok(A); }); });
async function braccio(flag) { const F = await Promise.all([film('0,1,5', 3, flag), film('6,45,78,64', 1, flag)]); let max = 0, dove = '';
  for (const R of F) for (const r of R) { const v = Math.max(r[3], r[4]); if (v > max) { max = v; dove = `gi${r[0]} t ${r[1].toFixed(2)} corpo ${r[2]}`; } }
  return { max, dove, n: Math.min(...F.map(R => R.length)) }; }
const f = o => `omero ${o.max.toFixed(0)} gradi in un fotogramma al massimo (${o.dove}) · letture ${o.n}`;
const solo = process.env.CPM_SOLO; let ok = true; const fin = [];
if (solo !== 'rosso') { const V = await braccio(''), b = V.n >= 150 && V.max <= 45; ok = ok && b; fin.push(`VERDE ${b ? 'ok' : 'KO'}: ${f(V)}`); }
if (solo !== 'verde') { const R = await braccio('__CPM_NO_G3268'), b = R.n >= 150 && R.max >= 90; ok = ok && b; fin.push(`ROSSO ${b ? 'ok' : 'KO'}: ${f(R)}`); }
for (const l of fin) console.log(l); console.log(ok ? '✅ braccia-festa-3268 VERDE' : '❌ braccia-festa-3268 ROSSO'); process.exit(ok ? 0 : 1);
