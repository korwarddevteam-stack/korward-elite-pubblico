#!/usr/bin/env node
/* [bug carriera 30/12 · collaudo 825] GUARDIANO: NELL'INTESTAZIONE DELLA SCHEDA «TU» NESSUNA RIGA FINISCE (O COMINCIA) CON IL PUNTO SEPARATORE.
   «Italia · Attaccante ·» a fine riga: la riga sotto il nome andava a capo dopo il punto. Prova a 360x640, 384x758, 412x915 sul salvataggio di Salerno.
   Misura carattere per carattere (Range): un «·» visibile e' sbagliato se e' l'ultimo della sua riga o il primo.
   Rosso (CPM_ROSSO=1 → __CPM_NO_GTU825): il punto in fondo torna. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const d = JSON.parse(fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'));
const srv = await startServer(), b = await launchBrowser(), pe = [];
for (const [w, h] of [[360, 640], [384, 758], [412, 915]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; if (r) window.__CPM_NO_GTU825 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [d, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.getByText('Continua', { exact: false }).first().click();
  let r = null;
  for (let i = 0; i < 40 && !r; i++) { await sleep(1000);
    r = await page.evaluate(() => { const c = document.querySelector('[data-eroe2797] [data-cpm="eroe-sotto-825"]') || [...document.querySelectorAll('[data-eroe2797] span')].find(x => / · /.test(x.textContent || '') && !x.querySelector('span'));
      if (c) { const cl = c.getBoundingClientRect(); if (cl.width < 20) return null;
        const ch = []; const tw = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) for (let k = 0; k < n.data.length; k++) { if (/\s/.test(n.data[k])) continue; const g = document.createRange(); g.setStart(n, k); g.setEnd(n, k + 1); const q = g.getBoundingClientRect(); if (q.right <= cl.left + 0.5 || q.width === 0) continue; ch.push({ c: n.data[k], t: Math.round(q.top), l: q.left }); }
        const righe = {}; ch.forEach(x => (righe[x.t] = righe[x.t] || []).push(x)); const rs = Object.keys(righe).sort((a, b) => a - b).map(t => righe[t].sort((a, b) => a.l - b.l).map(x => x.c).join(''));
        return { rs, male: rs.filter(x => /^·|·$/.test(x)) }; }
      const t = [...document.querySelectorAll('button,[role="tab"],a')].find(x => /^\s*tu\s*$/i.test(x.innerText || '')); if (t) t.click(); return null; });
  }
  if (process.env.CPM_FOTO) await page.screenshot({ path: `/tmp/tu825-${w}${ROSSO ? '-r' : ''}.png` });
  ok(!!r && r.rs.length >= 1 && !r.male.length, `${w}x${h}: righe ${JSON.stringify(r && r.rs)}`);
  await ctx.close();
}
await b.close(); srv.close();
ok(!pe.length, 'nessun errore in pagina ' + pe.join(' | '));
if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso tu-825: ${guai.length} guai trovati` : 'ROSSO braccio rosso tu-825: il rosso non si vede'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO tu-825 (${guai.length}): ${guai.join(' · ')}` : 'VERDE tu-825'); process.exit(guai.length ? 1 : 0);
