#!/usr/bin/env node
/* [giro 2164 · PO-2391] GUARDIANO finestre-2164 — `npm run finestre-2164`. Prima settimana da professionista (save-1531, Stagione 2
   settimana 1) a 360x640 col testo +30%, come sul telefono (__CPM_POP224): la Home apriva da sola tre finestre in fila («La tua
   storia», «Cambio di clima» col mister, il procuratore «boutique o global?») da chiudere una a una prima di «Avvia Stagione».
   Verde: si apre UNA finestra; chiusa quella, per 4 s nessun'altra si apre da sola, «Cambio di clima» e «boutique o global?» sono
   righe della Home (non perse), la riga del procuratore si apre e mostra le due scelte, «Avvia Stagione» e' a portata di dito.
   Rosso --rosso (__CPM_NO_G2164): dopo la prima si apre da sola una seconda finestra. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const st = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1531-inizio-stagione.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2164 = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', '30'); localStorage.setItem('cpm-intro-seen', '1'); sessionStorage.setItem('__i', '1'); } }, [st, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!window.__CPM_CAREER || [...document.querySelectorAll('button')].some(b => /CONTINUA/i.test(b.innerText)), null, { timeout: 90000 }); await sleep(1500);
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /CONTINUA/i.test(b.innerText)); b && b.click(); });
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
const titolo = () => page.evaluate(() => { const p = document.querySelector('[data-cpm="pop224"]'); return p ? (p.innerText || '').replace(/\s+/g, ' ').slice(0, 60) : null; });
await page.waitForFunction(() => !!document.querySelector('[data-cpm="pop224"]'), null, { timeout: 20000 }).catch(() => {});
const prima = await titolo();
await page.evaluate(() => { const b = document.querySelector('[data-cpm="pop224"] button'); b && b.click(); });
let seconda = null; for (let i = 0; i < 8 && !seconda; i++) { await sleep(500); seconda = await titolo(); }
const home = await page.evaluate(() => {
  const righe = [...document.querySelectorAll('.cpm-scroll *')].filter(n => !n.closest('[data-cpm="pop224"]') && n.children.length === 0);
  const ha = re => righe.some(n => re.test(n.textContent || ''));
  return { clima: ha(/Cambio di clima/), proc: ha(/boutique o global/i) };
});
let scelte = [];
if (!seconda) {
  await page.evaluate(() => { const n = [...document.querySelectorAll('.cpm-scroll *')].filter(n => n.children.length === 0 && /boutique o global/i.test(n.textContent || '')).pop(); const t = n && (n.closest('button,[role=button]') || n.parentElement); t && t.click(); });
  await sleep(1000);
  scelte = await page.evaluate(() => [...document.querySelectorAll('.cpm-scroll button')].map(b => (b.innerText || '').trim()).filter(t => /^\W*(Boutique|Global)/i.test(t)));
}
const avvia = await page.evaluate(() => { const c = document.querySelector('[data-cpm="avanza23"]'); if (!c) return false; c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && (e === c || c.contains(e)) && /AVVIA/i.test(c.innerText); });
const ok = [], ko = [];
const chk = (c, m) => (c ? ok : ko).push(m);
let esito;
if (!ROSSO) {
  chk(!!prima, `una finestra si apre da sola (${prima || 'nessuna'})`);
  chk(!seconda, `nessuna seconda finestra da sola (${seconda || 'nessuna'})`);
  chk(home.clima && home.proc, `le altre restano righe della Home (clima ${home.clima}, procuratore ${home.proc})`);
  chk(scelte.length >= 2, `la riga del procuratore apre le sue scelte (${scelte.join(' / ') || 'nessuna'})`);
  chk(avvia, 'Avvia Stagione a portata di dito');
  chk(!err.length, `nessun errore (${err.join(' | ')})`);
  esito = ko.length === 0;
} else {
  chk(!!prima && !!seconda, `ROSSO: dopo la prima (${prima}) se ne apre da sola una seconda (${seconda || 'nessuna'})`);
  esito = ko.length === 0;
}
for (const m of ok) console.log('  ✓ ' + m); for (const m of ko) console.log('  ✗ ' + m);
console.log(`${ROSSO ? 'braccio rosso' : 'braccio verde'}: ${esito ? (ROSSO ? 'ROSSO come atteso (cade)' : 'VERDE') : 'NON PASSA'}`);
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
