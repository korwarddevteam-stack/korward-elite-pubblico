#!/usr/bin/env node
/* [giro 2542 PO-2769] GUARDIANO: CHI HA IL PALLONE E SCEGLIE IL TIRO, TIRA. «Ricevi fra le linee» → «Tiro da fuori» da tre punti, corpi accesi, tiro sul palo.
   Si misura quanto il pallone torna indietro nella finestra d'esito prima del tiro (stessa misura di tiro-346).
   Verde: meno di 12 u in tutte · rosso __CPM_NO_G2542: 12 u o piu' in almeno 2 su 3. Una scena non misurata e' rosso.
   [giro 4041 PO-4268] Dal 3859 Rpa di misura-346 parte dal tiro e il rosso era cieco: qui si legge Rtutto, la finestra intera dalla scelta.
   Uso: node tiro-diretto-2542.mjs · CPM_SOLO=verde|rosso */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs');
const { parseCasi, caso } = await import('./misura-346.mjs');
const CASI = parseCasi('0:Tiro da fuori:post,2:Tiro da fuori:post:66:62,3:Tiro da fuori:post:70:30');
const srv = await startServer(), port = srv.address().port; let ko = 0;
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const b = await launchBrowser();
  const O = await Promise.all(CASI.map(c => caso(b, port, c, br === 'rosso' ? '__CPM_NO_G2542' : '')));
  await b.close();
  for (const o of O) console.log(`  ${br} ${o.id}: ${o.err ? 'non giudicato, ' + o.err : `indietro ${o.Rtutto.dd} u · pallone in scena ${o.messo ? 'si' : 'NO'} · ${JSON.stringify((o.g42 || []).slice(-1)[0] || null)}`}`);
  const V = O.filter(o => !o.err && o.Rtutto && o.fineOk && o.messo), alti = V.filter(o => o.Rtutto.dd >= 12).length;
  const ok = V.length === CASI.length && (br === 'verde' ? alti === 0 : alti >= 2); if (!ok) ko = 1;
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ${V.length} giudicate, ${alti} con 12 u o piu'`);
}
srv.close(); console.log(ko ? '❌ tiro-diretto-2542 ROSSO' : '✅ tiro-diretto-2542: il tiro parte da dove il giocatore l\'ha scelto'); process.exit(ko);
