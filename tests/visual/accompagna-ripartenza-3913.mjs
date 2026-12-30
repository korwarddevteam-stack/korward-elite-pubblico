#!/usr/bin/env node
/* [giro 3913 · PO-4140] VINTO IL PALLONE E PARTITO IL COMPAGNO, L'EROE NON SI FERMA A GUARDARLO. Partita vera a passo fisso, seme 657 hl 1 («Chiusura immediata» riuscita, il pallone va a Spencer).
   Misura: secondi, da 2,2 dalla scelta alla fine della scena, con l'eroe sotto 1 u/s (velocita' del corpo disegnato su finestre di 0,25 s) mentre il compagno col pallone va sopra 2 u/s.
   Verde al piu' 0,15 (misurato 0). Rosso (__CPM_NO_G3913) almeno 0,4 (misurato 0,59). Si ripete al massimo una volta. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__AR13=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'&&sc===1){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(o=>o.proc._isHero),b=window.__CPM_G96().bw;let m=null,d=9;for(const q of L){if(q===h)continue;const e=Math.hypot(q.root.position.x-b[0],q.root.position.z-b[2]);if(e<d){d=e;m=q;}}
window.__AR13.push([(n-t0)/1000,h.root.position.x,h.root.position.z,b[0],b[2],m&&m.proc._nf||0,+d.toFixed(2)]);}}catch(e){}return r;});})();`;
const film = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar3913-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '657', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '260000', CPM_ARRAY: '__AR13', CPM_FLAGS: rosso ? '__CPM_NO_G3913' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    let fermo = 0, segue = 0, i = 0; for (let j = 1; j < S.length; j++) { while (S[j][0] - S[i][0] > 0.25) i++; const dt = S[j][0] - S[j - 1][0], w = S[j][0] - S[i][0]; if (S[j][0] < 2.2 || dt > 0.2 || w < 0.1) continue;
      const vp = Math.hypot(S[j][3] - S[i][3], S[j][4] - S[i][4]) / w; if (S[j][6] > 2 || vp < 2) continue; segue += dt; if (Math.hypot(S[j][1] - S[i][1], S[j][2] - S[i][2]) / w < 1) fermo += dt; }
    fine({ n: S.length, fine: S.length ? +S[S.length - 1][0].toFixed(1) : 0, chi: S.length ? S[S.length - 1][5] : 0, segue: +segue.toFixed(2), fermo: +fermo.toFixed(2) }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0), film(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (v.segue < 0.8 || r.segue < 0.8) g.push('non giudicato: nessun compagno porta avanti il pallone'); else { if (v.fermo > 0.15) g.push(`eroe fermo a guardare ${v.fermo} s`); if (r.fermo < 0.4) g.push('il rosso non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ accompagna-ripartenza-3913 ROSSO: ' + g.join(' · ') : '✅ accompagna-ripartenza-3913: il compagno riparte col pallone e l\'eroe corre con lui'); process.exit(g.length ? 1 : 0);
