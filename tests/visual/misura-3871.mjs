#!/usr/bin/env node
/* [giro 3871] copia della sonda del giro 2391 per il ponte fra le stagioni: si ferma alla settimana FINO della stagione dopo. [giro 2391 · PO-2618] SONDA (non guardiano): settimane normali e mercato di gennaio toccando i tasti veri della Home. Le partite si giocano
   con «Simula» (SIMULA=1, predefinito) o si aprono fino al calcio d'inizio (SIMULA=0). Scrive ogni tocco, la settimana e i tocchi per settimana.
   SAVE=fixture (salvataggio o copia di localStorage) · FINO=settimana d'arrivo · MAX=tocchi · OUT=foto · FLAG=interruttori · W,H,TESTO · PATCH=json su player. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, W = +(E.W || 384), H = +(E.H || 758), OUT = E.OUT || 'out/ponte-3871', SIM = E.SIMULA !== '0'; fs.mkdirSync(OUT, { recursive: true });
let st = JSON.parse(fs.readFileSync(E.SAVE || './fixtures/save-c177-s5w20.json', 'utf8')); if (st['cpm-v3']) st = typeof st['cpm-v3'] === 'string' ? JSON.parse(st['cpm-v3']) : st['cpm-v3'];
if (E.PATCH) Object.assign(st.player, JSON.parse(E.PATCH));
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
await installCdnRoutes(page); page.on('pageerror', e => console.log('ERRORE', e.message.slice(0, 200)));
await page.addInitScript(([s, f, t]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; f.forEach(x => { window[x] = 1; }); if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), (E.FLAG || '').split(',').filter(Boolean), E.TESTO || '']);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /CONTINUA/i.test(b.innerText)), null, { timeout: 90000 }); await sleep(600);
await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /CONTINUA/i.test(b.innerText)).click());
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2500);
const S0 = st.player.season; const per = {}; let ult = '', ug = 0, n = 0;
for (let i = 0; i < +(E.MAX || 60); i++) {
  const r = await page.evaluate(([sim, no]) => {
    const T = x => (x.innerText || '').replace(/\s+/g, ' ').trim(), vis = x => { const r = x.getBoundingClientRect(); if (r.width < 30 || r.height < 20 || x.disabled) return false; const cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (cy < 0 || cy > innerHeight) return false; const e = document.elementFromPoint(cx, cy); return e && (x === e || x.contains(e)); };
    const v = [...document.querySelectorAll('.cpm-velo150,[role="dialog"]')].filter(x => x.offsetParent !== null || getComputedStyle(x).position === 'fixed').pop(), Q = [...document.querySelectorAll('button')].filter(x => !x.disabled && x.offsetParent !== null && T(x) !== no);
    const main = Q.find(x => x.matches('[data-cpm="avanza23"]')) || Q.find(x => /^(⚡ vivi la settimana|⏭️ avanza settimana|. ?gioca vs|🏁)/i.test(T(x)));
    const S = sim ? Q.find(x => /^(⏩|🎲|⚡)? ?simula\b/i.test(T(x))) : null; const top = Q.filter(vis); let x = null;
    if (v && /impulso|settimana/i.test(v.innerText)) x = [...v.querySelectorAll('button')].filter(vis).find(y => !/✕|×/.test(T(y)));
    if (!x && main && vis(main)) x = (/gioca/i.test(T(main)) && S) ? S : main;
    if (!x && main && !v) { main.scrollIntoView({ block: 'center' }); x = (/gioca/i.test(T(main)) && S) ? S : main; }
    if (!x) x = top.find(y => /simula/i.test(T(y)) && sim) || top.find(y => /^(continua|avanti|chiudi|ho capito|ok|salta)/i.test(T(y))) || top.filter(y => !/sostieni|problemi/i.test(T(y)))[0];
    const p = window.__CPM_CAREER ? window.__CPM_CAREER.snapshot() : {}; window.__X = x || null;
    return { t: x ? T(x).slice(0, 60) : null, s: p.season, w: p.week, dove: v ? T(v).slice(0, 400) : 'HOME ' + T(document.body).slice(0, 60) };
  }, [SIM, ug >= 2 ? ult : '']);
  await page.screenshot({ path: `${OUT}/${String(i).padStart(2, '0')}.jpg`, quality: 60, type: 'jpeg' });
  const ph = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null);
  console.log(`${i} S${r.s} W${r.w} [${r.t}] ${ph || ''} · ${r.dove}`);
  if ((r.s > S0 && r.w >= +(E.FINO || 3)) || (!SIM && ph === "playing")) break;
  if (r.t) { ug = r.t === ult ? ug + 1 : 0; ult = r.t; per[r.w] = (per[r.w] || 0) + 1; n++; await page.evaluate(() => window.__X && window.__X.click()); }
  await sleep(+(E.ATTESA || 1900));
}
const fin = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club && p.club.n, em: p.euroMondiale && { t: p.euroMondiale.type, ph: p.euroMondiale.phase, s: p.euroMondiale.season, done: p.euroMondiale.done }, log: (p.log || []).slice(0, 25), diary: (p.diary || []).slice(-14).map(d => `S${d.season}W${d.week} ${d.headline} · ${String(d.body || '').slice(0, 140)}`) }; });
fs.writeFileSync(OUT + '/fine.json', JSON.stringify(fin, null, 1));
console.log('TOCCHI per settimana', JSON.stringify(per), 'totale', n);
await b.close(); srv.close();
