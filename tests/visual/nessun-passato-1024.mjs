#!/usr/bin/env node
/* [giro 1024 · PO-1213 — Antonio 15/12 «Domanda fuori luogo, ancora deve iniziare il campionato»] GUARDIANO: a campionato non iniziato
   (nessuna gara di lega giocata, nessuna partita registrata in stagione) ne' il rilancio ne' la domanda della settimana parlano di ultime
   partite, classifica, punti, «oggi» o stagione «finora». A campionato iniziato il rilancio «cosa cambieresti» resta possibile.
   Rosso: CPM_ROSSO_G1024=1 → __CPM_NO_G1024 → DEVE uscire 1. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO_G1024 === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
let out = null;
try {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
  await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1024 = 1; }, ROSSO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof campionatoNonIniziato1024 === 'function' && typeof rilancio24 === 'function' && typeof pickInterviewByCtx === 'function', null, { timeout: 60000 });
  out = await page.evaluate(() => {
    const cal = played => Array.from({ length: 38 }, (_, i) => ({ week: i + 2, type: 'league', played: played > i }));
    const base = { name: 'T', season: 1, week: 1, proStatus: 'pro', age: 24, form: 70, morale: 70, club: { id: 'k1', n: 'Mio' } };
    const nuovo = { ...base, calendar: cal(0), matchHistory: [] };
    const iniziato = { ...base, week: 6, calendar: cal(4), matchHistory: [{ season: 1, week: 2 }] };
    const PAS = /ultim[eio] (?:\w+ )?(?:partit|gare|giornat)|classifica|punti|finora|periodo recente|partita di oggi|\boggi\b|stasera|di fila|in campionato/i;
    const res = { flagNuovo: campionatoNonIniziato1024(nuovo), flagIniziato: campionatoNonIniziato1024(iniziato), rilNuovo: 0, rilIniz: 0, tot: 0, setNuovo: 0, setTot: 0, setIniz: 0 };
    for (const tone of ['diretto', 'diplomatico', 'umile']) for (let s = 0; s < 200; s++) {
      res.tot++;
      const a = rilancio24(tone, 'q' + s, campionatoNonIniziato1024(nuovo) ? { nonIniziato: true } : null);
      if (PAS.test(a.q + ' ' + a.a.map(x => x.txt).join(' '))) res.rilNuovo++;
      const b = rilancio24(tone, 'q' + s, null);
      if (/cambieresti da domani/.test(b.q)) res.rilIniz++;
    }
    for (let s = 0; s < 300; s++) {
      res.setTot++;
      const a = pickInterviewByCtx({ ...nuovo, week: 1 + (s % 4) }); if (a && PAS.test(a.q.q + ' ' + a.q.a.map(x => x.txt).join(' '))) res.setNuovo++;
      const b = pickInterviewByCtx(iniziato); if (b && PAS.test(b.q.q + ' ' + b.q.a.map(x => x.txt).join(' '))) res.setIniz++;
    }
    return res;
  });
} finally { await browser.close(); srv.close(); }
console.log(JSON.stringify(out));
const f = [];
if (!out.flagNuovo) f.push('campionato nuovo non riconosciuto');
if (out.flagIniziato) f.push('campionato iniziato segnato come non iniziato');
if (out.rilNuovo) f.push(out.rilNuovo + '/' + out.tot + ' rilanci con passato a campionato non iniziato');
if (out.setNuovo) f.push(out.setNuovo + '/' + out.setTot + ' domande settimanali con passato a campionato non iniziato');
if (!out.rilIniz) f.push('a campionato iniziato «cosa cambieresti» non esce piu\'');
console.log(f.length ? '✗ ' + f.join(' · ') : '✓ nessun-passato-1024 verde');
process.exit(f.length ? 1 : 0);
