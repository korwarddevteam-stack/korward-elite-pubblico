#!/usr/bin/env node
/* [giro 3352, PO-3579] UNO STEMMA SOLO NELL'UFFICIO DEL MISTER E SUL PULLMAN DELLA PARATA. Prima lo scudo sulla scrivania era inventato (una croce nei colori del club) e nella foto di
   squadra le maglie erano tinta unita. Misura, con un club a fascia diagonale e uno a strisce: lo scudo sulla scrivania contro lo stemma vero del club (stessa funzione delle maglie) ridisegnato
   qui, scarto medio di colore nel cuore dello scudo (0-255); nella foto, quota del secondo colore sulle maglie della fila in piedi; sul pullman, lo stesso scarto per lo stemma del muso.
   Verde: scarto <= 12 e secondo colore >= 6 %. Rosso __CPM_NO_G3352: scarto > 25 e secondo colore sotto. Uso: node stemma-ufficio-3352.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const FN = `const mis=(im,cx,cy,k,club)=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.translate(cx,cy);g.scale(k*0.9,k*0.9);g.translate(-50,-55);_disegna1838(g,club,true);const r=Math.round(26*k),x=Math.round(cx)-r,y=Math.round(cy)-r,A=g.getImageData(x,y,2*r,2*r).data,B=im.getContext('2d').getImageData(x,y,2*r,2*r).data;let s=0;for(let i=0;i<A.length;i+=4)s+=(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]))/3;return s/(A.length/4);};`;
const conta = (nome, club) => `const P=window.__P1610;if(!P||!P.s||window.__M3352)return;const club=${JSON.stringify(club)};${FN}const R={};P.s.traverse(o=>{const m=[].concat(o.material||[])[0]||{},im=m.map&&m.map.image;if(!im||!im.getContext)return;const q=(o.geometry&&o.geometry.parameters)||{};
${nome === 'ufficio' ? `if(im.width===192&&im.height===224)R.scudo=mis(im,96,108,1.7,club);
if(im.width===499&&im.height===312){const D=im.getContext('2d').getImageData(0,0,499,312).data,h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)),b=h(club.c2);let n=0,t=0;for(let y=130;y<160;y++)for(let x=36;x<464;x++){const i=4*(y*499+x),d=c=>Math.abs(D[i]-c[0])+Math.abs(D[i+1]-c[1])+Math.abs(D[i+2]-c[2]),v=d(b)<60,w=d(h(club.c))<60;if(v)n++;if(v||w)t++;}R.foto=100*n/Math.max(1,t);R.punti=t;}` : `if(im.width===1024&&im.height===256)R.scudo=Math.min(R.scudo==null?999:R.scudo,mis(im,512,84,1.22,club));`}
});if(R.scudo!=null${nome === 'ufficio' ? '&&R.foto!=null' : ''})window.__M3352=R;`;
const CL = { fascia: { c: '#111111', c2: '#1d4ed8', n: 'Nerazzurra', a: 'NER', id: 'ner1' }, strisce: { c: '#16a34a', c2: '#ffffff', n: 'Verdemar', a: 'VER', id: 'ver1' } };
const srv = await startServer(), b = await launchBrowser(); let male = 0; const J = [];
for (const [s, c] of [['ufficio', 'fascia'], ['ufficio', 'strisce'], ['parata', 'fascia']]) for (const rosso of [0, 1]) J.push([s, c, rosso]);
const esiti = [];
await Promise.all([0, 1, 2].map(async () => { while (J.length) { const [s, c, rosso] = J.shift(), [comp, pr, cam] = SCENE[s], k = `${s}${c}${rosso}`; SCENE[k] = [comp, { ...pr, club: { ...pr.club, ...CL[c] } }, cam]; let R = null;
  await apri(b, srv.address().port, k, { sec: 5, conta: conta(s, CL[c]), foto: [], dsf: 1, flag: ['__CPM_G2794', '__CPM_NO_TESTE496', ...(rosso ? ['__CPM_NO_G3352'] : [])], eti: k, pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { R = await p.evaluate(() => window.__M3352).catch(() => null); return f(); }; } });
  esiti.push([s, c, rosso, R]); } }));
esiti.sort((a, b) => a[2] - b[2] || (a[0] + a[1] < b[0] + b[1] ? 1 : -1));
for (const [s, c, rosso, R] of esiti) { const u = s === 'ufficio', ok = R && (!u || R.punti > 1000) && (rosso ? R.scudo > 25 && (!u || R.foto < 6) : R.scudo <= 12 && (!u || R.foto >= 6)); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${s}, club a ${c}: ${R ? `stemma scarto ${R.scudo.toFixed(1)}${u ? `, secondo colore sulle maglie della foto ${R.foto.toFixed(1)}% (${R.punti} punti)` : ''}` : 'non giudicato'}`); }
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
