#!/usr/bin/env node
/* [giro 2320, PO-2547] GUARDIANO — IL COMPAGNO ARRIVA SUL PASSAGGIO COL PALLONE, NON PRIMA.
   Scena forzata gi149, azione 1 riuscita (lancio in area, volo 2,6 s fino alla ricezione), a passo fisso con film-1700, due semi. Fino al 27/12 si giocava la partita vera del
   seme 88: li' il compagno non riceve piu'. Senza la regola (src/12, driver del ricevente) arriva sul punto troppo presto e aspetta fermo davanti al portiere.
   Misura: il corpo che monta `receive`; dalla partenza del pallone alla ricezione, la striscia piu' lunga da fermo (meno di 0,007 u a fotogramma) col pallone ancora a piu' di
   1 u. Verde <= 0,3 s (misurato 0,10). Rosso CPM_ROSSO=1 (__CPM_NO_G2320) >= 0,45 s (misurato 0,53). Nessuna ricezione = non giudicato = rosso. ~40 secondi a braccio. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = `window.__R2320=[];(function(){let c=null;const st=()=>{requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result'){c=null;return;}
const B=window.__CPM_G96().bw;if(!c){c={P:new Map(),b:B.slice(),via:0,volo:0,fermo:null,g:null};window.__R2320.push(c);}if(c.fermo!=null)return;
if(!c.via&&Math.hypot(B[0]-c.b[0],B[2]-c.b[2])>0.5)c.via=1;if(c.via)c.volo++;
for(const a of window.__CPM_AV1029()){if(!a||!a.proc||a.proc._isHero||a._isGk)continue;const p=a.proc.position,q=c.P.get(a)||{x:p.x,z:p.z,s:0,m:0};
const lon=Math.hypot(p.x-B[0],p.z-B[2])>1;if(c.via&&lon&&Math.hypot(p.x-q.x,p.z-q.z)<0.007){q.s++;q.m=Math.max(q.m,q.s);}else q.s=0;q.x=p.x;q.z=p.z;c.P.set(a,q);
if(c.via&&a._gName&&/receive/.test(a._gAct.getClip().name)){c.fermo=+(q.m*0.033).toFixed(2);c.g=window.__CPM_G2320?window.__CPM_G2320.n:0;c.P=0;return;}}}catch(e){}};requestAnimationFrame(st);})();`;
const film = seme => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'arriva2320-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_GI: '149', CPM_AZ: '1', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '4.5',
    CPM_DSF: '0.3', CPM_INIT: INIT, CPM_ARRAY: '__R2320', CPM_FLAGS: ROSSO ? '__CPM_NO_G2320' : '' } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A[0] && A[0].fermo != null ? A[0].fermo : null); }); });
const T = await Promise.all(['3', '4'].map(film));
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'fermo ad aspettare il pallone: ' + T.map(t => t == null ? 'non giudicato' : t + ' s').join(' · '));
if (T.some(t => t == null)) { console.log('❌ NON GIUDICATO: nessun compagno riceve il passaggio'); process.exit(2); }
if (ROSSO) { if (T.every(t => t >= 0.45)) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno aspetta fermo'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (T.some(t => t > 0.3)) { console.log('❌ il compagno arriva troppo presto e aspetta fermo'); process.exit(2); }
console.log('✅ il compagno arriva col pallone');
