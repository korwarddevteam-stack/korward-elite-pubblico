/* [giro 3179 · PO-3406] AL PRIMO PASSO IL CORPO NON SCATTA. Spogliatoio prima della partita: l'eroe si alza e, prima che la dissolvenza verso la posa in piedi sia finita, parte la camminata.
   Orologio di scena a 1/30 s. Da quando e' in piedi (bacino a 85 cm) per due secondi si misura il cambio di spostamento delle mani fra due fotogrammi (cm).
     A  mai oltre 4 cm (prima 8,0; ora 1,3)     Braccio rosso __CPM_NO_G3179: oltre 6.     Uso: node primo-passo-3179.mjs (~30 s) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3179=window.__G3179||{L:[]};P.s.updateMatrixWorld(true);if(!W.a||!W.a.parent){W.a=null;P.s.traverse(a=>{if(!W.a&&a.userData&&a.userData.chi240&&a.userData.chi240.nome==='Marco Ferrante')W.a=a;});}if(!W.a)return;
  const o={};W.a.traverse(b=>{if(b.isBone&&/^(hand_[lr]|pelvis)$/.test(b.name)&&!o[b.name]){const e=b.matrixWorld.elements;o[b.name]=[e[12]*100,e[13]*100,e[14]*100];}});W.L.push(o);`;
const srv = await startServer(), b = await launchBrowser();
const diff = (p, q) => p.map((x, i) => x - q[i]);
async function braccio(flag) {
  let L = [];
  await apri(b, srv.address().port, 'spogliatoio', { flag, sec: 15, eti: '-g3179' + (flag.length ? 'r' : ''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { L = await p.evaluate(() => (window.__G3179 || { L: [] }).L); return z(); }; } });
  const su = L.findIndex((o, i) => i > 30 && o.pelvis[1] > 85 && L[i - 30].pelvis[1] < 60), r = { su, fot: 0, strada: 0, scatto: 0 }; if (su < 0) return r;
  const fine = Math.min(L.length, su + 60); r.strada = +Math.hypot(L[fine - 1].pelvis[0] - L[su].pelvis[0], L[fine - 1].pelvis[2] - L[su].pelvis[2]).toFixed(1);/* deve aver camminato, altrimenti il primo passo non e' stato visto */
  const taglio = i => i > 0 && Math.hypot(...diff(L[i].pelvis, L[i - 1].pelvis)) > 50;/* [giro 4075] dal 3959 l'uscita insieme passa per uno stacco di camera: in quel fotogramma i corpi cambiano posto (1,8 m) e non si giudica */
  for (let i = su; i < fine; i++) { r.fot++; if (taglio(i) || taglio(i - 1)) { r.stacchi = (r.stacchi | 0) + 1; continue; } for (const h of ['hand_l', 'hand_r']) r.scatto = Math.max(r.scatto, Math.hypot(...diff(diff(L[i][h], L[i - 1][h]), diff(L[i - 1][h], L[i - 2][h])))); }
  r.scatto = +r.scatto.toFixed(2); return r;
}
const [v, r] = await Promise.all([braccio(['__CPM_NO_G3959']), braccio(['__CPM_NO_G3959', '__CPM_NO_G3179'])]);
await b.close(); srv.close();
const giud = [v, r].every(x => x.fot >= 55 && x.strada > 30), A = v.scatto <= 4, R = r.scatto > 6, ok = giud && A && R;
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
console.log(`${ok ? 'VERDE' : 'ROSSO'} primo-passo-3179 · A ${A} · braccio rosso separa ${R}${giud ? '' : ' · NON GIUDICATO: primo passo non visto'}`);
process.exit(ok ? 0 : 1);
