#!/usr/bin/env node
/* [giro 3891 · PO-4118] SONDA «quanti tocchi vanno a vuoto». Gioca una carriera col ritmo di una persona svelta: aspetta che il tasto si veda
   fermo, poi tocca dopo PAUSA ms. Per ogni tocco dice se il clic e' arrivato alla pagina, e se no chi l'ha fermato.
   Uso: node tocchi-vuoto-3891.mjs [dito|mouse] [pausa ms] [passi] [fixture] · ROSSO=__CPM_NO_X[,..] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const [modo = 'dito', pausa = '450', passi = '60', fix = 'save-c177-s5w20.json'] = process.argv.slice(2);
const raw = fix === 'nuova' ? {} : JSON.parse(fs.readFileSync(new URL('./fixtures/' + fix, import.meta.url), 'utf8'));
const SAVE = raw['cpm-v3'] ? (typeof raw['cpm-v3'] === 'string' ? JSON.parse(raw['cpm-v3']) : raw['cpm-v3']) : raw;
const CPU = +(process.env.CPU || 1), NUOVA = fix === 'nuova';
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const dito = modo === 'dito';
const page = await b.newPage(dito ? { viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' } : { viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' });
await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
await page.addInitScript(([d, R]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_POP224 = 1; for (const r of R) window[r] = 1;
  if (!sessionStorage.getItem('g')) { localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1'); if (d.player) localStorage.setItem('cpm-v3', JSON.stringify(d)); sessionStorage.setItem('g', '1'); }
  window.__arr = []; window.__giu = []; window.__CPM_D3891 = []; const S = 'button,[role=button],.cpm-press,[data-tocco213]';
  window.addEventListener('pointerdown', e => { const q = e.target.closest && e.target.closest(S); window.__giu.push({ t: e.timeStamp, el: q, tx: q ? (q.innerText || '').replace(/\s+/g, ' ').slice(0, 40) : 'NESSUN TASTO: ' + e.target.tagName + ' ' + (e.target.getAttribute('data-cpm') || e.target.className || '') }); }, true);
  const D = () => document.documentElement ? document.documentElement.addEventListener('click', f, true) : setTimeout(D, 0), f = e => window.__arr.push({ vero: e.isTrusted, tx: (e.target.closest && e.target.closest(S) || { innerText: '-' }).innerText }); D();/* sul documentElement in cattura: dopo le guardie del gioco (document), prima di chi ferma la risalita */
}, [SAVE, (process.env.ROSSO || '').split(',').filter(Boolean)]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua|nuova carriera|inizia/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(900);
if (CPU > 1) await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
const scegli = () => page.evaluate(NUOVA => {
  const nome = document.querySelector('#cpm-nome401'); if (nome && !nome.value) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(nome, 'Marco Ferrara'); nome.dispatchEvent(new Event('input', { bubbles: true })); } const vis = x => { const r = x.getBoundingClientRect(); return r.height > 0 && r.width > 0 && !x.disabled && x.getAttribute('aria-disabled') !== 'true'; };
  const n = x => (x.innerText || '').replace(/\s+/g, ' ').trim();
  const sopra = x => { let r = x.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 40) { x.scrollIntoView({ block: 'center' }); r = x.getBoundingClientRect(); } const X = r.left + r.width / 2, Y = r.top + r.height / 2, e = document.elementFromPoint(X, Y); return e && (e === x || x.contains(e)) ? { x: X, y: Y, t: n(x).slice(0, 40) } : null; };
  const d = [...document.querySelectorAll('[role=dialog],.cpm-velo150,[data-cpm=pop224]')].filter(q => q.getBoundingClientRect().height > 0).pop();
  window.__us = window.__us || {}; const pr = c => c.map(x => [x, (window.__us[n(x)] | 0) + (/^(annulla|chiudi|✕|×|indietro|←|sostieni|elimina|esci)/i.test(n(x)) || !n(x) ? 5 : 0)]).sort((a, c2) => a[1] - c2[1]);
  let c = [...(d || document).querySelectorAll('button')].filter(x => vis(x) && n(x) && (NUOVA || !/nuova carriera/i.test(n(x))) && !/rivedi la guida|statistiche|pausa|^[\d.,]+×$|salienti|torna al campo|elimina|esci|opzioni|ritirat|ricomincia|sostieni|problemi|suono|ritmo|^salta/i.test(n(x)));
  if (!d) { const R = /vivi la settimana|avanza settimana|^simula|prossimo momento|continua|^avanti|chiudi|gioca/i; c = [...c.filter(x => R.test(n(x))), ...c]; }
  for (const [x] of d ? pr(c) : [...pr(c.slice(0, 40))]) { const p = sopra(x); if (p) { window.__us[n(x)] = (window.__us[n(x)] | 0) + 1; return p; } } return null; }, NUOVA);
const conti = () => page.evaluate(() => ({ a: window.__arr.length, s: window.__CPM_SCAMBIO1935 | 0, f: window.__CPM_FANT1938 | 0, d: window.__CPM_DOPPIO213 | 0 }));
let n = 0; const persi = []; let vuoti = 0, prima = '';
for (let k = 0; k < +passi; k++) {
  const p = await scegli(); if (!p) { if (++vuoti > 12) break; k--; await sleep(700); continue; } vuoti = 0; n++;
  const c0 = await conti();
  if (dito) await page.touchscreen.tap(p.x, p.y); else { await page.mouse.move(p.x, p.y); await sleep(60); await page.mouse.down(); await sleep(90); await page.mouse.up(); }
  await sleep(+pausa); const c1 = await conti();
  const g = await page.evaluate(() => { const L = window.__giu, u = L[L.length - 1], v = L[L.length - 2]; return u ? { tx: u.tx, dt: v ? Math.round(u.t - v.t) : null, vivo: !!(u.el && u.el.isConnected) } : null; });
  if (process.env.V) console.log(k, JSON.stringify(p.t), g && g.dt);
  if (c1.a === c0.a) { const chi = c1.s > c0.s ? 'guardia 1935 (tasto nuovo entro 1 s)' : c1.f > c0.f ? 'guardia 1938' : c1.d > c0.d ? 'guardia doppio 213' : 'clic mai nato'; persi.push({ chi, prima, t: p.t, ...g }); }
  prima = p.t;
}
console.log(`${modo} pausa ${pausa}: ${n} tocchi, ${persi.length} a vuoto (${Math.round(100 * persi.length / Math.max(1, n))}%) · errori ${err.length} ${err[0] || ''}`);
for (const x of persi) console.log(`  ${x.chi} · «${x.prima}» → «${x.t}» · ${x.dt} ms dal tocco prima · sotto: ${x.tx} · tasto ${x.vivo ? 'ancora lì' : 'sparito'}`);
console.log('  tasto nuovo visto da ms:', JSON.stringify(await page.evaluate(() => window.__CPM_D3891)));
await b.close(); srv.close();
