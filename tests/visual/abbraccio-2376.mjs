#!/usr/bin/env node
/* [giro 2376 PO-2603 · Antonio 25/12 «ora concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)»]
   GUARDIANO «l'abbraccio dopo il gol entra ed esce senza scatto». Partita vera a passo fisso da film-1700 (corpi accesi, 384x758), seme 605
   scena 3 (gol normale, un compagno viene ad abbracciare il marcatore). Per ogni corpo con un posto nell'abbraccio (_slot2112), a ogni
   fotogramma dell'esito: la rotazione del braccio destro rispetto al bacino riportata a gradi per trentesimo di secondo, MEDIATA su due
   fotogrammi di fila (giro 2377: il mixer dei corpi lontani si aggiorna a fotogrammi alterni, scelta per il telefono: il braccio resta fermo un
   fotogramma e recupera nel successivo, misurato 0 poi 57,6 in corsa e 17 poi 61 al montaggio del gesto in 2 corse su 9), e lo scatto
   del corpo in pianta (passo di un fotogramma meno il passo del fotogramma prima). Il braccio si giudica entro 1,6 u dal marcatore (prima
   c'e' la corsa, coi suoi passaggi fra le clip di locomozione: 86 gradi in un fotogramma da strafe a corsa, non e' l'abbraccio). Verde: braccio <= 45 gradi (media di due fotogrammi), scatto <= 0,25 u. Rosso (__CPM_NO_G2376, abbraccio di prima): il braccio
   saltava di 115-129 gradi all'ingresso e all'uscita (IK a peso parziale coi poli forzati) e il corpo di 0,38 u (la distanza «calma» di 1,0 u
   del giro 1569 che a gesto finito lo spingeva via): braccio >= 60 gradi e scatto >= 0,3 u (misurato 64 e 0,49 contro 22 e 0,21). */
import fs from 'node:fs'; import { execFile } from 'node:child_process'; import { promisify } from 'node:util'; const esegui = promisify(execFile);
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__AB=[];const S={};let q1,q2;function step(){requestAnimationFrame(step);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;if(!q1){q1=new THREE.Quaternion();q2=new THREE.Quaternion();}const t=+(window.__CPM_SCENET||0);AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._slot2112==null)return;const r=a.visualRoot||a.root;if(!r||!r.visible)return;let o=S[i];if(!o||o.r!==r){let sk=null;r.traverseVisible(x=>{if(!sk&&x.isSkinnedMesh&&x.skeleton)sk=x.skeleton;});if(!sk)return;o=S[i]={r,P:sk.bones.find(b=>b.name==='pelvis'),U:sk.bones.find(b=>b.name==='upperarm_r'),p:null,t:-1};}r.updateMatrixWorld(true);o.P.getWorldQuaternion(q1).invert();o.U.getWorldQuaternion(q2);const U=q1.clone().multiply(q2),x=a.root.position.x,z=a.root.position.z;if(o.p&&t>o.t&&t-o.t<0.12){if(window.__AB.length<5000)window.__AB.push([+t.toFixed(3),i,+(U.angleTo(o.p)*57.3/((t-o.t)*30)).toFixed(1),+Math.hypot(x-o.x,z-o.z).toFixed(3),+Math.hypot(x-AV[0].root.position.x,z-AV[0].root.position.z).toFixed(2)]);}o.p=U;o.t=t;o.x=x;o.z=z;});}catch(e){}}requestAnimationFrame(step);})();";
/* [giro 3267] SCENE FORZATE invece della partita del seme 605: a ogni unione la sequenza di quella partita si spostava e il rosso restava senza il caso. Gol di gi6 e gi78 a intensita' 1
   (gol normale) e di gi0, gi1, gi5 a intensita' 3 (coro). Il rosso e' «l'abbraccio di prima»: 2376 + 3008 e 2977 (braccia a croce, omero) + 3214, 3266, 3267, 3268, che oggi coprono gli stessi
   scatti (soglie invariate). MISURATO: rosso braccio 79 e scatto 0,58; verde 0,13 e braccio sotto 45. */
async function film(gi, heat, flag, nome) {
  const out = `/tmp/abbraccio-2376-${nome}-${heat}`; fs.rmSync(out, { recursive: true, force: true });
  await esegui('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, maxBuffer: 1e8, timeout: 290000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__AB', CPM_FLAGS: flag, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: 'success', CPM_HEAT: String(heat), CPM_SEC: '8', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_OGNI: '0', CPM_OUT: out } });
  return JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')).filter(r => Array.isArray(r));
}
async function braccio(flag, nome) {
  let sc = 0, bm = 0, n = 0;
  for (const R of await Promise.all([film('6,78', 1, flag, nome), film('0,1,5', 3, flag, nome)])) { const L = {}; n += R.length; for (const r of R) { const p = L[r[1]]; if (p && r[0] - p[0] < 0.12) { sc = Math.max(sc, Math.abs(r[3] - p[3])); if (r[4] < 1.6) bm = Math.max(bm, (r[2] + p[2]) / 2); } L[r[1]] = r; } }
  const res = { campioni: n, braccio_max: +bm.toFixed(1), scatto_corpo: +sc.toFixed(3) };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
const V = await braccio('', 'verde'), Rr = await braccio('__CPM_NO_G2376,__CPM_NO_G3008,__CPM_NO_G2977,__CPM_NO_G3214,__CPM_NO_G3266,__CPM_NO_G3267,__CPM_NO_G3268', 'rosso');
const okV = V.campioni >= 200 && V.braccio_max <= 45 && V.scatto_corpo <= 0.25, okR = Rr.campioni >= 200 && Rr.braccio_max >= 60 && Rr.scatto_corpo >= 0.3;
console.log(okV && okR ? 'ABBRACCIO-2376 VERDE' : `ABBRACCIO-2376 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
