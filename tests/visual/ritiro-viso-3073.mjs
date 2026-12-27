#!/usr/bin/env node
/* [giro 3073 · PO-3300, tramonto giro 3113 · PO-3340] GUARDIANO: nel ritiro mani e braccia dei compagni hanno il colore del loro viso, dal chiaro allo scuro.
   Dieci compagni con le teste gia' pronte, colore reso di viso, mani e avambracci dalla camera vera (metro del giro 1879), mediana per persona.
   VERDE: mediana dei piu' scuri <= 7 e dei chiari <= 10. ROSSO (__CPM_NO_G3073): piu' scuri >= 9. Meno di tre scuri o due chiari in vista = non giudicato. CPM_ORE=day|dusk per un'ora sola. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { CONTA, dE } from './viso-braccia-1879.mjs';
const COMPAGNI = ['Matteo Sala', 'Simone Leone', 'Adama Sow', 'Kofi Mensah', 'Sadio Silva', 'Andrea Riva', 'Davide Conti', 'Paolo Greco', 'Marco Bassi', 'Luca Ferri'];
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const srv = await startServer(), b = await launchBrowser(), er = [];
const braccio = async (rosso, ora) => { const r = await apri(b, srv.address().port, 'ritiro', { dsf: 2, sec: 7.6, props: { nomi: { eroe: 'Marco Ferrante', mister: 'Carlo Bruni', compagni: COMPAGNI } }, prepara: [...COMPAGNI, 'Marco Ferrante', 'Carlo Bruni'], flag: rosso ? ['__CPM_NO_G3073', '__CPM_NO_G3113'] : [], conta: CONTA([40, 60, 80, 100, 120, 140, 160, 180, 200, 220]), pagina: p => p.addInitScript(t => { window.__CPM_TOD = t; }, ora) });
  const P = {}; for (const [, chi, mano, avb, viso] of (r.g1878 || { c: [] }).c) { if (!viso || !/^compagno /.test(chi)) continue; for (const x of [mano, avb]) if (x) (P[chi] = P[chi] || []).push(dE(x, viso)); }
  const g = { scuri: [], chiari: [] }; for (const k in P) { const p = k.split('/').pop(), v = med(P[k]); g[parseInt(p.slice(2, 4), 16) < 134 ? 'scuri' : 'chiari'].push(v); }
  const nome = ora + (rosso ? ' rosso' : ' verde'), s = med(g.scuri), c = med(g.chiari); if (r.err1610) er.push(nome + ' ' + r.err1610);
  if (g.scuri.length < 3 || g.chiari.length < 2) er.push(nome + ' non giudicato (' + g.scuri.length + ' scuri, ' + g.chiari.length + ' chiari)'); else if (rosso ? s < 9 : s > 7 || c > 10) er.push(`${nome} scuri ${s} chiari ${c}`);
  return `${nome}: viso/mani, piu' scuri ${s} (${g.scuri.join(' ')}) · chiari ${c} (${g.chiari.join(' ')})`; };
for (const ora of (process.env.CPM_ORE || 'day,dusk').split(',')) console.log((await Promise.all([braccio(false, ora), braccio(true, ora)])).join('\n'));
await b.close(); srv.close();
console.log(er.length ? '❌ ritiro-viso-3073: ' + er.join(' · ') : '✅ ritiro-viso-3073: nel ritiro, di giorno e al tramonto, viso e mani hanno la stessa carnagione (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
