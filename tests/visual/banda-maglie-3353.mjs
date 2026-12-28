#!/usr/bin/env node
/* [giro 3353, PO-3580] LA BANDA HA GLI STESSI COLORI SU TUTTE LE MAGLIE. Con la banda verticale il fondo e' il secondo colore e la banda quello del club: sulle maglie dei bambini e su quella
   scambiata a fine partita (le due versioni) erano al contrario; con la fascia sul petto mancavano i filetti. Si leggono i pixel delle trame vere: bambini della scuola calcio e maglie da
   scambiare costruite nella stessa pagina. Tolleranza 90 su 765: la stoffa ha righe del tessuto piu' scure del 10%,
   i colori da distinguere distano oltre 200. Verde: colori giusti ovunque. Rosso __CPM_NO_G3353: nessuna giusta. Uso: node banda-maglie-3353.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const CL = { vband: { c: '#dc2626', c2: '#f5f5f5', id: 'ajax' }, band: { c: '#1d4ed8', c2: '#dc2626', id: 'sam' } };
/* punti: [nome, x, y (0-1 della tela), colore atteso] ; nella trama dei bambini il petto sta fra 0,31 e 0,69 di larghezza e y 103 cm = 0,644 */
const PUNTI = k => { const { c, c2 } = CL[k]; return k === 'vband' ? { bimbi: [[0.5, 0.6, c], [0.38, 0.6, c2], [0.62, 0.6, c2]], scambio: [[0.5, 0.6, c], [0.32, 0.6, c2], [0.68, 0.6, c2]] }
  : { bimbi: [[0.5, 0.644, c2], [0.5, 0.68, '#f4f4f4'], [0.5, 0.9, c]], scambio: [[0.5, 0.5, c2], [0.5, 0.555, '#f4f4f4'], [0.5, 0.85, c]] }; };
const conta = k => `const P=window.__P1610;if(!P||!P.s||window.__M3353)return;const Q=${JSON.stringify(PUNTI(k))},R=[],h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)),leggi=(im,L)=>L.map(([x,y,c])=>{const d=im.getContext('2d').getImageData(Math.floor(x*im.width),Math.floor(y*im.height),1,1).data,e=h(c);return Math.abs(d[0]-e[0])+Math.abs(d[1]-e[1])+Math.abs(d[2]-e[2])<90;});
P.s.traverse(o=>{const m=[].concat(o.material||[])[0]||{};if(o.isSkinnedMesh&&/MainShirt/.test(m.name||'')&&m.map&&m.map.image)R.push(['bimbo',leggi(m.map.image,Q.bimbi)]);});if(R.length<4)return;
for(const f of [_tee868,_stoffa1031]){const s=new THREE.Scene();f(s,'${CL[k].c}','${CL[k].c2}','${k}');let im=null;s.traverse(o=>{const m=o.material;if(m&&m.map&&m.map.image)im=m.map.image;});if(im)R.push([f.name,leggi(im,Q.scambio)]);}window.__M3353=R;`;
const srv = await startServer(), b = await launchBrowser(); let male = 0; const [comp, pr, cam] = SCENE.scuola, esiti = [];
await Promise.all([['vband', 0], ['band', 0], ['vband', 1], ['band', 1]].map(async ([k, rosso]) => { const e = `m3353${k}${rosso}`; let R = null; SCENE[e] = [comp, { ...pr, club: { ...pr.club, ...CL[k], n: 'Prova', a: 'PRV' } }, cam];
  await apri(b, srv.address().port, e, { sec: 5, conta: conta(k), foto: [], dsf: 1, flag: ['__CPM_G2794', '__CPM_NO_TESTE496', ...(rosso ? ['__CPM_NO_G3353'] : [])], eti: e, pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { R = await p.evaluate(() => window.__M3353).catch(() => null); return f(); }; } });
  esiti.push([rosso, k, R]); }));
esiti.sort((a, b) => a[0] - b[0]);
for (const [rosso, k, R] of esiti) { const pieno = R && R.length === 6, ok = pieno && R.every(([, L]) => rosso ? L.includes(false) : !L.includes(false)); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${k}: ${R ? R.map(([n, L]) => `${n} ${L.filter(Boolean).length}/${L.length}`).join(' · ') : 'non giudicato'}`); }
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
