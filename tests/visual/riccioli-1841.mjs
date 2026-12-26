#!/usr/bin/env node
/* [giro 1841 · PO-2068 «migliora tutti i dettagli 3D»] GUARDIANO: I RICCIOLI HANNO IL COLORE DELLA CHIOMA SU CUI STANNO (spogliatoio, teste ricce in scena, orologio finto).
   I colori per vertice dei riccioli sono gia' lineari e lo sviluppo colore delle scene li convertiva una seconda volta: riccioli quasi neri su capelli castani.
   Stessa posa e stessa camera, testa da sola: foto coi riccioli e senza. Nei punti che cambiano, rapporto fra le due luminanze: misurato 1,1 contro 0,2 (atteso 0,6-1,6). Rosso FL=__CPM_NO_G1841.
   [giro 2936] solo riccioli: le ciocche lisce (giro 2764) hanno il loro controllo e, dal 2929, una luce propria. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'), { apri } = await import('./braccia-passi-1610.mjs');
const E = process.env, FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1841');
const conta = `const P=window.__P1610;window.__n=(window.__n||0)+1;if(window.__n!==177)return;const T=THREE,r=P.r,s=P.s;const LT=[];s.traverseVisible(x=>{if(!x.isSkinnedMesh||!x.userData.chioma470)return;let h=null;x.skeleton.bones.forEach(b=>b.children.forEach(c=>{if(c.userData&&c.userData.ricci478&&!c.userData.ricci478.ciocche)h=c;}));let a=x;while(a&&!(a.userData&&a.userData.chi240))a=a.parent;if(h&&LT.length<6)LT.push([x,h,a?a.userData.chi240:null]);});
 const out=[],S=window.__B80,on=S.on;S.on=false;P.salta=false;const bg=s.background,fg=s.fog;s.background=new T.Color(0x00ff00);s.fog=null;const W=r.domElement.width,H=r.domElement.height,z=Math.min(W,H),pr=r.getPixelRatio();
 for(const [o,h,chi] of LT){const sp=[];s.traverse(x=>{if((x.isMesh||x.isSprite||x.isPoints||x.isLine)&&x!==o&&x!==h){sp.push([x,x.layers.mask]);x.layers.disableAll();}});const B=n=>o.skeleton.bones.find(b=>n.test(b.name)).getWorldPosition(new T.Vector3());const p=B(/^head$/i),f=new T.Vector3().crossVectors(B(/^clavicle_l/i).sub(B(/^clavicle_r/i)),new T.Vector3(0,1,0)).normalize();
  const im=[],foto=(c)=>{r.setViewport(0,0,z/pr,z/pr);r.render(s,c);const u=document.createElement('canvas');u.width=u.height=z;const x=u.getContext('2d');x.drawImage(r.domElement,0,H-z,z,z,0,0,z,z);im.push(u.toDataURL('image/jpeg',.9));return x.getImageData(0,0,z,z).data;};const R=[];
  for(const a of [0,130]){const c=new T.PerspectiveCamera(24,1,.05,50),v=f.clone().applyAxisAngle(new T.Vector3(0,1,0),a*Math.PI/180);c.position.copy(p).addScaledVector(v,.8);c.position.y+=.2;c.lookAt(p.x,p.y+.1,p.z);c.updateMatrixWorld();const A=foto(c);h.visible=false;const Q=foto(c);h.visible=true;
   let n=0,ra=[0,0,0],rq=[0,0,0];for(let k=0;k<A.length;k+=4){if(Q[k]<8&&Q[k+1]>247)continue;if(Math.abs(A[k]-Q[k])+Math.abs(A[k+1]-Q[k+1])+Math.abs(A[k+2]-Q[k+2])<6)continue;n++;for(let i=0;i<3;i++){ra[i]+=A[k+i];rq[i]+=Q[k+i];}}R.push({a,n,con:ra.map(x=>Math.round(x/n)),sotto:rq.map(x=>Math.round(x/n))});}
  const m=Array.isArray(o.material)?o.material.find(b=>TESTE470.fatti.get(b)):o.material,F=TESTE470.fatti.get(m)||{};out.push({chi,n:h.userData.ricci478,R,im});for(const [x,k] of sp)x.layers.mask=k;}
 s.background=bg;s.fog=fg;r.setViewport(0,0,W/pr,H/pr);P.salta=true;S.on=on;window.salva1841({R:out});`;
const srv = await startServer(), b = await launchBrowser(), out = [];
let x = null; await apri(b, srv.address().port, E.SC || 'spogliatoio', { sec: 6, dsf: 2, eti: 'g1841' + (ROSSO ? 'r' : 'v'), conta, flag: FLAG, pagina: p => p.exposeFunction('salva1841', d => { x = d; }) });
await b.close(); srv.close(); const lum = q => .3 * q[0] + .59 * q[1] + .11 * q[2], rap = [];
for (const [i, q] of ((x && x.R) || []).entries()) { if (E.FOTO) q.im.forEach((u, j) => fs.writeFileSync(`${E.FOTO}-${i}-${j}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); for (const r of q.R) if (r.n > 3000) rap.push(+(lum(r.con) / Math.max(1, lum(r.sotto))).toFixed(2)); console.log(q.chi && q.chi.nome, JSON.stringify(q.R)); }
console.log(`[riccioli-1841] braccio ${ROSSO ? 'ROSSO' : 'verde'} · luminanza riccioli / chioma: ${rap.join(' ')}`);
if (rap.length < 2) { console.log('NON GIUDICATO = rosso: nessuna testa riccia in scena'); process.exit(1); }
if (rap.some(v => v < .6 || v > 1.6)) { console.log('ROSSO: riccioli di un altro colore'); process.exit(1); }
console.log('VERDE');
