#!/usr/bin/env node
/* Bambini nelle scene VERE, prima e dopo: la scena intera e il primo piano di ogni bambino (busto e viso), allo stesso istante.
   Uso: node bimbi-scene.mjs vita.pallone@6,gente.campetto.0 <etichetta> [flag,...]   @N = eta' del figlio   CPM_T=secondi (3) */
import './braccia-scene-3199.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { SCENE as ZZ } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import fs from 'node:fs';
const OUT = 'out/bimbi-scene/', T = +(process.env.CPM_T || 3), eti = process.argv[3] || 'x', flag = (process.argv[4] || '').split(',').filter(Boolean); fs.mkdirSync(OUT, { recursive: true });
const eta = (k, n) => { const pl = (ZZ[k][1] || {}).player; if (!n || !pl) return {}; const season = Math.max(n + 1, pl.season || 1); return { player: { ...pl, season, life: { ...(pl.life || {}), stage: 'genitore', name: (pl.life || {}).name || 'Elena', since: { s: season - n } } } }; };
const conta = `const P=window.__P1610;if(!P||!P.s||window.__FB||P.t-(window.__B80.t0||0)<${T * 1000})return;const L=[];P.s.traverseVisible(o=>{if(o.isSkinnedMesh&&/Skin_Head/.test(([].concat(o.material)[0]||{}).name||''))L.push(o);});
const G=P.r.domElement,on=window.__B80.on;window.__B80.on=false;P.salta=false;const F=[],foto=k=>{P.r.render(P.s,k);F.push(G.toDataURL('image/jpeg',0.92));};foto(P.c);
for(const o of L.slice(0,3)){const te=o.skeleton.bones.find(b=>/^head$/i.test(b.name)),i=o.skeleton.bones.indexOf(te),M=te.matrixWorld.clone().multiply(o.skeleton.boneInverses[i]),q=(a,b,c)=>new THREE.Vector3(a,b,c).applyMatrix4(M),c=q(0,142,6),n=q(8,142,46).sub(c).normalize(),k=new THREE.PerspectiveCamera(22,G.width/G.height,0.05,60);k.position.copy(c).addScaledVector(n,1.55);k.position.y=Math.max(0.3,k.position.y);k.lookAt(c.x,c.y-0.08,c.z);k.updateMatrixWorld(true);foto(k);}
P.salta=true;window.__B80.on=on;window.__FB=F;`;
const srv = await startServer(), b = await launchBrowser();
for (const x of process.argv[2].split(',')) { const [k, n] = x.split('@'); let F = null; const r = await apri(b, srv.address().port, k, { props: eta(k, +n || 0), sec: T + 0.3, conta, flag, eti: '-fb', subito: true, pagina: async p => { const c = p.context(), f = c.close.bind(c); c.close = async () => { F = await p.evaluate(() => window.__FB).catch(() => null); return f(); }; } }).catch(e => ({ err: String(e.message).slice(0, 120) }));
  (F || []).forEach((d, i) => fs.writeFileSync(`${OUT}${k}${n ? '-' + n : ''}-${eti}-${i}.jpg`, Buffer.from(d.split(',')[1], 'base64'))); console.log(x, eti, (F || []).length, r.err || '', (r.pe || [])[0] || '', r.err1610 || ''); }
await b.close(); srv.close();
