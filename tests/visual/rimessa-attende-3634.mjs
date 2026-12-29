#!/usr/bin/env node
/* [giro 3634 · PO-3861] SULLA RIMESSA LA GIOCATA ASPETTA IL PALLONE. A passo fisso, corpi accesi, scelta fatta mentre il compagno ha ancora il pallone in mano.
   A) partita vera, seme 559 hl 4 «Chiama il lancio in area»: distanza pallone-eroe quando il gesto del lancio e' montato (peso >= 0,5).
      Verde: al piu' 2 u. Rosso (__CPM_NO_G3634): almeno 8 u (calcia l'aria).
   B) banco gi149 az. 2 «Triangola dalla rimessa», fuorigioco: stato della rimessa quando il guardalinee alza la bandierina.
      Verde: rimessa gia' arrivata all'eroe. Rosso: ancora in volo o in mano. Scena o gesto mancanti = non giudicato = rosso. ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL34=[];window.__CPM_R2112=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;if(ph==='hl_result')window.__CPM_LIN1998S=null;t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero),p=h.root.position,b=window.__CPM_G96().bw,A=window.__RL34,R=window.__CPM_R2112,u=R[R.length-1];
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:+((n-t0)/1000).toFixed(2),g:h._gName||'',w:+(h._gw||0).toFixed(2),d:+Math.hypot(b[0]-p.x,b[2]-p.z).toFixed(2),f:u?u.f:'',l:!!window.__CPM_LIN1998S});}}catch(e){}return r;});})();`;
const film = (env, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3634-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL34', CPM_FLAGS: '__CPM_FORCE_INTRO=1' + (rosso ? ',__CPM_NO_G3634' : ''), ...env } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A); }); });
const lancio = async r => { const S = (await film({ CPM_SEME: '559', CPM_HL: '4', CPM_POLITICA: '7' }, r)).filter(a => a.sc === 4), q = S.find(a => a.w >= 0.5 && /lancio|pass/i.test(a.g)); return q ? { t: q.t, d: q.d } : null; };
const bandiera = async r => { const q = (await film({ CPM_SEME: '33', CPM_GI: '149', CPM_AZ: '2' }, r)).find(a => a.l); return q ? { t: q.t, f: q.f } : null; };
const [v, r] = await Promise.all([lancio(0), lancio(1)]), [vb, rb] = await Promise.all([bandiera(0), bandiera(1)]);
console.log(`lancio: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)} | bandierina: verde ${JSON.stringify(vb)} · rosso ${JSON.stringify(rb)}`);
const g = []; if (!v || !r || !vb || !rb) g.push('non giudicato'); else { if (v.d > 2) g.push(`il gesto parte col pallone a ${v.d} u`); if (r.d < 8) g.push('il rosso del lancio non separa');
  if (vb.f !== 'fine') g.push(`bandierina su con la rimessa in «${vb.f}»`); if (rb.f === 'fine') g.push('il rosso della bandierina non separa'); }
console.log(g.length ? '❌ rimessa-attende-3634 ROSSO: ' + g.join(' · ') : '✅ rimessa-attende-3634: la giocata aspetta la rimessa'); process.exit(g.length ? 1 : 0);
