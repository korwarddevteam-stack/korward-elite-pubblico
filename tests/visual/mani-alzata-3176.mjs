/* [giro 3176 · PO-3403] CHI SI ALZA APPOGGIA LE MANI SULLE COSCE, NON CI PASSA DENTRO. Spogliatoio prima della partita: l'eroe si alza dalla panca.
   Orologio di scena fermo a 1/30 s. Da seduto a in piedi (bacino da 0,55 m in giu' fino a 0,85 m) si misura la distanza del polso dall'asse della coscia (cm).
   Misurato: prima 2-3 cm (la mano usciva dal pantaloncino), ora 9 o piu'.
     A  polso dalla coscia  >= 8 cm in ogni fotogramma     B  il polso non scatta: cambio di spostamento fra due fotogrammi <= quello di prima + 1,5 cm
   Braccio rosso __CPM_NO_G3176: A deve cadere (< 5 cm). Uso: node mani-alzata-3176.mjs (~30 s) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3176=window.__G3176||{L:[]};P.s.updateMatrixWorld(true);if(!W.a||!W.a.parent){W.a=null;P.s.traverse(a=>{if(!W.a&&a.userData&&a.userData.chi240&&a.userData.chi240.nome==='Marco Ferrante')W.a=a;});}if(!W.a)return;
  const v=new THREE.Vector3(),o={};W.a.traverse(b=>{if(b.isBone&&/^((hand|thigh|calf)_[lr]|pelvis)$/.test(b.name)&&!o[b.name]){b.getWorldPosition(v);o[b.name]=[v.x*100,v.y*100,v.z*100];}});W.L.push(o);`;
const srv = await startServer(), b = await launchBrowser();
const diff = (p, q) => p.map((x, i) => x - q[i]), dot = (p, q) => p.reduce((s, x, i) => s + x * q[i], 0), dist = (p, q) => Math.hypot(...diff(p, q));
const asse = (p, a, k) => { const d = diff(k, a), t = Math.max(0, Math.min(1, dot(diff(p, a), d) / dot(d, d))); return dist(p, a.map((x, i) => x + d[i] * t)); };
async function braccio(flag) {
  let L = null;
  await apri(b, srv.address().port, 'spogliatoio', { flag, sec: 9, eti: '-g3176' + (flag.length ? 'r' : ''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => (window.__G3176 || { L: [] }).L); return z(); }; } });
  L = L || []; const su = L.findIndex((o, i) => i > 30 && o.pelvis[1] > 85 && L[i - 30].pelvis[1] < 60), r = { su, fot: 0, polso: 1e9, scatto: 0 };
  for (let i = Math.max(2, su - 60); su > 0 && i < Math.min(L.length, su + 45); i++) { r.fot++;
    for (const l of ['l', 'r']) { const h = 'hand_' + l; if (i <= su) r.polso = Math.min(r.polso, asse(L[i][h], L[i]['thigh_' + l], L[i]['calf_' + l]));
      r.scatto = Math.max(r.scatto, dist(diff(L[i][h], L[i - 1][h]), diff(L[i - 1][h], L[i - 2][h]))); } }
  for (const k in r) r[k] = +r[k].toFixed(2); return r;
}
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3176'])]);
await b.close(); srv.close();
const giud = v.fot >= 60 && r.fot >= 60, A = v.polso >= 8, B = v.scatto <= r.scatto + 1.5, R = r.polso < 5;
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = giud && A && B && R;
console.log(`${ok ? 'VERDE' : 'ROSSO'} mani-alzata-3176 · A ${A} · B ${B} · braccio rosso separa ${R}${giud ? '' : ' · NON GIUDICATO: alzata non vista'}`);
process.exit(ok ? 0 : 1);
