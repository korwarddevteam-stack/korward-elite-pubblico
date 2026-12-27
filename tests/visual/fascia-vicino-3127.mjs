#!/usr/bin/env node
/* [giro 3127 · PO-3354] LA CONSEGNA DELLA FASCIA VISTA DA VICINO. Nel primo piano dopo lo stacco:
   · la telecamera non entra nel corpo di nessuno (il vecchio capitano finiva proprio dove passa l'inquadratura): sempre a piu' di 45 cm da testa, busto e braccia;
   · l'eroe tiene le mani di lato alle cosce, mai davanti ai calzoncini: ogni mano a piu' di 22 cm dal centro delle anche;
   · chi applaude batte davvero le mani: polsi sotto 12 cm e poi oltre 25, il capitano e almeno due compagni.
   Rosso __CPM_NO_G3127 (girato qui dentro): devono cadere tutte e tre. */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s||!P.c)return;const W=window.__K3127=window.__K3127||{n:0,F:[],p:null};W.n++;const g=x=>x.getWorldPosition(new THREE.Vector3());P.c.updateMatrixWorld(true);const q=g(P.c);
if(W.n>180&&W.p&&q.distanceTo(W.p)>1){W.F=[];W.t=W.n;}W.p=q;if(!W.t||W.n-W.t>100)return;const vis=new Set(),R=[];P.s.updateMatrixWorld(true);P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;if(!b.hand_l||!b.thigh_l||!b.head||vis.has(b.hand_l))return;vis.add(b.hand_l);
const tl=g(b.thigh_l),tr=g(b.thigh_r),c=tl.clone().add(tr).multiplyScalar(.5),x=tl.clone().sub(tr).setY(0).normalize(),l=g(b.hand_l),r=g(b.hand_r);
R.push({id:b.hand_l.uuid,cam:Math.min(...['head','spine_03','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r'].map(k=>g(b[k]).distanceTo(q))),d:l.distanceTo(r),l:l.clone().sub(c).dot(x),r:-r.clone().sub(c).dot(x),y:g(b.head).y});});W.F.push(R);`;
const DOPO = { f434: 1, frase: 'Questa fascia adesso è tua. Portala come hai sempre giocato.', capNome: 'Luca Ferri', capRuolo: 'Capitano uscente', club: 'Atletico Valdora' };
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
await Promise.all([0, 1].map(async rosso => { let W = null;
  await apri(b, srv.address().port, 'spogliatoio', { sec: 14, conta, foto: [], props: { dopo: DOPO }, flag: rosso ? ['__CPM_NO_G3127'] : [], eti: '-3127' + rosso, pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3127).catch(() => null); return q(); }; } });
  const F = (W && W.F) || [], C = {}; for (const f of F) for (const r of f) (C[r.id] = C[r.id] || []).push(r);
  const cam = Math.min(9, ...F.flat().map(r => r.cam)), P = Object.values(C).map(v => ({ in: v[0].y > 1.5, m: Math.min(...v.slice(15).map(r => r.d)), M: Math.max(...v.slice(15).map(r => r.d)), lato: Math.min(...v.map(r => Math.min(r.l, r.r))) }));
  const batte = P.filter(p => p.m < 0.12 && p.M > 0.25), su = P.filter(p => p.in), eroe = su.length ? Math.max(...su.map(p => p.lato)) : 0, capB = batte.filter(p => p.in).length;
  const a = cam > 0.45, m = eroe > 0.22, ap = capB === 1 && batte.length >= 3, ok = F.length >= 60 && su.length === 2 && (rosso ? !a && !m && !ap : a && m && ap); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'NO'}: ${F.length} fotogrammi, ${P.length} corpi (${su.length} in piedi) · telecamera dal corpo piu' vicino ${(cam * 100).toFixed(0)} cm · mani dell'eroe a ${(eroe * 100).toFixed(0)} cm dal centro · battono le mani ${batte.length} (capitano ${capB ? 'si' : 'no'})`); }));
await b.close(); srv.close(); console.log(ko ? '✗ fascia-vicino-3127' : '✓ fascia-vicino-3127'); process.exit(ko);
