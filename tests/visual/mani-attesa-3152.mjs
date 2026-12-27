#!/usr/bin/env node
/* [giro 3152 · PO-3379] CHI ASPETTA IN PIEDI HA LE BRACCIA LUNGO I FIANCHI (contestazione e murale).
   Per ogni corpo in piedi la quota di fotogrammi con le mani giunte in basso: nocche a meno di 0,42 fra loro (metri su 1,80) e sotto la cintura.
   Verde = nessuno oltre il 25%. Rosso __CPM_NO_G3152 (girato qui dentro) = almeno 4 persone per scena oltre il 25%. */
import { apri } from './braccia-passi-1610.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const club = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, N = ['contesta', 'murale'];
for (const tipo of N) SCENE[tipo + '3152'] = ['StaffStage2576', { tipo, liv: 1, variante: 0, club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: { num: 9, insegna: 'Centro sportivo' } }, 915];
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__K3152=window.__K3152||{};const g=x=>x.getWorldPosition(new THREE.Vector3());P.s.updateMatrixWorld(true);const vis=new Set();P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;if(!b.middle_01_l||!b.middle_01_r||!b.pelvis||!b.head||vis.has(b.pelvis))return;vis.add(b.pelvis);const pe=g(b.pelvis),h=g(b.head).distanceTo(pe)/0.72,l=g(b.middle_01_l),r=g(b.middle_01_r);(W[b.pelvis.uuid]=W[b.pelvis.uuid]||[]).push(l.distanceTo(r)/h<0.42&&((l.y+r.y)/2-pe.y)/h<0.12?1:0);});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
const giro = async (n, rosso) => { let W = null;
  await apri(b, srv.address().port, n + '3152', { sec: 9, conta, foto: [], flag: rosso ? ['__CPM_NO_G3152'] : [], eti: '-3152' + rosso, pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3152).catch(() => null); return q(); }; } });
  const Q = Object.values(W || {}).filter(v => v.length > 30).map(v => v.reduce((a, x) => a + x, 0) / v.length), k = Q.filter(x => x > 0.25).length, ok = Q.length >= 6 && (rosso ? k >= 4 : k === 0); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${n} ${ok ? 'ok' : 'NO'}: ${Q.length} corpi, mani giunte in basso ${k} (${Q.map(x => (x * 100).toFixed(0) + '%').join(' ')})`); };
const coda = N.flatMap(n => [[n, 0], [n, 1]]); await Promise.all([0, 1].map(async () => { while (coda.length) await giro(...coda.shift()); }));
await b.close(); srv.close(); console.log(ko ? '✗ mani-attesa-3152' : '✓ mani-attesa-3152'); process.exit(ko);
