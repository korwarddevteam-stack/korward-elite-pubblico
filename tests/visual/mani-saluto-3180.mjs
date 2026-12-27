/* [giro 3180 · PO-3407] CHI FINISCE DI APPLAUDIRE ABBASSA LE MANI SENZA SCATTO. Presentazione della squadra: il chiamato applaude i tifosi e torna con le braccia lungo i fianchi.
   Orologio di scena a 1/30 s, dal primo fotogramma del saluto a tre dopo la fine: cambio di spostamento delle mani fra due fotogrammi (cm), escluso il battito vero (peso pieno).
     A  mai oltre 7 cm (prima 15)     Braccio rosso __CPM_NO_G3180: oltre 11.     Uso: node mani-saluto-3180.mjs (~25 s) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3180=window.__G3180||{L:[],m:[]};P.s.updateMatrixWorld(true);if(!W.m.length)P.s.traverse(a=>{if(a.userData&&a.userData.st225)W.m.push(a);});const a=W.m.find(m=>m.userData.st225.w>0)||W.u;if(!a)return;
  if(a!==W.u){W.u=a;W.H={};a.traverse(b=>{if(/^hand_[lr]$/.test(b.name)&&!W.H[b.name])W.H[b.name]=b;});}const p=n=>{const e=W.H[n].matrixWorld.elements;return[e[12]*100,e[13]*100,e[14]*100];};W.L.push([a.id,a.userData.st225.w,p('hand_l'),p('hand_r')]);`;
const srv = await startServer(), b = await launchBrowser();
const diff = (p, q) => p.map((x, i) => x - q[i]);
async function braccio(flag) {
  let L = [];
  await apri(b, srv.address().port, 'presentazione', { flag, sec: 7, eti: '-g3180' + (flag.length ? 'r' : ''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => (window.__G3180 || { L: [] }).L); return z(); }; } });
  const r = { su: 0, giu: 0, scatto: 0 };
  for (let i = 2; i < L.length; i++) { if (L[i][0] !== L[i - 2][0]) continue; const w = L[i][1], pieno = w >= 0.995 && L[i - 2][1] >= 0.995, vicino = [0, 1, 2, 3].some(k => L[i - k] && L[i - k][1] > 0); if (pieno || !vicino) continue;
    if (w > L[i - 1][1]) r.su++; else r.giu++;
    for (const h of [2, 3]) r.scatto = Math.max(r.scatto, Math.hypot(...diff(diff(L[i][h], L[i - 1][h]), diff(L[i - 1][h], L[i - 2][h])))); }
  r.scatto = +r.scatto.toFixed(2); return r;
}
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3180'])]);
await b.close(); srv.close();
const giud = [v, r].every(x => x.su >= 10 && x.giu >= 14), A = v.scatto <= 7, R = r.scatto > 11, ok = giud && A && R;
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
console.log(`${ok ? 'VERDE' : 'ROSSO'} mani-saluto-3180 · A ${A} · braccio rosso separa ${R}${giud ? '' : ' · NON GIUDICATO: saluto non visto per intero'}`);
process.exit(ok ? 0 : 1);
