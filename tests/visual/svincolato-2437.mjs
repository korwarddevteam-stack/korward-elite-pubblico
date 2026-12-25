/* [giro 2437] cosa vede e cosa gli arriva a un giocatore SVINCOLATO che non fa niente: schermata, Home, offerte, per 12 settimane. Sonda. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const sv0 = JSON.parse(fs.readFileSync(process.env.SAVE || '/tmp/naz-cp-2-28-18.json', 'utf8'));
const p0 = sv0.player; p0.season = 3; p0.week = 40; p0.contract = { duration: 0, wage: 9000, expiresAtSeason: 3 }; p0.ovr = +(process.env.OVR || 72);
p0.euroMondiale = null; p0.cup = p0.cup; p0.nationalCaps = 0;
const sv = JSON.stringify({ ...sv0, player: p0 });
const srv = await startServer(), br = await launchBrowser();
const page = await br.newPage({ viewport: { width: 390, height: 800 } }); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
await page.addInitScript(s => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', s); }, sv);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, { timeout: 60000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1500);
const vis = () => page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 34)).filter(Boolean).slice(0, 12));
const st = () => page.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { s: s.season, w: s.week, club: s.club && s.club.n, ovr: s.ovr, scr: window.__CPM_CAREER.screen(), scad: s.contractExpired, saga: s.transferSaga && s.transferSaga.club, pausa: s.pausa913 && 1 }; });
let n = 0;
for (let i = 0; i < 200 && n < 16; i++) {
  const a = await st();
  const k = a.s + '.' + a.w + '.' + a.scr; if (globalThis.__k !== k) { globalThis.__k = k; n++; console.log(JSON.stringify(a), JSON.stringify(await vis())); if (n === 1 || n === 6) await page.screenshot({ path: `/tmp/svinc-${n}.png` }); }
  if (a.scr === 'seasonEnd') { await sleep(6000); }
  const clk = await page.evaluate(() => { const v = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = v.find(b => /^(salta il gal|vai al bilancio|inizia stagione|ho capito|🏁 chiudi la stagione|chiudi la stagione|firmo|vai alla cena)/i.test(b.innerText.trim())) || v.find(b => /^×$/.test(b.innerText.trim())); if (x) { x.click(); return x.innerText.trim().slice(0, 30); } return null; }).catch(() => null);
  if (clk) { await sleep(900); continue; }
  if (a.scr === 'seasonEnd') { await sleep(3000); continue; }
  await page.evaluate(() => window.__CPM_CAREER.step && window.__CPM_CAREER.step()).catch(() => {}); await sleep(500);
}
console.log('errori', errs); await br.close(); srv.close();
