#!/usr/bin/env node
/* [giro 3917 · PO-4144] FALLO DELL'EROE: L'ARBITRO ARRIVA DAL LATO LIBERO. Partite vere a passo fisso, semi 663 hl 1 e 659 hl 2 («Scivolata netta», fallo). Nell'inquadratura del contrasto ormai ferma (camera a 2 s
   dell'esito) misura, da 0,3 a 2,6 s: secondi in cui l'arbitro sta dalla parte di chi e' a terra (oltre 0,4 u dall'eroe, di lato) e da che parte finisce. Il lato libero non dipende dal carico: si legge dal corpo a terra.
   Soglie dalla prima misura. Rosso __CPM_NO_G3917 (sul seme 663). Si ripete al massimo una volta. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const lettore = hl => `(()=>{window.__PP17=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
const r=f(t);try{if(sc===${hl}&&ph==='hl_result'){const G=window.__CPM_G96();let e=null,a=null,m=null;for(const q of window.__CPM_AV1029()){if(!q||!q.proc)continue;const p=[q.proc.position.x,q.proc.position.z];if(q._isRef)a=p;else if(q.proc._isHero)e=p;else if(/Mitchell/.test(q.proc._nf||''))m=p;}window.__PP17.push([(n-t0)/1000,G.c[0],G.c[2],e,a,m]);}}catch(e){}return r;});})();`;
const film = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3917-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: lettore(hl), CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_POLITICA: '7', CPM_OGNI: '0', CPM_TETTO: '300000', CPM_ARRAY: '__PP17', CPM_FLAGS: rosso ? '__CPM_NO_G3917' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const R = S.find(q => q[0] >= 2 && q[3] && q[4] && q[5]); if (!R || S.length < 60) return fine({ n: 0 });
    const D = Math.hypot(R[3][0] - R[1], R[3][1] - R[2]), ux = (R[3][0] - R[1]) / D, uz = (R[3][1] - R[2]) / D, lat = (p, e) => (p[0] - e[0]) * -uz + (p[1] - e[1]) * ux, g = Math.sign(lat(R[5], R[3]));
    let male = 0, vicino = 99, fin = null, prof = 99; for (let i = 1; i < S.length; i++) { const [s, , , e, a] = S[i], dt = s - S[i - 1][0]; if (!e || !a || s < 0.3 || s > 2.6 || dt > 0.2) continue; const l = lat(a, e) * g; if (l > 0.4) male += dt; vicino = Math.min(vicino, Math.hypot(a[0] - e[0], a[1] - e[1])); fin = l; }
    fine({ n: S.length, dallaParteDiChiCade: +male.toFixed(2), fine: fin == null ? null : +fin.toFixed(1), dallEroe: +vicino.toFixed(2) }); }); });
const giro = async () => { const [a, b, r] = await Promise.all([film(663, 1, 0), film(659, 2, 0), film(663, 1, 1)]); console.log(`663 ${JSON.stringify(a)} · 659 ${JSON.stringify(b)} · rosso 663 ${JSON.stringify(r)}`); const g = [];
  if (!a.n || !b.n || !r.n) g.push('non giudicato'); else { for (const [k, v] of [['663', a], ['659', b]]) { if (v.dallaParteDiChiCade > 0.2) g.push(`${k}: arbitro dalla parte di chi e' a terra per ${v.dallaParteDiChiCade} s`); if (!(v.fine < -0.8)) g.push(`${k}: arbitro non sul lato libero (${v.fine} u)`); if (v.dallEroe < 1.3) g.push(`${k}: arbitro a ${v.dallEroe} u dall'eroe`); }
    if (r.dallaParteDiChiCade < 0.6) g.push('il rosso non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ arbitro-lato-3917 ROSSO: ' + g.join(' · ') : "✅ arbitro-lato-3917: dopo il fallo dell'eroe l'arbitro arriva dal lato libero"); process.exit(g.length ? 1 : 0);
