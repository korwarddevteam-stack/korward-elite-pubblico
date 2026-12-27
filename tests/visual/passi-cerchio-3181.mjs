/* [giro 3181 · PO-3408] I PASSI DI CHI VA AL CERCHIO. Spogliatoio prima della partita, variante «cerchio»: i compagni camminano dalla panca al cerchio.
   Orologio di scena a 1/30 s, tutti i compagni (non l'eroe ne' il mister), dal momento in cui si mettono in moto alla fine della ripresa.
     A  nessun polpaccio e nessun piede cambia passo di oltre 9 cm da un fotogramma all'altro (prima 16, ora 6,6: la regola che appoggia i piedi li trattava come fermi)
     B  nessuna mano cambia passo di oltre 14 cm (prima 20: il pugno dell'urlo partiva con le braccia ancora in salita; ora 9,4)
   Braccio rosso: __CPM_NO_G3181 (A > 11 e B > 17). Uso: node passi-cerchio-3181.mjs (~40 s) */
import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const rosa = ['Luca Moretti', 'Pietro Sala', 'Davide Greco', 'Omar Silva', 'Nicola Testa', 'Matteo Sala'].map((name, i) => ({ name, num: 4 + i, pos: 'CEN' }));
SCENE.cerchio3181 = ['Spogliatoio854', { ...SCENE.spogliatoio[1], compagni: rosa }, 915];
const PIEDI = ['calf_l', 'calf_r', 'foot_l', 'foot_r'], MANI = ['hand_l', 'hand_r'];
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3181=window.__G3181||{n:0,m:new Map()};W.n++;P.s.updateMatrixWorld(true);
  if(W.n%30===1)P.s.traverse(a=>{const c=a.userData&&a.userData.chi240;if(!c||W.m.has(a)||/^(Marco Ferrante|Il mister)$/.test(c.nome))return;const B={};a.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});if(B.hand_l&&B.calf_l&&B.pelvis)W.m.set(a,{B,a,L:[]});});
  for(const q of W.m.values()){const o={x:q.a.position.x*100,z:q.a.position.z*100};for(const k of ['calf_l','calf_r','foot_l','foot_r','hand_l','hand_r']){const e=q.B[k].matrixWorld.elements;o[k]=[e[12]*100,e[13]*100,e[14]*100];}q.L.push(o);}`;
const srv = await startServer(), b = await launchBrowser();
const diff = (p, q) => p.map((x, i) => x - q[i]);
async function braccio(flag) {
  let M = null;
  await apri(b, srv.address().port, 'cerchio3181', { flag: ['__CPM_SCENA_pre=cerchio', ...flag], sec: 15.5, eti: '-g3181' + flag.join(''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { M = await p.evaluate(() => [...(window.__G3181 ? window.__G3181.m.values() : [])].map(q => q.L)); return z(); }; } });
  const r = { corpi: 0, alzate: 0, piedi: 0, mani: 0 };
  for (const L of M || []) {
    const F = L[L.length - 1], via = L.findIndex((o, i) => i > 40 && Math.hypot(o.x - L[i - 1].x, o.z - L[i - 1].z) > 0.3 && Math.hypot(o.x - F.x, o.z - F.z) > 20), arr = L.findIndex((o, i) => i > via && Math.hypot(o.x - F.x, o.z - F.z) < 0.5);
    if (via < 0 || arr < 0 || L.length < arr + 40) continue; r.corpi++; let su = 0;
    for (let i = via; i < L.length; i++) { const J = k => Math.hypot(...diff(diff(L[i][k], L[i - 1][k]), diff(L[i - 1][k], L[i - 2][k])));
      for (const k of PIEDI) r.piedi = Math.max(r.piedi, J(k)); for (const k of MANI) { r.mani = Math.max(r.mani, J(k)); if (L[i][k][1] > 175) su = 1; } }
    r.alzate += su; }
  r.piedi = +r.piedi.toFixed(2); r.mani = +r.mani.toFixed(2); return r;
}
const [v, r] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3181'])]);
await b.close(); srv.close();
const giud = [v, r].every(x => x.corpi >= 4 && x.alzate >= 4), A = v.piedi <= 9, B = v.mani <= 14, R = r.piedi > 11 && r.mani > 17;
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = giud && A && B && R;
console.log(`${ok ? 'VERDE' : 'ROSSO'} passi-cerchio-3181 · A ${A} · B ${B} · braccio rosso separa ${R}${giud ? '' : ' · NON GIUDICATO: cammino o braccia alzate non visti'}`);
process.exit(ok ? 0 : 1);
