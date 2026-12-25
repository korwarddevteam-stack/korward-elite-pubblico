#!/usr/bin/env node
/* [giro 1643 · PO-1870] GUARDIANO crea-1643 — aprendo «Nuova carriera» il campo del nome (l'unica cosa obbligatoria) si vede e si tocca
   senza scorrere: sta dentro lo schermo e sopra il piede «Inizia i provini». Gioco vero, 384x758 testo normale e 360x640 testo +30%.
   Rosso window.__CPM_NO_G1643 → DEVE essere bocciato. Uscita 0 solo se il verde passa E il rosso e' bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node crea-1643.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1643'); fs.mkdirSync(FOTO, { recursive: true });
const SCHERMI = [{ id: '384x758', w: 384, h: 758, t: '' }, { id: '360x640-130', w: 360, h: 640, t: '30' }];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const esito = {};
try {
  for (const braccio of ['verde', 'rosso']) {
    const mot = [];
    for (const sc of SCHERMI) {
      const page = await browser.newPage({ viewport: { width: sc.w, height: sc.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await installCdnRoutes(page);
      await page.addInitScript(([t, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1643 = 1; window.__CPM_NO_G2653 = 1; } /* [giro 2653] senza i sottotitoli tolti la creazione sta nello schermo anche nel braccio rosso */
        if (!sessionStorage.getItem('p1643')) { localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('p1643', '1'); } }, [sc.t, braccio === 'rosso']);
      await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /nuova carriera/i.test(b.innerText)), null, { timeout: 90000 });
      await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /nuova carriera/i.test(b.innerText)).click());
      await page.waitForSelector('[data-cpm="crea-v2"]', { timeout: 30000 }); await sleep(1500);
      const m = await page.evaluate(() => {
        const i = document.querySelector('input[type="text"],input:not([type])'); if (!i) return null; const r = i.getBoundingClientRect();
        const b = [...document.querySelectorAll('button')].find(x => /inizia i provini/i.test(x.innerText)); const br = b && b.getBoundingClientRect();
        const piede = b ? (b.closest('[style*="sticky"]') || b) : null; const pr = piede && piede.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), piede: pr ? Math.round(pr.top) : null, tasto: br ? Math.round(br.bottom) : null, h: innerHeight, colpito: hit === i };
      });
      await page.screenshot({ path: path.join(FOTO, `${braccio}-${sc.id}.png`) }); await page.close();
      if (!m) { mot.push(`${sc.id}: campo del nome non trovato`); continue; }
      console.log(`  ${braccio} ${sc.id}: nome ${m.top}-${m.bottom}, piede da ${m.piede}, tasto fino a ${m.tasto}, schermo ${m.h}, ${m.colpito ? 'toccabile' : 'NON toccabile'}`);
      if (!m.colpito || m.bottom > m.h || (m.piede != null && m.bottom > m.piede)) mot.push(`${sc.id}: il campo del nome e' sotto il piede o fuori schermo (${m.top}-${m.bottom}, piede ${m.piede})`);
      if (m.tasto == null || m.tasto > m.h) mot.push(`${sc.id}: «Inizia i provini» fuori schermo`);
    }
    esito[braccio] = mot; console.log(`[${braccio}] ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
  }
} finally { await browser.close(); srv.close(); }
const ok = esito.verde.length === 0 && esito.rosso.length > 0;
console.log(ok ? 'crea-1643: VERDE (verde passa, rosso bocciato)' : 'crea-1643: ROSSO');
process.exit(ok ? 0 : 1);
