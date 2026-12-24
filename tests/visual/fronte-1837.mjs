#!/usr/bin/env node
/* [giro 1837 · PO-2064 «migliora tutti i dettagli 3D»] GUARDIANO: NIENTE RIGA ARANCIONE FRA FRONTE E CAPELLI (spogliatoio, tre volti con capelli scuri, orologio finto).
   Nello spogliatoio la luce della pelle ha un fattore suo (0,44-0,69) e quella dei capelli no: la striscia di fronte coperta dalla chioma cotta usciva fino a due volte piu' chiara.
   Stessa posa, stessa camera, testa dell'eroe da sola: foto vera e foto col fattore della pelle a 1. Dove c'e' pelle, il rapporto fra le due foto e' lo stesso su tutto il viso;
   riga = punti chiari come la pelle il cui rapporto sta oltre meta' strada verso 1, per mille punti di pelle. Misurato: 1,4-4,2 contro 13,3-30,7 (soglia 8). Rosso FL=__CPM_NO_G1837. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'), { apri } = await import('./braccia-passi-1610.mjs');
const E = process.env, FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1837');
const conta = `const P=window.__P1610;window.__n=(window.__n||0)+1;if(window.__n!==177)return;const T=THREE,r=P.r,s=P.s;let o=null,F=null;s.traverseVisible(x=>{if(o||!x.isSkinnedMesh||!x.userData.chioma470)return;const m=Array.isArray(x.material)?x.material[0]:x.material,f=TESTE470.fatti.get(m);let a=x;while(a&&!(a.userData&&a.userData.chi240))a=a.parent;if(f&&f.d532&&a&&a.userData.chi240.ruolo==='eroe'){o=x;F=f;}});
 if(!o){window.salva1837({err:'testa non trovata'});return;}const B=n=>o.skeleton.bones.find(b=>n.test(b.name)).getWorldPosition(new T.Vector3());const p=B(/^head$/i),f=new T.Vector3().crossVectors(B(/^clavicle_l/i).sub(B(/^clavicle_r/i)),new T.Vector3(0,1,0)).normalize();
 const sp=[],bg=s.background,fg=s.fog;s.background=new T.Color(0x00ff00);s.fog=null;s.traverse(x=>{if((x.isMesh||x.isSprite||x.isPoints||x.isLine)&&x!==o){sp.push([x,x.layers.mask]);x.layers.disableAll();}});
 const S=window.__B80,on=S.on,R=[],im=[],W=r.domElement.width,H=r.domElement.height,z=Math.min(W,H),pr=r.getPixelRatio();S.on=false;P.salta=false;const d=F.d532.clone(),foto=c=>{r.setViewport(0,0,z/pr,z/pr);r.render(s,c);const u=document.createElement('canvas');u.width=u.height=z;const x=u.getContext('2d');x.drawImage(r.domElement,0,H-z,z,z,0,0,z,z);im.push(u.toDataURL('image/jpeg',.93));return x.getImageData(0,0,z,z).data;};
 for(const a of [-40,0,40]){const c=new T.PerspectiveCamera(24,1,.05,50),v=f.clone().applyAxisAngle(new T.Vector3(0,1,0),a*Math.PI/180);c.position.copy(p).addScaledVector(v,.8);c.position.y+=.1;c.lookAt(p.x,p.y+.08,p.z);c.updateMatrixWorld();const A=foto(c);F.d532.set(1,1,1);const Q=foto(c);F.d532.copy(d);
  const lum=(D,k)=>.3*D[k]+.59*D[k+1]+.11*D[k+2],L=[];for(let k=0;k<A.length;k+=4)if(!(Q[k]<8&&Q[k+1]>247))L.push(lum(Q,k));L.sort((x,y)=>x-y);const chiaro=.62*L[Math.floor(L.length*.85)],q=[];for(let k=0;k<A.length;k+=4)if(!(Q[k]<8&&Q[k+1]>247)&&lum(Q,k)>chiaro)q.push(lum(A,k)/lum(Q,k));const t=[...q].sort((x,y)=>x-y)[q.length>>1];R.push({pelle:q.length,rapporto:+t.toFixed(3),riga:+(1000*q.filter(v=>v>(1+t)/2).length/Math.max(1,q.length)).toFixed(1)});}
 s.background=bg;s.fog=fg;for(const [x,m] of sp)x.layers.mask=m;r.setViewport(0,0,W/pr,H/pr);P.salta=true;S.on=on;window.salva1837({R,im});`;
const srv = await startServer(), b = await launchBrowser(), out = [];
for (const nome of ['Marco Ferrante', 'Jan Kowalski', 'Pedro Alves']) { let x = null; await apri(b, srv.address().port, 'spogliatoio', { sec: 6, dsf: 2, eti: 'g1837' + (ROSSO ? 'r' : 'v'), conta, flag: FLAG, props: { heroName: nome }, pagina: p => p.exposeFunction('salva1837', d => { x = d; }) });
  if (E.FOTO && x && x.im) x.im.forEach((u, i) => fs.writeFileSync(`${E.FOTO}-${nome.split(' ')[1]}-${i}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
  out.push(x && x.R ? x.R : null); console.log(nome, JSON.stringify(x && (x.R || x.err))); }
await b.close(); srv.close();
const tutti = out.flatMap(r => r || []), max = tutti.length ? Math.max(...tutti.map(q => q.riga)) : -1, ciechi = out.filter(r => !r).length + tutti.filter(q => q.pelle < 20000 || q.rapporto > .93).length;
console.log(`[fronte-1837] braccio ${ROSSO ? 'ROSSO' : 'verde'} · riga piu' chiara della pelle fino a ${max} per mille`);
if (ciechi) { console.log('NON GIUDICATO = rosso: testa non trovata, poca pelle o fattore della pelle troppo vicino a 1'); process.exit(1); }
if (max > 8) { console.log('ROSSO: riga chiara fra fronte e capelli'); process.exit(1); }
console.log('VERDE');
