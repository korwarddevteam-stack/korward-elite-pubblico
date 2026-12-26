/* [giro 2833 · PO-3060] GUARDIANO: nella serata di presentazione la fila non sta a gambe larghe (corpi accesi, orologio finto a 1/30 s).
   Testimone __CPM_G2833: per ogni corpo [caviglie prima, dopo] in metri per un uomo di 1,80 e peso del passo.
   VERDE: da fermi tutte sotto 0,36 m, e chi cammina passa davvero (peso del passo oltre 0,5: la correzione non resta accesa nel passo).
   ROSSO __CPM_NO_G2833: da fermi oltre 0,42 m. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const conta = `const G=window.__CPM_G2833;if(!G)return;const W=window.__W2833=window.__W2833||{corpi:G.length,n:0,fermo:0,passo:0};G.forEach((g,i)=>{if(!g)return;if(g[2]<0.01){W.n++;W.fermo=Math.max(W.fermo,g[1]);}else W.passo=Math.max(W.passo,g[2]);});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
for (const rosso of [false, true]) { let w = null; const r = await apri(b, srv.address().port, 'presentazione', { sec: 12, eti: 'g2833' + (rosso ? 'r' : 'v'), flag: rosso ? ['__CPM_NO_G2833'] : [], conta, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W2833 || null).catch(() => null); return k(); }; } });
  if (!w || w.n < 90) { ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} non giudicato (${w ? w.n : 0} misure) ${r.pe.join('|')}`); continue; }
  const ok = rosso ? w.fermo > 0.42 : w.fermo <= 0.36 && w.passo > 0.5 && !r.pe.length; if (!ok) ko++;
  dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'}: ${w.corpi} corpi, da fermi caviglie al massimo a ${w.fermo.toFixed(3)} m su ${w.n} misure, passo ${w.passo.toFixed(2)} ${r.pe.join('|')}`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ gambe-serata-2833' : '✓ gambe-serata-2833'); process.exit(ko ? 1 : 0);
