#!/usr/bin/env node
/* [giro 1048 PO-1250 «Migliora esteticamente il tunnel»] GUARDIANO del tunnel a soffietto. Percorso vero (salvataggio -> partita ->
   ingresso in campo, misura-1048), corpi accesi, telefono 412x915, notte, a 2 s di scena; una pagina nuova per stadio.
   Legge il testimone inerte __CPM_T1048 (scritto da _tunnel1048 in src/11) e giudica:
   · il tunnel retrattile c'e': almeno 2 moduli, almeno 30 pezzi (pareti, volte, costole, zoccoli, luci, portale);
   · i vincoli degli altri guardiani del tunnel: nessun pezzo oltre la bocca (maxZ <= z bocca, tunnel-285), largo al massimo ±3,16 (l'uscita della sostituzione passa a
     3,57 dal centro, tunnel-304) e alto al massimo 3,85 (volume del tunnel di tunnel-485), facce interne mai dentro ±2,90 (corpi in fila, tunnel-245).
   VERDE: tutto questo in comunale, moderno_it, sudamericano. ROSSO (CPM_PROVA_ROSSO=1 -> window.__CPM_NO_G1048, il tubo di tre scatole):
   il guardiano DEVE vedere il tunnel vecchio (testimone assente, stile telescopico) in comunale e moderno_it; esce 0 solo se lo vede.
   «Non giudicato» (ingresso non visto) = rosso.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node tunnel-1048.mjs */
import { startServer, launchBrowser, ROOT } from './lib/harness.mjs';
import { misura } from './misura-1048.mjs';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const SCEN = ROSSO ? ['comunale', 'moderno_it'] : ['comunale', 'moderno_it', 'sudamericano'];
const srv = await startServer(process.env.CPM_ROOT || ROOT); const port = srv.address().port; const b = await launchBrowser();
const brutti = [];
for (const n of SCEN) { const o = await misura(b, port, n, 'night', ROSSO ? { __CPM_NO_G1048: true } : {}, ROSSO ? 'rosso' : 'verde', process.env.CPM_FOTO !== '0');
  const T = o.t1048, st = o.tun && o.tun.stile; console.log(`${n}: walk ${o.walk} t ${o.t} stile ${st} testimone ${JSON.stringify(T)} ${o.errore || ''} ${(o.errori || []).join(' | ')}`);
  if (!o.walk || o.t == null) { brutti.push(`${n}: non giudicato (${o.errore || 'ingresso non visto'})`); continue; }
  if (ROSSO) { if (T) brutti.push(`${n}: col rosso c'e' ancora il tunnel nuovo`); else if (st !== 'telescopico') brutti.push(`${n}: col rosso stile ${st}, non il tubo telescopico`); continue; }
  if (!T) { brutti.push(`${n}: tunnel a soffietto assente (stile ${st})`); continue; }
  if (T.moduli < 2 || T.mesh < 30) brutti.push(`${n}: moduli ${T.moduli}, pezzi ${T.mesh}`);
  if (T.maxZ > T.mz + 1e-3) brutti.push(`${n}: un pezzo oltre la bocca (z ${T.maxZ} > ${T.mz})`);
  if (T.maxX > 3.16 + 1e-3) brutti.push(`${n}: largo ${T.maxX} > 3,16 (vicino alla bocca passa la sostituzione, tunnel-304)`);
  if (T.maxY > 3.85) brutti.push(`${n}: alto ${T.maxY} > 3,85`);
  if (T.minIn < 2.9 - 1e-3) brutti.push(`${n}: faccia interna a ${T.minIn} < 2,90`); }
await b.close(); srv.close();
const braccio = ROSSO ? 'BRACCIO ROSSO (__CPM_NO_G1048)' : 'BRACCIO VERDE';
if (brutti.length) { console.log(`${braccio}: ✗\n  ` + brutti.join('\n  ')); process.exit(1); }
console.log(`${braccio}: ✓ ${ROSSO ? 'il guardiano vede il tunnel vecchio col rosso' : 'tunnel a soffietto presente e dentro i vincoli del tunnel'}`); process.exit(0);
