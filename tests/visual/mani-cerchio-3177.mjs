/* [giri 3177 e 3178 · PO-3404 e PO-3405] LA SQUADRA CHE SI ALZA PER IL CERCHIO. Spogliatoio prima della partita, variante «cerchio»: i compagni si alzano dalla panca e vanno a riunirsi.
   Orologio di scena a 1/30 s, tutti i compagni (non l'eroe ne' il mister).
     A  mentre si alzano (bacino fino a 85 cm) la punta del medio resta ad almeno 7 cm dall'asse della coscia (prima 3: le dita affondavano; ora 7,6)
     B  da seduti fino al cerchio nessuna mano cambia passo di oltre 12 cm da un fotogramma all'altro (prima 28-36, al via della camminata; ora 7)
   Bracci rossi: __CPM_NO_G3177 (A < 5) e __CPM_NO_G3178 (B > 20). Uso: node mani-cerchio-3177.mjs (~30 s) */
import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const rosa = ['Luca Moretti', 'Pietro Sala', 'Davide Greco', 'Omar Silva', 'Nicola Testa', 'Matteo Sala'].map((name, i) => ({ name, num: 4 + i, pos: 'CEN' }));
SCENE.cerchio3177 = ['Spogliatoio854', { ...SCENE.spogliatoio[1], compagni: rosa }, 915];
const conta = `const P=window.__P1610;if(!P.s)return;const W=window.__G3177=window.__G3177||{n:0,m:new Map()};W.n++;P.s.updateMatrixWorld(true);
  if(W.n%30===1)P.s.traverse(a=>{const c=a.userData&&a.userData.chi240;if(!c||W.m.has(a)||/^(Marco Ferrante|Il mister)$/.test(c.nome))return;const B={};a.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});if(B.middle_03_l&&B.thigh_l&&B.pelvis)W.m.set(a,{B,L:[]});});
  for(const q of W.m.values()){const o={n:W.n};for(const k of ['pelvis','hand_l','hand_r','middle_03_l','middle_03_r','thigh_l','thigh_r','calf_l','calf_r']){const e=q.B[k].matrixWorld.elements;o[k]=[e[12]*100,e[13]*100,e[14]*100];}q.L.push(o);}`;
const srv = await startServer(), b = await launchBrowser();
const diff = (p, q) => p.map((x, i) => x - q[i]), dot = (p, q) => p.reduce((s, x, i) => s + x * q[i], 0), dist = (p, q) => Math.hypot(...diff(p, q));
const asse = (p, a, k) => { const d = diff(k, a), t = Math.max(0, Math.min(1, dot(diff(p, a), d) / dot(d, d))); return dist(p, a.map((x, i) => x + d[i] * t)); };
async function braccio(flag) {
  let M = null;
  await apri(b, srv.address().port, 'cerchio3177', { flag: ['__CPM_SCENA_pre=cerchio', ...flag], sec: 13, eti: '-g3177' + flag.join(''), conta, pagina: async p => { const c = p.context(), z = c.close.bind(c); c.close = async () => { M = await p.evaluate(() => [...(window.__G3177 ? window.__G3177.m.values() : [])].map(q => q.L)); return z(); }; } });
  const r = { corpi: 0, punta: 1e9, scatto: 0 };
  for (const L of M || []) { const su = L.findIndex((o, i) => i > 30 && o.pelvis[1] > 85 && L[i - 30].pelvis[1] < 60); if (su < 40 || L.length < su + 60) continue; r.corpi++;
    for (let i = su - 40; i < su + 60; i++) for (const l of ['l', 'r']) { const h = 'hand_' + l; if (i <= su) r.punta = Math.min(r.punta, asse(L[i]['middle_03_' + l], L[i]['thigh_' + l], L[i]['calf_' + l]));
      r.scatto = Math.max(r.scatto, dist(diff(L[i][h], L[i - 1][h]), diff(L[i - 1][h], L[i - 2][h]))); } }
  r.punta = +r.punta.toFixed(2); r.scatto = +r.scatto.toFixed(2); return r;
}
const [v, r1, r2] = await Promise.all([braccio([]), braccio(['__CPM_NO_G3177']), braccio(['__CPM_NO_G3178'])]);
await b.close(); srv.close();
const giud = [v, r1, r2].every(x => x.corpi >= 4), A = v.punta >= 7, B = v.scatto <= 12, R1 = r1.punta < 5, R2 = r2.scatto > 20;
console.log('verde', JSON.stringify(v)); console.log('rosso 3177', JSON.stringify(r1)); console.log('rosso 3178', JSON.stringify(r2));
const ok = giud && A && B && R1 && R2;
console.log(`${ok ? 'VERDE' : 'ROSSO'} mani-cerchio-3177 · A ${A} · B ${B} · bracci rossi separano ${R1} ${R2}${giud ? '' : ' · NON GIUDICATO: alzata non vista'}`);
process.exit(ok ? 0 : 1);
