#!/usr/bin/env node
/* [giri 1916-1919] GUARDIANO testi-1916 — carriere con infortunio lungo, retrocessione ed esonero contro i fatti, e la curva coi trofei.
   (1916) SCELTA DI ANTONIO (scheda 24/12, «+5 per ogni trofeo col club»): la curva conta +5 per ogni trofeo vinto con quel club, la
          Nazionale esclusa. Carriera vera (fixtures/argentina-s5-1868.json, Liga vinta con l'AT Manzanares + Mondiale): 58 → 63, idolo.
   (1917) da infortunato il procuratore non dice «Ti vedo bene, e la squadra gira».
   (1918) niente «shooting nella settimana del big match» a un infortunato (frase nel codice).
   (1919) il verdetto dell'esame del nuovo mister giudica le prime 4 gare, non tutte quelle dopo l'esonero (frase nel codice).
   Rossi window.__CPM_NO_G1916..1919. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const AR = JSON.parse(fs.readFileSync(new URL('./fixtures/argentina-s5-1868.json', import.meta.url)));
const S = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) { for (let n = 1916; n <= 1919; n++) window['__CPM_NO_G' + n] = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [AR, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  const x = await page.evaluate((P) => { const cv = window.__CPM_CAREER.curva659(P); const senza = window.__CPM_CAREER.curva659({ ...P, trophies: (P.trophies || []).filter(t => t.isNational) });
    const inf = agentCheckinAsk({ ...P, injured: true, injuryWeeks: 6, morale: 80 }, P.agent); const sano = agentCheckinAsk({ ...P, injured: false, injuryWeeks: 0 }, P.agent);
    return { score: cv && cv.score, fascia: cv && cv.st && cv.st.l, senzaTrofei: senza && senza.score, inf: inf && inf.lettura, sano: sano && sano.lettura }; }, AR);
  await page.close(); return { ...x, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if (!(V.score === R.score + 5 && V.fascia === "L'idolo della Sud" && V.senzaTrofei === R.score)) dif.push(`1916: curva ${R.score} → ${V.score} (${V.fascia}), senza trofei di club ${V.senzaTrofei}`);
if (R.fascia === "L'idolo della Sud") dif.push('rosso 1916: il guardiano non vede');
if (!/rimetterti in piedi/.test(V.inf || '') || /rimetterti in piedi/.test(V.sano || '')) dif.push(`verde 1917: infortunato «${V.inf}» · sano «${V.sano}»`);
if (/rimetterti in piedi/.test(R.inf || '')) dif.push('rosso 1917: il guardiano non vede');
if (!/if\(p\.injured&&!\(typeof window!=="undefined"&&window\.__CPM_NO_G1918\)\)return null;/.test(S)) dif.push('1918: lo shooting torna a uscire da infortunato');
if (!/g0\.slice\(0,ex\.games\)/.test(S)) dif.push('1919: il verdetto dell\'esame torna a contare tutte le gare dopo l\'esonero');
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1916:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1916 (curva coi trofei del club, procuratore e sponsor da infortunato, esame del nuovo mister)'); process.exit(0);
