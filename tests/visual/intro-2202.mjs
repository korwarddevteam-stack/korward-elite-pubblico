#!/usr/bin/env node
/* [giro 2202 · PO-2429] GUARDIANO intro-2202 — `npm run intro-2202`.
   Primi 10 minuti di un giocatore nuovo, 360x640 col testo +30%: il video d'apertura e' l'unico posto che spiega i comandi della
   partita. Le sue tre righe devono usare le parole che il giocatore trova poi in campo: «Sposta l'eroe con le frecce, poi scegli la
   giocata» (scheda della mossa, src/15), tasto «Scegli», esito «LA GIOCATA». Il guardiano GIOCA: schermata titolo → Nuova carriera →
   nome → Inizia i provini → video, e legge le tre righe a schermo.
   VERDE: riga 2 con «frecce», riga 3 con «giocata», nessun «highlight» e nessun «movimenti negli spazi»; le due frasi della partita
   esistono davvero nel gioco (sorgente src/15); ogni riga sta dentro lo schermo; nessun errore di pagina.
   ROSSO (--rosso → __CPM_NO_G2202, le righe di prima): deve cadere. «Non giudicato» = rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.argv.includes('--rosso');
const src15 = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
const inGioco = { frecce: src15.includes("Sposta l'eroe con le frecce"), giocata: src15.includes('LA GIOCATA') || src15.includes('La giocata') };
const srv = await startServer(); const b = await launchBrowser(); const errs = [];
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page);
page.on('pageerror', e => errs.push(e.message.slice(0, 160)));
await page.addInitScript((r) => { window.__CPM_GLB = false; window.__CPM_NO_G2995 = 1;/* [giro 2995] il video 3D di prima resta la strada di ritirata: qui lo si apre apposta (la nuova apertura la giudica apertura-2995) */ if (r) window.__CPM_NO_G2202 = 1;
  if (!sessionStorage.getItem('__i2202')) { localStorage.clear(); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i2202', '1'); } }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(3000);
const clic = async (re) => page.evaluate((s) => { const r = new RegExp(s, 'i');
  const B = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && !x.disabled && r.test((x.innerText || '').replace(/\s+/g, ' ').trim()));
  const x = B[B.length - 1]; if (x) { x.click(); return true; } return false; }, re.source);
let righe = null, fuori = [], scritto = false;
for (let i = 0; i < 80 && !righe; i++) {
  const st = await page.evaluate(() => { const v = document.body;
    const ch = v ? [...v.querySelectorAll('div')].filter(d => /^\S+\s+[123] · /.test((d.innerText || '').trim()) && !d.querySelector('div')) : [];
    const inp = [...document.querySelectorAll('input')].find(x => x.offsetParent !== null && !x.value);
    return { n: ch.length, t: ch.map(d => (d.innerText || '').replace(/\s+/g, ' ').trim()), r: ch.map(d => { const q = d.getBoundingClientRect(); return [q.left, q.right, q.top, q.bottom]; }), inp: !!inp, W: innerWidth, H: innerHeight }; });
  if (st.n === 3) { await sleep(3500); const s2 = await page.evaluate(() => { const v = document.body;
      const ch = v ? [...v.querySelectorAll('div')].filter(d => /^\S+\s+[123] · /.test((d.innerText || '').trim()) && !d.querySelector('div')) : [];
      return { t: ch.map(d => (d.innerText || '').replace(/\s+/g, ' ').trim()), r: ch.map(d => { const q = d.getBoundingClientRect(); return [q.left, q.right, q.top, q.bottom]; }), W: innerWidth, H: innerHeight }; });
    if (s2.t.length === 3) { righe = s2.t; fuori = s2.r.map((q, k) => (q[0] < 0 || q[1] > s2.W || q[2] < 0 || q[3] > s2.H) ? k + 1 : 0).filter(Boolean);
      if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO }); }
    break; }
  if (process.env.CPM_DBG) console.log(i, st.n, st.inp, await page.evaluate(() => (document.getElementById("root").innerText || "").replace(/\s+/g, " ").slice(0, 100)));
  if (st.inp && !scritto) { scritto = true; await page.fill('input:visible', 'Marco Tester').catch(() => {}); await sleep(300); continue; }
  if (await clic(/NUOVA CARRIERA|INIZIA I PROVINI/)) { await sleep(1200); continue; }
  await sleep(400);
}
await ctx.close(); await b.close(); srv.close();
let ok, motivo;
if (!righe) { ok = false; motivo = 'non giudicato: le tre righe del video non sono mai comparse'; }
else {
  const ko = [];
  if (!/frecce/i.test(righe[1])) ko.push('riga 2 senza «frecce»');
  if (!/giocata/i.test(righe[2])) ko.push('riga 3 senza «giocata»');
  if (righe.some(r => /highlight|movimenti negli spazi/i.test(r))) ko.push('parole che in partita non ci sono («highlight», «movimenti negli spazi»)');
  if (!inGioco.frecce || !inGioco.giocata) ko.push('le frasi della partita non esistono piu\' nel gioco: ' + JSON.stringify(inGioco));
  if (fuori.length) ko.push('righe fuori dallo schermo: ' + fuori.join(','));
  if (errs.length) ko.push('errori di pagina: ' + errs.slice(0, 2).join(' | '));
  ok = !ko.length; motivo = ok ? 'le tre righe usano le parole della partita' : ko.join(' · ');
}
console.log('righe lette: ' + JSON.stringify(righe));
if (ROSSO) { console.log(!ok && righe ? 'intro-2202 ROSSO CADE (atteso): ' + motivo : 'intro-2202 ROSSO NON CADE: ' + motivo); process.exit(!ok && righe ? 0 : 1); }
console.log((ok ? 'intro-2202 VERDE: ' : 'intro-2202 ROSSO: ') + motivo); process.exit(ok ? 0 : 1);
