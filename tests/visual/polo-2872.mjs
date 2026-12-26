#!/usr/bin/env node
/* [giro 2872 · PO-3099] GUARDIANO della polo dello staff (il tattico nel colloquio): A il secondo colore del club sta sul giro del collo, non a brandelli sulle spalle (punti
   gialli nel fotogramma del giocatore, nel riquadro del collo e delle spalle: al massimo 3 per mille) · B la croce rossa di chi cura non e' sulla polo del colore del club
   (punti rosso croce nella trama della maglia: nessuno) · C sulla polo bianca del fisioterapista la croce resta. Rosso __CPM_NO_G2872: A e B devono cadere. «Non giudicato» = rosso. */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const club = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, val = { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55, insegna: club.n };
const base = { nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, club };
SCENE.tattico2872 = ['StaffStage2576', { tipo: 'mental', liv: 2, ...base, val: { ...val, tattica: 1 } }, 915];
const conta = `const P=window.__P1610;if(!P.s||!P.r)return;const N=window.__n72=(window.__n72||0)+1;if(N!==90)return;const T=THREE,s0=P.salta;P.salta=false;const S0=window.__B80,on=S0&&S0.on;if(S0)S0.on=false;let O=null;try{P.s.updateMatrixWorld(true);P.r.render(P.s,P.c);const gl=P.r.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;
 const U=[];P.s.traverse(o=>{if(o.isBone&&o.name==='pelvis'){let r=o;while(r.parent&&r.parent!==P.s)r=r.parent;if(!U.includes(r))U.push(r);}});const av=U.find(o=>!(o.userData.chi240&&o.userData.chi240.ruolo==='eroe'));let nk=null,mp=null;av.traverse(o=>{if(o.isBone&&/^neck/i.test(o.name)&&!nk)nk=o;if(o.isMesh)for(const m of [].concat(o.material))if(m.name==='HyperShirt'&&m.map)mp=m.map;});
 const p=nk.getWorldPosition(new T.Vector3()),q=p.clone();q.y+=0.2;const a=p.project(P.c),z=q.project(P.c),x=(a.x+1)/2*W,y=(a.y+1)/2*H,u=Math.abs(z.y-a.y)/2*H/0.2,x0=Math.round(x-0.34*u),y0=Math.round(y-0.24*u),w=Math.round(0.68*u),h=Math.round(0.30*u),d=new Uint8Array(w*h*4);gl.readPixels(x0,y0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);
 let gi=0;for(let i=0;i<d.length;i+=4)if(d[i]>120&&d[i+1]>0.80*d[i]&&d[i+2]<0.70*d[i+1])gi++;
 const c=mp.image,X=document.createElement('canvas');X.width=c.width;X.height=c.height;const g=X.getContext('2d');g.drawImage(c,0,0);const D=g.getImageData(0,0,X.width,X.height).data;let cr=0;for(let i=0;i<D.length;i+=4)if(Math.abs(D[i]-205)<14&&Math.abs(D[i+1]-32)<14&&Math.abs(D[i+2]-44)<14)cr++;
 const L=strati1902({stile:'polo'},{G:[238,241,244],P:[138,28,43],W:[255,255,255],K:[0,0,0]}).some(l=>l.c[0]===205);O={punti:w*h,gi,mille:+(gi/(w*h)*1000).toFixed(1),cr,bianca:L};}catch(e){O={ecc:String(e)};}P.salta=s0;if(S0)S0.on=on;window.__M72=O;`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
for (const rosso of [0, 1]) { let R = null;
  const r = await apri(b, srv.address().port, 'tattico2872', { sec: 4, eti: 'g2872' + (rosso ? 'r' : ''), conta, flag: rosso ? ['__CPM_NO_G2872'] : [], pagina: p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__M72 || null).catch(() => null); return z(); }; } });
  const giud = R && !R.ecc && R.punti > 2000, ok = giud && (rosso ? R.mille > 10 && R.cr > 0 : R.mille <= 3 && R.cr === 0 && R.bianca && !r.pe.length); if (!ok) ko++;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : giud ? 'KO' : 'non giudicato'}: ${JSON.stringify(R)} ${r.pe.join('|')}`); }
await b.close(); srv.close(); console.log(ko ? '✗ polo-2872' : '✓ polo-2872'); process.exit(ko ? 1 : 0);
