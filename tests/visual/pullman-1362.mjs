/* GUARDIANO pullman-1362 (giro 1362 · PO-1589): il pullman arriva all'ora della partita. Banco __CPM_APRI1020 con tod day/dusk/night:
   G.ora1362 dichiarato, cielo misurato sui pixel (luminosita' media della fascia alta dello schermo) e testo «oggi»/«stasera».
   Rosso __CPM_NO_G1362 con tod day: deve tornare la notte (il vecchio difetto). Foto in out/pullman-1362/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const OUT = 'out/pullman-1362'; fs.mkdirSync(OUT, { recursive: true });
const BASE = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp: { id: 'tor', n: 'Torino Granata', a: 'TOR', c: '#7f1d1d', c2: '#f8fafc' }, stadio: 'Stadio Olimpico Granata' };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(nome, tod, NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript((no) => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of no) window[k] = 1; }, NO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await page.evaluate(p => window.__CPM_APRI1020 && window.__CPM_APRI1020(p), { ...BASE, tod });
  await page.waitForFunction(() => window.__CPM_G1020 && (window.__CPM_G1020.pronta || window.__CPM_G1020.errore), null, { timeout: 90000 }).catch(() => {});
  await sleep(1500);
  const f = `${OUT}/${nome}.png`; await page.screenshot({ path: f });
  /* cielo misurato sulla foto: fascia fra 70 e 140 px dall'alto, sotto la scritta e sopra la facciata */
  const png = PNG.sync.read(fs.readFileSync(f)); let sl = 0, n = 0; for (let y = 70; y < 140; y++) for (let x = 200; x < 412; x++) { const i = (y * png.width + x) * 4; sl += 0.299 * png.data[i] + 0.587 * png.data[i + 1] + 0.114 * png.data[i + 2]; n++; }
  const lum = Math.round(sl / n);
  const r = await page.evaluate(() => { const G = window.__CPM_G1020 || {}, el = document.querySelector('[data-cpm="pullman1020"]');
    const t = el ? el.textContent : ''; return { pronta: !!G.pronta, ora: G.ora1362, testo: /oggi contro/.test(t) ? 'oggi' : /stasera contro/.test(t) ? 'stasera' : '?' }; });
  await ctx.close(); return { nome, ...r, lum, errs: errs.slice(0, 2) };
}
const R = {};
for (const [n, tod, NO] of [['giorno', 'day', []], ['tramonto', 'dusk', []], ['notte', 'night', []], ['rosso-giorno', 'day', ['__CPM_NO_G1362']]]) { R[n] = await braccio(n, tod, NO); console.log('  ' + JSON.stringify(R[n])); }
await browser.close(); srv.close();
const L = n => typeof R[n].lum === 'number' ? R[n].lum : -1;
const checks = [
  ['giorno: cielo chiaro e «oggi»', R.giorno.pronta && R.giorno.ora === 'day' && L('giorno') > 120 && R.giorno.testo === 'oggi' && !R.giorno.errs.length],
  ['tramonto: piu\' chiaro della notte, «stasera»', R.tramonto.pronta && R.tramonto.ora === 'dusk' && L('tramonto') > L('notte') + 10 && R.tramonto.testo === 'stasera'],
  ['notte: cielo scuro e «stasera» (come prima)', R.notte.pronta && R.notte.ora === 'night' && L('notte') < 60 && R.notte.testo === 'stasera'],
  ['rosso: con la partita di giorno torna la notte (vecchio difetto riconosciuto)', R['rosso-giorno'].pronta && R['rosso-giorno'].ora === 'night' && L('rosso-giorno') < 60],
];
for (const [t, ok] of checks) console.log(`  ${ok ? '✓' : '✗'} ${t}`);
const verde = checks.every(c => c[1]);
console.log(verde ? '\n✅ VERDE: il pullman arriva all\'ora della partita; il rosso torna sempre di notte' : '\n❌ ROSSO: ora del pullman non coerente');
process.exit(verde ? 0 : 1);
