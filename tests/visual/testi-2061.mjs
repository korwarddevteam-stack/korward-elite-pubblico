#!/usr/bin/env node
/* [giri 2061-2062 · PO-2288-2289] GUARDIANO testi-2061 — ultimi anni di carriera, sulle funzioni VERE del gioco caricato:
   (A) interviste: nella stagione dell'addio annunciato non escono «Quanti anni ancora ti vedi giocare» e «Hai mai pensato di allenare… c'è
   ancora tanto», esce «È la tua ultima stagione»; «È la tua stagione migliore?» solo con la stagione da più gol della carriera;
   (B) patto della curva: la richiesta del derby cambia forma con la stagione, il «resta» d'addio non parla di valigie.
   (C, giro 2063) le domande con piu' contesti marcate tutti2063 li chiedono tutti: niente «Nuova stagione» alla settimana 31.
   Rossi window.__CPM_NO_G2061 (interviste), __CPM_NO_G2062 (curva), __CPM_NO_G2063 (contesti). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = [];
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G2061 = 1; window.__CPM_NO_G2062 = 1; window.__CPM_NO_G2063 = 1; } }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof pattoProposta872 === 'function' && typeof addio1514 === 'function', null, { timeout: 90000 }); await sleep(300);
  return await page.evaluate(() => {
    const Q = INTERVIEW_QS, ok = (q, p) => !q.cond || q.cond(p, {});
    const find = t => Q.find(q => q.q.startsWith(t));
    const base = { proStatus: 'pro', age: 35, season: 4, week: 12, popularity: 80, club: { id: 'felsineo', n: 'FC Felsineo' }, name: 'Tomás Ibarra' };
    const addio = { ...base, retireAnnounced: 4 }, normale = { ...base };
    const r = {};
    for (const [k, t] of [['anni', 'Quanti anni ancora'], ['allenare', 'Hai mai pensato di allenare'], ['ultima', 'È la tua ultima stagione']]) {
      const q = find(t); r[k] = q ? [ok(q, addio), ok(q, normale)] : null; }
    const qm = find('Il pubblico impazzisce per te');
    r.migliore = [ok(qm, { ...base, goals: 10, history: [{ season: 1, goals: 18 }] }), ok(qm, { ...base, goals: 20, history: [{ season: 1, goals: 18 }] })];
    const d = { name: 'Derby del Crinale Lungo', oppN: 'FC Firenze', week: 20, opp: 'firenze' };
    window.pattoDerby872 = () => d;
    const der = new Set(); let resta = null;
    for (let i = 0; i < 40; i++) for (let sn = 1; sn <= 4; sn++) {
      const p = { ...base, name: 'Gioc' + i + ' Rossi', season: sn, week: 5, retireAnnounced: sn };
      const x = pattoProposta872(p); if (!x) continue;
      if (x.k === 'derby') der.add(x.t.replace(/Gioc\d+ /, '').replace(/Rossi/, 'N')); if (x.k === 'resta') resta = x.t;
    }
    r.der = der.size; r.resta = resta;
    const pm = { ...base, age: 33, week: 31, form: 65, morale: 70, coachTrust: 60, popularity: 50, retireAnnounced: 0, squadRole: 'riserva' };
    const viste = new Set();
    for (let i = 0; i < 400; i++) { const q = pickInterviewByCtx(pm, i % 2 ? { won: true, goals: 0 } : null); if (q && q.q) viste.add(q.q.q || q.q); }
    r.fuori = [...viste].filter(t => /Nuova stagione, nuovi obiettivi|Stagione finita\. Hai raggiunto|Stagione straordinaria per te|Il mister ti schiera sempre|si aspetta di più da te|momento di forma migliore|morale è alle stelle/.test(t));
    r.viste = viste.size; return r;
  });
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if (!V.anni || V.anni[0] || !V.anni[1]) fail.push('A: «Quanti anni ancora» nell\'addio ' + JSON.stringify(V.anni));
if (!V.allenare || V.allenare[0] || !V.allenare[1]) fail.push('A: «allenare» nell\'addio ' + JSON.stringify(V.allenare));
if (!V.ultima || !V.ultima[0] || V.ultima[1]) fail.push('A: «ultima stagione» fuori posto ' + JSON.stringify(V.ultima));
if (V.migliore[0] || !V.migliore[1]) fail.push('A: «stagione migliore» non segue i gol ' + JSON.stringify(V.migliore));
if (V.fuori.length || V.viste < 10) fail.push('C: interviste fuori contesto alla settimana 31 (riserva, forma 65, morale 70): ' + JSON.stringify(V.fuori) + ' su ' + V.viste);
if (V.der < 4) fail.push('B: richiesta del derby con poche forme: ' + V.der);
if (!V.resta || /valigie/.test(V.resta)) fail.push('B: «resta» d\'addio parla di valigie: ' + V.resta);
if (!R.fuori.length || !R.anni[0] || !R.migliore[0] || R.der !== 1 || !/valigie/.test(R.resta || 'valigie')) fail.push('rosso: col rosso dovevano tornare i testi di prima ' + JSON.stringify(R));
await br.close(); srv.close();
if (fail.length) { console.log('❌ testi-2061\n - ' + fail.join('\n - ')); process.exit(1); }
console.log('✅ testi-2061: addio senza «quanti anni ancora», stagione migliore dai gol, curva con più forme; rosso torna a prima');
