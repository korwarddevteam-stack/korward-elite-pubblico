// [giro 1530 · PO-1757] Fermata di «Vai al prossimo momento» su una partita che giochi tu (chiave o convocazione): a 412x915 il
// riepilogo della corsa spinge la card «Prossima» col tasto GIOCA sotto la piega, e il riquadro dice solo «la trovi qui sotto»
// (trovato giocando una carriera nuova: il tasto principale non si vedeva senza scorrere). Ora sotto il perche' c'e' «⚽ Vai alla
// partita», che porta la card in vista. Salvataggio vero (Primavera, sett. 9), corsa avviata dal tasto vero fino alla fermata.
// Verde: il tasto c'e', e dopo il tocco il tasto GIOCA della card e' tutto dentro lo schermo. Rosso CPM_ROSSO=1 (__CPM_NO_G1530).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1530-prima-della-corsa.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await installCdnRoutes(page);
page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1530 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-hl-tips', '9'); localStorage.setItem('cpm-match-speed', '2'); } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(1500);
const avvio = await page.evaluate(async () => { const z = ms => new Promise(r => setTimeout(r, ms)); const t = document.querySelector('[data-cpm="salta163-tasto"]'); if (!t || t.disabled) return 'tasto ' + (t ? 'spento: ' + t.innerText : 'assente');
  t.click(); for (let i = 0; i < 30; i++) { await z(100); const v = document.querySelector('[data-cpm="salta163-vai"]'); if (v) { v.click(); return 'ok'; } } return 'conferma assente'; });
let fine = null; const t0 = Date.now();
while (avvio === 'ok' && Date.now() - t0 < 240000) { fine = await page.evaluate(() => { const s = document.querySelector('[data-cpm="salta163"]'); return s && s.getAttribute('data-salta163') !== 'corsa' && document.querySelector('[data-cpm="riepilogo1243"]') ? (window.__CPM_SALTA153 || []).slice(-1)[0] || 'fermo' : null; }); if (fine) break; await sleep(1500); }
await page.evaluate(() => { const t = document.querySelector('.cpm-toast,[data-cpm*="toast"]'); }); await sleep(1500);
const r = await page.evaluate(async () => { const z = ms => new Promise(r => setTimeout(r, ms));
  const perche = ((document.querySelector('[data-cpm="riepilogo1243-perche"]') || {}).innerText || '').replace(/\s+/g, ' ').trim();
  const gioca = () => { const c = document.querySelector('[data-cpm="prossima-v2"]'); if (!c) return null; const g = [...c.querySelectorAll('button')].find(x => /gioca/i.test(x.innerText || '')); if (!g) return null; const q = g.getBoundingClientRect(); return { top: Math.round(q.top), bot: Math.round(q.bottom) }; };
  const prima = gioca(); const v = document.querySelector('[data-cpm="vai-partita1530"]'); if (v) { v.click(); await z(1500); } const dopo = gioca();
  return { perche, prima, dopo, tasto: !!v, h: innerHeight - 110 }; });
const visto = x => x && x.top >= 0 && x.bot <= r.h;
const ok = avvio === 'ok' && !!fine && /partita chiave|chiamata/i.test(r.perche) && r.tasto && visto(r.dopo);
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/vai-1530-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
console.log(`avvio ${avvio} · fermata «${r.perche.slice(0, 90)}» · GIOCA prima ${JSON.stringify(r.prima)} · tasto «Vai alla partita» ${r.tasto ? 'c\'e\'' : 'NO'} · GIOCA dopo ${JSON.stringify(r.dopo)} (schermo utile 0-${r.h})`);
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const v = ok && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] vai-1530: ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (v ? 1 : 0) : (v ? 0 : 1));
