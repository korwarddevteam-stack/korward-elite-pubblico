#!/usr/bin/env node
/* [giro 3876 · PO-4103] PALLONE VINTO E PORTATO VIA DA UN COMPAGNO VICINO (3-4 u): SI VEDE LUI COL PALLONE, NON L'EROE CHE CORRE SENZA. Partita vera a passo fisso, seme 650 hl 2 («Raddoppio coordinato»).
   Testimone __CPM_NDC3421 (fotogramma DISEGNATO): secondi, fra 0,4 e 3,4 dalla scelta, col pallone fuori dallo schermo. Verde al piu' 0,8 s
   (misurato 0,49-0,53), rosso (__CPM_NO_G3876) almeno 1,1 (misurato 1,29-1,91); l'eroe resta sempre nello schermo. Pallone mai oltre 2,5 u dall'eroe = non giudicato = rosso. La sonda fissa la partenza del compagno (20,4 · -5,3) fino a 0,12 s dalla scelta: da x sotto 20 il pallone resta all'eroe e la scena e' un'altra. Si ripete al massimo una volta. ~40 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RQ76=[];window.__CPM_NDC3421=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(sc===2&&(ph==='hl_choose'||ph==='hl_result'&&n-t0<120)){const q=window.__CPM_AV1029().find(o=>o&&o.proc&&(o.proc._nf||'').includes('Russell'));if(q){q.proc.position.x=20.4;q.proc.position.z=-5.3;}}
const N=window.__CPM_NDC3421;if(ph==='hl_result'&&N.length){const q=N[N.length-1];window.__RQ76.push([sc,(n-t0)/1000,q[7],q[6],Math.abs(q[1])<=1?1:0]);}N.length=0;}catch(e){}return r;});})();`;
const film = (rosso, seme, hl) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rq3876-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RQ76', CPM_FLAGS: rosso ? '__CPM_NO_G3876' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a[0] === hl && a[1] >= 0.4 && a[1] <= 3.4); let fuori = 0, senza = 0; for (let i = 1; i < S.length; i++) { const dt = S[i][1] - S[i - 1][1]; if (dt < 0.2) { if (!S[i][2]) fuori += dt; if (!S[i][4]) senza += dt; } }
    fine({ n: S.length, lontano: Math.max(0, ...S.map(a => a[3])), fuori: +fuori.toFixed(2), senzaEroe: +senza.toFixed(2) }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0, 650, 2), film(1, 650, 2)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (v.n < 40 || r.n < 40 || v.lontano < 2.5 || r.lontano < 2.5) g.push('non giudicato: il pallone e\' rimasto all\'eroe'); else { if (v.fuori > 0.8) g.push(`pallone fuori dallo schermo per ${v.fuori} s`); if (v.senzaEroe > 0.2) g.push(`eroe fuori dallo schermo per ${v.senzaEroe} s`); if (r.fuori < 1.1) g.push('il rosso non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ raddoppio-quadro-3876 ROSSO: ' + g.join(' · ') : '✅ raddoppio-quadro-3876: vinto il pallone, si vede il compagno che lo porta via'); process.exit(g.length ? 1 : 0);
