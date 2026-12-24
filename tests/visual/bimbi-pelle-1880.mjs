#!/usr/bin/env node
/* [giro 1880 · PO-2107] GUARDIANO: i bambini di scuola calcio e ospedale hanno la pelle di un solo colore, e quella chiara non e' bianco carta.
   Corpi accesi, camera vera della scena, colore dei pixel DISEGNATI: ogni bambino si ritaglia con una maschera per pezzo (braccia+mani, viso, pelle della gamba senza calzettone).
   A gamba e braccio dello stesso bambino (scuola: in ospedale il pigiama copre la gamba): VERDE scarto CIE76 <= 12 per tutti; ROSSO (__CPM_NO_G1880) almeno due bambini oltre 16.
   B il bambino piu' chiaro di ogni scena: nei pixel illuminati del viso il blu sta sotto 0,76 del rosso (misurato 0,66 e 0,71; prima 0,81 e 0,87); ROSSO sopra.
   Meno di 4 bambini a scuola con braccio e gamba visibili, o nessuno in ospedale = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { dE } from './viso-braccia-1879.mjs';
const CONTA = `const P=window.__P1610,B=window.__B80;if(!P.s||!P.r||!P.c)return;B.n80=(B.n80||0)+1;if(B.n80!==125&&B.n80!==200)return;const T=THREE,G=B.g1878=B.g1878||{c:[]};
const sal=P.salta;P.salta=false;const R=P.r,S=P.s,CM=P.c;S.updateMatrixWorld(true);const gl=R.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,oe=R.outputEncoding,leggi=()=>{const q=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,q);return q;};
try{R.setRenderTarget(null);R.render(S,CM);const a=leggi(),old=[],vis=[],K=[],bg=S.background,fg=S.fog;S.background=null;S.fog=null;S.traverse(o=>{if(o.userData&&o.userData.bimbo1108)K.push(o);});
S.traverseVisible(o=>{if(!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;const mt=[].concat(o.material)[0];let k=-1;for(let z=o;z;z=z.parent)if(K.includes(z)){k=K.indexOf(z);break;}
 if(!o.isMesh||(k<0&&mt&&(mt.transparent||mt.visible===false))){vis.push(o);return;}const n=(mt&&mt.name)||'',i=/Skin_Arm/.test(n)?0:/Skin_Head/.test(n)?1:/Skin_Leg/.test(n)?2:-1,m=new T.MeshBasicMaterial({color:0,skinning:!!o.isSkinnedMesh,side:mt.side,toneMapped:false,fog:false});m.toneMapped=false;
 if(k>=0&&i>=0){m.color.setRGB(i===0?1:0,i===1?1:0,i===2?1:0);m._k=k;m._c=m.color.clone();if(i===2&&mt.map&&mt.map.image&&mt.map.image.getContext){const c=mt.map.image,d=c.getContext('2d').getImageData(0,0,c.width,c.height),f=d.data.length-4,p=[0,1,2].map(j=>d.data[f+j]);for(let q=0;q<d.data.length;q+=4){const u=[0,1,2].every(j=>Math.abs(d.data[q+j]-p[j])<4)?255:0;d.data[q]=d.data[q+1]=d.data[q+2]=u;}const e=document.createElement('canvas');e.width=c.width;e.height=c.height;e.getContext('2d').putImageData(d,0,0);m.map=new T.CanvasTexture(e);m.map.flipY=mt.map.flipY;m.map.magFilter=m.map.minFilter=T.NearestFilter;m.map.generateMipmaps=false;}}
 old.push([o,o.material,m]);o.material=Array.isArray(o.material)?o.material.map(()=>m):m;});
for(const o of vis)o.visible=false;const cc=new T.Color();R.getClearColor(cc);const ca=R.getClearAlpha();R.setClearColor(0,1);R.outputEncoding=T.LinearEncoding;
const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;K.forEach((_,k)=>{for(const x of old)if(x[2]._c)x[2].color.copy(x[2]._k===k?x[2]._c:new T.Color(0));R.render(S,CM);const z=leggi(),Z=[[],[],[]];for(let i=0;i<z.length;i+=4){const j=z[i]>200?0:z[i+1]>200?1:z[i+2]>200?2:-1;if(j>=0)Z[j].push([a[i],a[i+1],a[i+2]]);}
 const med=q=>{if(q.length<60)return null;q.sort((x,y)=>x[0]*.3+x[1]*.6+x[2]*.1-y[0]*.3-y[1]*.6-y[2]*.1);const h=q.slice(Math.floor(q.length*.6),Math.floor(q.length*.85));return [0,1,2].map(j=>Math.round(h.reduce((t,x)=>t+x[j],0)/h.length));};G.c.push([k,...Z.map(med)]);});
R.toneMapping=tm;R.outputEncoding=oe;for(const [o,m] of old)o.material=m;for(const o of vis)o.visible=true;S.background=bg;S.fog=fg;R.setClearColor(cc,ca);}catch(e){G.err=String(e&&e.stack||e).slice(0,300);}R.setRenderTarget(null);P.salta=sal;P.r=R;P.s=S;P.c=CM;`;
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port, er = [];
const uno = async (s, rosso) => {
  const et = (rosso ? 'rosso ' : 'verde ') + s; let G = {}; for (let i = 0; i < 2 && !(G.c && G.c.length); i++) { const r = await apri(b, porta, s, { dsf: 2, sec: 6.9, eti: '-g80', flag: rosso ? ['__CPM_NO_G1880', '__CPM_NO_G1904'] : [], conta: CONTA }); G = r.g1878 || { err: r.err1610 }; }
  const M = {}; for (const [k, br, vi, ga] of G.c || []) { const q = M[k] = M[k] || {}; if (br && ga) q.d = Math.max(q.d || 0, dE(br, ga)); if (vi) { q.v = vi; q.br = br; q.ga = ga || q.ga; } }
  const L = Object.values(M); console.log(et, JSON.stringify(L), G.err || '');
  const lum = q => q.v[0] + q.v[1] + q.v[2], ch = L.filter(q => q.v).sort((x, y) => lum(y) - lum(x))[0]; if (!ch) { er.push(et + ' non giudicata'); return; }
  const w = +(ch.v[2] / ch.v[0]).toFixed(2); /* [giro 2048] il rosso B si pretende solo in ospedale: a scuola, da quando la pelle dei bimbi ha la sua resa (1904/2047), il viso resta caldo anche a giro 1880 spento e il difetto si vede solo sulle gambe (rosso A) */if (rosso ? (s === 'ospedale' && w <= 0.76) : w > 0.76) er.push(`${et} B pelle chiara blu/rosso ${w}`);
  if (s === 'scuola') { const D = L.filter(q => q.d != null).map(q => q.d); if (D.length < 4) er.push(et + ' A bambini misurati ' + D.length); else if (rosso ? D.filter(x => x > 16).length < 2 : Math.max(...D) > 12) er.push(`${et} A gamba/braccio ${D}`); }
};
await Promise.all([(async () => { await uno('scuola', false); await uno('ospedale', true); })(), (async () => { await uno('scuola', true); await uno('ospedale', false); })()]);
await b.close(); srv.close();
console.log(er.length ? '❌ bimbi-pelle-1880: ' + er.join(' · ') : '✅ bimbi-pelle-1880: gambe, braccia e viso dello stesso bambino hanno un colore solo (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
