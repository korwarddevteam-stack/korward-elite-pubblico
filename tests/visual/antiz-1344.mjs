/* [giro 1344 · PO-1571, coordinatore 22/12 22:06 «le scene più lente… senza togliere dettagli visibili»]
   GUARDIANO: IL CONTROLLO ANTI-LAMPEGGI (giro 1241) NON RILEGGE I TRIANGOLI DI CHI E' FERMO. Ogni scena fa fino a 8 passate; prima ognuna
   rileggeva tutti i triangoli di tutti gli oggetti (a processore x4 fino a 360 ms bloccati per passata nel ritiro). Ora i piani di un oggetto
   con la stessa geometria e la stessa matrice si riusano. Due bracci su pagine nuove per scena (ritiro, firma), stesse condizioni:
   verde (cache) e rosso (window.__CPM_NO_G1344 = come prima). Si giudica:
     A · stesso risultato: stesse coppie e stessi strati (stringa dei livelli) nei due bracci;
     B · triangoli riletti nel verde <= 60% del rosso (contatore deterministico, non il tempo).
   Il tempo totale delle passate si stampa ma non si giudica (varia fra giri). Uscita 0 solo se A e B valgono su tutte le scene.
   Prova del rosso: CPM_ROSSO=1 mette __CPM_NO_G1344 anche nel braccio verde e deve uscire 1 (npm run antiz-1344 fa le due cose). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const NOMI = (process.env.CPM_SC || 'ritiro,firma').split(',');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(nm, rosso) {
  const sc = SCENE[nm]; const ctx = await b.newContext({ viewport: { width: 412, height: sc[2] || 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1344 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForFunction(() => !!document.getElementById('root').children.length); await sleep(800);
  await page.evaluate(([comp, pj]) => { document.getElementById('root').style.display = 'none'; const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
    const P = JSON.parse(pj.replace(/"CLUB"/g, JSON.stringify(CLUB))); const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), P)); }, [sc[0], JSON.stringify(sc[1], (k, v) => (v && v.id === 'prova1029') ? 'CLUB' : v)]);
  const t0 = Date.now(); let z = null;
  while (Date.now() - t0 < 90000) { z = await page.evaluate(n => (window.__CPM_Z1241 || {})[n], nm); if (z && z.passata >= 3 && Date.now() - t0 > 14000) break; await sleep(1000); }
  await sleep(3000); z = await page.evaluate(n => (window.__CPM_Z1241 || {})[n], nm); await ctx.close(); return z;
}
let ok = true;
for (const nm of NOMI) {
  const v = await braccio(nm, !!process.env.CPM_ROSSO), r = await braccio(nm, true);
  if (!v || !r) { console.log(nm, 'NON GIUDICATO (nessuna passata)'); ok = false; continue; }
  const A = v.coppie === r.coppie && v.lv === r.lv, Bq = v.tri <= 0.6 * r.tri;
  console.log(`${nm}: passate ${v.passata}/${r.passata} · coppie ${v.coppie}/${r.coppie} · strati ${A ? 'uguali' : 'DIVERSI'} · triangoli riletti verde ${v.tri} rosso ${r.tri} (${(v.tri / r.tri * 100).toFixed(0)}%) · ms totali ${v.tot}/${r.tot} → ${A && Bq ? 'VERDE' : 'ROSSO'}`);
  if (!(A && Bq)) ok = false;
}
await b.close(); srv.close();
console.log(`antiz-1344 ${process.env.CPM_ROSSO ? '(braccio rosso) ' : ''}${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
