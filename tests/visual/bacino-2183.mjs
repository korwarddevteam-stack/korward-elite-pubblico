#!/usr/bin/env node
/* [giro 2183 · PO-2410 «migliora tutti i dettagli 3D»] GUARDIANO: LA VITA DELLA TUTA NON SI STRAPPA SUI PANTALONI (corpi veri, tifosi in tuta della scena degli autografi, due bracci).
   La vita (i calzoncini portati al colore della tuta) e le gambe sono due stoffe: a colori pieni, da otto lati, si misura quanto e' lungo il confine fra le due sullo schermo, diviso per la larghezza dei fianchi.
   Una linea sola che gira attorno alla gamba = numero basso; strappi e schegge = confine molte volte piu' lungo. Si contano anche i pezzi di gamba staccati che affiorano in mezzo alla vita.
   Soglie scritte dopo la prima misura, in fondo. «Non giudicato» (nessun corpo, lati vuoti, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'), { apri } = await import('./braccia-passi-1610.mjs');
const conta = `const P0=window.__P1610;window.__n=(window.__n||0)+1;if(window.__n!==40)return;const T=THREE,r=P0.r,s=P0.s,R=[],corpi=[];
s.traverseVisible(o=>{const m=Array.isArray(o.material)?o.material[0]:o.material;if(o.isSkinnedMesh&&m&&m.name==='HyperShorts'&&/^vita573/.test(m.customProgramCacheKey()))corpi.push(o);});
const Z=360,rt=new T.WebGLRenderTarget(Z,Z),px=new Uint8Array(Z*Z*4),pt=r.getRenderTarget(),pe=rt.texture.encoding;P0.salta=false;const S=window.__B80,on=S&&S.on;if(S)S.on=false;
const piatto=(c,taglio,side)=>{const m=new T.MeshBasicMaterial({color:c,skinning:true,side});m.toneMapped=false;m.fog=false;if(taglio){m.onBeforeCompile=h=>{h.vertexShader='varying vec2 vT;\\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvT=position.xy;');h.fragmentShader='varying vec2 vT;\\n'+h.fragmentShader.replace('#include <clipping_planes_fragment>','if(vT.y<.78&&!(vT.y>.72&&abs(vT.x)<.09))discard;');};m.customProgramCacheKey=()=>'g2183taglio';}return m;};
for(const o of corpi.slice(0,3)){let a=o;while(a.parent&&!(a.userData&&a.userData.chi240))a=a.parent;const RM=[];a.traverseVisible(x=>{if(!x.isSkinnedMesh)return;const m=Array.isArray(x.material)?x.material[0]:x.material,c=x===o?0x0000ff:/Leg(Left|Right)/.test(m.name)?0xff0000:0;if(c){RM.push([x,x.material]);x.material=piatto(c,x===o,m.side);}});
 const B=n=>o.skeleton.bones.find(b=>n.test(b.name)).getWorldPosition(new T.Vector3()),p=B(/^pelvis$/i),f=new T.Vector3().crossVectors(B(/^clavicle_l/i).sub(B(/^clavicle_r/i)),new T.Vector3(0,1,0)).normalize();
 for(let g=0;g<360;g+=45){const c=new T.PerspectiveCamera(24,1,.05,50),v=f.clone().applyAxisAngle(new T.Vector3(0,1,0),g*Math.PI/180);c.position.copy(p).addScaledVector(v,1.2);c.lookAt(p.x,p.y-.06,p.z);c.updateMatrixWorld();r.setRenderTarget(rt);r.clear();r.render(s,c);r.readRenderTargetPixels(rt,0,0,Z,Z,px);
  const k=new Uint8Array(Z*Z);for(let i=0;i<Z*Z;i++){const q=i*4;k[i]=px[q+2]>240&&px[q]<12&&px[q+1]<12?1:px[q]>240&&px[q+1]<12&&px[q+2]<12?2:0;}
  let vita=0,conf=0,larg=0;for(let y=0;y<Z;y++){let n=0;for(let x=0;x<Z;x++){const i=y*Z+x;if(!k[i])continue;n++;if(k[i]===1)vita++;if(x+1<Z&&k[i+1]&&k[i+1]!==k[i])conf++;if(y+1<Z&&k[i+Z]&&k[i+Z]!==k[i])conf++;}if(n>larg)larg=n;}
  /* pezzi di gamba che non arrivano al fondo della foto: affiorano in mezzo alla vita */const visto=new Uint8Array(Z*Z);let pezzi=0,area=0;for(let i0=0;i0<Z*Z;i0++){if(k[i0]!==2||visto[i0])continue;const q=[i0];visto[i0]=1;let n=0,fondo=false;while(q.length){const i=q.pop(),x=i%Z;n++;if(i<Z*2)fondo=true;for(const j of [x?i-1:-1,x<Z-1?i+1:-1,i-Z,i+Z])if(j>=0&&j<Z*Z&&k[j]===2&&!visto[j]){visto[j]=1;q.push(j);}}if(!fondo&&n>=12){pezzi++;area+=n;}}
  R.push({g,vita,conf:conf/larg,pezzi,area});}
 RM.forEach(([x,m])=>{x.material.dispose();x.material=m;});}
r.setRenderTarget(pt);rt.dispose();P0.salta=true;if(S)S.on=on;window.salva2183(R);`;
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { let out = null; const r = await apri(b, srv.address().port, 'autografi', { sec: 2, eti: '-g2183' + (rosso ? 1 : 0), flag: ['__CPM_NO_G3987'/* giro 3987: qui si giudica la forma del pantalone di prima, che resta la rete di sicurezza */, ...(rosso ? ['__CPM_NO_G2183'] : [])], conta, pagina: p => p.exposeFunction('salva2183', d => { out = d; }) }); return { out: out || [], err: r.pe || [] }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const buoni = o => o.filter(x => x.vita >= 5000);/* i lati coperti da un tavolo o da un altro corpo non si giudicano */
const sunto = o0 => { const o = buoni(o0); return { n: o.length, conf: o.reduce((a, x) => a + x.conf, 0) / (o.length || 1), max: Math.max(0, ...o.map(x => x.conf)), pezzi: o.reduce((a, x) => a + x.pezzi, 0), area: o.reduce((a, x) => a + x.area, 0) }; }, v = sunto(V.out), q = sunto(R.out);
if (process.env.CPM_DETT) console.log(JSON.stringify({ V: V.out, R: R.out }));
const dire = x => `${x.n} foto: confine vita-gambe ${x.conf.toFixed(2)} volte i fianchi (peggiore ${x.max.toFixed(2)}), pezzi di gamba staccati ${x.pezzi} (${x.area} punti)`;
console.log('[bacino-2183] ROSSO (__CPM_NO_G2183): ' + dire(q)); console.log('[bacino-2183] VERDE: ' + dire(v));
if (V.err.length || R.err.length || v.n < 14 || q.n < 14) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.conf <= 2.8 && v.max <= 3.6 && v.area <= 200, okR = q.conf >= 4.5 && q.area >= 600; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
