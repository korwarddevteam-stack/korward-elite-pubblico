#!/usr/bin/env node
/* [giro 3593 · PO-3820] GUARDIANO: LA RINCORSA E IL CALCIO DEL RIGORISTA SONO QUELLI VERI. Antonio 29/12: «La rincorsa dei rigoristi e l'impatto con il pallone non sono realistici».
   Ossa disegnate, passo fisso di scena 20 ms, cinque casi: compagno, avversario, eroe nella serie, eroe nel rigore giocato, compagno mancino. Misure vere di riferimento:
   arrivo a 3,3 +/- 0,6 m/s, in diagonale di 30 +/- 15 gradi, piede d'appoggio 5-33 cm accanto e 5-10 cm dietro (PMC3761486, PMC3786235, rassegna sul calcio di collo).
   VERDE, tutte: 1) bacino fra 2,5 e 4,3 m/s al massimo · 2) da fermo ci mette almeno 0,8 s · 3) parte di lato, dalla parte del piede d'appoggio, fra 12 e 45 gradi ·
   4) piede d'appoggio fermo (0,12 u) da 0,04 s prima a 0,10 s dopo il tocco · 5) sua punta fra 0,50 u dietro e 0,06 davanti al centro del pallone, fra 0,15 e 0,60 di lato ·
   6) il piede che calcia passa a meno di 0,30 u dal pallone nel fotogramma in cui parte · 7) il corpo prosegue dopo il calcio (0,15 u).
   ROSSO (__CPM_NO_G3593): ogni caso perde almeno due misure (la vecchia rincorsa non aveva mancini: il quinto caso li' e' un destro come gli altri). Nessun calcio o meno di 40 fotogrammi prima = non giudicato = rosso. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const OSSA = `(()=>{let _T;const arma=T=>{if(!T||T.__o93)return;const O=T.WebGLRenderer;T.__o93=1;T.WebGLRenderer=function(...a){const r=new O(...a),R=r.render.bind(r);r.render=(s,c)=>{const x=R(s,c);if(!window.__OSSA||r.getRenderTarget()||!c.isPerspectiveCamera)return x;
 let best=null;const v=new T.Vector3();s.traverse(o=>{if(!o.isBone||o.name!=='pelvis')return;for(let q=o;q;q=q.parent)if(!q.visible)return;o.updateWorldMatrix(true,true);v.setFromMatrixPosition(o.matrixWorld);const d=Math.hypot(v.x-36.6,v.z);if(d<7&&(!best||d<best.d))best={d,o};});
 if(best){const P=q=>{v.setFromMatrixPosition(q.matrixWorld);return[v.x,v.y,v.z];},e={p:P(best.o)};best.o.traverse(o=>{if(o.isBone&&/^ball_[lr]$/.test(o.name)&&!e[o.name])e[o.name]=P(o);});const b=window.__CPM_BALL&&window.__CPM_BALL();e.b=b?[b.x-50,b.worldY,(b.y-50)*0.68]:null;e.t=performance.now();window.__OSSA.push(e);}return x;};return r;};T.WebGLRenderer.prototype=O.prototype;};
 Object.defineProperty(window,'THREE',{configurable:true,get(){if(_T&&_T.WebGLRenderer&&!_T.__o93)arma(_T);return _T;},set(v){_T=v;}});})();window.__OSSA=[];`;
const film = (env, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r3593-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_OGNI: '0', CPM_DT: '20', CPM_W: '384', CPM_H: '758', CPM_INIT: OSSA + (rosso ? 'window.__CPM_NO_G3593=1;' : '') + (env.CPM_SIN ? 'window.__CPM_SIN3593=1;' : 'window.__CPM_SIN3593=0;'), CPM_ARRAY: '__OSSA', ...env } });
  const t = setTimeout(() => p.kill(), 900000);
  p.on('exit', () => { clearTimeout(t); let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(S); }); });
/* i disegni doppi dello stesso istante contano una volta; ogni caso comincia quando il pallone e' tornato fermo sul dischetto */
const scene = S => { const F = S.filter((f, i) => f.b && f.ball_l && f.ball_r && (!i || f.t > S[i - 1].t + 1)), out = []; let da = null;
  for (let i = 1; i < F.length; i++) { const sul = f => Math.hypot(f.b[0] - 37.6, f.b[2]) < 0.05; if (sul(F[i])) { if (da == null) da = i; } else { if (da != null && Math.hypot(F[i].b[0] - 37.6, F[i].b[2]) > 0.05 && F[i].b[0] > 37.6) out.push([F, da, i]); da = null; } } return out; };
