#!/usr/bin/env node
/* [giro 1301 · PO-1528] GUARDIANO «la scelta del mister in partita sta tutta a schermo».
   Censimento 1300 (partita vera, 360x740 col testo al 130%): la scheda della scelta (pop919, «Il mister», 35 s per decidere) era
   piu' alta dello schermo e centrata: la testa (chi parla) usciva in alto e la terza scelta in basso, senza poter scorrere.
   Gioca una partita vera del provino (pilota automatico seedato, come il censimento 1300), aspetta la prima scheda e misura
   a 360x740 col testo al 130%, a 360x740 al 100% e a 412x915 al 100%: la scheda intera dentro lo schermo (cima >= 0, fondo <= altezza),
   ogni scelta alta almeno 44 px, nessuno scorrimento orizzontale. Verde: tutte le taglie. Rosso (--rosso, __CPM_NO_G1301): la scheda
   di prima, deve cadere almeno a 360 col testo al 130%. CPM_FOTO=1 scrive le foto in out/pop-1301/. Uso: node pop-1301.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/pop-1301'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TAGLIE = [[360, 740, 130], [360, 740, 100], [412, 915, 100]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const esiti = [];
await Promise.all(TAGLIE.map(async ([w, h, pc], ti) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript((r) => { window.__CPM_GLB = false; window.__CPM_SCMS681 = 60000; if (r) window.__CPM_NO_G1301 = 1; }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Censo' + w });
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 1300, policy: 'seeded', tickMs: 300 }));
  const vista = await page.waitForFunction(() => !!document.querySelector('[data-cpm="pop919"] [data-cpm="finestra230"]'), null, { timeout: 400000, polling: 300 }).then(() => true).catch(() => false);
  await sleep(1500);
  const m = vista ? await page.evaluate(() => {
    const c = document.querySelector('[data-cpm="pop919"] [data-cpm="finestra230"]').getBoundingClientRect();
    const bt = [...document.querySelectorAll('[data-cpm="pop919"] button')].map(x => Math.round(x.getBoundingClientRect().height));
    return { cima: Math.round(c.top), fondo: Math.round(c.bottom), H: innerHeight, bt, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      testo: (document.querySelector('[data-cpm="pop919"]').innerText || '').replace(/\s+/g, ' ').slice(0, 60) };
  }) : null;
  if (vista && process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${pc}.png` });
  const ok = !!m && m.cima >= 0 && m.fondo <= m.H && m.bt.length >= 2 && Math.min(...m.bt) >= 44 && m.oriz <= 0 && !err.length;
  esiti[ti] = ok;
  righe[ti] = (`${w}x${h} testo ${pc}%: ${vista ? `scheda ${m.cima}-${m.fondo} su ${m.H} px · scelte ${m.bt.join('/')} px · «${m.testo}»` : 'scheda MAI apparsa (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await ctx.close();
}));
await b.close(); srv.close();
righe.forEach(r => console.log(r));
const n = esiti.filter(Boolean).length;
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = n === TAGLIE.length; console.log(ok ? `VERDE: PASSA (${n}/${TAGLIE.length})` : `VERDE: CADE (${n}/${TAGLIE.length})`); process.exit(ok ? 0 : 1);
