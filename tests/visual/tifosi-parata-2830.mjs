#!/usr/bin/env node
/* [giri 2830-2831 · PO-3057/3058] GUARDIANO: I TIFOSI DAVANTI ALLA CAMERA DELLA PARATA.
   A) nessuno fa la mossa del selfie senza telefono in mano; B) i 48 del marciapiede vicino hanno almeno 6 volti diversi e tutti cotti,
   e due vicini di fila (uno accanto all'altro, stessa fila) non hanno mai lo stesso volto.
   Rossi: __CPM_NO_G2830 (A) e __CPM_NO_G2831 (B). Uso: node tifosi-parata-2830.mjs [--rosso] */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const L=[];P.s.traverse(o=>{if(o.userData&&o.userData.tifoso705)L.push(o);});if(!L.length)return;
 const V=L.filter(o=>o.position.x<0),v=o=>o.userData.testa470?o.userData.testa470.n:null;
 window.__T2830={n:L.length,vicini:V.length,selfie:L.filter(o=>/selfie/.test(o.userData.clip2830||'')).length,mosse:new Set(L.map(o=>o.userData.clip2830)).size,volti:new Set(V.map(v).filter(x=>x!=null)).size,cotti:V.filter(o=>o.userData.testa470&&o.userData.testa470.pronta).length,uguali:V.filter((o,i)=>i>=4&&v(o)===v(V[i-4])).length};`;
const srv = await startServer(), b = await launchBrowser();
async function giro(flag) { let R = null; const r = await apri(b, srv.address().port, 'parata', { sec: 9, conta, flag, eti: 't2830', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__T2830 || null).catch(() => null); return k(); }; } }); return { ...R, err: r.pe.join('|') }; }
const giudica = r => { const e = []; if (!r.n || r.vicini < 30) return ['non giudicato: tifosi non trovati']; if (r.selfie) e.push(`A: ${r.selfie} fanno il selfie senza telefono`); if (r.mosse < 8) e.push(`A: solo ${r.mosse} mosse`); if (r.volti < 6) e.push(`B: ${r.volti} volti su ${r.vicini} tifosi vicini`); else if (r.cotti < r.vicini) e.push(`B: ${r.vicini - r.cotti} volti non pronti`); if (r.volti >= 6 && r.uguali) e.push(`B: ${r.uguali} coppie di vicini con lo stesso volto`); if (r.err) e.push(r.err); return e; };
let esito = 0;
const [v, x] = await Promise.all([giro([]), giro(['__CPM_NO_G2830', '__CPM_NO_G2831'])]);
const ev = giudica(v), ex = giudica(x); console.log('verde', JSON.stringify(v), ev.join(' · ') || 'ok'); console.log('rosso', JSON.stringify(x), ex.join(' · ') || 'ok');
if (ev.length) { esito = 1; console.log('ROSSO: ' + ev.join(' · ')); } else if (!ex.some(e => /^A/.test(e)) || !ex.some(e => /^B/.test(e))) { esito = 1; console.log('ROSSO: il braccio rosso non e\' rosso'); } else console.log('VERDE: tifosi della parata a posto');
await b.close(); srv.close(); process.exit(process.argv.includes('--rosso') ? (ex.length ? 1 : 0) : esito);
