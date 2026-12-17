#!/usr/bin/env node
/* [giro 1055 PO-1258 «Migliora esteticamente il tunnel», seguito del giro 1048] GUARDIANO del portale nella parete della tribuna (stadi
   con la tribuna a ridosso del campo, nessun tratto coperto: inglese). Percorso vero (salvataggio -> partita -> ingresso in campo,
   misura-1048), corpi accesi, telefono 412x915, a 2 s di scena, di notte e di giorno; una pagina nuova per prova.
   Legge il testimone inerte __CPM_T1055 (scritto da _parete1055 in src/11) e giudica:
   · il portale c'e': stile «parete», almeno 20 pezzi (strombatura, zoccoli, architrave, cornice, arco, lunetta, montanti, soglia);
   · i vincoli degli altri guardiani del tunnel: sotto 2,6 nessun pezzo oltre ±3,16 dal centro (uscita della sostituzione, tunnel-304)
     ne' piu' avanti della cornice di prima (z bocca + 0,475: il varco di tunnel-285 parte 5 cm davanti alla cornice); niente sopra 3,85
     (tunnel-485); facce interne della strombatura non dentro ±2,70 (il corridoio del giro 411 e i pilastri di prima stavano a 2,68-2,70).
   ROSSO (CPM_PROVA_ROSSO=1 -> window.__CPM_NO_G1055, i blocchi di prima): il guardiano DEVE vedere il portale vecchio (testimone assente).
   «Non giudicato» (ingresso non visto) = rosso.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node tunnel-1055.mjs */
import { startServer, launchBrowser, ROOT } from './lib/harness.mjs';
import { misura } from './misura-1048.mjs';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const PROVE = (process.env.CPM_TOD || 'night,day').split(',').map(t => ['inglese', t]);
const srv = await startServer(process.env.CPM_ROOT || ROOT); const port = srv.address().port; const b = await launchBrowser();
const brutti = [];
for (const [n, tod] of PROVE) { const o = await misura(b, port, n, tod, ROSSO ? { __CPM_NO_G1055: true } : {}, ROSSO ? 'rosso1055' : 'verde1055', process.env.CPM_FOTO !== '0');
  const T = o.t1055, st = o.tun && o.tun.stile; console.log(`${n} ${tod}: walk ${o.walk} t ${o.t} stile ${st} testimone ${JSON.stringify(T)} ${o.errore || ''} ${(o.errori || []).join(' | ')}`);
  if (!o.walk || o.t == null) { brutti.push(`${n} ${tod}: non giudicato (${o.errore || 'ingresso non visto'})`); continue; }
  if (st !== 'cemento') { brutti.push(`${n} ${tod}: stile ${st}, atteso cemento (bocca nella parete)`); continue; }
  if ((o.errori || []).length) brutti.push(`${n} ${tod}: errori di pagina ${o.errori.join(' | ')}`);
  if (ROSSO) { if (T) brutti.push(`${n} ${tod}: col rosso c'e' ancora il portale nuovo`); continue; }
  if (!T || T.stile !== 'parete') { brutti.push(`${n} ${tod}: portale nuovo assente`); continue; }
  if (T.mesh < 20) brutti.push(`${n} ${tod}: portale di ${T.mesh} pezzi`);
  if (T.maxX > 3.16 + 1e-3) brutti.push(`${n} ${tod}: largo ${T.maxX} > 3,16 sotto 2,6 (tunnel-304)`);
  if (T.maxY > 3.85) brutti.push(`${n} ${tod}: alto ${T.maxY} > 3,85`);
  if (T.maxZ > T.zCornice + 1e-3) brutti.push(`${n} ${tod}: un pezzo sotto 2,6 a z ${T.maxZ}, oltre la cornice di prima ${T.zCornice} (tunnel-285)`);
  if (T.minIn < 2.7 - 1e-3) brutti.push(`${n} ${tod}: faccia interna a ${T.minIn} < 2,70`); }
await b.close(); srv.close();
const braccio = ROSSO ? 'BRACCIO ROSSO (__CPM_NO_G1055)' : 'BRACCIO VERDE';
if (brutti.length) { console.log(`${braccio}: ✗\n  ` + brutti.join('\n  ')); process.exit(1); }
console.log(`${braccio}: ✓ ${ROSSO ? 'il guardiano vede il portale vecchio col rosso' : 'portale nella parete presente e dentro i vincoli del tunnel'}`); process.exit(0);
