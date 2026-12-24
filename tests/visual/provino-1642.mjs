#!/usr/bin/env node
/* [giro 1642 · PO-1869] GUARDIANO provino-1642 — prima del provino «Inizia il provino» si vede senza scorrere
   e l'altoparlante in alto a destra non copre i passi del percorso.
   Gioco vero (senza ?cpmtest=1: la ripresa da cpm-trial-prog vale solo fuori dal banco), 384x758 testo normale e 360x640 testo +30%.
   Caso: prima del primo provino (il primo e' il piu' lungo: ha «Come si gioca»).
   Verde: il tasto e' tutto dentro lo schermo e il punto al suo centro e' il tasto; l'altoparlante non tocca nessun passo.
   Rosso window.__CPM_NO_G1642 → DEVE essere bocciato. Uscita 0 solo se il verde passa E il rosso e' bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node provino-1642.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1642'); fs.mkdirSync(FOTO, { recursive: true });
const P = { name: 'Dario Ferrante', nation: 'Italia', avatarId: 0, age: 16, position: 'Attaccante', proStatus: 'u18', isU18: true, season: 1, week: 1,
  stats: { 'velocità': 62, tecnica: 62, fisico: 62, 'mentalità': 62, tiro: 62, passaggio: 62, dribbling: 62, posizionamento: 62 }, ovr: 62,
  totalGoals: 0, totalAssists: 0, totalMatches: 0, goals: 0, assists: 0, matches: 0, morale: 70, form: 70, coachTrust: 60, fatigue: 0, popularity: 20,
  log: [], history: [], matchHistory: [], transferOffers: [], offerHistory: [], contract: { duration: 1, wage: 577, expiresAtSeason: 2 }, trialsDone: 0, trialStats: [], u18Seasons: 0 };
const RES_NON_USATI = [{ goals: 1, assists: 0, rating: 7.1 }, { goals: 0, assists: 1, rating: 6.4 }, { goals: 0, assists: 0, rating: 5.7 }];
const CASI = [{ id: 'prima1', tn: 0, res: [], tasto: /Inizia il provino/ }];/* il gioco riprende sul riepilogo solo dopo il terzo provino (src/17): i primi due, piu' corti, li ha visti la sonda di percorso */
const SCHERMI = [{ id: '384x758', w: 384, h: 758, t: '' }, { id: '360x640-130', w: 360, h: 640, t: '30' }];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const esito = {};
try {
  for (const braccio of ['verde', 'rosso']) {
    const mot = [];
    for (const sc of SCHERMI) for (const c of CASI) {
      const page = await browser.newPage({ viewport: { width: sc.w, height: sc.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await installCdnRoutes(page);
      await page.addInitScript(([pl, c, t, r]) => { window.__CPM_GLB = false; window.__CPM_RIEPILOGO915 = 1; if (r) window.__CPM_NO_G1642 = 1;
        if (!sessionStorage.getItem('p1642')) { localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t);
          localStorage.setItem('cpm-trial-prog', JSON.stringify({ ph: 'trial', p: pl, tn: c.tn, res: c.res, opps: ['t_reg', 't_acc', 't_rap'], slot: 0 })); sessionStorage.setItem('p1642', '1'); } },
        [P, { tn: c.tn, res: c.res }, sc.t, braccio === 'rosso']);
      await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForSelector('[data-cpm="provino-pre"]', { timeout: 90000 }); await sleep(1500);
      const m = await page.evaluate((src) => { const R = new RegExp(src, 'i');
        const b = [...document.querySelectorAll('[data-cpm="provino-pre"] button')].find(x => R.test(x.innerText)); if (!b) return null;
        const r = b.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const hit = cy > 0 && cy < innerHeight ? document.elementFromPoint(cx, cy) : null;
        const a = document.querySelector('[data-cpm="audio-avvio427"]'); const ar = a && a.getBoundingClientRect();
        const caselle = !ar ? -1 : [...document.querySelectorAll('[data-cpm="passi401"] li')].filter(li => { const q = li.getBoundingClientRect(); return !(q.right <= ar.left || q.left >= ar.right || q.bottom <= ar.top || q.top >= ar.bottom); }).length;
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: innerHeight, colpito: !!(hit && b.contains(hit)), caselle }; }, c.tasto.source);
      await page.screenshot({ path: path.join(FOTO, `${braccio}-${c.id}-${sc.id}.png`) });
      await page.close();
      const nome = `${sc.id} ${c.id}`;
      if (!m) { mot.push(`${nome}: tasto non trovato`); continue; }
      console.log(`  ${braccio} ${nome}: tasto ${m.top}-${m.bottom} su ${m.h} px, ${m.colpito ? 'toccabile' : 'NON toccabile'}, passi sotto l'altoparlante ${m.caselle}`);
      if (m.bottom > m.h || m.top < 0 || !m.colpito) mot.push(`${nome}: tasto fuori schermo o coperto (${m.top}-${m.bottom}/${m.h})`);
      if (m.caselle !== 0) mot.push(`${nome}: ${m.caselle < 0 ? 'altoparlante non trovato' : "l'altoparlante copre " + m.caselle + ' passo/i'}`);
    }
    esito[braccio] = mot; console.log(`[${braccio}] ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
  }
} finally { await browser.close(); srv.close(); }
const ok = esito.verde.length === 0 && esito.rosso.length > 0;
console.log(ok ? 'provino-1642: VERDE (verde passa, rosso bocciato)' : 'provino-1642: ROSSO');
process.exit(ok ? 0 : 1);
