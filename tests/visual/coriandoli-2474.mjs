#!/usr/bin/env node
/* [giro 2474 · PO-2701] GUARDIANO: NESSUN CORIANDOLO COPRE L'EROE. Esultanza filmata a passo fisso (film-1700, seme 22, scena 81: quella del collaudo).
   A ogni fotogramma si leggono dal disegno (matrici di carta1702 e camera) quanti coriandoli volano e quanto e' alto sullo schermo il piu' grande dentro il quadro, in quota di altezza.
   VERDE: almeno 20 fotogrammi coi coriandoli in volo, il piu' grande sotto il 9% dell'altezza (l'eroe ne occupa piu' della meta'). CPM_ROSSO=1 gira con __CPM_NO_G2474 e deve uscire 1. */
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const R = process.env.CPM_ROSSO === '1', OUT = process.env.CPM_USCITA || '/tmp/cor2474-' + (R ? 'r' : 'v'); fs.rmSync(OUT, { recursive: true, force: true });
const INIT = `window.COR=()=>{const T=window.__CPM3D;if(!T)return null;let c=window.__c74;if(!c||!c.parent){c=null;T.scene.traverse(o=>{if(o.name==='carta1702')c=o;});window.__c74=c;}if(!c||!c.visible)return null;
 const K=T.camera,m=new THREE.Matrix4(),v=new THREE.Vector3(),s=new THREE.Vector3(),q=new THREE.Quaternion(),w=new THREE.Vector3();K.updateMatrixWorld(true);let mx=0,n=0;for(let i=0;i<c.count;i++){c.getMatrixAt(i,m);m.decompose(v,q,s);if(v.y<0.05)continue;n++;
 w.copy(v).applyMatrix4(K.matrixWorldInverse);if(w.z>-0.1)continue;const d=-w.z,h=0.13*s.x/(2*d*Math.tan(K.fov*Math.PI/360));w.copy(v).project(K);if(Math.abs(w.x)>1.1||Math.abs(w.y)>1.1)continue;mx=Math.max(mx,h);}return [n,+mx.toFixed(4)];};setInterval(()=>{const r=window.CORL&&window.COR();if(r)window.CORL.push(r);},33);`;
const r = spawnSync('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '22', CPM_GI: '81', CPM_ESITO: 'success', CPM_OGNI: '3', CPM_TUTTO: '1', CPM_INIT: INIT, CPM_ARRAY: 'CORL', CPM_FLAGS: R ? '__CPM_NO_G2474' : '' }, encoding: 'utf8', timeout: 560000 });
const guai = []; if (/ERRORE PAGINA/.test(r.stdout || '')) guai.push('errore di pagina'); let L = []; try { L = JSON.parse(fs.readFileSync(OUT + '/array.json')); } catch (e) { guai.push('non giudicato: niente registro ' + (r.stderr || '').slice(-200)); }
const V = L.filter(x => x[0] > 0), mx = Math.max(0, ...V.map(x => x[1])); console.log(`fotogrammi coi coriandoli ${V.length} · il piu' grande ${(100 * mx).toFixed(1)}% dell'altezza`);
if (V.length < 20) guai.push('non giudicato: pochi fotogrammi coi coriandoli ' + V.length); if (mx > 0.09) guai.push(`un coriandolo occupa il ${(100 * mx).toFixed(1)}% dell'altezza dello schermo`);
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
