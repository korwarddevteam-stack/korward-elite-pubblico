#!/usr/bin/env node
/* [giro 1660] GUARDIANO testi-1660 — segnaposto rimasti nelle Ultime notizie. La risposta all'intervista finisce nel registro
   (p.log, riquadro «Notizie» della Home) come «🎙️ [tono] "…"»: il riquadro dell'intervista riempiva {club}/{opp}/{nome}, il registro
   no, e il giocatore leggeva «Sono concentrato su {club}» (misurato in 50 righe di due carriere del giro 1603).
   Verde: la riga dice il nome del club e non contiene «{». Rosso window.__CPM_NO_G1660 rifa' il segnaposto. Esce 0 solo se il verde e'
   giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1660 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  const club = await page.evaluate(() => window.__CPM_CAREER.snapshot().club.n);
  const ok = await page.evaluate(() => window.__CPM_CAREER.forceIv1660({ q: 'Si parla di mercato: resti?', a: [
    { tone: 'diplomatico', txt: 'Non ne so nulla. Sono concentrato su {club} e sulla stagione. Il resto non esiste.', ef: {} },
    { tone: 'diretto', txt: 'Contro {opp} conta solo vincere.', ef: {} }, { tone: 'umile', txt: 'Ora c\'è solo {club}.', ef: {} }] }));
  await sleep(700);
  let cliccato = false;
  try { await page.locator('button', { hasText: 'Non ne so nulla' }).first().click({ timeout: 4000 }); cliccato = true; } catch (e) {}
  await sleep(800);
  const log = await page.evaluate(() => (window.__CPM_CAREER.snapshot().log || []).slice(0, 3));
  await page.close();
  const riga = log.find(l => /^🎙️/.test(l)) || null;
  return { club, ok, cliccato, riga, err };
}
const V = await braccio(false), R = await braccio(true);
const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) { console.log(`${n}: club ${x.club} · intervista ${x.ok} · risposta ${x.cliccato} · riga ${x.riga ? '«' + x.riga + '»' : 'nessuna'} · errori ${x.err.length}`); if (!x.cliccato || !x.riga) dif.push(`${n}: non giudicato`); if (x.err.length) dif.push(`${n}: errori di pagina ${x.err[0]}`); }
if (V.riga && (/\{/.test(V.riga) || !V.riga.includes(V.club.slice(0, 6)))) dif.push(`verde: segnaposto nella riga delle notizie`);
const rossoVede = !!(R.riga && /\{club\}/.test(R.riga));
if (!rossoVede) dif.push('rosso: non rifà «{club}», il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1660'); process.exit(1); }
console.log('✅ testi-1660 VERDE (e il rosso rifà il segnaposto)'); process.exit(0);