const giudica = q => { if (!q) return null; const [F, da, c] = q; if (c - da < 40 || c + 14 >= F.length) return null; const d = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]), V = i => d(F[i + 2].p, F[i - 2].p) / Math.max(0.001, (F[i + 2].t - F[i - 2].t) / 1000);
  const tocco = c - 1, dist = l => Math.min(d(F[c][l], F[tocco].b), d(F[tocco][l], F[tocco].b)), dx = dist('ball_r') < dist('ball_l'), K = dx ? 'ball_r' : 'ball_l', A = dx ? 'ball_l' : 'ball_r', b = F[tocco].b;
  let vm = 0, via = tocco; for (let i = tocco; i > da + 2; i--) { const v = V(i); vm = Math.max(vm, v); if (v < 0.15 && F[tocco].t - F[i].t > 250) { via = i; break; } via = i; }
  const a = F[via].p, lato = (dx ? -1 : 1) * a[2], lungo = b[0] - a[0], app = F[tocco][A], fermi = F.filter(f => f.t >= F[tocco].t - 45 && f.t <= F[tocco].t + 105);
  const M = { vmax: +vm.toFixed(2), dura: +((F[tocco].t - F[via].t) / 1000).toFixed(2), gradi: Math.round(Math.atan2(lato, lungo) * 57.3), scivola: +Math.max(...fermi.map(f => d(f[A], app))).toFixed(2), appoggio: [+(app[0] - b[0]).toFixed(2), +((dx ? -1 : 1) * (app[2] - b[2])).toFixed(2)], piede: +Math.min(d(F[c][K], b), d(F[tocco][K], b)).toFixed(2), prosegue: +(F[Math.min(c + 12, F.length - 1)].p[0] - F[tocco].p[0]).toFixed(2) };
  const ko = []; if (!(M.vmax >= 2.5 && M.vmax <= 4.3)) ko.push('velocita'); if (!(M.dura >= 0.8)) ko.push('partenza'); if (!(M.gradi >= 12 && M.gradi <= 45)) ko.push('angolo'); if (!(M.scivola <= 0.12)) ko.push('appoggio che scivola');
  if (!(M.appoggio[0] >= -0.5 && M.appoggio[0] <= 0.06 && M.appoggio[1] >= 0.15 && M.appoggio[1] <= 0.6)) ko.push('posto del piede d\'appoggio'); if (!(M.piede <= 0.30)) ko.push('piede lontano'); if (!(M.prosegue >= 0.15)) ko.push('si ferma'); return { M, ko }; };
const NOMI = ['compagno', 'avversario', 'eroe nella serie', 'eroe, rigore giocato', 'compagno mancino'];
const una = async br => { const r = br === 'rosso', [a, b, m] = await Promise.all([film({ CPM_VIS: 'goal,goal:avv,saved:eroe', CPM_SEC: '4' }, r), film({ CPM_GI: '5', CPM_SP: 'pen_power:goal', CPM_SEC: '4.6' }, r), film({ CPM_VIS: 'goal', CPM_SEC: '4', CPM_SIN: '1' }, r)]);
  if (process.env.CPM_SALVA && !process.env.CPM_RILEGGI) fs.writeFileSync(process.env.CPM_SALVA + '-' + br + '.json', JSON.stringify([a, b, m]));
  const sa = scene(a), G = [...[0, 1, 2].map(i => giudica(sa[i])), giudica(scene(b).at(-1)), giudica(scene(m)[0])];
  let ok = true; G.forEach((g, i) => { const p = g && (r ? g.ko.length >= 2 : !g.ko.length); ok = ok && !!p; console.log(`${p ? '✅' : '❌'} ${br} · ${NOMI[i]}: ${g ? JSON.stringify(g.M) + (g.ko.length ? ' · ' + g.ko.join('; ') : '') : 'NON GIUDICATO'}`); }); return ok; };
const E = []; for (const br of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'])) E.push(await una(br)); const ko = !E.every(Boolean);
console.log(ko ? '❌ rincorsa-3593 ROSSO' : '✅ rincorsa-3593: rincorsa e calcio del rigorista come nelle misure vere'); process.exit(ko ? 1 : 0);
