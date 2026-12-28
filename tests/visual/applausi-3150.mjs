#!/usr/bin/env node
/* [giro 3150 · PO-3377] CHI APPLAUDE BATTE LE MANI. Le scene fuori dal campo dove qualcuno applaude con una clip che non batte (spiaggia, campetto d'estate, accademia):
   per ogni corpo, negli ultimi secondi della scena, la distanza fra i palmi (nocche del medio) e quante volte si chiudono davvero.
   Batte = palmi sotto 9 cm (16 i bambini, mani piu' larghe) e poi oltre 18, almeno 3 volte in 2 s, davanti al petto e non sulla pancia. Rosso __CPM_NO_G3150 (girato qui dentro): nessuno batte. */
import { apri } from './braccia-passi-1610.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const P0 = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 3, season: 6, week: 6, age: 24, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, beni24: [], jerseyNum: 9, teammates: [{ name: 'Luca Bassani', position: 'Difensore' }, { name: 'Tiago Moreira', position: 'Centrocampista' }, { name: 'Jonas Keller', position: 'Attaccante' }] };
const SF = (tipo, liv, variante = 0) => ['StaffStage2576', { tipo, liv, variante, club: P0.club, avatarId: 3, nome: P0.name, heroNum: 9, val: { num: 9, insegna: 'Accademia Ferrante' } }, 915];
const ES = (k, ep) => ['EstateStage2950', { player: P0, k, v: 0, ep }, 915];
/* scena → quanti devono battere */
const TUTTE = { gara: [ES('vacanza', 4), 2], alba: [ES('preparazione', 0), 1], accademia: [SF('accademia', 2), 2], murale: [SF('murale', 1), 2] };
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__K3150=window.__K3150||{F:[]};const g=x=>x.getWorldPosition(new THREE.Vector3());P.s.updateMatrixWorld(true);const vis=new Set(),R=[];P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;for(const [k,z] of [['hand_l','L_Hand'],['middle_01_l','L_Mid1'],['middle_01_r','R_Mid1'],['pelvis','Pelvis'],['head','Head']])if(!b[k])b[k]=b[z];if(!b.hand_l||!b.middle_01_l||!b.middle_01_r||!b.pelvis||vis.has(b.hand_l))return;vis.add(b.hand_l);
const l=g(b.middle_01_l),r=g(b.middle_01_r),h=g(b.head).distanceTo(g(b.pelvis))/0.72;R.push([b.hand_l.uuid,l.distanceTo(r)/h,((l.y+r.y)/2-g(b.pelvis).y)/h,b.L_Hand?1:0]);});W.F.push([performance.now()/1000,R]);`;
const vuoi = (process.argv[2] || Object.keys(TUTTE).join(',')).split(',').filter(n => TUTTE[n]);
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
const giro = async (n, rosso) => { let W = null; SCENE[n] = TUTTE[n][0]; const vuole = TUTTE[n][1];
  await apri(b, srv.address().port, n, { sec: 11.5/* [giro 3425] era 9: quando la scena parte in ritardo l'applauso era appena cominciato (rosso 1 volta su 9) */, conta, foto: [], flag: rosso ? ['__CPM_NO_G3150'] : [], eti: '-3150' + rosso, pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3150).catch(() => null); return q(); }; } });
  const F = (W && W.F) || [], t1 = F.length ? F[F.length - 1][0] : 0, C = {}; for (const [t, R] of F) if (t > t1 - 2) for (const [id, d, y, b] of R) (C[id] = C[id] || []).push([d, y, b]);
  const corpi = Object.values(C).map(v => { let su = 0, k = 0; for (const [d, , b] of v) { if (d > 0.18) su = 1; else if (d < (b ? 0.16 : 0.09) && su) { k++; su = 0; } } const d = v.map(x => x[0]); return { k, m: Math.min(...d), M: Math.max(...d), y: v.reduce((a, x) => a + x[1], 0) / v.length }; });
  const batte = corpi.filter(c => c.k >= 3 && c.y > 0.35).length, ok = F.length > 60 && (rosso ? batte === 0 : batte >= vuole); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${n} ${ok ? 'ok' : 'NO'}: ${F.length} fotogrammi, ${corpi.length} corpi, battono in ${batte} (ne servono ${vuole})` + (process.env.CPM_DETTAGLI ? ' · ' + corpi.map(c => `${c.k}x ${(c.m * 100).toFixed(0)}-${(c.M * 100).toFixed(0)} y${(c.y * 100).toFixed(0)}`).join(' | ') : '')); };
const coda = vuoi.flatMap(n => [[n, 0], [n, 1]]); await Promise.all([0, 1, 2].map(async () => { while (coda.length) await giro(...coda.shift()); }));
await b.close(); srv.close(); console.log(ko ? '✗ applausi-3150' : '✓ applausi-3150'); process.exit(ko);
