/* [giro 3403] salti-274, IL PIEDE COL PALLONE LONTANO SU UNA SCENA FISSA. Le due partite intere girano a tempo reale: la stessa partita da' 0 o 1 conclusione col pallone lontano secondo
   il carico della macchina, e con 0 la sonda si dichiarava cieca. Qui le scene sono sempre le stesse, a passo fisso.
   Rende la distanza all'armo, la velocita' massima del pallone nel caricamento (testimone __CPM_VOLO274 del gioco) e il passo piu' lungo del pallone disegnato, in u/s. Scena mancante = null. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
/* [giro 3433 PO-3660] IL PUNTO D'ARRIVO CAMBIA IN VOLO. Scene forzate a passo fisso con un calcio dell'eroe, pallone messo sulla bandierina all'armo (__CPM_CALCIO3433, solo banco). A pochi fotogrammi dal calcio la mira
   passa dal punto logico all'osso del piede: con la retta ricalcolata da capo la differenza finiva in un fotogramma. Velocita' massima del pallone nel caricamento, verde 32,0-32,2 u/s; rosso (__CPM_NO_G3433) 36,6-50,3. */
export const mira3433 = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mi3433-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '0,8,10,45,55,2', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_W: '200', CPM_H: '390',
    CPM_ARRAY: '__CPM_VOLO274', CPM_FLAGS: '__CPM_CALCIO3433' + (rosso ? ',__CPM_NO_G3433' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.filter(a => a.d0 > 20).map(a => a.vmax)); }); });
/* [giro 3651] dalla 7.999.800 la partita del seme 488 non da' piu' quella scena (null). Ora le stesse scene forzate della prova qui sopra: pallone sulla bandierina all'armo, calcio dell'eroe. Il testimone porta distanza e
   velocita' massima del caricamento; il passo piu' lungo si legge sul pallone disegnato (scene.json, un fotogramma ogni 33 ms) nei due secondi dopo. Si tiene la scena peggiore. */
export const piedeLontano274 = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pl274-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '0,8,10', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_W: '200', CPM_H: '390',
    CPM_ARRAY: '__CPM_VOLO274', CPM_FLAGS: '__CPM_CALCIO3433' + (rosso ? ',' + rosso : '') } });
  p.on('exit', () => { let A = [], S = {}; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    A = A.filter(a => a.d0 > 4); if (!A.length) return fine(null);
    let passo = 0, n = 0; for (const F of Object.values(S)) { const D = F.slice(0, 60).filter(f => f.bw), h = D.findIndex((f, i) => i && Math.hypot(f.bw[0] - D[i - 1].bw[0], f.bw[2] - D[i - 1].bw[2]) > 20), Q = h < 0 ? [] : D.slice(h);/* da quando la sonda ha messo il pallone sulla bandierina */ n += Q.length; for (let i = 1; i < Q.length; i++) passo = Math.max(passo, Math.hypot(Q[i].bw[0] - Q[i - 1].bw[0], Q[i].bw[2] - Q[i - 1].bw[2]) * 30); }
    const w = A.reduce((a, c) => c.vmax > a.vmax ? c : a); fine({ n, scene: A.length, d0: w.d0, vmax: w.vmax, passo: +passo.toFixed(1) }); }); });
