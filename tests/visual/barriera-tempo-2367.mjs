#!/usr/bin/env node
/* [giro 2367 PO-2594 — rosso __CPM_NO_G2367] GUARDIANO «LA BARRIERA SALTA IN TEMPO E IL TOCCO CORTO ARRIVA AL COMPAGNO».
   Scena gi81 «Punizione, muro a 9 metri», filmata a passo fisso (film-1700, 33 ms), corpi accesi, ossa dello scheletro disegnato.
   SALTO (azione 0, botta sopra la barriera): quota dei piedi di ogni uomo quando il pallone passa sulla linea della barriera.
     VERDE: tutti >= 0,55 u. ROSSO: almeno uno < 0,5 u.
   TOCCO (azione 1, tocco per il compagno, riuscito): dal calcio per 1,2 s, distanza in pianta del pallone (sotto quota 2,2) dagli uomini di barriera, velocita'
     massima e distanza minima da un compagno (non l'eroe). VERDE: mai entro 0,6 u da un uomo di barriera, velocita' <= 30 u/s, un compagno entro 1 u.
     ROSSO: attraversa un uomo (< 0,6 u) o oltre 40 u/s.
   Durata ~1 minuto. Uso: node barriera-tempo-2367.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const qui = path.dirname(new URL(import.meta.url).pathname), SOLO = process.env.CPM_SOLO || '', TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bt2367-'));
const INIT = `window.__W=[];setInterval(()=>{try{if(!window.__CPM_AV1029||!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96&&window.__CPM_G96();const b=g&&g.bw;if(!b)return;
const m=[],c=[];for(const a of window.__CPM_AV1029()){if(!a||!a.proc||!a.root)continue;const p=a.root.position;if(!a.proc._muro1760){if(a._team==='home'&&!a._isHero&&!a._isGk)c.push([p.x,p.z]);continue;}let f=9;(a.visualRoot||a.root).traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;for(const x of o.skeleton.bones)if(/^foot_[lr]$/.test(x.name))f=Math.min(f,x.matrixWorld.elements[13]);});m.push([p.x,p.z,f]);}
window.__W.push({b,m,c,t:+window.__CPM_SCENET||0});}catch(e){window.__W.push({err:String(e)});}},33);`;
const film = (nome, az, rosso) => new Promise(r => { const out = path.join(TMP, nome); const p = spawn(process.execPath, [path.join(qui, 'film-1700.mjs')], { cwd: qui, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_GI: '81', CPM_SEME: '22', CPM_AZ: az, CPM_ESITO: 'success', CPM_SEC: '2.6', CPM_OGNI: '0', CPM_ARRAY: '__W', CPM_INIT: INIT, CPM_FLAGS: '__CPM_NO_G628=1' + (rosso ? ',__CPM_NO_G2367=1' : '') } });
  const t = setTimeout(() => p.kill('SIGKILL'), 150000); p.on('exit', () => { clearTimeout(t); try { r(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { r([]); } }); });
const H = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
function leggi(D) { const W = D.filter(x => x.b); const k = W.findIndex((x, i) => i > 3 && H(x.b, W[i - 1].b) > 0.3); return k < 5 || W.length < k + 38 || W[k].m.length < 3 ? null : { W, k }; }
function salto(D) { const L = leggi(D); if (!L) return null; const { W, k } = L, M = W[k].m, b0 = W[k - 1].b, cx = M.reduce((s, q) => s + q[0], 0) / M.length - b0[0], cz = M.reduce((s, q) => s + q[1], 0) / M.length - b0[2], d = Math.hypot(cx, cz);
  const c = W.findIndex((x, i) => i > k && ((x.b[0] - b0[0]) * cx + (x.b[2] - b0[2]) * cz) / d >= d); return c < 0 ? null : W[c].m.map((q, i) => +(q[2] - W[k - 5].m[i][2]).toFixed(2)); }
function tocco(D) { const L = leggi(D); if (!L) return null; let mu = 99, v = 0, co = 99; for (let i = L.k + 1; i < L.k + 36; i++) { const x = L.W[i], y = L.W[i - 1], dt = x.t - y.t; if (dt > 0.005) v = Math.max(v, H(x.b, y.b) / dt); if (x.b[1] < 2.2) for (const q of x.m) mu = Math.min(mu, Math.hypot(q[0] - x.b[0], q[1] - x.b[2])); for (const q of x.c) co = Math.min(co, Math.hypot(q[0] - x.b[0], q[1] - x.b[2])); } return { mu: +mu.toFixed(2), v: +v.toFixed(1), co: +co.toFixed(2) }; }
let ok = true; const B = []; if (SOLO !== 'rosso') B.push(['verde', false]); if (SOLO !== 'verde') B.push(['rosso', true]);
await Promise.all(B.map(async ([n, r]) => { let a = await film(n + '0', '0', r), b = await film(n + '1', '1', r); if (!leggi(a)) a = await film(n + '0', '0', r); if (!leggi(b)) b = await film(n + '1', '1', r); /* un film interrotto (memoria del banco) si rifa' una volta */ const s = salto(a), t = tocco(b);
  const ps = !!s && (r ? Math.min(...s) < 0.5 : Math.min(...s) >= 0.55), pt = !!t && (r ? (t.mu < 0.6 || t.v > 40) : (t.mu >= 0.6 && t.v <= 30 && t.co <= 1)); ok = ok && ps && pt;
  console.log(`${ps ? '✅' : '❌'} ${n} salto: ${s ? 'piedi a ' + s.join('/') + ' u quando passa il pallone' : 'NON GIUDICATO'}`); console.log(`${pt ? '✅' : '❌'} ${n} tocco: ${t ? `barriera a ${t.mu} u · ${t.v} u/s · compagno a ${t.co} u` : 'NON GIUDICATO'}`); }));
fs.rmSync(TMP, { recursive: true, force: true }); console.log(ok ? '✅ barriera-tempo-2367: VERDE' : '❌ barriera-tempo-2367: ROSSO'); process.exit(ok ? 0 : 1);
