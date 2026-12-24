#!/usr/bin/env node
/* [giro 1641 · PO-1868] GUARDIANO provino-1641 — dopo ogni provino il tasto per andare avanti si vede senza scorrere,
   e dopo il terzo provino non ci sono le tre caselle del solo terzo provino sotto la frase sul totale.
   Gioco vero (senza ?cpmtest=1: la ripresa da cpm-trial-prog vale solo fuori dal banco), 384x758 testo normale e 360x640 testo +30%.
   Caso: dopo il 3° provino («Vedi le offerte dei club»), l'unico da cui il gioco riprende.
   Verde: il tasto e' tutto dentro lo schermo e il punto al suo centro e' il tasto; sul 3° nessuna casella «Gol/Assist/Voto».
   Rosso window.__CPM_NO_G1641 → DEVE essere bocciato. Uscita 0 solo se il verde passa E il rosso e' bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node provino-1641.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1641'); fs.mkdirSync(FOTO, { recursive: true });
const P = { name: 'Dario Ferrante', nation: 'Italia', avatarId: 0, age: 16, position: 'Attaccante', proStatus: 'u18', isU18: true, season: 1, week: 1,
  stats: { 'velocità': 62, tecnica: 62, fisico: 62, 'mentalità': 62, tiro: 62, passaggio: 62, dribbling: 62, posizionamento: 62 }, ovr: 62,
  totalGoals: 0, totalAssists: 0, totalMatches: 0, goals: 0, assists: 0, matches: 0, morale: 70, form: 70, coachTrust: 60, fatigue: 0, popularity: 20,
  log: [], history: [], matchHistory: [], transferOffers: [], offerHistory: [], contract: { duration: 1, wage: 577, expiresAtSeason: 2 }, trialsDone: 0, trialStats: [], u18Seasons: 0 };
const RES = [{ goals: 1, assists: 0, rating: 7.1 }, { goals: 0, assists: 1, rating: 6.4 }, { goals: 0, assists: 0, rating: 5.7 }];
const CASI = [{ id: 'dopo3', tn: 2, res: RES, tasto: /Vedi le offerte/ }];/* il gioco riprende sul riepilogo solo dopo il terzo provino (src/17): i primi due, piu' corti, li ha visti la sonda di percorso */
const SCHERMI = [{ id: '384x758', w: 384, h: 758, t: '' }, { id: '360x640-130', w: 360, h: 640, t: '30' }];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const esito = {};
try {
  for (const braccio of ['verde', 'rosso']) {
    const mot = [];
    for (const sc of SCHERMI) for (const c of CASI) {
      const page = await browser.newPage({ viewport: { width: sc.w, height: sc.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await installCdnRoutes(page);
      await page.addInitScript(([pl, c, t, r]) => { window.__CPM_GLB = false; window.__CPM_RIEPILOGO915 = 1; if (r) window.__CPM_NO_G1641 = 1;
        if (!sessionStorage.getItem('p1641')) { localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1'); if (t) localStorage.setItem('cpm-testo-grande', t);
          localStorage.setItem('cpm-trial-prog', JSON.stringify({ ph: 'trial', p: pl, tn: c.tn, res: c.res, opps: ['t_reg', 't_acc', 't_rap'], slot: 0 })); sessionStorage.setItem('p1641', '1'); } },
        [P, { tn: c.tn, res: c.res }, sc.t, braccio === 'rosso']);
      await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForSelector('[data-cpm="provino-post"]', { timeout: 90000 }); await sleep(1500);
      const m = await page.evaluate((src) => { const R = new RegExp(src, 'i');
        const b = [...document.querySelectorAll('[data-cpm="provino-post"] button')].find(x => R.test(x.innerText)); if (!b) return null;
        const r = b.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const hit = cy > 0 && cy < innerHeight ? document.elementFromPoint(cx, cy) : null;
        const caselle = [...document.querySelectorAll('[data-cpm="provino-post"] div')].filter(d => /^(Gol|Assist|Voto)$/i.test((d.innerText || '').trim())).length;
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: innerHeight, colpito: !!(hit && b.contains(hit)), caselle }; }, c.tasto.source);
      await page.screenshot({ path: path.join(FOTO, `${braccio}-${c.id}-${sc.id}.png`) });
      await page.close();
      const nome = `${sc.id} ${c.id}`;
      if (!m) { mot.push(`${nome}: tasto non trovato`); continue; }
      console.log(`  ${braccio} ${nome}: tasto ${m.top}-${m.bottom} su ${m.h} px, ${m.colpito ? 'toccabile' : 'NON toccabile'}, caselle ${m.caselle}`);
      if (m.bottom > m.h || m.top < 0 || !m.colpito) mot.push(`${nome}: tasto fuori schermo o coperto (${m.top}-${m.bottom}/${m.h})`);
      if (c.id === 'dopo3' && m.caselle > 0) mot.push(`${nome}: ci sono ancora le caselle del solo terzo provino`);
    }
    esito[braccio] = mot; console.log(`[${braccio}] ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
  }
} finally { await browser.close(); srv.close(); }
const ok = esito.verde.length === 0 && esito.rosso.length > 0;
console.log(ok ? 'provino-1641: VERDE (verde passa, rosso bocciato)' : 'provino-1641: ROSSO');
process.exit(ok ? 0 : 1);
