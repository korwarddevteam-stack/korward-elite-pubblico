#!/usr/bin/env node
/* [giro 1056 · PO-1259] GUARDIANO ombra-1056 (npm run ombra-1056): nelle riprese dal basso, di giorno, sotto il mento delle teste cotte c'e'
   un'ombra (partita negli highlight e ingresso in campo). Testimone _basso1056 (src/16): camera 35 gradi sotto il mento, mediane L* delle
   facce rivolte in basso («sotto») e del davanti del viso sopra la bocca («viso»), nella resa e nel ritratto cotto sugli stessi pixel.
   ombra = (sotto - viso) nella resa meno (sotto - viso) nel ritratto: l'ombra che mettono le luci, oltre a quella dipinta.
   Misurato (rapporto 1056, mediana sui corpi): prima partita giorno -3,2 · tramonto -2,8 · ingresso giorno -1,5 (notte -19,5, serata -29);
   dopo giorno -17,8 · tramonto -16,9 · ingresso giorno -16,3; notte invariata -19,4. Soglia a meta' strada.
   VERDE (partita di giorno + ingresso di giorno): almeno MIN corpi per scena, ombra mediana <= SOGLIA, viso mediano entro ±VISO_MAX dal
          rosso della stessa scena (il davanti del viso non cambia), nessun errore di pagina.
   ROSSO (window.__CPM_NO_G1056, come prima): ombra mediana in partita di giorno > SOGLIA. «Non giudicato» = rosso.
   Uso: node ombra-1056.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { partitaBasso, walkBasso, riassunto } from './sonda-1056.mjs';
import fs from 'node:fs';
const SOGLIA = -10, VISO_MAX = 3, MIN = 4, SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {}, ko = [];
async function prova(nome, f, flags) { try { const r = await f(b, port, 'day', flags, 2); return Object.assign({ nome, err: r.err }, riassunto(r.corpi)); } catch (e) { return { nome, n: 0, err: [String(e && e.message || e).slice(0, 160)] }; } }
if (SOLO.includes('verde')) out.verde = [await prova('partita', partitaBasso, []), await prova('ingresso', walkBasso, [])];
if (SOLO.includes('rosso')) out.rosso = [await prova('partita', partitaBasso, ['__CPM_NO_G1056'])];
await b.close(); srv.close();
fs.mkdirSync('out/g1056', { recursive: true }); fs.writeFileSync('out/g1056/ombra-1056.json', JSON.stringify(out, null, 1));
for (const k in out) for (const o of out[k]) console.log(`${k} ${o.nome}: corpi ${o.n} · ombra ${o.ombra} · sotto ${o.sotto} · viso ${o.viso}${o.err && o.err.length ? ' · errori ' + o.err.join(' | ') : ''}`);
if (out.verde) for (const o of out.verde) { if (!(o.n >= MIN) || o.ombra == null) { ko.push(`verde ${o.nome} · non giudicato: corpi ${o.n} < ${MIN}`); continue; }
  if (o.ombra > SOGLIA) ko.push(`verde ${o.nome} · ombra sotto il mento ${o.ombra} > ${SOGLIA}`); if (o.err && o.err.length) ko.push(`verde ${o.nome} · errore di pagina ${o.err[0]}`);
  const r = out.rosso && out.rosso.find(x => x.nome === o.nome); if (r && r.viso != null && o.viso != null && Math.abs(o.viso - r.viso) > VISO_MAX) ko.push(`verde ${o.nome} · il viso cambia: ${o.viso} contro ${r.viso} del rosso`); }
if (out.rosso) for (const o of out.rosso) { if (!(o.n >= MIN) || o.ombra == null) ko.push(`rosso ${o.nome} · non giudicato: corpi ${o.n} < ${MIN}`); else if (o.ombra <= SOGLIA) ko.push(`rosso ${o.nome} · l'ombra c'e' anche senza correzione (${o.ombra}): il guardiano non separa`); }
if (ko.length) { console.log('❌ ombra-1056'); ko.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ ombra-1056 verde (e il rosso si vede)');
