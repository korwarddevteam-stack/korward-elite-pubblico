#!/usr/bin/env node
/* [giro 1882 · PO-2109] GUARDIANO: alla firma le tre mani che non scrivono (le due del presidente, la sinistra dell'eroe) POSANO sul sottomano.
   Corpi accesi, FirmaStage1019 montata da sola; misura sulla PELLE della mano disegnata (vertici, non ossa), quota sopra il sottomano in mm (__CPM_F1019.mani1882, tutti e due i bracci).
   VERDE per ogni mano: il punto piu' basso sta fra 0 e 4 mm (tocca, non entra), ogni dito finisce entro 14 mm dal piano, il palmo entro 48 mm.
   ROSSO (__CPM_NO_G1882): almeno due mani con un dito oltre 20 mm o la pelle dentro il piano. Testimone assente = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const m=window.__CPM_F1019;if(m)window.__B80.g1878={m:m.mani1882,err:m.err1882};`;
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port, er = [];
const uno = async rosso => {
  const et = rosso ? 'rosso' : 'verde'; let G = {}; for (let i = 0; i < 2 && !G.m; i++) G = (await apri(b, porta, 'firma', { dsf: 1, sec: 1, eti: '-g82', flag: rosso ? ['__CPM_NO_G1882'] : [], conta: CONTA })).g1878 || {};
  const L = Object.entries(G.m || {}); if (L.length !== 3 || L.some(([, q]) => !q)) { er.push(`${et} non giudicato ${G.err || ''}`); return; }
  const g = L.map(([n, q]) => [n, +(q.min * 1000).toFixed(1), ...q.pezzi]); console.log(et, JSON.stringify(g), G.err || '');
  if (rosso) { const k = g.filter(q => q[1] < -1 || Math.max(...q.slice(3)) > 20).length; if (k < 2) er.push('rosso: solo ' + k + ' mani sospese'); return; }
  for (const q of g) if (q[1] < 0 || q[1] > 4 || Math.max(...q.slice(3)) > 14 || q[2] > 48) er.push('verde ' + q);
};
await Promise.all([uno(false), uno(true)]); await b.close(); srv.close();
console.log(er.length ? '❌ mani-firma-1882: ' + er.join(' · ') : '✅ mani-firma-1882: le mani posano sulla scrivania (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
