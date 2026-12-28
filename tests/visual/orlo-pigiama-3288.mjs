#!/usr/bin/env node
/* [giro 3288, PO-3515] L'ORLO DEL PIGIAMA DEI BAMBINI IN OSPEDALE E' UN TAGLIO DRITTO: prima in fondo la stoffa si incastrava nella scarpa e attorno alla caviglia
   restavano i denti dei triangoli. Misura, sulla stoffa di ogni gamba, in 12 spicchi attorno al suo asse: il punto piu' basso di ogni spicchio (cm, posa di riposo) e la
   differenza fra il piu' alto e il piu' basso; e la larghezza dell'orlo. Verde: differenza entro 0,2 cm, larghezza
   dell'orlo almeno 9 cm. Rosso __CPM_NO_G3288: oltre 2 cm. Uso: node orlo-pigiama-3288.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const O=[];P.s.traverse(o=>{if(!o.isSkinnedMesh||!o.userData.gamba3126)return;const p=o.geometry.attributes.position,U=new Set(o.geometry.index.array);for(const l of [-1,1]){let a=99,b=-99,c=99,d=-99;const V=[];for(const i of U){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(x*l<=0||y>14)continue;V.push([x,y,z]);if(y<9){a=Math.min(a,x);b=Math.max(b,x);}if(y>=9){c=Math.min(c,z);d=Math.max(d,z);}}
  const X=(a+b)/2,Z=(c+d)/2,S=new Array(12).fill(99);for(const [x,y,z] of V){const k=(Math.round(Math.atan2(x-X,z-Z)/(2*Math.PI)*12)+12)%12;S[k]=Math.min(S[k],y);}const basso=Math.min(...S),largo=V.filter(v=>v[1]<basso+2).reduce((m,v)=>[Math.min(m[0],v[0]),Math.max(m[1],v[0])],[99,-99]);O.push({salto:+(Math.max(...S.filter(v=>v<99))-basso).toFixed(2),basso:+basso.toFixed(1),largo:+(largo[1]-largo[0]).toFixed(1)});}});if(O.length)window.__O3288=O;`;
const srv = await startServer(), b = await launchBrowser(); let male = 0; SCENE.o3288 = SCENE.ospedale;
const braccio = async (eti, flag) => { let R = null; await apri(b, srv.address().port, 'o3288', { sec: 5, conta, foto: [], dsf: 1, flag: ['__CPM_NO_TESTE496', ...flag], eti, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__O3288).catch(() => null); return k(); }; } }); return R || []; };
const [v, r] = await Promise.all([braccio('v', []), braccio('r', ['__CPM_NO_G3288'])]);
const dillo = (n, R, ok) => { console.log(`${ok ? '✓' : '✗'} ${n}: ${R.length} gambe, ${R.map(g => `salto ${g.salto} cm, larghezza ${g.largo} cm`).join(' · ')}`); if (!ok) male++; };
dillo('verde', v, v.length >= 4 && v.every(g => g.salto <= 0.2 && g.largo >= 9)); dillo('rosso', r, r.length >= 4 && r.every(g => g.salto > 2));
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
