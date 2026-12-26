#!/usr/bin/env node
/* [giro 2541 PO-2768] GUARDIANO: IL PALLONE RECUPERATO DA LONTANO NON SCATTA VERSO L'EROE. Il ripiego del giro 31 rimetteva la durata del volo a
   0,4 s dopo il tetto di velocita' del giro 22: col pallone lontano andava a 54 u/s (fine-arco-711, gi31, una corsa su due sul banco lento).
   La distanza nel gioco dipende dal momento, quindi qui si provoca: __CPM_LONT2541 mette il pallone a 18 u dall'eroe quando il volo parte.
   Verde: velocita' di progetto (distanza / durata) <= 27 u/s in tutti i casi · rosso __CPM_NO_G2541: almeno un caso oltre 30 (il tetto di fine-arco-711).
   Uso: node recupero-lontano-2541.mjs · CPM_SOLO=verde|rosso */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs');
const { pagina252, scena252 } = await import('./lib/scena-252.mjs');
const CASI = [[31, 0], [130, 2]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let ko = 0;
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const page = await pagina252(b, port, { __CPM_LONT2541: 1, ...(br === 'rosso' ? { __CPM_NO_G2541: 1 } : {}) }); const V = [];
  for (const [gi, k] of CASI) {
    const r = await scena252(page, { gi, k, out: 'success', secondi: 1.5, prima: () => { window.__CPM_G2541 = []; }, raccogli: () => ({ g: (window.__CPM_G2541 || []).slice() }) });
    const w = ((r && r.g) || []).filter(x => x.dur > 0).slice(-1)[0]; const v = w ? +(w.d / w.dur).toFixed(1) : null; if (v != null) V.push(v);
    console.log(`  ${br} gi${gi} az.${k}: ${w ? `${w.d} u in ${w.dur} s = ${v} u/s` : 'non giudicato'}`);
  }
  await page.close();
  const ok = br === 'verde' ? V.length === CASI.length && Math.max(...V) <= 27 : V.some(v => v > 30); if (!ok) ko = 1;
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: massimo ${V.length ? Math.max(...V) : '-'} u/s su ${V.length} casi`);
}
await b.close(); srv.close();
console.log(ko ? '❌ recupero-lontano-2541 ROSSO' : '✅ recupero-lontano-2541: il pallone recuperato da lontano viaggia come un rinvio'); process.exit(ko);
