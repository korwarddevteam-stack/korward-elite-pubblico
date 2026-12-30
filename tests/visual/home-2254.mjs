#!/usr/bin/env node
/* [giro 2254 · PO-2481] GUARDIANO home-2254 — il giocatore nuovo non trova «salta fino a fine stagione» sopra la sua prima partita.
   Carriera appena firmata dopo i provini e la guida (fixture home-2254.json: Primavera, stagione 1, settimana 1, nessuna partita),
   384x758, pagina vera senza ?cpmtest=1. Braccio A: alla 1a settimana nella Home non c'e' il tasto di «Vai al prossimo momento»
   ([data-cpm="salta163"]) e c'e' il tasto della partita («Gioca vs …»). Braccio B: con due partite di campionato gia' giocate il tasto
   torna. Con --rosso si arma window.__CPM_NO_G2254 (il tasto da subito) e il guardiano DEVE trovare il difetto: esce 0 solo se A fallisce.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node home-2254.mjs [--rosso] */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro2254'); fs.mkdirSync(FOTO, { recursive: true });
const BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/home-2254.json', import.meta.url), 'utf8'));
const conDue = () => { const d = { ...BASE }; const r = JSON.parse(d['cpm-v3']); const p = r.player; let n = 0;
  p.calendar = p.calendar.map(m => (n < 2 && !m.played) ? (n++, { ...m, played: true, result: { gf: 1, ga: 1, goals: 0, assists: 0, rating: 6.5 } }) : m);
  p.week = Math.max(p.week, (p.calendar.find(m => !m.played) || { week: 3 }).week); d['cpm-v3'] = JSON.stringify(r); return d; };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const mis = {};
try {
  for (const [nome, INIT] of [['A', BASE], ['B', conDue()]]) {
    const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const err = []; page.on('pageerror', e => err.push(String(e.message || e)));
    await installCdnRoutes(page);
    await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2254 = 1;
      if (!sessionStorage.getItem('p2254')) { localStorage.clear(); for (const k in d) localStorage.setItem(k, d[k]); sessionStorage.setItem('p2254', '1'); } }, [INIT, ROSSO]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
    await page.waitForSelector('[data-cpm="prossima-v2"]', { timeout: 90000 }); await sleep(2500); await page.evaluate(()=>{const b=[...document.querySelectorAll('[data-cpm="bentornato-383"] button')].find(x=>/riprendi da qui/i.test(x.innerText));if(b)b.click();}).catch(()=>{}); await sleep(600); /* [giro 1325] il «Bentornato» del 383 copre la Home se il salvataggio e' vecchio: si chiude come fa il giocatore */
    mis[nome] = await page.evaluate(() => {
      const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const salta = vis(document.querySelector('[data-cpm="salta163"]')) || vis(document.querySelector('[data-cpm^="freccia2760"]'));/* [giro 1325] dai giri 2760/2794 il salto puo' essere la freccia */
      const gioca = [...document.querySelectorAll('button')].some(b => vis(b) && /GIOCA VS|VIVI LA SETTIMANA/i.test(b.innerText || ''));
      return { salta, gioca }; });
    mis[nome].err = err.length;
    await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${nome}-384x758.png`) }); await page.close();
    console.log(`  ${ROSSO ? 'rosso' : 'verde'} ${nome}: tasto salto ${mis[nome].salta ? 'SI' : 'no'} · tasto Vivi/Gioca ${mis[nome].gioca ? 'si' : 'NO'} · errori ${err.length}`);
  }
} finally { await browser.close(); srv.close(); }
const mot = [];
if (mis.A.salta) mot.push('A: alla 1a settimana la Home mostra «Vai al prossimo momento»');
if (!mis.A.gioca) mot.push('A: manca il tasto della prossima mossa (Vivi la settimana / Gioca)');
if (!mis.B.salta) mot.push('B: dopo due partite il tasto non torna');
if (mis.A.err || mis.B.err) mot.push('errori di pagina');
if (ROSSO) {
  const ok = mis.A.salta;
  console.log(ok ? '✅ home-2254 --rosso: il difetto si vede (tasto alla 1a settimana) — il guardiano funziona' : '❌ home-2254 --rosso: col rosso il tasto non compare, il guardiano e\' cieco');
  process.exit(ok ? 0 : 1);
}
console.log(mot.length ? '❌ home-2254: ' + mot.join(' · ') : '✅ home-2254: alla 1a settimana una strada sola (Gioca), il salto torna dopo due partite');
process.exit(mot.length ? 1 : 0);
