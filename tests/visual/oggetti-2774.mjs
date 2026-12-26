#!/usr/bin/env node
/* [giri 2774-2776 · PO-3001/3002/3003] GLI OGGETTI STANNO ADDOSSO E IN MANO (Antonio 25/12 21:29 «mi raccomando, tutti i dettagli delle scene 3D»).
   Orologio finto a 1/30 s, coi corpi e i volti veri. Verde + rosso (__CPM_NO_G2774 · __CPM_NO_G2775 · __CPM_NO_G2776) nelle stesse scene:
   · cappello di Natale: fra il bordo bianco e la testa che lo porta, in ognuno dei 16 spicchi, non piu' di 12 mm (due teste: con lo chignon e rasata);
   · pollice: dista dal bicchiere, dalla penna della firma e da quella degli autografi non piu' di 3 mm e non ci entra piu' di 6;
   · tavoletta e cartellina dello staff: l'osso della nocca e' a 15-35 mm dal fondo (la mano e' spessa 2-3 cm), il pollice sopra il bordo. */
import { apri } from './braccia-passi-1610.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const compagni = ['Luca Ferri', 'Marco Bassi', 'Davide Conti', 'Paolo Greco', 'Andrea Riva', 'Simone Leone'].map((name, i) => ({ name, num: [1, 2, 4, 5, 3, 8][i] }));
for (const vr of [0, 3]) SCENE['nat' + vr] = ['DiscorsoStage2588', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', compagni, dati: { tipo: 'natale', luogo: 'club', vr, testata: 'Brindisi', chi: 'presidente' } }, 915];
for (const liv of [1, 2]) SCENE['staff' + liv] = ['StaffStage2576', { tipo: 'prep', liv, club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val: { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55 } }, 915];
const conta = `const P=window.__P1610,D=window.__CPM_G2588_DBG;if(!P||!P.s)return;const M=window.__G74=window.__G74||{t0:P.t,cap:[]};if(M.fatto||!D||(P.t-M.t0)<5000)return;M.fatto=1;const T=THREE,mondo=(o,i)=>{const v=new T.Vector3().fromBufferAttribute(o.geometry.attributes.position,i);if(o.isSkinnedMesh)o.boneTransform(i,v);return v.applyMatrix4(o.matrixWorld);};
 for(const u of D.U){if(!u.cap)continue;u.av.updateMatrixWorld(true);u.cap.updateMatrixWorld(true);let viso=null;u.av.traverse(o=>{if(o.isSkinnedMesh&&o.visible&&!/277/.test(o.name)){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const g=o.geometry.boundingBox;if(g.max.y>1.6&&g.min.y>1.2&&(!viso||g.max.y>viso.geometry.boundingBox.max.y))viso=o;}});if(!viso){M.cap.push({chi:u.o.nome,err:'viso'});continue;}
  const P0=viso.geometry.attributes.position,X=viso.geometry.index,W=[];for(let k=0;k<P0.count;k++)W.push(mondo(viso,k));const tri=[];for(let k=0;k<(X?X.count:P0.count);k+=3)tri.push([0,1,2].map(e=>W[X?X.getX(k+e):k+e]));
  const c=u.cap.geometry.attributes.color,B=[],C=new T.Vector3(),hy=u.B.head.getWorldPosition(new T.Vector3()).y;/* bianco = bordo e pompon; il pompon sta lontano dall'asse */for(let k=0;k<c.count;k++)if(c.getY(k)>0.45)B.push(mondo(u.cap,k));for(const v of B)C.add(v);C.multiplyScalar(1/B.length);const L=B.filter(v=>v.distanceTo(C)<0.16),S=new Array(16).fill(9),tr=new T.Triangle(),q=new T.Vector3();void hy;
  for(const v of L){const s=Math.floor(((Math.atan2(v.z-C.z,v.x-C.x)/Math.PI/2)%1+1)%1*16)%16;let d=S[s];for(const t of tri){if(t[0].distanceTo(v)>0.09)continue;tr.set(t[0],t[1],t[2]);tr.closestPointToPoint(v,q);d=Math.min(d,q.distanceTo(v));}S[s]=d;}M.cap.push({chi:u.o.nome,mm:S.map(x=>+(x*1000).toFixed(1))});}`;
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port; let ok = true; const no = (c, m) => { if (!c) { ok = false; console.log('  ✗ ' + m); } };
async function braccio(rosso) { const R = { cap: [], pol: {}, tav: [] };
  for (const [nome, sec] of [['nat0', 7], ['nat3', 7], ['firma', 3.4], ['autografi', 4], ['staff1', 1], ['staff2', 1]]) { let W = null;
    const r = await apri(b, port, nome, { sec, conta, flag: rosso ? ['__CPM_NO_G2774', '__CPM_NO_G2775', '__CPM_NO_G2776'] : [], props: {}, eti: 'og', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => ({ cap: (window.__G74 || {}).cap || [], pol: window.__CPM_G2775 || {}, tav: (window.__CPM_S2576 || {}).tav2776 || [], err: (window.__CPM_S2576 || {}).err2776 || null })).catch(e => ({ err: String(e).slice(0, 120), cap: [], pol: {}, tav: [] })); return k(); }; } });
    no(r.mont === true && !r.pe.length && W && !W.err, `${nome}: ${r.mont} ${r.pe.join('|')} ${W && W.err}`); if (!W) continue; R.cap.push(...W.cap); for (const k in W.pol) if (k !== 'tavoletta') R.pol[nome + ' ' + k] = W.pol[k].dopo; R.tav.push(...W.tav); }
  console.log((rosso ? 'ROSSO' : 'VERDE') + '\n  cappelli, distanza massima del bordo dalla testa: ' + R.cap.map(c => c.chi + ' ' + (c.err || Math.max(...c.mm) + ' mm')).join(' · ') + '\n  pollice-oggetto (mm): ' + JSON.stringify(R.pol) + '\n  tavolette (mm dal fondo): ' + JSON.stringify(R.tav)); return R; }
const v = await braccio(false), x = await braccio(true); await b.close(); srv.close();
const mc = R => R.cap.map(c => c.mm ? Math.max(...c.mm) : 99), POL = ['nat0 bicchiere10', 'nat0 bicchiere11', 'firma firma', 'autografi autografo', 'staff1 cartellina'];
no(v.cap.length >= 2 && mc(v).every(m => m <= 12), 'verde: cappello lontano dalla testa');
for (const k of POL) no(v.pol[k] != null && v.pol[k] <= 3 && v.pol[k] >= -6, `verde: pollice ${k} ${v.pol[k]}`);
no(v.tav.length >= 3 && v.tav.every(t => t.nocca <= -15 && t.nocca >= -35 && t.pollice > 6), 'verde: tavoletta sospesa');
no(mc(x).some(m => m > 15), 'rosso cappello: non e\' rosso'); no(POL.filter(k => x.pol[k] > 8).length >= 4, 'rosso pollice: non e\' rosso'); no(x.tav.length >= 3 && x.tav.every(t => t.nocca < -45), 'rosso tavoletta: non e\' rosso');
console.log(ok ? '✅ oggetti-2774 VERDE' : '❌ oggetti-2774 ROSSO'); process.exit(ok ? 0 : 1);
