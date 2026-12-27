#!/usr/bin/env node
/* [giro 3148 · PO-3375] LA TESTA NON SCATTA NELLE SCENE 3D FUORI PARTITA.
   COME MISURA: la scena vera col suo orologio a passi di 1/30 s, 12 s (15 la festa: la risata finisce fra 11 e 13 s); per ogni persona con un nome il passo della testa fra due fotogrammi. SCATTO = oltre 0,5 cm e tre volte (piu' 2 mm) i passi vicini,
   oppure oltre 3 gradi e tre volte (piu' 1) i vicini. I fotogrammi attorno a uno stacco di camera non contano (li' lo sguardo cambia di proposito e non si vede). VERDE: zero scatti in sei scene.
   ROSSO (__CPM_NO_G3148): almeno uno a bordocampo, nella zona mista e alla festa (il mister che smette di ridere). Meno di 300 fotogrammi o nessuna testa = non giudicato = rosso. (~1 minuto) */
import './fluida-2588.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;P.s.updateMatrixWorld(true);const W=window.__W3148=window.__W3148||{n:0,b:{},c:[]},v=new THREE.Vector3(),C={};W.n++;if(P.c){P.c.updateMatrixWorld(true);W.c[W.n]=P.c.matrixWorld.elements.slice(8,15);}
P.s.traverse(o=>{if(!o.isBone||o.name!=='head')return;let a=o;while(a&&!(a.userData&&a.userData.chi240))a=a.parent;if(!a)return;const k=(a.userData.chi240.nome||'?')+'#'+a.id;if(C[k])return;C[k]=1;o.getWorldPosition(v);const q=o.quaternion,l=q.length()||1;(W.b[k]=W.b[k]||[]).push([W.n,v.x,v.y,v.z,q.x/l,q.y/l,q.z/l,q.w/l]);});`;
const conto = w => { const tg = [], L = []; for (let i = 2; i <= w.n; i++) { const A = w.c[i], B = w.c[i - 1]; if (A && B && (Math.hypot(A[4] - B[4], A[5] - B[5], A[6] - B[6]) > 0.3 || Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) > 0.12)) tg.push(i); }
  for (const [k, X] of Object.entries(w.b)) { const c = X.map((v, i) => i && v[0] === X[i - 1][0] + 1), h = X.map((v, i) => c[i] ? Math.hypot(v[1] - X[i - 1][1], v[2] - X[i - 1][2], v[3] - X[i - 1][3]) * 100 : null), g = X.map((v, i) => c[i] ? 2 * Math.acos(Math.min(1, Math.abs(v[4] * X[i - 1][4] + v[5] * X[i - 1][5] + v[6] * X[i - 1][6] + v[7] * X[i - 1][7]))) * 57.3 : null);
    for (let i = 12; i < X.length - 1; i++) { if (h[i] == null || h[i - 1] == null || h[i + 1] == null || tg.some(t => Math.abs(t - X[i][0]) <= 1)) continue; if (h[i] > 0.5 && h[i] > 3 * Math.max(h[i - 1], h[i + 1]) + 0.2) L.push(`${k} f${X[i][0]} ${h[i].toFixed(1)} cm`); else if (g[i] > 3 && g[i] > 3 * Math.max(g[i - 1], g[i + 1]) + 1) L.push(`${k} f${X[i][0]} ${g[i].toFixed(1)}°`); } } return L; };
const V = ['festa', 'bordocampo', 'zonamista', 'ufficio', 'conf2588', 'spogliatoio'], R = ['festa', 'bordocampo', 'zonamista'];
const srv = await startServer(), b = await launchBrowser(), guai = [], coda = [...R.map(s => [s, true]), ...V.map(s => [s, false])];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const [sc, rosso] = coda.shift(), n = `${rosso ? 'rosso' : 'verde'} ${sc}`; let w = null, pe = [];
  try { const r = await apri(b, srv.address().port, sc, { sec: sc === 'festa' ? 15 : 12, dsf: 1, eti: rosso ? '-r3148' : '-v3148', flag: rosso ? ['__CPM_NO_G3148'] : [], conta, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W3148 || null).catch(() => null); return k(); }; } }); pe = r.pe; } catch (e) { pe = [String(e).slice(0, 120)]; }
  const N = w ? Object.keys(w.b).length : 0; if (!w || w.n < 300 || !N || pe.length) { guai.push(`${n}: non giudicato (${w ? w.n : 0} fotogrammi, ${N} teste) ${pe[0] || ''}`); continue; }
  const S = conto(w); console.log(`${n}: ${N} teste, ${w.n} fotogrammi, ${S.length} scatti ${S.slice(0, 3).join(' · ')}`);
  if (rosso ? !S.length : S.length) guai.push(`${n}: ${S.length} scatti ${S.slice(0, 3).join(' · ')}`); } }));
await b.close(); srv.close();
console.log(guai.length ? '❌ testa-scatti-3148\n  · ' + guai.join('\n  · ') : '✅ testa-scatti-3148: nessuna testa scatta (rosso confermato)'); process.exit(guai.length ? 1 : 0);
