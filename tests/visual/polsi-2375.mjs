#!/usr/bin/env node
/* [giro 2375 PO-2602 · Antonio 25/12 «ora concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)»]
   GUARDIANO «il polso non frulla». Partita vera a passo fisso da film-1700 (corpi accesi, 384x758), seme 601 scena 1: per ogni corpo di
   movimento visibile, a ogni fotogramma di highlight, la rotazione della mano rispetto all'avambraccio (quaternione locale di hand_l/hand_r)
   riportata a gradi per trentesimo di secondo, con la clip che pesa di piu'. Verde: nella corsa e nel riposo al massimo 30 fotogrammi oltre
   15 gradi, p99 di tutti i corpi <= 17; il testimone __CPM_G2375 dice la mano destra del riposo <= 300 gradi/s. Rosso (__CPM_NO_G2375, chiavi
   della clip com'erano): almeno 80 fotogrammi oltre 15 gradi nella corsa e nel riposo (misurato 150 contro 11). */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__WL=[];const S={};let q;function step(){requestAnimationFrame(step);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(!ph||ph.slice(0,3)!=='hl_')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;if(!q)q=new THREE.Quaternion();const t=+(window.__CPM_SCENET||0);AV.forEach((a,i)=>{if(!a||a._isGk)return;if(i===0&&!window.__WLG)window.__WLG=JSON.stringify(window.__CPM_G2375||null);const r=a.visualRoot||a.root;if(!r||!r.visible)return;let o=S[i];if(!o||o.r!==r){let sk=null;r.traverseVisible(x=>{if(!sk&&x.isSkinnedMesh&&x.skeleton)sk=x.skeleton;});if(!sk)return;o=S[i]={r,H:[sk.bones.find(b=>b.name==='hand_l'),sk.bones.find(b=>b.name==='hand_r')],p:null,t:-1};} const cur=o.H.map(h=>h.quaternion.clone());if(o.p&&t>o.t&&t-o.t<0.05){const g=Math.max(...cur.map((c,k)=>c.angleTo(o.p[k])*57.3))/((t-o.t)*30);if(window.__WL.length<20000)window.__WL.push([+t.toFixed(3),i,+g.toFixed(1),(a.mx._actions||[]).reduce((b,x)=>x.getEffectiveWeight()>b[1]?[x.getClip().name,x.getEffectiveWeight()]:b,['',0])[0]]);}o.p=cur;o.t=t;});}catch(e){}}requestAnimationFrame(step);})();";
function braccio(flag) {
  const out = `/tmp/polsi-2375-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 290000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__WL', CPM_LEGGI: '__WLG', CPM_FLAGS: flag, CPM_SEME: process.env.CPM_SEME || '601', CPM_HL: process.env.CPM_HL || '1', CPM_W: '384', CPM_H: '758', CPM_OGNI: '80', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); const g = R.map(r => r[2]).sort((a, b) => a - b);
  const loco = R.filter(r => r[2] > 15 && (r[3] === 'running' || r[3] === 'idle')).length;
  let G = null; try { const I = JSON.parse(fs.readFileSync(`${out}/indice.json`, 'utf8')); for (const f of (I.frames || I)) { const v = f && f.v && f.v.__WLG; if (v) { G = JSON.parse(v); break; } } } catch (_e) {}
  const res = { campioni: R.length, p99: g.length ? g[Math.floor(g.length * 0.99)] : null, oltre15_corsa_riposo: loco, riposo_mano_dx: G && G['idle/hand_r.quaternion'] };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
const V = braccio(''), Rr = braccio('__CPM_NO_G2375');
const okV = V.campioni > 2000 && V.oltre15_corsa_riposo <= 30 && V.p99 <= 17 && (!V.riposo_mano_dx || V.riposo_mano_dx[1] <= 300), okR = Rr.campioni > 2000 && Rr.oltre15_corsa_riposo >= 80;
console.log(okV && okR ? 'POLSI-2375 VERDE' : `POLSI-2375 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
