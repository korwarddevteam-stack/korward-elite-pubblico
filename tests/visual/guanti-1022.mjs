#!/usr/bin/env node
/* [giro 1022 PO-1211] GUARDIANO «mani e guanti negli highlights» (PO 16/12: «occhio alle mani, al numero di dita»).
   La mano CGTrader e' ritagliata dalla trasparenza della texture della pelle (alphaTest su schegge di poligoni): il guanto del
   portiere a tinta piatta, senza la texture, mostrava le schegge (dita a brandelli) e un polsino a zig-zag lungo gli spigoli.
   Verde: eroe e portiere con 5 dita su 5 per mano, ogni guanto tiene il ritaglio della pelle e ha il polsino sul peso delle ossa.
   Rosso (__CPM_NO_G1022G = il guanto di prima): nessun guanto col ritaglio. Sonda misura-1022-mani.mjs, pagina nuova per braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const braccio = (tag, flag) => {
  const r = spawnSync(process.execPath, ['misura-1022-mani.mjs'], { encoding: 'utf8', timeout: 480000,
    env: { ...process.env, CPM_TAG: tag, CPM_FLAG: flag, CPM_CHI: 'gk,0', CPM_TIPI: 'shot', CPM_FOTO: '0' } });
  const f = `out/mani-1022/${tag}.json`; if (r.status !== 0 || !fs.existsSync(f)) return { err: (r.stderr || r.stdout || '').slice(-400) };
  return JSON.parse(fs.readFileSync(f, 'utf8'));
};
const V = braccio('g-verde', ''), R = braccio('g-rosso', '__CPM_NO_G1022G');
if (V.err || R.err) { console.log('GUANTI-1022 NON GIUDICATO (rosso): ' + (V.err || R.err)); process.exit(1); }
const dita = V.righe.length > 0 && V.righe.every(x => x.n === 5);
const gv = V.guanti, gr = R.guanti;
const okV = dita && gv.length > 0 && gv.every(g => g.ritaglio && g.polso);
const okR = gr.length > 0 && gr.every(g => !g.ritaglio && !g.polso);
console.log(`  verde: mani ${V.righe.length} (5 dita su tutte: ${dita}) · guanti ${gv.length} con ritaglio ${gv.filter(g => g.ritaglio).length} polso ${gv.filter(g => g.polso).length}`);
console.log(`  rosso: guanti ${gr.length} con ritaglio ${gr.filter(g => g.ritaglio).length}`);
console.log(okV && okR ? 'GUANTI-1022 VERDE' : `GUANTI-1022 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
