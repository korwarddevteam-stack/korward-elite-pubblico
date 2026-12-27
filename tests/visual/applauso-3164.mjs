#!/usr/bin/env node
/* [giro 3164 · PO-3391, difetto visto nelle scene 3D] GUARDIANO: chi applaude non passa le dita attraverso l'altra mano.
   Due scene del gioco (l'eroe nella serata di presentazione, tutti nella festa dello spogliatoio) sul banco a passi braccia-passi-1610.mjs.
   Per ogni corpo si prendono i colpi dell'applauso (minimi locali della distanza fra le nocche dei medi, con le mani all'altezza del petto e
   un'apertura di almeno 6 cm intorno) e si legge il piu' stretto. VERDE: mai sotto 6 cm (due palmi spessi circa 3 cm l'uno), e un colpo si vede ancora
   (almeno un corpo sotto 11 cm in ogni scena). ROSSO __CPM_NO_G3164: nella stessa scena un corpo scende sotto 4 cm. Circa un minuto. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const { SCENE } = await import('./zfight-scene-1241.mjs'), { CLUB } = await import('./corpo-2629.mjs');
SCENE.pres3164 = ['PresentationStage3D', { club: CLUB, beat: 5, avatarId: 3, heroNum: 9, nomi: ['Luca Bassani', 'Tiago Moreira', 'Jonas Keller', 'Marco Ferrante'] }, 915];
const CONTA = `const P=window.__P1610;if(!P.s)return;const W=window.__W3164=window.__W3164||{n:0,m:new Map()};W.n++;
if(W.n%60===1)P.s.traverseVisible(a=>{const c=a.userData&&a.userData.chi240;if(!c||W.m.has(a))return;const B={};a.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});if(B.middle_01_l&&B.middle_01_r&&B.upperarm_l)W.m.set(a,{B,D:[]});});
if(!W.m.size)return;P.s.updateMatrixWorld(true);const v=o=>new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
for(const q of W.m.values()){const l=v(q.B.middle_01_l),r=v(q.B.middle_01_r);q.D.push([l.distanceTo(r)*100,Math.min(l.y,r.y)-v(q.B.upperarm_l).y]);}`;
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port;
async function una(scena, rosso) {
  let w = []; await apri(b, porta, scena, { sec: 9, flag: rosso ? ['__CPM_NO_G3164'] : [], eti: '-3164' + (rosso ? 'r' : 'v'), conta: CONTA, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W3164 ? [...window.__W3164.m.values()].map(q => q.D) : []); return z(); }; } });
  const corpi = w.map(D => { const c = []; for (let i = 22; i < D.length - 1; i++) { const d = D[i][0]; if (D[i][1] > -0.45 && d < 14 && d <= D[i - 1][0] && d <= D[i + 1][0] && Math.max(...D.slice(i - 20, i + 20).map(x => x[0])) - d > 6) c.push(d); } return c; }).filter(c => c.length > 1);
  return { colpi: corpi.reduce((n, c) => n + c.length, 0), min: corpi.length ? +Math.min(...corpi.map(c => Math.min(...c))).toFixed(1) : null };
}
const SC = [['pres3164', 'presentazione'], ['festa', 'festa nello spogliatoio']], why = [], ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
for (const [k, nome] of SC) {
  const [V, R] = await Promise.all([una(k, false), una(k, true)]);
  ok(V.colpi >= 4 && R.colpi >= 4, `${nome}: colpi giudicati ${V.colpi} e ${R.colpi} (>= 4)`);
  ok(V.min >= 6 && V.min <= 11, `VERDE ${nome}: nocche al colpo piu' stretto ${V.min} cm (6-11)`);
  ok(R.min != null && R.min < 4, `ROSSO __CPM_NO_G3164 ${nome}: ${R.min} cm (< 4, le dita attraversano l'altra mano)`);
}
await b.close(); srv.close();
console.log(why.length ? '\n❌ APPLAUSO-3164: FALLITO' : '\n✅ APPLAUSO-3164: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
