#!/usr/bin/env node
/* [giro 1934 · PO-2161] GUARDIANO «i tasti del patto col mister stanno su una riga».
   Giro schermate dopo i primi 10 minuti: a 360x640 col testo grande del gioco (+30%), e anche col testo normale, la finestra «Il patto col mister» aveva i due
   tasti affiancati e tutti e due andavano a capo a meta' («🤝 «Ci / sto»», «Parlo sul / campo»). Salvataggio di stagione 5,
   settimana 20 (save-c177-s5w20): all'apertura il mister propone il patto. Giudica: i due tasti su una riga ciascuno e dentro lo
   schermo. Misurato a 360x640 e 384x758 col testo +30% e a 360x640 normale («Parlo sul campo» andava a capo anche li'). Rosso __CPM_NO_G1934: deve
   cadere a 360x640 col testo grande. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const RAW = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url), 'utf8'));
const SAVE = typeof RAW['cpm-v3'] === 'string' ? JSON.parse(RAW['cpm-v3']) : RAW['cpm-v3'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [360, 640, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1934 = 1; if (!sessionStorage.getItem('g1934')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1934', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click());
  let m = null;
  for (let k = 0; k < 20 && !m; k++) { await sleep(700); m = await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height > 0 && /^(🤝 )?«(Ci sto|Parlo sul campo)»$/.test((x.innerText || '').replace(/\s+/g, ' ').trim())); if (bt.length < 2) return null;
    return { H: innerHeight, bt: bt.map(x => { const rg = document.createRange(); rg.selectNodeContents(x); const r = x.getBoundingClientRect(); return { t: x.innerText.replace(/\s+/g, ' ').trim(), r: new Set([...rg.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size, bot: Math.round(r.bottom), top: Math.round(r.top) }; }) }; }); }
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/patto-1934-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  const ok = !!m && m.bt.every(x => x.r === 1 && x.bot <= m.H) && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${m ? m.bt.map(x => `«${x.t}» ${x.r} righe a ${x.top}-${x.bot}`).join(' · ') : 'patto non proposto (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] patto-1934: CADE (come deve)' : '[rosso] patto-1934: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] patto-1934: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
