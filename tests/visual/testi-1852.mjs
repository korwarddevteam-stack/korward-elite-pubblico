#!/usr/bin/env node
/* [giri 1852-1854] GUARDIANO testi-1852 — il ritiro di una carriera VERA (fixtures/ritiro-1852.json: Francia/FC Cremona dai 32 ai 34 anni,
   salvata all'ultima settimana della stagione d'addio da misura-racconti-1480), aperto col doRetire del gioco (apriFine302('carriera')).
   (1852) la biografia conta le stesse stagioni della testata. (1853) premio alla carriera e festa del paese, promessi nel diario «alla
   cerimonia di fine stagione», nella cerimonia ci sono («L'ultimo saluto»). (1854) a fine carriera niente «Inizio Promettente»; la Hall of
   Fame porta il nome della lega e chi e' sotto i primi cinque non e' «#6 nella storia». Rossi window.__CPM_NO_G1852 / 1853 / 1854. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const P = JSON.parse(fs.readFileSync(new URL('./fixtures/ritiro-1852.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) { for (const n of [1852, 1853, 1854]) window['__CPM_NO_G' + n] = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.apriFine302('carriera')); await sleep(1800);
  let pag = [];
  for (let i = 0; i < 6; i++) { pag.push(await page.evaluate(() => document.body.innerText || ''));
    const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^(Continua|Rivivi la carriera)/.test((x.textContent || '').trim())); if (b) b.click(); return !!b; });
    if (!ok) break; await sleep(1200); }
  await page.evaluate(() => { for (const b of [...document.querySelectorAll('button,[role=button]')]) if (/›\s*$/.test((b.textContent || '').trim()) && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(1000);
  const T = await page.evaluate(() => document.body.innerText || ''); await page.close();
  const testata = (T.match(/(\d+) stagioni · \d+ club · ritirato/) || [])[1], bio = (T.match(/ha disputato (\d+) stagioni da professionista/) || [])[1];
  return { pagine: pag.length, testata, bio, saluto: /L'ULTIMO SALUTO/i.test(T) && /Premio alla carriera\nConsegnato/.test(T) && /La festa in paese/.test(T), promettente: /Inizio Promettente/.test(pag[0] + T), mestiere: /Carriera di Mestiere/.test(T),
    hof: (T.match(/HALL OF FAME — ([^\n]+)/i) || [])[1], sesto: /#\d+ nella storia con/.test(T), fuori: /Fuori dai primi 5 della storia/.test(T), err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: pagine ${x.pagine} · testata ${x.testata} stagioni, biografia ${x.bio} · ultimo saluto ${x.saluto} · «Inizio Promettente» ${x.promettente} · Hall of Fame «${x.hof}» «#N nella storia» ${x.sesto} «fuori» ${x.fuori}`);
if (!V.testata || !V.bio) dif.push('non giudicato 1852: testata o biografia non trovate'); else if (V.testata !== V.bio) dif.push(`verde 1852: testata ${V.testata}, biografia ${V.bio}`);
if (R.testata === R.bio) dif.push('rosso 1852: il guardiano non vede');
if (!V.saluto) dif.push('verde 1853: premio e festa assenti dalla cerimonia'); if (R.saluto) dif.push('rosso 1853: il guardiano non vede');
if (V.promettente || !V.mestiere) dif.push('verde 1854: «Inizio Promettente» a fine carriera'); if (!R.promettente) dif.push('rosso 1854: il guardiano non vede');
if (!/LEGA A/i.test(V.hof || '') || V.sesto || !V.fuori) dif.push(`verde 1854: Hall of Fame «${V.hof}», #N ${V.sesto}`); if (!R.sesto) dif.push('rosso 1854b: il guardiano non vede');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await br.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1852'); process.exit(1); }
console.log('✅ testi-1852 VERDE (e il rosso torna alla cerimonia di prima)'); process.exit(0);
