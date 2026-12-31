#!/usr/bin/env node
/* [giro 2365 PO-2592 — rosso __CPM_NO_G2365] GUARDIANO «LA BARRIERA E' FATTA DI UOMINI».
   Scene filmate a passo fisso (film-1700, 33 ms per fotogramma, corpi accesi), ossa dello scheletro disegnato, punizioni dell'eroe:
   gi81 «Punizione, muro a 9 metri» riuscita (la scena segnalata sulla 7.999.708) e gi13 fallita. Per ogni uomo di barriera:
   GIRO: angolo fra spalle e pallone al calcio; PIEGA: di quanto scende la testa prima dello stacco; SALTO: quanto salgono i piedi;
   TEMPI: scarto fra il primo e l'ultimo stacco; FINE: quota dei piedi alla ricaduta, entro 1,1 s dal calcio.
   VERDE: giro <= 35 gradi, piega >= 0,08 u, salto >= 0,35 u per tutti, stacchi scalati di almeno 0,05 s, piedi di nuovo a terra (0,03 u).
   ROSSO (su gi81): almeno un uomo girato di 60 gradi o piu', nessuna piega (< 0,03) e stacchi tutti insieme.
   Durata ~1 minuto. Uso: node barriera-viva-2365.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const qui = path.dirname(new URL(import.meta.url).pathname), SOLO = process.env.CPM_SOLO || '', TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bv2365-'));
const INIT = `window.__W=[];setInterval(()=>{try{if(!window.__CPM_AV1029||!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96&&window.__CPM_G96();const b=g&&g.bw;if(!b)return;
const m=[];for(const a of window.__CPM_AV1029()){if(!a||!a.proc||!a.proc._muro1760)continue;const P={};let ok=0;(a.visualRoot||a.root).traverseVisible(o=>{if(ok||!o.isSkinnedMesh||!o.skeleton)return;for(const x of o.skeleton.bones)if(/^(upperarm_[lr]|head|foot_[lr])$/.test(x.name)){const e=x.matrixWorld.elements;P[x.name]=[e[12],e[13],e[14]];}ok=P.head?1:0;});if(!ok)continue;
const L=P.upperarm_l,R=P.upperarm_r,yb=Math.atan2(-(L[2]-R[2]),L[0]-R[0]),yp=Math.atan2(b[0]-a.root.position.x,b[2]-a.root.position.z);let d=yb-yp;d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))*57.3;m.push({g:d,h:P.head[1],f:Math.min(P.foot_l[1],P.foot_r[1])});}
window.__W.push({b,m});}catch(e){window.__W.push({err:String(e)});}},33);`;
const film = (nome, gi, es, rosso) => new Promise(r => { const out = path.join(TMP, nome); const p = spawn(process.execPath, [path.join(qui, 'film-1700.mjs')], { cwd: qui, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_GI: String(gi), CPM_SEME: '12', CPM_AZ: '0', CPM_ESITO: es, CPM_SEC: '5' /* [giro 3890] il calcio arriva mezzo secondo piu' tardi */, CPM_OGNI: '0', CPM_ARRAY: '__W,__CPM_E2365', CPM_INIT: INIT, CPM_FLAGS: '__CPM_NO_G628=1' + (rosso ? ',__CPM_NO_G2365=1' : '') } });
  const t = setTimeout(() => p.kill('SIGKILL'), 150000); p.on('exit', () => { clearTimeout(t); try { r(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { r(null); } }); });
function giudica(D) { if (!D) return { no: 'film non riuscito' }; const W = (D.__W || []).filter(x => x.b); const e = (D.__W || []).find(x => x.err); if (e) return { no: e.err }; const er = D.__CPM_E2365; if (er && er.length) return { no: 'errore nel gioco: ' + String(er).slice(0, 200) };
  /* calcio = primo fotogramma in cui il pallone si allontana di 0,3 u dal suo punto fermo */
  const k = W.findIndex((x, i) => i > 3 && Math.hypot(x.b[0] - W[i - 1].b[0], x.b[2] - W[i - 1].b[2]) > 0.3); if (k < 0 || W.length < k + 36) return { no: `calcio non trovato (${k}, ${W.length})` };
  const n = W[k].m.length; if (n < 3) return { no: 'uomini di barriera ' + n }; const U = [];
  for (let i = 0; i < n; i++) { const pre = W[Math.max(0, k - 8)].m[i], ser = W.slice(k - 6, k + 36) /* [giro 2367] la piega comincia 0,12 s prima del calcio: il riferimento e' prima ancora */.map(x => x.m[i]); let st = ser.findIndex(x => x.f > pre.f + 0.06); const pic = Math.max(...ser.map(x => x.f)) - pre.f; if (st < 0) st = 99;
    U.push({ giro: Math.round(pre.g), piega: +(pre.h - Math.min(...ser.slice(0, Math.min(st, 17) + 1).map(x => x.h))).toFixed(3), salto: +pic.toFixed(2), st, fine: +Math.abs(Math.min(...ser.slice(20, 40).map(x => x.f)) - pre.f).toFixed(3)/* [27/12] il punto piu' basso dopo la discesa: atterrati, gli uomini ripartono camminando e un piede si alza di 0,05-0,1 u */ }); }
  const s = U.map(u => u.st); return { U, scarto: +((Math.max(...s) - Math.min(...s)) * 0.033).toFixed(3) }; }
const LAV = []; if (SOLO !== 'rosso') LAV.push(['verde81', 81, 'success', 0], ['verde13', 13, 'fail', 0]); if (SOLO !== 'verde') LAV.push(['rosso81', 81, 'success', 1]);
let ok = true; await Promise.all(LAV.map(async ([nome, gi, es, rosso]) => { const G = giudica(await film(nome, gi, es, rosso)); let p = false;
  if (!G.no) p = rosso ? (Math.max(...G.U.map(u => u.giro)) >= 60 && G.U.every(u => u.piega < 0.03) && G.scarto < 0.03) : (G.scarto >= 0.05 && G.U.every(u => u.giro <= 35 && u.piega >= 0.08 && u.salto >= 0.35 && u.fine <= 0.03));
  ok = ok && p; console.log(`${p ? '✅' : '❌'} ${nome}: ${G.no ? 'NON GIUDICATO ' + G.no : `giro ${G.U.map(u => u.giro).join('/')} gradi · piega ${G.U.map(u => u.piega).join('/')} · salto ${G.U.map(u => u.salto).join('/')} · stacchi scalati ${G.scarto} s · fine ${G.U.map(u => u.fine).join('/')}`}`); }));
fs.rmSync(TMP, { recursive: true, force: true }); console.log(ok ? '✅ barriera-viva-2365: VERDE' : '❌ barriera-viva-2365: ROSSO'); process.exit(ok ? 0 : 1);
