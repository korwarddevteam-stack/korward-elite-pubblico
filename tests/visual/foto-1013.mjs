#!/usr/bin/env node
/* SONDA foto-1013 — `node foto-1013.mjs <cartella> <etichetta>`. Fotografa «Vai al prossimo momento» a 412x915 in tre momenti:
   1 la conferma (il tasto che fa partire), 2 la corsa a meta' (dopo qualche settimana simulata), 3 il riepilogo alla fermata.
   Professionista sintetico, corpi spenti. Serve per le foto prima/dopo del giro 1013 (PO-1202). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const DIR = process.argv[2] || 'out/foto-1013', ET = process.argv[3] || 'foto';
fs.mkdirSync(DIR, { recursive: true });
const save = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 3, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = false; window.__CPM_AUTOGRAFI883 = 1; }, save);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(600);
const card = async (nome) => { const el = await page.$('[data-cpm="salta163"]'); if (!el) { console.log('card assente per', nome); return; }
  await el.evaluate(e => e.closest('div[style]')?.scrollIntoView({ block: 'center' })); await sleep(250);
  const box = await el.evaluate(e => { let c = e; while (c && c.parentElement && c.parentElement.getBoundingClientRect().height < 700) c = c.parentElement; const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; });
  await page.screenshot({ path: `${DIR}/${ET}-${nome}.png`, clip: { x: 0, y: Math.max(0, box.y - 8), width: 412, height: Math.min(915 - Math.max(0, box.y - 8), box.height + 16) } }); };
await page.evaluate(() => document.querySelector('[data-cpm="salta163-tasto"]').click()); await sleep(500);
await card('1-conferma');
await page.evaluate(() => document.querySelector('[data-cpm="salta163-vai"]').click());
/* meta' corsa: aspetta 3 partite simulate */
for (let i = 0; i < 120; i++) { const n = await page.evaluate(() => (window.__CPM_SALTA153_SIM || []).length); const c = await page.evaluate(() => document.querySelector('[data-cpm="salta163"]')?.getAttribute('data-salta163')); const ad = await page.evaluate(() => document.querySelector('[data-cpm="salta1013-adesso"]')?.innerText || ''); if (c !== "corsa") break; if (n >= 1 && /Passo|Allenamenti|In campo|mister/.test(ad)) break; await sleep(100); }
await sleep(250);
await card('2-corsa');
for (let i = 0; i < 400; i++) { const c = await page.evaluate(() => document.querySelector('[data-cpm="salta163"]')?.getAttribute('data-salta163')); if (c !== 'corsa') break; await sleep(150); }
await sleep(600); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(500);
await card('3-riepilogo');
console.log(JSON.stringify({ fermate: await page.evaluate(() => window.__CPM_SALTA153 || []), errori: err.slice(0, 3) }));
await b.close(); srv.close();
