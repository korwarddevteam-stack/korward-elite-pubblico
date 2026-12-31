/* [giro 3987 · PO-4214 · Antonio 31/12 «Bordo giallo che stona con il resto»] GUARDIANO — `npm run bordo-3987`.
   In ogni fisarmonica aperta il corpo ha il bordo della testata: stesso colore e stesso spessore sui lati (e sotto), niente filo
   colorato ne' striscia solo sul corpo. Schede di carriera a 360, 384 e 412 px, interfaccia «Il filo», con la Coppa delle Nazioni
   vinta (il riquadro della foto). Bracci: VERDE zero difetti; ROSSO (__CPM_NO_G3987) il riquadro della Coppa e' spezzato.
   «Non giudicato» (scheda o riquadro che non si apre) = rosso. CPM_FOTO=<cartella> salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const FOTO = process.env.CPM_FOTO || '';
const save = JSON.parse(JSON.stringify(SAVE));
Object.assign(save.player, {
  nationsCupQueue: { active: false, done: true, season: 12, trophyWon: true, qualified: true, pts: 9, opponents: [{}, {}, {}], matches: [{ won: true }, { won: true }, { won: false }] },
  worldMemory: [...(save.player.worldMemory || []), { type: 'nations_cup', season: 12, won: true, qualified: true }],
});
const SCHEDE = ['dashboard', 'standings', 'calendar', 'coppe', 'club', 'profile', 'nazionale', 'agente', 'ufficio'];
/* corpo attaccato alla testata: il primo figlio di [data-corpo299] contro il tasto/la testata che lo precede */
const MISURA = () => [...document.querySelectorAll('[data-corpo299]')].flatMap(c => {
  const t = c.previousElementSibling, k = c.firstElementChild; if (!t || !k || !k.getBoundingClientRect().height) return [];
  const a = getComputedStyle(t), b = getComputedStyle(k); if (!parseFloat(b.borderLeftWidth) && !parseFloat(b.borderRightWidth)) return [];
  const nome = (t.textContent || '').replace(/›/g, '').trim();
  const male = ['Left', 'Right', 'Bottom'].filter(l => b['border' + l + 'Color'] !== a['borderLeftColor'] || b['border' + l + 'Width'] !== a['borderLeftWidth']);
  return [{ nome, male, corpo: male.length ? b.borderLeftWidth + ' ' + b.borderLeftColor : '', testata: a.borderLeftColor }];
});
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
let fallito = false;
for (const rosso of [false, true]) {
  const difetti = new Set(), saltate = []; let viste = 0;
  for (const w of [360, 384, 412]) {
    const page = await browser.newPage({ viewport: { width: w, height: w === 360 ? 800 : w === 384 ? 853 : 915 }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true });
    await installCdnRoutes(page);
    await page.addInitScript(() => { window.__CPM_G2794 = 1; });
    await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: rosso ? ['__CPM_NO_G3987'] : [], save, fisAperte: true });
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    await sleep(1500);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 15000 }); } catch (_e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
    await sleep(900); await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {});
    for (const s of SCHEDE) {
      const r = await page.evaluate(x => window.__CPM_CAREER.goTab(x), s);
      if (r !== true) { saltate.push(`${s}@${w}`); continue; }
      await sleep(900);
      for (const m of await page.evaluate(MISURA)) { viste++; if (m.male.length) difetti.add(`${s} · ${m.nome} · ${m.male.join('/')} · corpo ${m.corpo} · testata ${m.testata}`); }
      if (s === 'nazionale') {
        const q = page.locator('[data-fis="s24-coppa-delle-nazioni-s"]').first();
        if (!await q.count()) { saltate.push(`coppa@${w}`); continue; }
        await q.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(500);
        if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await page.screenshot({ path: `${FOTO}/${rosso ? 'prima' : 'dopo'}-${w}.png` }); }
      }
    }
    await page.close();
  }
  const coppa = [...difetti].some(d => d.includes('Coppa delle Nazioni S.'));
  const ok = !saltate.length && viste > 0 && (rosso ? coppa : difetti.size === 0);
  console.log(`\n${rosso ? 'ROSSO' : 'VERDE'}: ${viste} fisarmoniche misurate, ${difetti.size} bordi diversi${saltate.length ? ', non giudicate: ' + saltate.join(' ') : ''}`);
  for (const d of difetti) console.log('  ' + d);
  console.log(`${rosso ? 'ROSSO (deve vedere il difetto)' : 'VERDE'} → ${ok ? 'ok' : 'FALLITO'}`);
  if (!ok) fallito = true;
}
await browser.close(); srv.close(); process.exit(fallito ? 1 : 0);
