/* GUARDIANO pullman-1361 (giro 1361 · PO-1588): in campo neutro (finali) il pullman arriva a uno stadio della competizione,
   non a quello dell'avversario. Banco __CPM_APRI1020 (stesse props di pullman-1020) in tre bracci:
   trasferta (stadio vestito di chi ospita, scritta «In trasferta") · finale (neutro: vestito del colore della competizione,
   scritta «Campo neutro») · rosso __CPM_NO_G1361 sulla finale (deve tornare il vestito dell'avversario, cioe' il vecchio difetto).
   Uscita 0 solo se verde e rosso si separano. Foto in out/pullman-1361/. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const OUT = 'out/pullman-1361'; fs.mkdirSync(OUT, { recursive: true });
const BASE = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp: { id: 'tor', n: 'Torino Granata', a: 'TOR', c: '#7f1d1d', c2: '#f8fafc' }, stadio: 'Stadio Olimpico Granata' };
const COMP = '#e2b04a';
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(nome, props, NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript((no) => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of no) window[k] = 1; }, NO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  const ok = await page.evaluate(p => typeof window.__CPM_APRI1020 === 'function' ? window.__CPM_APRI1020(p) : 'assente', props);
  await page.waitForFunction(() => window.__CPM_G1020 && (window.__CPM_G1020.pronta || window.__CPM_G1020.errore), null, { timeout: 90000 }).catch(() => {});
  await sleep(1500);
  const r = await page.evaluate(() => { const G = window.__CPM_G1020 || {}, el = document.querySelector('[data-cpm="pullman1020"]');
    return { pronta: !!G.pronta, errore: G.errore || null, neutro: G.neutro1361, veste: G.veste1361, scritta: el ? /Campo neutro/i.test(el.textContent) ? 'Campo neutro' : /In trasferta/i.test(el.textContent) ? 'In trasferta' : '?' : null }; });
  await page.screenshot({ path: `${OUT}/${nome}.png` });
  await ctx.close(); return { nome, aperta: ok === true, ...r, errs: errs.slice(0, 2) };
}
const tr = await braccio('trasferta', BASE, []);
const fi = await braccio('finale', { ...BASE, neutro: true, comp: { col: COMP } }, []);
const ro = await braccio('rosso-finale', { ...BASE, neutro: true, comp: { col: COMP } }, ['__CPM_NO_G1361']);
await browser.close(); srv.close();
for (const x of [tr, fi, ro]) console.log('  ' + JSON.stringify(x));
const low = s => String(s || '').toLowerCase();
const checks = [
  ['trasferta: stadio di chi ospita, «In trasferta»', tr.aperta && tr.pronta && !tr.errore && low(tr.veste) === low(BASE.opp.c) && tr.scritta === 'In trasferta' && !tr.errs.length],
  ['finale: stadio della competizione, «Campo neutro»', fi.aperta && fi.pronta && !fi.errore && fi.neutro === true && low(fi.veste) === low(COMP) && fi.scritta === 'Campo neutro' && !fi.errs.length],
  ['rosso: torna il vestito dell\'avversario (vecchio difetto riconosciuto)', ro.aperta && ro.pronta && ro.neutro === false && low(ro.veste) === low(BASE.opp.c) && ro.scritta === 'In trasferta'],
];
for (const [t, ok] of checks) console.log(`  ${ok ? '✓' : '✗'} ${t}`);
const verde = checks.every(c => c[1]);
console.log(verde ? '\n✅ VERDE: in finale il pullman arriva allo stadio della competizione; il rosso torna allo stadio dell\'avversario' : '\n❌ ROSSO: pullman in campo neutro non separato');
process.exit(verde ? 0 : 1);
