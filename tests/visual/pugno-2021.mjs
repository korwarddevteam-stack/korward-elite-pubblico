#!/usr/bin/env node
/* [giro 2021 · PO-2248] IL PUGNO AL CIELO SI ALZA DAVVERO (festa nello spogliatoio, clip `rohr-fist-up-cheering`). Orologio finto (1/30 s): dopo il disegno,
   per l'eroe mentre ha la mano sinistra sopra la spalla, si legge la mano sinistra rispetto alla testa nel verso del corpo (in alto, di lato, avanti), quanto sono chiuse le dita
   (nocca lontana del medio - polso, frazione della mano distesa), il verso del palmo e la corsa della spinta.
   Verde: mano sopra il centro della testa e di lato, dita chiuse, una spinta che si vede (quinto e quarto quinto dei campioni: entrata e uscita del gesto non contano). Rosso __CPM_NO_G2021: mano accanto alla tempia e aperta. */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const P=window.__P1610,S=P.s;if(!S)return;const W=window.__W21=window.__W21||{n:0,m:[]};W.n++;if(W.n<4||W.n%3)return;/* [giro 3783] dal primo disegno: dalla 812 la scena si apre a pugno gia' alzato, chi aspettava due secondi vedeva solo la fine */S.updateMatrixWorld(true);
 S.traverseVisible(o=>{if(!(o.userData&&o.userData.chi240&&o.userData.chi240.ruolo==='eroe'))return;const B={};o.traverse(k=>{if(k.isBone&&!B[k.name])B[k.name]=k;});if(!B.hand_l)return;
  const v=n=>B[n].getWorldPosition(new THREE.Vector3()),h=v('head'),m=v('hand_l'),su=new THREE.Vector3(0,1,0),lato=v('upperarm_l').sub(v('upperarm_r'));lato.y=0;lato.normalize();const av=lato.clone().cross(su);
  const pun=v('ball_l').sub(v('foot_l'));if(av.dot(pun)<0)W.verso=1;const d=m.clone().sub(h);if(m.y<v('upperarm_l').y+0.1||W.m.length>=26)return;const k1=v('middle_01_l'),k2=v('middle_02_l'),k3=v('middle_03_l');
  const palmo=v('index_01_l').sub(m).cross(v('pinky_01_l').sub(m)).normalize();
  W.m.push([d.y,d.dot(lato),d.dot(av),k3.distanceTo(m)/(k1.distanceTo(m)+k2.distanceTo(k1)+k3.distanceTo(k2)),palmo.dot(av),m.y-v('upperarm_l').y].map(x=>+x.toFixed(3)));});`;
async function braccio(rosso) { let W; const r = await apri(b, srv.address().port, 'festa', { conta, flag: rosso ? ['__CPM_NO_G2021'] : [], subito: true, sec: 6.6, eti: 'g2021' + (rosso ? 'r' : 'v'), pagina: async p => {
    const c = p.context(), cl = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W21); return cl(); }; } });
  const M = (W || { m: [] }).m, q = (i, f) => { const s = M.map(x => x[i]).sort((a, b) => a - b), k = Math.round((s.length - 1) * (f === 'min' ? .2 : .8)); return s[k]; }; return { nome: rosso ? 'rosso' : 'verde', n: M.length, verso: (W || {}).verso, su: q(0, 'min'), lato: q(1, 'min'), av: q(2, 'min'), chiusa: q(3, 'max'), palmo: q(4, 'max'), corsa: q(5, 'max') - q(5, 'min'), err: r.pe.concat(r.err1610 || []) }; }
const R = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close(); const [V, X] = R, ko = [];
for (const x of R) { console.log(`${x.nome}: campioni ${x.n} · mano sopra la testa ${(x.su * 100).toFixed(0)} cm · di lato ${(x.lato * 100).toFixed(0)} · avanti ${(x.av * 100).toFixed(0)} · apertura dita ${x.chiusa.toFixed(2)} · palmo ${x.palmo.toFixed(2)} · spinta ${(x.corsa * 100).toFixed(1)} cm · errori ${x.err.length}`);
  if (x.n < 12) ko.push(x.nome + ': non giudicato'); if (x.verso) ko.push(x.nome + ': verso del corpo rovesciato'); if (x.err.length) ko.push(x.nome + ': ' + x.err[0]); }
if (!(V.su > 0.08 && V.lato > 0.2)) ko.push('verde: mano vicino alla testa'); if (V.chiusa > 0.72) ko.push('verde: pugno aperto'); if (V.palmo > -0.5) ko.push('verde: palmo non avanti'); if (!(V.av > -0.1)) ko.push('verde: braccio dietro'); if (!(V.corsa > 0.02 && V.corsa < 0.2)) ko.push('verde: spinta');
if (X.su > 0.08 && X.lato > 0.2) ko.push('rosso: non cade');
console.log(ko.length ? '❌ pugno-2021 ' + ko.join(' · ') : '✅ pugno-2021'); process.exit(ko.length ? 1 : 0);
