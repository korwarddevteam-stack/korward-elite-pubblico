#!/usr/bin/env node
/* [giri 3877-3878 · PO-4104/4105] COLPO DI TESTA FUORI: L'EROE SI DISPERA SUBITO E NESSUNO GLI SI PIANTA DAVANTI. Partita vera a passo fisso, seme 653 hl 6 («Testa di potenza»).
   A) secondi fra la fine del salto e la reazione, senza nessun gesto. B) secondi, da 3,3 dalla scelta, con un corpo nel quadro molto piu' vicino dell'eroe (fra 2,5 u dalla camera e 2 u prima dell'eroe, dentro la
   mezza larghezza dell'immagine). Verde: A al piu' 0,6 (misurato 0,33 sette volte), B al piu' 0,4 (misurato 0,17-0,26). Rosso
   (__CPM_NO_G3877 e __CPM_NO_G3878 insieme): A almeno 1 (misurato 1,39), B almeno 0,45 (misurato 0,50-0,76). Si ripete al massimo una volta. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__TD77=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(o=>o.proc._isHero),c=window.__CPM_G96().c,hx=h.root.position.x-c[0],hz=h.root.position.z-c[2],D=Math.hypot(hx,hz)||1;let v=0;for(const q of L){if(q===h||q.root.visible===false)continue;const x=q.root.position.x-c[0],z=q.root.position.z-c[2],a=(x*hx+z*hz)/D,l=Math.abs(x*hz-z*hx)/D;if(a>2.5&&a<D-2&&l<a*0.22+0.4)v=1;}
window.__TD77.push([sc,(n-t0)/1000,h._gName||0,v,+D.toFixed(1)]);}}catch(e){}return r;});})();`;
const film = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'td3877-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '653', CPM_HL: '6', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '260000', CPM_ARRAY: '__TD77', CPM_FLAGS: rosso ? '__CPM_NO_G3877,__CPM_NO_G3878' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a[0] === 6); let testa = 0, fermo = 0, davanti = 0; for (let i = 1; i < S.length; i++) { const dt = S[i][1] - S[i - 1][1]; if (dt > 0.2) continue; if (S[i][2] === 'header') testa = 1; else if (testa && !S[i][2]) fermo += dt; if (S[i][1] > 3.3 && S[i][3]) davanti += dt; }
    fine({ n: S.length, testa, fine: S.length ? +S[S.length - 1][1].toFixed(1) : 0, fermo: +fermo.toFixed(2), davanti: +davanti.toFixed(2), gesti: [...new Set(S.map(a => a[2]))].join() }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0), film(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (!v.testa || !r.testa || v.fine < 3.8 || r.fine < 3.8) g.push('non giudicato: la scena non e\' quella'); else { if (v.fermo > 0.6) g.push(`eroe impalato ${v.fermo} s`); if (v.davanti > 0.4) g.push(`qualcuno davanti per ${v.davanti} s`); if (r.fermo < 1) g.push('il rosso 3877 non separa'); if (r.davanti < 0.45) g.push('il rosso 3878 non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ testa-disappunto-3877 ROSSO: ' + g.join(' · ') : '✅ testa-disappunto-3877: sbagliato di testa, l\'eroe si dispera subito e resta lui il protagonista'); process.exit(g.length ? 1 : 0);
