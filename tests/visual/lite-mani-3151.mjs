#!/usr/bin/env node
/* [giro 3151 · PO-3378] LA LITE NELLO SPOGLIATOIO: NESSUNO TIENE LE MANI DAVANTI ALL'INGUINE.
   Scena prima della scelta: per ogni corpo la mediana, su tutta la scena, della distanza fra le nocche delle due mani (metri su 1,80).
   Verde = 5 corpi, tutti oltre 0,50 (braccia lungo i fianchi o impegnate altrove). Rosso __CPM_NO_G3151 (girato qui dentro) = almeno 2 (i due che litigano) sotto 0,45. Misurato: rosso 37 e 39 cm, verde da 62 in su. */
import { apri } from './braccia-passi-1610.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const club = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
SCENE.lite3151 = ['StaffStage2576', { tipo: 'lite', liv: 1, variante: 0, club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: { num: 9, insegna: 'Spogliatoio' } }, 915];
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__K3151=window.__K3151||{};const g=x=>x.getWorldPosition(new THREE.Vector3());P.s.updateMatrixWorld(true);const vis=new Set();P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;if(!b.middle_01_l||!b.middle_01_r||!b.pelvis||!b.head||vis.has(b.pelvis))return;vis.add(b.pelvis);const h=g(b.head).distanceTo(g(b.pelvis))/0.72;(W[b.pelvis.uuid]=W[b.pelvis.uuid]||[]).push(g(b.middle_01_l).distanceTo(g(b.middle_01_r))/h);});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
await Promise.all([0, 1].map(async rosso => { let W = null;
  await apri(b, srv.address().port, 'lite3151', { sec: 6, conta, foto: [], flag: rosso ? ['__CPM_NO_G3151'] : [], eti: '-3151' + rosso, pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3151).catch(() => null); return q(); }; } });
  const m = Object.values(W || {}).filter(v => v.length > 30).map(v => v.sort((a, c) => a - c)[v.length >> 1]), ok = m.length === 5 && (rosso ? m.filter(x => x < 0.45).length >= 2 : Math.min(...m) > 0.50); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'NO'}: ${m.length} corpi, mani a cm ${m.map(x => (x * 100).toFixed(0)).join(' ')}`); }));
await b.close(); srv.close(); console.log(ko ? '✗ lite-mani-3151' : '✓ lite-mani-3151'); process.exit(ko);
