#!/usr/bin/env node
/* [stress da player, Antonio 21/12 «Evita scroll»] CENSIMENTO DELLE SCHERMATE A 412x816 (l'area utile del suo telefono, stimata dalla foto).
   Per ogni schermata di carriera: quanto scorre (altezza contenuto / altezza vista), testi TAGLIATI (ellissi o ritaglio con testo piu' largo del
   riquadro), pulsanti COPERTI da un altro elemento (elementFromPoint) o sotto la barra in basso a fine scroll, bersagli sotto 44 px.
   Sonda di censimento (non guardiano): stampa una tabella e un JSON; CPM_OUT=cartella per gli scatti.
   Uso: node schermate-816.mjs */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const H = +(process.env.CPM_ALTEZZA || 816), OUT = process.env.CPM_OUT || 'out/schermate-816'; fs.mkdirSync(OUT, { recursive: true });
const TAB = ['dashboard', 'standings', 'calendar', 'coppe', 'club', 'profile', 'nazionale', 'agente', 'ufficio', 'training'];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const page = await b.newPage({ viewport: { width: 412, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
await installCdnRoutes(page);
await page.addInitScript(INIT, { seme: 4242, tema: 'dark', rossi: [], save: SAVE, fisAperte: false });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 });
await sleep(1200); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
const MIS = () => {
  const vh = innerHeight, vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 4 && r.height > 4 && s.visibility !== 'hidden' && s.display !== 'none'; };
  /* contenitore che scorre: il piu' alto fra documento e div con overflowY auto/scroll */
  let sc = document.scrollingElement, best = sc.scrollHeight;
  document.querySelectorAll('div,main,section').forEach(e => { const s = getComputedStyle(e); if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > vh * 0.5 && e.scrollHeight > best) { sc = e; best = e.scrollHeight; } });
  const view = sc === document.scrollingElement ? vh : sc.clientHeight;
  const fissi = [...document.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed' && vis(e)).map(e => { const r = e.getBoundingClientRect(); return { e, top: r.top, bot: r.bottom, h: r.height, w: r.width }; });
  const barra = fissi.filter(f => f.bot >= vh - 2 && f.h < 120 && f.w > 300).sort((a, c) => c.h - a.h)[0] || null;
  const tagl = []; document.querySelectorAll('body *').forEach(e => { if (!vis(e) || e.children.length) return; const t = (e.textContent || '').trim(); if (t.length < 3) return; const s = getComputedStyle(e);
    const larg = e.scrollWidth > e.clientWidth + 2 && (s.textOverflow === 'ellipsis' || s.overflow === 'hidden' || s.overflowX === 'hidden'); const alto = e.scrollHeight > e.clientHeight + 3 && (s.overflow === 'hidden' || s.overflowY === 'hidden') && s.webkitLineClamp !== 'none';
    if (larg || alto) tagl.push({ t: t.slice(0, 50), sw: e.scrollWidth, cw: e.clientWidth }); });
  const bt = [...document.querySelectorAll('button,[role=button]')].filter(vis); const cop = [], pic = [];
  bt.forEach(x => { const r = x.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(vh - 1, Math.max(0, r.top + r.height / 2)); const el = document.elementFromPoint(cx, cy);
    if (el && el !== x && !x.contains(el) && !el.contains(x)) cop.push({ t: (x.textContent || '').trim().slice(0, 30), da: (el.tagName + ':' + (el.textContent || '').trim().slice(0, 20)) });
    if (r.height < 40 && r.width < 200 && (x.textContent || '').trim().length) pic.push({ t: (x.textContent || '').trim().slice(0, 24), h: Math.round(r.height) }); });
  return { contenuto: Math.round(best), vista: Math.round(view), schermate: +(best / Math.max(1, view)).toFixed(2), barra: barra && { h: Math.round(barra.h) }, tagliati: tagl.slice(0, 8), nTagliati: tagl.length, coperti: cop.slice(0, 6), piccoli: pic.slice(0, 5), nPiccoli: pic.length };
};
const FINE = () => { /* a fine scroll: l'ultimo elemento interattivo/testo non deve stare sotto la barra in basso */
  let sc = document.scrollingElement, best = sc.scrollHeight; document.querySelectorAll('div,main,section').forEach(e => { const s = getComputedStyle(e); if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > innerHeight * 0.5 && e.scrollHeight > best) { sc = e; best = e.scrollHeight; } });
  sc.scrollTop = 1e6; const vh = innerHeight;
  const barra = [...document.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed').map(e => e.getBoundingClientRect()).filter(r => r.bottom >= vh - 2 && r.height < 120 && r.width > 300).sort((a, c) => c.height - a.height)[0];
  const cima = barra ? barra.top : vh; const ult = [...sc.querySelectorAll('button,a,[data-cpm],p,span,div')].filter(e => !e.children.length && (e.textContent || '').trim().length > 2 && !(() => { for (let p = e; p; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true; return false; })()).map(e => ({ r: e.getBoundingClientRect(), t: (e.textContent || '').trim().slice(0, 30) })).filter(x => x.r.height > 0).sort((a, c) => c.r.bottom - a.r.bottom)[0];
  return { cimaBarra: Math.round(cima), ultimoBottom: ult ? Math.round(ult.r.bottom) : null, ultimo: ult && ult.t, coperto: ult ? ult.r.bottom > cima + 1 : false };
};
const R = {};
for (const t of TAB) {
  const r = await page.evaluate(x => window.__CPM_CAREER.goTab(x), t); if (r !== true) { R[t] = { saltata: String(r) }; continue; }
  await sleep(700); await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); await sleep(200);
  R[t] = await page.evaluate(MIS); await page.screenshot({ path: `${OUT}/${t}.png` }); R[t].fine = await page.evaluate(FINE); await sleep(150); await page.screenshot({ path: `${OUT}/${t}-fine.png` });
  console.log(t.padEnd(10), R[t].fine.coperto ? '⛔FINE-COPERTA' : 'fine ok', JSON.stringify(R[t].fine), `schermate ${R[t].schermate} (${R[t].contenuto}/${R[t].vista}) · tagliati ${R[t].nTagliati} · coperti ${R[t].coperti.length} · piccoli<40px ${R[t].nPiccoli}`);
  R[t].tagliati.forEach(x => console.log('     ✂', JSON.stringify(x))); R[t].coperti.forEach(x => console.log('     ⛔', JSON.stringify(x)));
}
fs.writeFileSync(`${OUT}/r.json`, JSON.stringify(R, null, 1)); console.log('pageerror', errs.length); await b.close(); srv.close();
