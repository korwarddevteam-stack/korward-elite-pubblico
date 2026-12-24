#!/usr/bin/env node
/* [giro 1931 · PO-2158] GUARDIANO «i tasti di fine stagione non vanno a capo male e non saltano sotto il dito».
   Giro schermate dopo i primi 10 minuti, a 360x640 col testo grande del gioco (+30%): 1) sui premi della stagione la freccia di
   «Vai al bilancio della stagione →» finiva da sola sulla seconda riga; 2) sul bilancio il tasto in attesa («Riepilogo in corso…»,
   4 s) andava su due righe, alto 92 px, e allo scadere diventava «Inizia Stagione» alto 62: il tasto che stai per toccare saliva di
   30 px. Salvataggio di fine stagione 4 (save-1535-carriera): Chiudi la stagione → Salta il galà → premi → bilancio. Giudica: la
   freccia non e' sola sull'ultima riga; il tasto in attesa ha la stessa altezza e la stessa posizione del tasto pronto. Misurato a
   360x640 e 384x758 col testo +30% e a 384x758 normale. Rosso __CPM_NO_G1931: deve cadere a 360x640. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1535-carriera.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [384, 758, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1931 = 1; if (!sessionStorage.getItem('g1931')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1931', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
  const clic = async re => { for (let k = 0; k < 25; k++) { const ok = await page.evaluate(src => { const R = new RegExp(src, 'i'); const c = [...document.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height > 0 && !x.disabled && R.test((x.innerText || '').replace(/\s+/g, ' '))); const t = c.filter(x => !c.some(o => o !== x && x.contains(o))).pop(); if (t) t.click(); return !!t; }, re); if (ok) return true; await sleep(600); } return false; };
  await clic('chiudi la stagione'); await sleep(2500); await clic('salta il gal'); await sleep(2200);
  const freccia = await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].find(x => /bilancio della stagione/i.test(x.innerText || '')); if (!bt) return null;
    const rg = document.createRange(); rg.selectNodeContents(bt); const rs = [...rg.getClientRects()].filter(q => q.width > 1);
    const ult = Math.max(...rs.map(q => Math.round(q.top))); const largUlt = rs.filter(q => Math.round(q.top) === ult).reduce((a, q) => a + q.width, 0);
    return { righe: new Set(rs.map(q => Math.round(q.top))).size, largUlt: Math.round(largUlt) }; });
  await clic('vai al bilancio della stagione');
  let attesa = null, pronto = null;
  for (let k = 0; k < 24 && !pronto; k++) { const m = await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].find(x => /riepilogo|inizia stagione/i.test(x.innerText || '')); if (!bt) return null; const r = bt.getBoundingClientRect(); return { t: bt.innerText.replace(/\s+/g, ' ').trim(), busy: bt.disabled, h: Math.round(r.height), top: Math.round(r.top) }; });
    if (m && m.busy && !attesa) attesa = m; if (m && !m.busy) pronto = m; await sleep(400); }
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/fine-1931-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  const okF = !!freccia && freccia.largUlt > 40, okA = !!attesa && !!pronto && Math.abs(attesa.h - pronto.h) <= 2 && Math.abs(attesa.top - pronto.top) <= 2;
  const ok = okF && okA && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: premi ${freccia ? `${freccia.righe} righe, ultima larga ${freccia.largUlt} px${okF ? '' : ' (FRECCIA SOLA)'}` : 'tasto non trovato (non giudicato)'} · bilancio ${attesa && pronto ? `attesa «${attesa.t}» ${attesa.h} px a y ${attesa.top} → pronto ${pronto.h} px a y ${pronto.top}${okA ? '' : ' (SALTA)'}` : 'attesa o tasto pronto non visti (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] fine-1931: CADE (come deve)' : '[rosso] fine-1931: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] fine-1931: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
