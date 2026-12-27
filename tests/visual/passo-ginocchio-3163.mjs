/* [giro 3163 · PO-3390] IL GINOCCHIO DI CHI CAMMINA NON SCATTA. Spogliatoio prima della partita: l'eroe va a piedi al tunnel. Orologio di scena fermo a
   1/30 s: di ginocchia e caviglie si misura quanto cambia lo spostamento da un fotogramma al successivo (cm), quindi un passo veloce ma continuo non conta.
   Misurato: prima 10-15 cm a ogni passo, clip nuda 3, ora 4-5.
     A  salto del ginocchio  <= 7 cm     B  salto della caviglia <= 7 cm
     C  il piede d'appoggio non striscia piu' di 1,2 cm a fotogramma (mediana)     D  la punta non scende sotto il pavimento di oltre 2 cm piu' di prima
   Braccio rosso __CPM_NO_G3163 (piu' __CPM_NO_G3108: il passo corto della stanza nasconde meta' dello scatto): A deve cadere (> 9 cm). Uso: node passo-ginocchio-3163.mjs (~1 min) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3163=window.__G3163||{n:0,L:[]};W.n++;P.s.updateMatrixWorld(true);if(!W.a)P.s.traverse(a=>{if(!W.a&&a.userData&&a.userData.chi240&&a.userData.chi240.nome==='Marco Ferrante')W.a=a;});if(!W.a)return;
  const v=new THREE.Vector3(),o={};W.a.traverse(b=>{if(b.isBone&&/^((foot|calf|ball)_[lr]|pelvis)$/.test(b.name)&&!o[b.name]){b.getWorldPosition(v);o[b.name]=[v.x*100,v.y*100,v.z*100];}});W.L.push(o);`;
const srv = await startServer(), b = await launchBrowser();
const dist = (p, q) => Math.hypot(...p.map((x, i) => x - q[i])), diff = (p, q) => p.map((x, i) => x - q[i]);
async function braccio(flag) {
  let L = null;
  await apri(b, srv.address().port, 'spogliatoio', { flag, sec: 12, eti: '-g3163' + (flag.length ? 'r' : ''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => (window.__G3163 || { L: [] }).L); return z(); }; } });
  const r = { fot: 0, ginocchio: 0, caviglia: 0, striscia: 0, punta: 1e9 }, str = [];
  for (let i = 2; i < (L || []).length; i++) { const [a, m, c] = [L[i - 2], L[i - 1], L[i]], v1 = dist(m.pelvis, a.pelvis), v2 = dist(c.pelvis, m.pelvis);
    if (v1 < 3 || v2 < 3 || v1 > 8 || v2 > 8) continue; /* solo mentre cammina */ r.fot++;
    for (const l of ['l', 'r']) { for (const [k, n] of [['calf_', 'ginocchio'], ['foot_', 'caviglia']]) r[n] = Math.max(r[n], dist(diff(c[k + l], m[k + l]), diff(m[k + l], a[k + l]))); r.punta = Math.min(r.punta, c['ball_' + l][1]); }
    str.push(Math.min(dist(c.foot_l, m.foot_l), dist(c.foot_r, m.foot_r))); }
  str.sort((x, y) => x - y); r.striscia = str[str.length >> 1] || 0; for (const k in r) r[k] = +r[k].toFixed(2); return r;
}
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3163', '__CPM_NO_G3108'])]);
await b.close(); srv.close();
const giud = v.fot >= 50 && r.fot >= 50, A = v.ginocchio <= 7, B = v.caviglia <= 7, C = v.striscia <= 1.2, D = v.punta >= r.punta - 2, R = r.ginocchio > 9;
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = giud && A && B && C && D && R;
console.log(`${ok ? 'VERDE' : 'ROSSO'} passo-ginocchio-3163 · A ${A} · B ${B} · C ${C} · D ${D} · braccio rosso separa ${R}${giud ? '' : ' · NON GIUDICATO: camminata non vista'}`);
process.exit(ok ? 0 : 1);
