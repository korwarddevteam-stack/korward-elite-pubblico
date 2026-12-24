#!/usr/bin/env node
/* [giro 1930 · PO-2157] GUARDIANO «la pillola della coppa europea sta su una riga».
   Giro schermate dopo i primi 10 minuti: in Stagione > Coppe a 360x640 col testo grande del gioco (+30%) il nome «Korward Champions
   Cup» andava a capo e la pillola «Girone · 0/6» si spezzava su due righe col fondo a pezzi. Salvataggio di inizio stagione 5
   (save-1536-apertura-mercato, girone della coppa europea), misurato a 360x640 e 384x758 col testo +30% e a 384x758 normale: la
   pillola su una riga, dentro la testata. Rosso __CPM_NO_G1930: deve cadere a 360x640. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1536-apertura-mercato.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [384, 758, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1930 = 1; if (!sessionStorage.getItem('g1930')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1930', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
  const clic = re => page.evaluate(src => { const R = new RegExp(src, 'i'); const c = [...document.querySelectorAll('button,[role=tab]')].filter(x => x.getBoundingClientRect().height > 0 && R.test((x.innerText || '').replace(/\s+/g, ' ').trim())); const t = c.filter(x => !c.some(o => o !== x && x.contains(o))).pop(); if (t) t.click(); return !!t; }, re);
  await clic('^stagione$'); await sleep(1500); await clic('coppe$'); await sleep(1800);
  await page.evaluate(() => { const p = document.querySelector('[data-cpm="pillola1930"]') || [...document.querySelectorAll('span')].find(x => /^Girone · \d+\/\d+$/.test((x.textContent || '').trim())); if (p) p.scrollIntoView({ block: 'center' }); }); await sleep(700);
  const m = await page.evaluate(() => { const p = [...document.querySelectorAll('span')].find(x => /^Girone · \d+\/\d+$/.test((x.textContent || '').trim())); if (!p) return null;
    const rs = [...p.getClientRects()]; const head = p.parentElement.parentElement.getBoundingClientRect(), r = p.getBoundingClientRect();
    return { righe: new Set(rs.map(q => Math.round(q.top))).size, dentro: r.right <= head.right + 0.5 && r.left >= head.left - 0.5, testo: p.textContent.trim() }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/coppe-1930-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  const ok = !!m && m.righe === 1 && m.dentro && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${m ? `pillola «${m.testo}» su ${m.righe} righe · ${m.dentro ? 'dentro la testata' : 'FUORI dalla testata'}` : 'pillola non trovata (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] coppe-1930: CADE (come deve)' : '[rosso] coppe-1930: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] coppe-1930: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
