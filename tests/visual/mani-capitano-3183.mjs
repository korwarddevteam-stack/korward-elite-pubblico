/* [giro 3183 · PO-3410] LE MANI DEL CAPITANO CHE PARLA. Spogliatoio prima della partita, variante «capitano»: parla ai compagni gesticolando, poi applaude.
   Orologio di scena a 1/30 s, tutta la scena. Misura: di quanto cambia il passo della mano (e del gomito) da un fotogramma all'altro.
   VERDE  nessun cambio oltre 9 cm (prima 26 mentre parlava e 19 all'applauso; ora sotto 6), e il gesto e l'applauso ci sono (le mani si avvicinano e si allontanano di almeno 25 cm).
   ROSSO  __CPM_NO_G3183: oltre 14 cm. Uso: node mani-capitano-3183.mjs (~50 s) */
import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const rosa = ['Luca Moretti', 'Pietro Sala', 'Davide Greco', 'Omar Silva', 'Nicola Testa', 'Matteo Sala'].map((name, i) => ({ name, num: 4 + i, pos: 'CEN' }));
SCENE.cap3183 = ['Spogliatoio854', { ...SCENE.spogliatoio[1], compagni: rosa, cap854: rosa[0].name }, 915];
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3183=window.__G3183||{n:0,L:[]};W.n++;P.s.updateMatrixWorld(true);
  if(!W.B)P.s.traverse(a=>{const c=a.userData&&a.userData.chi240;if(W.B||!c||c.nome!=='Luca Moretti'||Math.hypot(a.position.x-0.9,a.position.z-0.55)>0.05)return;const B={};a.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});if(B.hand_l)W.B=B;});
  if(W.B)W.L.push(['hand_l','hand_r','lowerarm_l','lowerarm_r'].map(k=>{const e=W.B[k].matrixWorld.elements;return[e[12]*100,e[13]*100,e[14]*100];}));`;
const srv = await startServer(), b = await launchBrowser();
async function braccio(flag) { let L = null;
  await apri(b, srv.address().port, 'cap3183', { flag: ['__CPM_SCENA_pre=capitano', ...flag], sec: 14.5, eti: '-g3183' + flag.join(''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => (window.__G3183 || {}).L); return z(); }; } });
  const r = { fot: (L || []).length, salto: 0, quando: 0, apre: 0 }; if (r.fot < 300) return r;
  for (let i = 12; i < L.length; i++) for (let k = 0; k < 4; k++) { const j = Math.hypot(...[0, 1, 2].map(x => L[i][k][x] - 2 * L[i - 1][k][x] + L[i - 2][k][x])); if (j > r.salto) { r.salto = +j.toFixed(1); r.quando = i; } }
  const D = L.slice(12).map(o => Math.hypot(...[0, 1, 2].map(x => o[0][x] - o[1][x]))); r.apre = +(Math.max(...D) - Math.min(...D)).toFixed(0); return r; }
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3183'])]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v), '\nrosso', JSON.stringify(r));
const giud = v.fot >= 300 && r.fot >= 300 && v.apre >= 25, A = v.salto <= 9, R = r.salto > 14, ok = giud && A && R;
console.log(giud ? `${ok ? 'VERDE' : 'ROSSO'} mani-capitano-3183 · A ${A} · braccio rosso separa ${R}` : 'NON GIUDICATO mani-capitano-3183'); process.exit(ok ? 0 : 1);
