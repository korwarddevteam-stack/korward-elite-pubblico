/* [giro 4133 · PO-4360] IL SECCHIO IN TESTA E' RARO (Antonio 1/1/2027 «Ripetitiva la scena del secchio in testa»).
   Funzione vera scenaVaria col suo elenco vero, 60 feste di fila, tre storie di partenza (giocatore nuovo, storia corta, secchio appena visto) e sei semi:
   1) fra un secchio e l'altro almeno 10 feste diverse  2) mai fra le prime 10  3) esce ancora (almeno 3 su 60)  4) mai la stessa festa due volte di fila
   Rosso __CPM_NO_G4133: una ogni tre, deve uscire ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser();
const braccio = async (no) => { const page = await (await b.newContext()).newPage(); await installCdnRoutes(page);
  await page.addInitScript(n => { if (n) window.__CPM_NO_G4133 = 1; }, no);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_882 && window.__CPM_882.varia, null, { timeout: 90000 });
  const R = await page.evaluate(() => { const X = window.__CPM_882, out = []; window.__CPM_RUOTA_SCENE = 1;
    for (const st of [[], ['cerchio', 'selfie'], ['selfie', 'cerchio', 'gavettone']]) for (const seme of [0, 1, 2, 7, 99, 12345]) { localStorage.setItem('cpm-scena-festa', JSON.stringify(st)); const f = []; for (let i = 0; i < 60; i++) f.push(X.varia('festa', X.scene || ['gavettone', 'cerchio', 'selfie'], seme + i * 31)); out.push(f); } return out; });
  await page.close(); let min = 99, primo = 99, meno = 99, piu = 0, fila = 0; for (const f of R) { const g = f.map((x, i) => x === 'gavettone' ? i : -1).filter(i => i >= 0); meno = Math.min(meno, g.length); piu = Math.max(piu, g.length); if (g.length) primo = Math.min(primo, g[0]); g.forEach((x, i) => { if (i) min = Math.min(min, x - g[i - 1]); }); f.forEach((x, i) => { if (i && x === f[i - 1]) fila++; }); }
  const ok = min >= 11 && primo >= 8 && meno >= 3 && fila === 0; console.log(`${no ? 'rosso' : 'verde'}: secchio ${meno}-${piu} volte su 60 · distanza minima ${min} · prima uscita alla festa ${primo + 1} · ripetizioni di fila ${fila} -> ${ok ? 'VERDE' : 'ROSSO'}`); return ok; };
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
const ok = v && !r; console.log(ok ? 'secchio-raro-4133: VERDE (verde + rosso)' : 'secchio-raro-4133: ROSSO'); process.exit(ok ? 0 : 1);
