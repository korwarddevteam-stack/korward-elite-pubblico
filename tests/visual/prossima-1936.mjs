#!/usr/bin/env node
/* [giro 1936 · PO-2163] GUARDIANO «alla prima occhiata il comando principale della Home si vede tutto».
   Prima stagione da tester a 360x640 col testo grande del gioco (+30%): alla prima settimana la card «Prossima» spingeva la riga
   «Avvia Stagione / Simula» 58 px sotto la striscia «Sostieni il progetto · Problemi e idee»: si vedeva mezzo tasto. Salvataggio
   primo-giorno-1644 (stagione 1, settimana 1, apertura da fare). Giudica, senza scorrere: il fondo di «Avvia Stagione» (data-cpm
   avanza23) e di «Simula» sta sopra la striscia a 360x640 testo +30% e testo normale e a 384x758 testo +30%; a 384x758 la card resta
   quella di prima (margine 16 px: gli schermi alti non cambiano). Rosso __CPM_NO_G1936: deve cadere a 360x640 testo +30%.
   «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso');
const LS = JSON.parse(fs.readFileSync(new URL('./fixtures/primo-giorno-1644.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
for (const [w, h, tg] of [[360, 640, '30'], [360, 640, '0'], [384, 758, '30']]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([ls, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1936 = 1; if (!sessionStorage.getItem('g1936')) { localStorage.clear(); for (const k in ls) if (k !== 'cpm-match-resume') localStorage.setItem(k, typeof ls[k] === 'string' ? ls[k] : JSON.stringify(ls[k])); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g1936', '1'); } }, [LS, tg, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  let m = null;
  for (let k = 0; k < 60 && !m; k++) { await sleep(1000); m = await page.evaluate(() => { const a = document.querySelector('[data-cpm="avanza23"]'), s = document.querySelector('[data-cpm="simula-v2"]'), c = document.querySelector('[data-cpm="prossima-corpo1936"]');
    const st = [...document.querySelectorAll('button')].find(x => /sostieni il progetto/i.test(x.innerText || '') && x.getBoundingClientRect().height > 0);
    if (!a || !s || !st || !c) return null; const sc = document.querySelector('.cpm-scroll'); if (sc && sc.scrollTop > 0) return { mosso: sc.scrollTop };
    return { a: Math.round(a.getBoundingClientRect().bottom), s: Math.round(s.getBoundingClientRect().bottom), st: Math.round(st.getBoundingClientRect().top), pad: getComputedStyle(c).paddingTop, t: (a.innerText || '').replace(/\s+/g, ' ').slice(0, 24) }; }); }
  await sleep(1500);
  if (m && !m.mosso) m = await page.evaluate(() => { const a = document.querySelector('[data-cpm="avanza23"]'), s = document.querySelector('[data-cpm="simula-v2"]'), c = document.querySelector('[data-cpm="prossima-corpo1936"]'); const st = [...document.querySelectorAll('button')].find(x => /sostieni il progetto/i.test(x.innerText || '') && x.getBoundingClientRect().height > 0); return { a: Math.round(a.getBoundingClientRect().bottom), s: Math.round(s.getBoundingClientRect().bottom), st: Math.round(st.getBoundingClientRect().top), pad: getComputedStyle(c).paddingTop, t: (a.innerText || '').replace(/\s+/g, ' ').slice(0, 24) }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/prossima-1936-${ROSSO ? 'rosso' : 'verde'}-${w}-${tg}.png` });
  let ok = false, txt = 'non giudicato';
  if (m && !m.mosso) { const vis = m.a <= m.st && m.s <= m.st; const alto = h > 700 ? m.pad === '16px' : true; ok = vis && alto && !err.length;
    txt = `«${m.t}» fondo ${m.a} · Simula ${m.s} · striscia ${m.st}${vis ? '' : ' → MEZZO TASTO SOTTO LA STRISCIA'}${h > 700 ? ` · margine ${m.pad}${alto ? '' : ' → CARD CAMBIATA SU SCHERMO ALTO'}` : ''}${err.length ? ' · errori ' + err.length : ''}`; }
  else if (m && m.mosso) txt = 'pagina gia\' scorsa: non giudicato';
  esiti.push({ w, h, tg, ok }); console.log(`${w}x${h} testo ${tg === '0' ? 'normale' : '+' + tg + '%'}: ${txt} ${ok ? '✓' : '✗'}`);
  await page.close();
}
await b.close(); srv.close();
const tutti = esiti.every(e => e.ok), primo = esiti[0].ok;
if (ROSSO) { const cade = !primo; console.log(`[rosso] prossima-1936: ${cade ? 'CADE (come deve)' : 'NON CADE'}`); process.exit(cade ? 0 : 1); }
console.log(`[verde] prossima-1936: ${tutti ? 'VERDE' : 'ROSSO'}`); process.exit(tutti ? 0 : 1);
