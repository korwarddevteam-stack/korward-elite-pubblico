/* [giro 3115 · PO-3342] GUARDIANO: nell'ufficio del mister nessun avambraccio attraversa la cornice sulla scrivania.
   Tre allenatori (statura diversa), sei momenti: distanza fra l'asse gomito-polso e la scatola della cornice. L'avambraccio in tuta ha raggio ~0,05.
   VERDE: minimo >= 0,07. ROSSO (__CPM_NO_G3115): minimo < 0,05. Cornice o braccia non trovate = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,B=window.__B80;if(!P.s)return;B.k=(B.k||0)+1;if(B.k%20)return;const T=THREE;P.s.updateMatrixWorld(true);let c=null;const H={};P.s.traverse(o=>{if(o.userData&&o.userData.cornice3115)c=o;if(o.isBone&&/^(lowerarm|hand)_[lr]$/.test(o.name)){for(let z=o;z;z=z.parent)if(z.userData&&z.userData.chi240&&z.userData.chi240.ruolo==='mister')H[o.name]=new T.Vector3().setFromMatrixPosition(o.matrixWorld);}});
B.d3115=B.d3115||[];if(!c||!H.lowerarm_l||!H.lowerarm_r)return;c.geometry.computeBoundingBox();const bb=c.geometry.boundingBox,q=c.worldToLocal.bind(c);let m=9;for(const l of ['l','r'])for(let i=0;i<=20;i++){const p=q(H['lowerarm_'+l].clone().lerp(H['hand_'+l],i/20));m=Math.min(m,bb.distanceToPoint(p));}B.d3115.push(+m.toFixed(3));`;
const s = await startServer(), b = await launchBrowser(), er = [], righe = [];
const uno = async (nome, rosso) => { const r = await apri(b, s.address().port, 'ufficio', { dsf: 1, props: { coachName: nome }, sec: 4, flag: rosso ? ['__CPM_NO_G3115'] : [], conta: CONTA }); return r.d3115 || []; };
for (const rosso of [false, true]) {
  const L = await Promise.all((rosso ? ['Carlo Bruni'] : ['Carlo Bruni', 'Paolo Sarti', 'Diego Lopez']).map(n => uno(n, rosso))), n = L.map(x => x.length), v = Math.min(...L.flat()), e = rosso ? 'rosso' : 'verde';
  righe.push(`${e}: distanza minima avambraccio/cornice ${v} (${n.join('+')} misure)`);
  if (n.some(x => x < 4)) er.push(e + ' non giudicato'); else if (rosso ? v >= 0.05 : v < 0.07) er.push(e + ' ' + v);
}
await b.close(); s.close(); console.log(righe.join('\n'));
console.log(er.length ? '❌ ufficio-cornice-3115: ' + er.join(' · ') : '✅ ufficio-cornice-3115: la cornice sulla scrivania non tocca le braccia del mister (rosso confermato)');
process.exitCode = er.length ? 1 : 0;
