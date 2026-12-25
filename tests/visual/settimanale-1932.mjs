#!/usr/bin/env node
/* [giro 1932 · PO-2159] GUARDIANO «le risposte dell'intervista settimanale restano dentro il loro riquadro».
   Giro schermate dopo i primi 10 minuti: l'intervista SETTIMANALE (senza sala 3D) prendeva il tetto del giro 1577 pensato per la
   sala (62% dello schermo, 490 px su 640) e il riquadro, che non scorreva, lasciava uscire le risposte dal fondo: a 360x640 col
   testo +30% fino a 752 px, col testo normale fino a 615 su un riquadro che finiva a 565. Salvataggio di settimana 35
   (save-1541-sett35), intervista aperta col gancio di collaudo forceInterview('weekly'). Giudica: il riquadro sta nello schermo e,
   portato in fondo il SUO scorrimento, l'ultima risposta e' dentro il riquadro. Misurato a 360x640 e 384x758 col testo +30% e a
   360x640 normale. Rosso __CPM_NO_G1932: deve cadere a 360x640 col testo grande. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '30'], [360, 640, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1932 = 1; window.__CPM_NO_G2048 = 1; }/* [giro 2048] il riquadro senza scena e' quello che il 1932 correggeva */ if (!sessionStorage.getItem('g1932')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1932', '1'); } }, [SAVE, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click()); await sleep(3500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); } catch (_e) {} return window.__CPM_CAREER.forceInterview('weekly'); }); await sleep(3000);
  const m = await page.evaluate(() => { const c = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'); const bt = [...document.querySelectorAll('[data-cpm="risposte1431"] button')]; if (!c || bt.length < 2) return null;
    const r0 = c.getBoundingClientRect(), b0 = bt[bt.length - 1].getBoundingClientRect(); c.scrollTop = 1e5;
    const r = c.getBoundingClientRect(), u = bt[bt.length - 1].getBoundingClientRect();
    return { H: innerHeight, cTop: Math.round(r.top), cBot: Math.round(r.bottom), uBot0: Math.round(b0.bottom), uBot: Math.round(u.bottom), n: bt.length, scorre: c.scrollHeight > c.clientHeight + 1, sett: (document.querySelector('[data-cpm="intervista231"]') || { dataset: {} }).dataset.ctx === 'weekly' }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/settimanale-1932-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  const ok = !!m && m.sett && m.cBot <= m.H && m.cTop >= 0 && m.uBot <= m.cBot + 1 && !err.length; esiti.push(ok);
  righe.push(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${m ? `riquadro ${m.cTop}-${m.cBot}/${m.H}${m.scorre ? ' (scorre dentro)' : ''} · ultima di ${m.n} risposte in fondo a ${m.uBot} (all'apertura ${m.uBot0})${m.sett ? '' : ' · NON e\' la settimanale'}` : 'intervista non aperta (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r));
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? '[rosso] settimanale-1932: CADE (come deve)' : '[rosso] settimanale-1932: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = esiti.every(Boolean); console.log(`[verde] settimanale-1932: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
