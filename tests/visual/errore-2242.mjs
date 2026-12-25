#!/usr/bin/env node
/* [giro 2242 · PO-2469] SONDA dell'errore di pagina in partita visto da piede-1371 («reading 'position'»): stessa partita (provino, stesso nome e
   seme, 412x915 col testo +30% e 360x740 insieme), ripetuta. Di ogni errore scrive testo, fase, minuto e pila completa col codice intorno.
   Uso: GIRI=10 node errore-2242.mjs [minuti massimi]. INIT='{"__CPM_...":true}' aggiunge interruttori. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const GIRI = +(process.env.GIRI || 5), init = JSON.parse(process.env.INIT || '{}'), CONF = [['412g', 412, 915, true], ['360n', 360, 740, false]];
const srv = await startServer(), port = srv.address().port, conto = {}; let giocate = 0;
for (let g = 1; g <= GIRI; g++) {
  const b = await launchBrowser();
  await Promise.all(CONF.map(async ([nome, w, h, grande]) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
    const page = await ctx.newPage(), err = [], t0 = Date.now(); let fine = false;
    page.on('pageerror', e => err.push({ s: Math.round((Date.now() - t0) / 1000), t: e.message, p: e.stack || '' }));
    try {
      await page.addInitScript(i => { window.__CPM_GLB = false; Object.assign(window, i); window.__ERR2242 = []; window.addEventListener('error', () => { try { window.__ERR2242.push([window.__CPM_PHASE && window.__CPM_PHASE(), JSON.stringify((window.__CPM_STATE && window.__CPM_STATE()) || null).slice(0, 300)]); } catch (e) {} }); }, init);
      await openMatch(page, port, { skipLoadAll: true, name: 'Piede' + w });
      if (grande) await page.evaluate(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); });
      await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 1300, policy: 'seeded', tickMs: 300 }));
      fine = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'ended', null, { timeout: 300000 }).then(() => true).catch(() => false);
      await sleep(3000); if (fine) giocate++;
      const st = await page.evaluate(() => window.__ERR2242).catch(() => []);
      console.log(`giro ${g} ${nome}: ${fine ? 'finita' : 'NON finita'} in ${Math.round((Date.now() - t0) / 1000)} s · errori ${err.length}`);
      for (const e of err.slice(0, 1)) { conto[e.t] = (conto[e.t] || 0) + 1; console.log(`  «${e.t}» a ${e.s} s · ${JSON.stringify(st[0] || null)}\n${e.p.split('\n').slice(0, 7).join('\n')}`);
        const m = e.p.match(/:(\d+):(\d+)\)?/); if (m) console.log('  CODICE: ' + await page.evaluate(async ([r, c]) => { const L = (await (await fetch(location.href)).text()).split('\n'); const s = L[r - 1] || ''; return s.length > 600 ? s.slice(Math.max(0, c - 260), +c + 160) : L.slice(r - 3, +r + 1).join('\n'); }, [+m[1], +m[2]]).catch(x => String(x.message).slice(0, 80))); }
    } catch (e) { console.log(`giro ${g} ${nome}: non giudicata: ${String(e.message).slice(0, 160)}`); }
    await ctx.close();
  }));
  await b.close();
}
srv.close(); console.log(`TOTALE: partite finite ${giocate}/${GIRI * 2} · errori ${JSON.stringify(conto)}`);
