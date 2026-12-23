/* [giro 1514e] SONDA DELLA CARRIERA DEL FIGLIO: dal ritiro del padre (fixture S12, come figlio-850) a «Inizia la carriera di tuo figlio»,
   creazione vera («Luca»), offerte dopo i provini (esiti dati, come figlio-850: la ripresa dei provini vale solo fuori dal banco), scelta
   della prima offerta. Scrive TUTTO il localStorage della carriera nuova in OUT (default /tmp/figlio1514.json), da far giocare a
   misura-racconti-1480 con SAVE_FILE. Sonda di collaudo, non guardiano. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const PADRE = process.env.PADRE || 'Marco Ferrante', OUT = process.env.OUT || '/tmp/figlio1514.json', VP = { width: 412, height: 915 };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const URL0 = `http://localhost:${port}/CARRIER-MANAGER-AV.html`;
const errors = [];
const ctx = await b.newContext({ viewport: VP, reducedMotion: 'reduce' }); const page = await ctx.newPage(); await installCdnRoutes(page);
page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
await page.addInitScript(([s]) => { window.__CPM_GLB = false;
  if (!sessionStorage.getItem('f1514')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-active', '0'); localStorage.setItem('cpm-intro-seen', '1'); sessionStorage.setItem('f1514', '1'); } }, [save]);
await page.goto(URL0 + '?cpmtest=1', { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) { }
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }).catch(() => { }); await sleep(1500);
await page.evaluate(([n]) => { try { window.__CPM_CAREER.patch({ name: n }); setTimeout(() => window.__CPM_CAREER.apriFine302('carriera'), 1200); } catch (e) { } }, [PADRE]);
await page.waitForFunction(() => !!document.querySelector('[data-cpm="figlio850"]') || /Continua|Rivivi/.test(document.body.innerText), null, { timeout: 30000 }).catch(() => { });
for (let k = 0; k < 4 && !(await page.$('[data-cpm="figlio850"]')); k++) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^(Continua|Rivivi la carriera)/.test((b.textContent || '').trim())); if (x) x.click(); }); await sleep(1000); }
const padre = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { name: p.name, club: p.club && p.club.n, totalGoals: p.totalGoals, trophies: (p.trophies || []).length, history: (p.history || []).map(h => h.club + ' ' + h.season).join(', ') }; });
console.log('PADRE', JSON.stringify(padre));
await page.click('[data-cpm="figlio850"]'); await sleep(1500);
await page.waitForSelector('input[name="cpm-hero-name"]', { timeout: 30000 });
const crea = await page.evaluate(() => document.querySelector('.cpm-create, #root').innerText.slice(0, 900));
console.log('CREAZIONE', crea.replace(/\n+/g, ' | '));
await page.fill('input[name="cpm-hero-name"]', 'Luca'); await sleep(300);
await page.click('[data-cpm="crea-avanti-v2"]'); await sleep(2500);
const ls1 = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
const busta = JSON.parse(ls1['cpm-trial-prog'] || 'null'); await ctx.close();
if (!busta || !busta.p) { console.log('nessuna busta dei provini', errors); process.exit(1); }
const ctx2 = await b.newContext({ viewport: VP, reducedMotion: 'reduce' }); const p2 = await ctx2.newPage(); await installCdnRoutes(p2);
p2.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
const res = [{ goals: 1, assists: 1, rating: 7.2 }, { goals: 0, assists: 1, rating: 7.0 }, { goals: 2, assists: 0, rating: 7.8 }];
await p2.addInitScript(([ls, pl, res]) => { window.__CPM_GLB = false;
  if (!sessionStorage.getItem('o1514')) { localStorage.clear(); for (const [k, v] of Object.entries(ls)) if (/^cpm-(leggende|intro-seen)/.test(k)) localStorage.setItem(k, v); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-trial-prog', JSON.stringify({ ph: 'offers', p: pl, res, slot: 0 })); sessionStorage.setItem('o1514', '1'); } }, [ls1, busta.p, res]);
await p2.goto(URL0, { waitUntil: 'load', timeout: 90000 });
await p2.waitForFunction(() => !!document.querySelector('.cpm-offers'), null, { timeout: 60000 }); await sleep(800);
const offerte = await p2.evaluate(() => document.querySelector('.cpm-offers').innerText.slice(0, 700));
console.log('OFFERTE', offerte.replace(/\n+/g, ' | '));
await p2.locator('.cpm-offers > *').first().getByText('Scegli', { exact: false }).click({ timeout: 8000 });
await p2.waitForFunction(() => { try { return !!JSON.parse(localStorage.getItem('cpm-v3')).player.club; } catch (e) { return false; } }, null, { timeout: 60000 }); await sleep(3000);
const ls2 = await p2.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
const fp = JSON.parse(ls2['cpm-v3']).player;
console.log('FIGLIO', JSON.stringify({ name: fp.name, age: fp.age, club: fp.club && fp.club.n, proStatus: fp.proStatus, season: fp.season, totalGoals: fp.totalGoals, trophies: (fp.trophies || []).length, history: (fp.history || []).length, famiglia: fp.famiglia, chiavi: Object.keys(fp).length }));
console.log('HOME', (await p2.evaluate(() => document.body.innerText.slice(0, 900))).replace(/\n+/g, ' | '));
fs.writeFileSync(OUT, JSON.stringify(ls2)); console.log('errori', errors); await ctx2.close(); await b.close(); srv.close();
