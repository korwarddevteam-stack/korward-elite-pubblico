#!/usr/bin/env node
/* [giro 3360, PO-3587] LE TARGHETTE DEGLI ARMADIETTI STANNO SUL LEGNO E NON TOCCANO IL NOME DEL CLUB. Prima erano sospese 4,5 cm sopra l'armadietto e, viste dal basso, finivano addosso alle
   lettere sulla fascia. Misura per tutta la scena, a ogni fotogramma: per ogni targhetta nel quadro, la retta dall'occhio al suo bordo alto arriva sulla fascia a una quota; quanto manca
   al piede delle lettere (2,64 m; negativo = le copre). E lo spazio vuoto fra bordo basso della targhetta e legno (2,125 m). Scene: discorso del mister e lite (stessa stanza, codice a parte).
   Verde: almeno 10 cm di margine e nessuno spazio sotto. Rosso __CPM_NO_G3360: spazio > 3 cm e lettere coperte. Uso: node targhette-spogliatoio-3360.mjs */
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import fs from 'fs';
/* la lite usa la stessa stanza ma e' montata dalla carriera: qui si controlla che chiami la stessa funzione */
const src = fs.readFileSync(new URL('../../src/16-scene-3d-cerimonie.jsx', import.meta.url), 'utf8'), chiam = (src.match(/_targa3360\(t[a-z]+\);/g) || []).length;
const CONTA = `const P=window.__P1610;if(!P||!P.s||!P.c)return;const M=window.__M3360=window.__M3360||{n:0,cop:-9,vuoto:-9,viste:0},T=THREE,c=P.c;c.updateMatrixWorld(true);const e=new T.Vector3().setFromMatrixPosition(c.matrixWorld);M.n++;
P.s.traverse(o=>{if(o.name!=='targa3360')return;o.updateWorldMatrix(true,false);const a=new T.Vector3(0,0.1,0).applyMatrix4(o.matrixWorld),b=new T.Vector3(0,-0.1,0).applyMatrix4(o.matrixWorld);M.vuoto=Math.max(M.vuoto,b.y-2.125);
if(a.z>-2.5||e.z<=a.z)return;const p=a.clone().project(c);if(Math.abs(p.x)>1||Math.abs(p.y)>1||p.z>1)return;M.viste++;const k=(-3.25-e.z)/(a.z-e.z),y=e.y+(a.y-e.y)*k;M.cop=Math.max(M.cop,y-2.64);});`;
const srv = await startServer(), b = await launchBrowser(); let male = 0;
if (chiam !== 2) { male++; console.log(`✗ le due stanze (discorso e lite) devono usare _targa3360: ${chiam} su 2`); }
const R = await Promise.all([0, 1].map(async rosso => { const k = 'spogliatoio' + rosso; SCENE[k] = SCENE.spogliatoio; let r = null;
  await apri(b, srv.address().port, k, { sec: 12, conta: CONTA, foto: [], dsf: 1, flag: ['__CPM_G2794', '__CPM_SCENE2569', '__CPM_NO_TESTE496', ...(rosso ? ['__CPM_NO_G3360'] : [])], eti: k, pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { r = await p.evaluate(() => window.__M3360).catch(() => null); return f(); }; } }); return r; }));
R.forEach((r, rosso) => { const giud = r && r.viste >= 20, ok = giud && (rosso ? r.vuoto > 0.03 && r.cop > 0 : r.vuoto <= 0 && r.cop <= -0.1); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${giud ? `margine dalle lettere del nome ${(-100 * r.cop).toFixed(1)} cm, spazio sotto la targhetta ${(100 * r.vuoto).toFixed(1)} cm (${r.viste} targhette viste in ${r.n} fotogrammi)` : 'non giudicato ' + JSON.stringify(r)}`); });
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
