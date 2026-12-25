// [giro 1823/PO-2050] «NELLO SPOGLIATOIO L'EROE HA BRACCIA, GINOCCHIA E CALZETTONI DEL COLORE DEI COMPAGNI»
//   npm run corpo-eroe-1823
// La compensazione delle luci dell'eroe, tarata sul viso in ombra, valeva anche per braccia, gambe e calzettoni: braccia quasi
// bianche e calzettoni rossi che diventavano fucsia. Qui si disegna dalla direzione della camera vera, con gli altri corpi
// nascosti, un quadratino di ginocchio e calzettone di ogni giocatore e si confronta l'eroe con i compagni della stessa
// carnagione. Le ginocchia di tutti si confrontano
// anche con la pelle della figurina (prima erano quasi bianche accanto ai visi). Verde: distanza di colore <= 22 su ginocchio e calzettone, <= 60 dalla figurina. Rosso (__CPM_NO_G1823): il calzettone sta oltre 40.
// [giro 2453] il braccio rosso spegne anche il 2453 (i calzettoni non prendono piu' la pelle, quindi neanche la compensazione); il secondo
// momento e' il fotogramma 130 e non il 315: li' l'eroe si muove e il ginocchio cambiava luce da una corsa all'altra (19-47), col 2453 acceso o spento.
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
function conto(){const P=window.__P1610,B=window.__B80;if(!P.s||!B||!P.c)return;const n=window.__NL=(window.__NL||0)+1;if(![90,130].includes(n))return;const T=THREE,R=P.r,rt=new T.WebGLRenderTarget(64,64);rt.texture.encoding=R.outputEncoding;const cam=new T.PerspectiveCamera(4,1,0.02,30);P.s.updateMatrixWorld(true);const o1=B.M=B.M||[],vis=new Set(),p=b=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);const cp=p(P.c);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);let r=o;while(r.parent&&r.parent!==P.s)r=r.parent;const u=r.userData;if(!u.chi240||!u.fig240)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;
const pt={avL:p(b.lowerarm_l).lerp(p(b.hand_l),.55),avR:p(b.lowerarm_r).lerp(p(b.hand_r),.55),gin:p(b.calf_l),calz:p(b.calf_l).lerp(p(b.foot_l),.45),viso:p(b.head).add(new T.Vector3(0,0.05,0))};const riga={x:+r.position.x.toFixed(1),ruolo:u.chi240.ruolo,k:u.fig240.k,fig:[0,2,4].map(i=>parseInt(u.fig240.p.substr(i,2),16)).join(',')};
const nas=[];P.s.children.forEach(c=>{if(c!==r&&!c.isLight&&c.visible){c.visible=false;nas.push(c);}});
for(const k in pt){const d=cp.clone().sub(pt[k]).normalize();cam.position.copy(pt[k]).addScaledVector(d,1);cam.lookAt(pt[k]);cam.updateMatrixWorld(true);R.setRenderTarget(rt);R.clear();P.salta=false;R.render(P.s,cam);const a=new Uint8Array(64*64*4);R.readRenderTargetPixels(rt,0,0,64,64,a);R.setRenderTarget(null);const c=[[],[],[]];for(let y=20;y<44;y++)for(let x=20;x<44;x++)for(let j=0;j<3;j++)c[j].push(a[(y*64+x)*4+j]);riga[k]=c.map(q=>q.sort((m,n)=>m-n)[q.length>>1]).join(',');}
nas.forEach(c=>c.visible=true);o1.push(Object.assign({n},riga));});}
const srv = await startServer(), b = await launchBrowser(); let bene = true;
const comp = ['Luca Moretti', 'Diego Alvarez', 'Tom Becker', 'Ivan Petrov', 'Samuel Okoro', 'Rui Costa', 'Kenji Mori'].map((name, i) => ({ name, num: i + 2 }));
const col = s => s.split(',').map(Number), dist = (a, m) => Math.hypot(...a.map((v, i) => v - m[i]));
try { for (const [nome, flag] of [['verde', []], ['rosso', ['__CPM_NO_G1823', '__CPM_NO_G2453']]]) {
  const r = await apri(b, srv.address().port, 'spogliatoio', { sec: 11, flag, props: { compagni: comp }, conta: `(${conto})()`, eti: '-' + nome + '1823' });
  const M = r.M || []; let gin = 0, calz = 0, giudicati = 0; const F = M.filter(m => m.ruolo !== 'mister'), fig = F.reduce((t, m) => t + dist(col(m.gin), col(m.fig)), 0) / (F.length || 1);
  for (const n of [90, 130]) { const E = M.find(m => m.n === n && m.ruolo === 'eroe'), C = M.filter(m => m.n === n && m.ruolo === 'compagno' && E && m.k === E.k); if (!E || !C.length) continue; giudicati++;
    const med = k => [0, 1, 2].map(i => C.reduce((t, m) => t + col(m[k])[i], 0) / C.length); gin = Math.max(gin, dist(col(E.gin), med('gin'))); calz = Math.max(calz, dist(col(E.calz), med('calz'))); }
  const ok = giudicati === 2 && !r.pe.length && !r.err1610 && (nome === 'verde' ? gin <= 22 && calz <= 22 && fig <= 60 : calz > 40 && fig > 75); if (!ok) bene = false;
  console.log(`${ok ? '✅' : '❌'} ${nome}: ginocchio ${gin.toFixed(1)} · calzettone ${calz.toFixed(1)} di distanza dai compagni della stessa carnagione · ginocchia di tutti a ${fig.toFixed(1)} dalla pelle della figurina · momenti giudicati ${giudicati}/2${r.pe.length ? ' · errori ' + r.pe[0] : ''}`); }
} finally { await b.close(); srv.close(); }
console.log(bene ? '✅ corpo-eroe-1823 verde' : '❌ corpo-eroe-1823 ROSSO'); process.exit(bene ? 0 : 1);
