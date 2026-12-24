#!/usr/bin/env node
/* [giro 1938 · PO-2165] GUARDIANO «se la finestra sparisce sotto il dito, il tocco non preme il tasto che c'era dietro».
   Seconda stagione da tester a 360x640 col testo grande: durante «Vai al prossimo momento» la corsa chiude da sola le finestre
   (giro 1100); un tocco su «Ho letto» mentre la finestra spariva ha aperto «Segnala un problema» (il tasto «Problemi e idee» stava
   dietro). Prova a 360x640 testo +30% e 384x758 testo normale, salvataggio primo-giorno-1644:
   A) una finestra col suo tasto sopra «Problemi e idee», dito giu' (tocco vero via CDP), la finestra si toglie, dito su:
      «Segnala un problema» NON si apre;
   B) controllo: un tocco normale su «Problemi e idee» la apre (la guardia non blocca i tocchi veri);
   C) un tasto ridisegnato fra dito giu' e dito su con la stessa scritta riceve il clic (React che rifa' il nodo).
   Rosso __CPM_NO_G1938: A deve cadere. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const LS = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
const segnala = page => page.evaluate(() => /Segnala un problema/i.test(document.body.innerText || ''));
for (const [w, h, tg] of [[360, 640, '30'], [384, 758, '0']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([ls, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1938 = 1; if (!sessionStorage.getItem('g1938')) { localStorage.clear(); for (const k in ls) if (k !== 'cpm-match-resume') localStorage.setItem(k, typeof ls[k] === 'string' ? ls[k] : JSON.stringify(ls[k])); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1938', '1'); } }, [LS, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  let pronto = false; for (let k = 0; k < 60 && !pronto; k++) { await sleep(1000); pronto = await page.evaluate(() => !!document.querySelector('[data-cpm="avanza23"]') && [...document.querySelectorAll('button')].some(b => /problemi e idee/i.test(b.innerText || ''))); }
  await sleep(3000);
  const cdp = await page.context().newCDPSession(page);
  const dito = async (x, y, intanto) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(80); if (intanto) await page.evaluate(intanto); await sleep(80); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(1500); };
  let A = 'non giudicato', B = 'non giudicato', C = 'non giudicato', okA = false, okB = false, okC = false;
  if (pronto) {
    const p = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /problemi e idee/i.test(b.innerText || '')); const r = x.getBoundingClientRect();
      const d = document.createElement('div'); d.id = 'fin1938'; d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.4)'; const bt = document.createElement('button'); bt.textContent = 'Ho letto →'; bt.style.cssText = `position:fixed;left:${r.left}px;top:${r.top - 10}px;width:${r.width}px;height:${r.height + 20}px`; d.appendChild(bt); document.body.appendChild(d);
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await dito(p.x, p.y, () => document.getElementById('fin1938').remove());
    const sA = await segnala(page); okA = !sA; A = sA ? 'SEGNALA UN PROBLEMA APERTA' : 'nessuna finestra aperta';
    if (process.env.CPM_FOTO) await page.screenshot({ path: `out/sparito-1938-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
    if (sA) { await page.keyboard.press('Escape'); await sleep(800); const c = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^\s*[×✕]\s*$/.test(b.innerText || '') && b.getBoundingClientRect().height > 0); if (x) x.click(); return !!x; }); await sleep(800); }
    if (!(await segnala(page))) { await sleep(1200); await dito(p.x, p.y); const sB = await segnala(page); okB = sB; B = sB ? 'si apre' : 'NON SI APRE'; }
    const c = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^\s*[×✕]\s*$/.test(b.innerText || '') && b.getBoundingClientRect().height > 0); if (x) x.click(); return true; }); await sleep(1500);
    const q = await page.evaluate(() => { window.__c1938 = 0; const d = document.createElement('div'); d.id = 'rif1938'; d.style.cssText = 'position:fixed;left:40px;top:200px;z-index:99999'; const mk = () => { const bt = document.createElement('button'); bt.textContent = 'Conferma'; bt.style.cssText = 'width:200px;height:60px'; bt.onclick = () => { window.__c1938++; }; return bt; }; d.appendChild(mk()); document.body.appendChild(d); window.__mk1938 = mk; return { x: 140, y: 230 }; });
    await dito(q.x, q.y, () => { const d = document.getElementById('rif1938'); d.replaceChild(window.__mk1938(), d.firstChild); });
    const nC = await page.evaluate(() => { const v = window.__c1938 | 0; const d = document.getElementById('rif1938'); if (d) d.remove(); return v; }); okC = nC === 1; C = nC === 1 ? 'il clic arriva' : `clic ricevuti ${nC}`;
  }
  const ok = okA && okB && okC && !err.length; esiti.push({ okA, ok });
  console.log(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: A finestra sparita sotto il dito → ${A} · B tocco vero su «Problemi e idee» → ${B} · C tasto ridisegnato → ${C}${err.length ? ' · errori ' + err.length : ''} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => !e.okA); console.log(`[rosso] sparito-1938: ${cade ? 'CADE (come deve)' : 'NON CADE'}`); process.exit(cade ? 0 : 1); }
const tutti = esiti.every(e => e.ok); console.log(`[verde] sparito-1938: ${tutti ? 'VERDE' : 'ROSSO'}`); process.exit(tutti ? 0 : 1);
