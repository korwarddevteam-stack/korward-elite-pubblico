#!/usr/bin/env node
/* [giro 2539 · PO-2766] GUARDIANO «al volo il pallone spiove sul piede, non resta ad altezza piede da». Prova da giocatore del 25/12: la volée partiva col pallone fermo.
   Scene di volée forzate (film-1700, corpi accesi, orologio a passo fisso di 33 ms). Misura: da quanto tempo il pallone sta gia' all'altezza del colpo
   (entro 0,2 u) quando parte. Verde: al massimo 0,3 s in ogni scena, col piede entro 0,75 u dal pallone. Rosso (__CPM_NO_G2539): almeno 0,45 s.
   «Non giudicata» = rosso. CPM_GI, CPM_SOLO=verde|rosso, CPM_DETTAGLIO=1. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = process.env.CPM_GI || '88,9';
const SONDA = `window.__VOL=[];(()=>{const g=()=>{requestAnimationFrame(g);try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;
const B=window.__CPM_BALL(),x=B.x-50,z=(B.y-50)*.68,y=B.worldY;let m=9,n='';const a=(window.__CPM_AV1029()||[]).find(q=>q&&q.proc&&q.proc._isHero);
if(a){(a.visualRoot||a.root).traverse(o=>{if(o.isBone&&/^(foot|ball)_[lr]$/i.test(o.name)){const e=o.matrixWorld.elements;m=Math.min(m,Math.hypot(x-e[12],y-e[13],z-e[14]));}});n=a._gName||'';}
window.__VOL.push([window.__CPM_CURSIT().gi,x,y,z,m,window.__CPM_SCENET,n]);}catch(e){}};requestAnimationFrame(g);})();`;
const film = rosso => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'volee2539-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI, CPM_AZ: process.env.CPM_AZ || '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_TOD: 'day',
    CPM_INIT: SONDA, CPM_ARRAY: '__VOL', CPM_FLAGS: '__CPM_NO_G628' + (rosso ? ',__CPM_NO_G2539' : '') } });
  p.on('close', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); ok(Array.isArray(A) ? A : A.__VOL || []); }); });
function misura(A, gi) { const G = A.filter(r => r[0] === gi); let c = -1;
  for (let i = 9; i < G.length; i++) { const a = G[i - 1], b = G[i], dt = b[5] - a[5]; if (dt > 1e-3 && Math.hypot(b[1] - a[1], b[3] - a[3]) / dt > 14) { c = i - 1; break; } }
  if (process.env.CPM_DETTAGLIO) console.log(gi, G.slice(0, 36).map(r => `${(r[5] - G[0][5]).toFixed(2)}:${r[2].toFixed(2)}/${r[4].toFixed(2)}`).join(' '));
  if (c < 0) return null; let i = c; while (i > 0 && Math.abs(G[i - 1][2] - G[c][2]) < 0.2) i--;
  return { fermo: G[c][5] - G[i][5], colpo: G[c][4] }; }
const L = GI.split(',').map(Number), solo = process.env.CPM_SOLO, fin = []; let ok = true;
const [V, R] = await Promise.all([solo === 'rosso' ? null : film(false), solo === 'verde' ? null : film(true)]);
const dice = M => L.map((g, i) => `gi${g} ${M[i] ? `ad altezza piede da ${M[i].fermo.toFixed(2)} s, piede a ${M[i].colpo.toFixed(2)} u` : 'non giudicata'}`).join(' · ');
if (V) { const M = L.map(g => misura(V, g)), b = M.every(m => m && m.fermo <= 0.3 && m.colpo <= 0.75); ok = ok && b; fin.push(`VERDE ${b ? 'ok' : 'KO'}: ${dice(M)}`); }
if (R) { const M = L.map(g => misura(R, g)), b = M.every(Boolean) && Math.min(...M.map(m => m.fermo)) >= 0.45; ok = ok && b; fin.push(`ROSSO ${b ? 'ok' : 'KO'}: ${dice(M)}`); }
for (const l of fin) console.log(l); console.log(ok ? '✅ volee-cade-2539 VERDE' : '❌ volee-cade-2539 ROSSO'); process.exit(ok ? 0 : 1);
