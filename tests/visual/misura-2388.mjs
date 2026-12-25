#!/usr/bin/env node
/* [giro 2388 · PO-2615] SONDA (non guardiano): fine stagione vera, schermata per schermata, dal tasto «Chiudi la stagione» fino alla prima
   «Gioca» della stagione dopo. A ogni passo tocca il tasto principale visibile e scrive tocco, testo e foto.
   SAVE=fixture · OUT=cartella foto · MAX=tocchi · MODO=salta|intero (galà) · FLAG=interruttori separati da virgola · W,H,TESTO. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, W = +(E.W || 384), H = +(E.H || 758), OUT = E.OUT || 'out/misura-2388'; fs.mkdirSync(OUT, { recursive: true });
const st = JSON.parse(fs.readFileSync(E.SAVE || './fixtures/save-1533-fine-st3.json', 'utf8'));
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
await installCdnRoutes(page); page.on('pageerror', e => console.log('ERRORE', e.message.slice(0, 200)));
await page.addInitScript(([s, f, t]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; f.forEach(x => { window[x] = 1; }); if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), (E.FLAG || '').split(',').filter(Boolean), E.TESTO || '']);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /CONTINUA/i.test(b.innerText)), null, { timeout: 90000 }); await sleep(600);
await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /CONTINUA/i.test(b.innerText)).click());
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2500);
const s0 = st.player.season; let n = 0, ultimo = '', uguali = 0;
for (let i = 0; i < +(E.MAX || 90); i++) {
  const r = await page.evaluate(([modo, saltaIl]) => {
    const vis = x => { const r = x.getBoundingClientRect(); if (r.width < 30 || r.height < 20 || x.disabled) return false; const cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (cy < 0 || cy > innerHeight) return false; const e = document.elementFromPoint(cx, cy); return e && (x === e || x.contains(e)); };
    const q = [...document.querySelectorAll('button')].filter(vis).filter(x => !x.closest('.cpm-nav-bar') || x.matches('[data-cpm="avanza23"]') || /gioca|vivi/i.test(x.innerText)); const T = x => (x.innerText || '').replace(/\s+/g, ' ').trim();
    const pr = [/chiudi la stagione/i, modo === 'salta' ? /salta il gal/i : /^$a/, /in breve|vai ai tuoi numeri|svela|vincitore è|apri la busta|prossimo premio|gli altri premi|vai al bilancio/i, /inizia (la )?stagione|inizia stagione/i, /veloce/i, /avvia la stagione/i, /riprendi|^continua|avanti|^chiudi|ho capito|ok/i];
    let x = null; for (const R of pr) { x = q.find(y => R.test(T(y)) && T(y) !== saltaIl); if (x) break; }
    if (!x) { const col = y => { const c = getComputedStyle(y); const m = (c.backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number); return (m[3] === undefined ? 1 : m[3]) * (Math.max(m[0], m[1], m[2])) * (y.offsetWidth * y.offsetHeight); }; x = q.filter(y => T(y) !== saltaIl && !/sostieni|problemi e idee|^🏠|^📅/i.test(T(y))).sort((a, c) => col(c) - col(a))[0]; }
    const p = window.__CPM_CAREER ? window.__CPM_CAREER.snapshot() : {}; const v = [...document.querySelectorAll('.cpm-velo150')].pop();
    const home = !v && q.some(y => y.matches('[data-cpm="avanza23"]') && /gioca/i.test(T(y)));
    const testo = ((v || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, 170), sc = [...document.querySelectorAll('.cpm-scroll')].map(e => (e.scrollHeight / e.clientHeight).toFixed(1)).join('/');
    if (x) { window.__X = x; } return { t: x ? T(x).slice(0, 60) : null, s: p.season, w: p.week, testo, home, sc, tasti: q.length };
  }, [E.MODO || 'intero', uguali >= 2 ? ultimo : '']);
  await page.screenshot({ path: `${OUT}/${String(i).padStart(2, '0')}.jpg`, quality: 60, type: 'jpeg' });
  console.log(`${i} S${r.s} W${r.w} [${r.t}] ${r.tasti}t alt ${r.sc} · ${r.testo}`);
  if (r.home && r.s > s0) { console.log(`FINE: ${n} tocchi fino a «Gioca» della stagione ${r.s}`); break; }
  if (r.t) { uguali = r.t === ultimo ? uguali + 1 : 0; ultimo = r.t; await page.evaluate(() => window.__X && window.__X.click()); n++; }
  await sleep(+(E.ATTESA || 1300));
}
await b.close(); srv.close();
