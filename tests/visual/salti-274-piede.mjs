/* [giro 3403] salti-274, IL PIEDE COL PALLONE LONTANO SU UNA SCENA FISSA. Le due partite intere girano a tempo reale: la stessa partita da' 0 o 1 conclusione col pallone lontano secondo
   il carico della macchina, e con 0 la sonda si dichiarava cieca. Qui la scena e' sempre la stessa: partita vera a passo fisso, seme 488 hl 3 «Dai e vai corto», pallone a 17 u all'armo.
   Rende la distanza all'armo, la velocita' massima del pallone nel caricamento (testimone __CPM_VOLO274 del gioco) e il passo piu' lungo del pallone disegnato, in u/s. Scena mancante = null. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__PL74=[];let sc=0,pf='',t0=0,n0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;if(ph==='hl_result'){t0=n;n0=(window.__CPM_VOLO274||[]).length;}pf=ph;}
if(ph==='hl_result'&&sc===3){const b=window.__CPM_G96().bw,A=window.__PL74,w=(window.__CPM_VOLO274||[])[n0];if(!A.length||A[A.length-1].n!==n)A.push({n,t:(n-t0)/1000,bx:b[0],bz:b[2],d0:w?w.d0:null,vmax:w?w.vmax:null});
}}catch(e){}return r;});})();`;
/* [giro 3433 PO-3660] IL PUNTO D'ARRIVO CAMBIA IN VOLO. Scene forzate a passo fisso con un calcio dell'eroe, pallone messo sulla bandierina all'armo (__CPM_CALCIO3433, solo banco). A pochi fotogrammi dal calcio la mira
   passa dal punto logico all'osso del piede: con la retta ricalcolata da capo la differenza finiva in un fotogramma. Velocita' massima del pallone nel caricamento, verde 32,0-32,2 u/s; rosso (__CPM_NO_G3433) 36,6-50,3. */
export const mira3433 = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mi3433-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '0,8,10,45,55,2', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_W: '200', CPM_H: '390',
    CPM_ARRAY: '__CPM_VOLO274', CPM_FLAGS: '__CPM_CALCIO3433' + (rosso ? ',__CPM_NO_G3433' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.filter(a => a.d0 > 20).map(a => a.vmax)); }); });
export const piedeLontano274 = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pl274-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '488', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__PL74', CPM_FLAGS: rosso || '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.t < 1), u = F[F.length - 1]; if (F.length < 20 || !u || u.d0 == null) return fine(null);
    let passo = 0; for (let i = 1; i < F.length; i++) passo = Math.max(passo, Math.hypot(F[i].bx - F[i - 1].bx, F[i].bz - F[i - 1].bz) / Math.max(1e-3, F[i].t - F[i - 1].t));
    fine({ n: F.length, d0: u.d0, vmax: u.vmax, passo: +passo.toFixed(1) }); }); });
