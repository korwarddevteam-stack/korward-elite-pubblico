#!/usr/bin/env node
/* [giro 3354, PO-3581] LO STEMMA VERO DEL CLUB ANCHE SU PRATO DELLA PRESENTAZIONE, MUSO DEL PULLMAN IN TRASFERTA, BAULE E PANNELLO DELLO SPOGLIATOIO, GAGLIARDETTO DELLA FIRMA.
   Prima in quei cinque punti c'era uno scudo o un cerchio inventato con la sigla. Misura: la tela della scena contro lo stemma del club (stessa funzione delle maglie, `_disegna1838`)
   ridisegnato qui nello stesso punto, scarto medio di colore nel cuore dello stemma (0-255), solo sui punti opachi (il prato e' consumato apposta).
   [giro 3361, PO-3588] Aggiunto il tappeto dello spogliatoio (interruttore suo: __CPM_NO_G3361).
   Verde: scarto <= 12. Rosso __CPM_NO_G3354: scarto > 25. Tela non trovata = non giudicato = rosso. Uso: node stemma-scene-3354.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
/* scena → [nome, larghezza, altezza, centro x, centro y, scala] della tela */
const TELE = {
  presentazione: [['prato', 512, 512, 256, 264, 3.3]],
  pullman: [['muso', 1024, 304, 512, 106, 1.42]],
  spogliatoio: [['baule', 160, 96, 80, 48, 0.82], ['pannello', 320, 228, 160, 82, 1.08], ['tappeto', 640, 400, 320, 176, 1.9]],
  firma: [['gagliardetto', 112, 160, 56, 65.6, 0.86]],
};
const CL = { fascia: { c: '#111111', c2: '#1d4ed8', n: 'Nerazzurra', a: 'NER', id: 'ner1' }, strisce: { c: '#16a34a', c2: '#ffffff', n: 'Verdemar', a: 'VER', id: 'ver1' } };
const conta = (tele, club) => `const P=window.__P1610;if(!P||!P.s)return;const club=${JSON.stringify(club)},M=window.__M3354=window.__M3354||{};
const mis=(im,cx,cy,k)=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.translate(cx,cy);g.scale(k*0.9,k*0.9);g.translate(-50,-55);_disegna1838(g,club,true);const r=Math.round(26*k),x=Math.round(cx)-r,y=Math.round(cy)-r,A=g.getImageData(x,y,2*r,2*r).data,B=im.getContext('2d').getImageData(x,y,2*r,2*r).data;let s=0,n=0;for(let i=0;i<A.length;i+=4){if(A[i+3]<250||B[i+3]<250)continue;n++;s+=(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]))/3;}return n>A.length/16?s/n:null;};
const T=${JSON.stringify(tele)};if(T.every(t=>M[t[0]]!=null))return;P.s.traverse(o=>{for(const m of [].concat(o.material||[])){const im=m&&m.map&&m.map.image;if(!im||!im.getContext)continue;for(const [n,w,h,x,y,k] of T)if(im.width===w&&im.height===h){const v=mis(im,x,y,k);if(v!=null)M[n]=Math.min(M[n]==null?999:M[n],v);}}});`;
const srv = await startServer(), b = await launchBrowser(), J = [], esiti = []; let male = 0;
for (const [s, c] of [['presentazione', 'strisce'], ['pullman', 'strisce'], ['spogliatoio', 'fascia'], ['firma', 'fascia']]) for (const rosso of [0, 1]) J.push([s, c, rosso]);
await Promise.all([0, 1, 2].map(async () => { while (J.length) { const [s, c, rosso] = J.shift(), [comp, pr, cam] = SCENE[s], k = `${s}${c}${rosso}`; SCENE[k] = [comp, { ...pr, club: { ...pr.club, ...CL[c] } }, cam]; let R = null;
  await apri(b, srv.address().port, k, { sec: 5, conta: conta(TELE[s], CL[c]), foto: [], dsf: 1, flag: ['__CPM_G2794', '__CPM_SCENE2569', '__CPM_NO_TESTE496', ...(rosso ? ['__CPM_NO_G3354', '__CPM_NO_G3361'] : [])], eti: k, pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { R = await p.evaluate(() => window.__M3354).catch(() => null); return f(); }; } });
  for (const [n] of TELE[s]) esiti.push([s, n, c, rosso, R && R[n]]); } }));
esiti.sort((a, b) => a[3] - b[3] || (a[0] + a[1] > b[0] + b[1] ? 1 : -1));
for (const [s, n, c, rosso, v] of esiti) { const ok = v != null && (rosso ? v > 25 : v <= 12); if (!ok) male++; console.log(`${ok ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${s}, ${n}, club a ${c}: ${v == null ? 'non giudicato' : 'scarto ' + v.toFixed(1)}`); }
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
