#!/usr/bin/env node
/* [giro 3977 · PO-4204] GLI APPLAUSI SONO CALMI (Antonio 30/12: «Applausi compulsivi»). Le scene fuori dal campo dove si applaude, eroe, adulti e bambini, per 18 secondi di scena a passi di 1/30:
   per ogni corpo i momenti in cui le mani si chiudono. A) fra un colpo e l'altro passano di solito almeno 0,6 s (al massimo 1,65 al secondo); B) mai piu' di 7 colpi di fila: poi una pausa; C) due persone della stessa scena non hanno lo stesso ritmo. Rosso __CPM_NO_G3977 (girato qui dentro): piu' di due colpi al secondo, oltre 12 di fila. node battito-3977.mjs [scene] · CPM_SOLO_VERDE=1 */
import { apri } from './braccia-passi-1610.mjs'; import './braccia-scene-3199.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const club = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SF = (tipo, liv, variante = 0) => ['StaffStage2576', { tipo, liv, variante, club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: { num: 9, insegna: 'Accademia Ferrante' } }, 915];
/* scena → quanti devono applaudire */
const TUTTE = { accademia: [SF('accademia', 2), 2], vivaio: [SF('vivaio', 1), 1], murale: [SF('murale', 1), 1], scuola: [SCENE.scuola, 2], ospedale: [SCENE.ospedale, 1], parata: [SCENE.parata, 1] };
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__K3977=window.__K3977||{F:[]};const g=x=>x.getWorldPosition(new THREE.Vector3());P.s.updateMatrixWorld(true);const vis=new Set(),R=[];P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)if(!b[x.name])b[x.name]=x;const kid=!!b.L_Mid1,l=b.L_Mid1||b.middle_01_l,r=b.R_Mid1||b.middle_01_r,p=b.pelvis||b.Pelvis,t=b.head||b.Head;if(!l||!r||!p||!t||vis.has(l))return;vis.add(l);
const h=g(t).distanceTo(g(p))/0.72,a=g(l),c=g(r);R.push([l.uuid,a.distanceTo(c)/h,((a.y+c.y)/2-g(p).y)/h,kid?1:0]);});W.F.push([P.t/1000,R]);`;
const vuoi = (process.argv[2] || Object.keys(TUTTE).join(',')).split(',').filter(n => TUTTE[n] && TUTTE[n][0]), srv = await startServer(), b = await launchBrowser(); let ko = 0;
const med = v => [...v].sort((x, y) => x - y)[v.length >> 1];
const giro = async (n, rosso) => { let W = null; SCENE[n] = TUTTE[n][0]; const vuole = TUTTE[n][1];
  await apri(b, srv.address().port, n, { sec: 18, conta, flag: rosso ? ['__CPM_NO_G3977'] : [], eti: '-3977' + rosso, pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3977).catch(() => null); return q(); }; } });
  const F = (W && W.F) || [], C = {}; for (const [t, R] of F) for (const [id, d, y, kid] of R) (C[id] = C[id] || []).push([t, d, y, kid]);
  const corpi = Object.values(C).map(v => { const T = []; let su = 0; for (const [t, d, y, kid] of v) { if (d > 0.18) su = 1; else if (d < (kid ? 0.16 : 0.09) && su && y > 0.25) { T.push(t); su = 0; } }
    const G = []; for (const t of T) { const u = G[G.length - 1]; if (u && t - u[u.length - 1] < 1.5) u.push(t); else G.push([t]); } const D = G.flatMap(u => u.slice(1).map((t, i) => t - u[i]));
    let sosta = 0; for (let i = 0; i < G.length; i++) { const da = G[i][G[i].length - 1], a = i + 1 < G.length ? G[i + 1][0] : v[v.length - 1][0]; sosta = Math.max(sosta, a - da); }
    return { kid: v[0][3], n: T.length, fila: Math.max(0, ...G.map(u => u.length)), min: D.length ? Math.min(...D) : 9, med: D.length ? med(D) : 0, sosta, dura: v[v.length - 1][0] - v[0][0], G: G.map(u => u.length) }; });
  const batte = corpi.filter(c => c.fila >= 2), A = batte.every(c => c.med >= 0.6 && c.min >= 0.45), B = batte.every(c => c.fila <= 7 && (c.dura < 9 || c.sosta >= 1.4)), r = batte.map(c => c.med).sort((x, y) => x - y), CC = r.length < 2 || r[r.length - 1] - r[0] > 0.02;
  const ok = F.length > 300 && batte.length >= (rosso ? 1 : vuole) && (rosso ? batte.some(c => c.med < 0.55) && !(A && B) : A && B && CC); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${n} ${ok ? 'ok' : 'NO'}: ${F.length} passi, ${corpi.length} corpi, applaudono ${batte.length} (ne servono ${vuole}) · ` + batte.map(c => `${c.kid ? 'bimbo' : 'adulto'} ${(1 / (c.med || 1)).toFixed(2)}/s gruppi ${c.G.join('+')} pausa ${c.sosta.toFixed(1)} s`).join(' | ')); };
const coda = vuoi.flatMap(n => process.env.CPM_SOLO_VERDE ? [[n, 0]] : [[n, 0], [n, 1]]); await Promise.all([0, 1, 2].map(async () => { while (coda.length) await giro(...coda.shift()); }));
await b.close(); srv.close(); console.log(ko ? '✗ battito-3977' : '✓ battito-3977'); process.exit(ko);
