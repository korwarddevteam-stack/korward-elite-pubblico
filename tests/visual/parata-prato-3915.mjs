#!/usr/bin/env node
/* [giro 3915 · PO-4142] TIRO DEL COMPAGNO PARATO: POI SI VEDE LUI, NON IL PRATO. Partita vera a passo fisso, seme 1001 hl 5 (Spencer, vicino all'eroe, tira e il portiere para).
   Misura, da 1 a 3 s dopo l'ultimo calcio del compagno: secondi in cui chi ha tirato e' fuori dal quadro (oltre 11 gradi dallo sguardo in pianta) o oltre 16 u dalla camera; e secondi del suo
   disappunto visti nel quadro. Soglie dalla prima misura. Rosso __CPM_NO_G3915. Si ripete al massimo una volta. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__PP15=[];let sc=0,pf='',t0=0,M=null,k0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'&&sc===5){const G=window.__CPM_G96();for(const q of window.__CPM_AV1029()){if(!q||!q.proc||q._team==='away'||q._isGk||q.proc._isHero)continue;if(!M&&String(q._gName||'').split('~')[0]==='kick'){M=q;k0=n;}}
if(M&&G.dir){const x=M.root.position.x-G.c[0],z=M.root.position.z-G.c[2],a=Math.atan2(x*G.dir[1]-z*G.dir[0],x*G.dir[0]+z*G.dir[1]);window.__PP15.push([(n-k0)/1000,Math.abs(a)*57.3,Math.hypot(x,z),M._gName||0,M.proc._nf||0]);}}}catch(e){}return r;});})();`;
const film = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3915-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '1001', CPM_HL: '5', CPM_POLITICA: 'assist', CPM_OGNI: '0', CPM_W: '360', CPM_H: '740', CPM_TETTO: '300000', CPM_ARRAY: '__PP15', CPM_FLAGS: rosso ? '__CPM_NO_G3915' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    let via = 0, dis = 0; for (let i = 1; i < S.length; i++) { const dt = S[i][0] - S[i - 1][0]; if (dt > 0.2) continue; const ok = S[i][1] < 11 && S[i][2] < 16; if (S[i][0] > 1.9 && S[i][0] < 3.6 && !ok) via += dt; if (ok && S[i][3] === 'miss') dis += dt; }
    fine({ n: S.length, chi: S.length ? S[0][4] : 0, fine: S.length ? +S[S.length - 1][0].toFixed(1) : 0, fuori: +via.toFixed(2), disappunto: +dis.toFixed(2) }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0), film(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (v.fine < 3 || r.fine < 3) g.push('non giudicato: il compagno non tira'); else { if (v.fuori > 0.4) g.push(`chi ha tirato fuori o lontano per ${v.fuori} s`); if (v.disappunto < 0.8) g.push(`disappunto visto solo ${v.disappunto} s`); if (r.fuori < 0.8) g.push('il rosso non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ parata-prato-3915 ROSSO: ' + g.join(' · ') : '✅ parata-prato-3915: dopo la parata si vede chi ha tirato, con la sua reazione'); process.exit(g.length ? 1 : 0);
