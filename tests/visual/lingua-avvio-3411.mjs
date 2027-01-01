/* [giro 3411 · PO-3638] GUARDIANO lingua-avvio-3411: CHI VEDE L'INGLESE ALL'AVVIO. Il telefono e' finto (lingua del browser, nessun segno di prova automatica):
   A telefono italiano, primo avvio: italiano, assets/lingua non si scarica · B telefono italiano, carriera iniziata: italiano · C telefono inglese, carriera gia'
   iniziata in italiano: resta italiano · D telefono inglese, primo avvio: inglese, e inglese anche al secondo avvio con una carriera nuova salvata ·
   E telefono inglese che ha scelto Italiano: italiano · F telefono italiano che ha scelto English: inglese. In piu': la scelta c'e' in tutti i casi, zero errori di pagina.
   Prova del rosso: CPM_ROSSO=1 serve la pagina con la lingua spenta (APERTA=false) e D deve cadere. Uscita: 0 verde, 1 rosso. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const save = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/visual/fixtures/home-2254.json'), 'utf8'));
const srv = await startServer(), port = srv.address().port, br = await launchBrowser(), guai = [];
async function prova(nome, locale, dati, atteso, due) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale }), page = await ctx.newPage(), err = [], chieste = [];
  await installCdnRoutes(page);
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  page.on('request', r => { if (/assets\/lingua/.test(r.url())) chieste.push(1); });
  if (ROSSO) await page.route('**/CARRIER-MANAGER-AV.html', async r => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace('APERTA=true', 'APERTA=false') }); });
  await page.addInitScript(s => { Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false, configurable: true });
    if (!sessionStorage.getItem('l3411')) { sessionStorage.setItem('l3411', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } }, dati);
  const apri = async () => {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => document.querySelectorAll('#root button').length > 1, null, { timeout: 60000 });
    return page.evaluate(() => {
      return { lang: window.__CPM_LANG, motore: !!window.__LINGUA, scelta: window.__CPM_LINGUA_APERTA,
        /* [giro 3412] le scritte 3D (palco, tabelloni) stanno su tele OffscreenCanvas: in inglese anche quelle */
        tela: (() => { const x = document.createElement('canvas').getContext('2d'); return x.measureText('COPPA NAZIONALE').width === x.measureText('NATIONAL CUP').width; })() }; });
  };
  const giri = [await apri()];
  if (due) { await page.evaluate(s => { for (const [k, v] of Object.entries(s)) if (/^cpm-v3/.test(k)) localStorage.setItem(k, v); }, save); giri.push(await apri()); }
  const ok = giri.every(g => g.lang === atteso && g.motore === (atteso === 'en') && g.tela === (atteso === 'en') && g.scelta) && (atteso === 'en' || !chieste.length) && !err.length;
  console.log(`${ok ? 'ok ' : 'NO '} ${nome}: atteso ${atteso}, avuto ${giri.map(g => g.lang + (g.motore ? '+dizionario' : '') + (g.tela ? '+tele 3D' : '')).join(' poi ')}${err.length ? ' · errori ' + err.join(' | ') : ''}`);
  if (!ok) guai.push(nome);
  await ctx.close();
}
const casi = [['A telefono italiano, primo avvio', 'it-IT', {}, 'it'], ['B telefono italiano, carriera iniziata', 'it-IT', save, 'it'], ['C telefono inglese, carriera iniziata', 'en-GB', save, 'it'],
  ['D telefono inglese, primo avvio e secondo', 'en-GB', {}, 'en', true], ['E telefono inglese, scelto Italiano', 'en-US', { 'cpm-lingua': 'it' }, 'it'], ['F telefono italiano, scelto English', 'it-IT', { ...save, 'cpm-lingua': 'en' }, 'en']];
for (let i = 0; i < casi.length; i += 2) await Promise.all(casi.slice(i, i + 2).map(c => prova(...c)));
await br.close(); srv.close();
const bene = ROSSO ? guai.some(g => g[0] === 'D') : !guai.length;
console.log(`\n[lingua-avvio-3411] braccio ${ROSSO ? 'ROSSO (lingua spenta)' : 'VERDE'} · ${bene ? 'come atteso' : 'ROSSO: ' + (guai.join(' · ') || 'D non e\' caduto')}`);
process.exit(bene ? 0 : 1);
