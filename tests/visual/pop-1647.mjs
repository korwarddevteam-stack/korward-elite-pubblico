#!/usr/bin/env node
/* [giro 1647 · PO-1874] GUARDIANO «la scelta del mister sta tutta a schermo anche a 360x640 col testo grande del gioco».
   Percorso del tester (giro 1646): a 360x640 con cpm-testo-grande=30 la scheda «Il mister» (tre scelte con premio e rischio, 35 s)
   era alta 674 px: la terza scelta usciva dal bordo e il velo andava fatto scorrere. Partita vera del provino col pilota automatico
   seedato (come pop-1301), prima scheda del mister, misurata a 360x640 e 384x758 col testo grande: scheda intera dentro lo schermo,
   ogni scelta alta almeno 44 px. Rosso (--rosso, __CPM_NO_G1647): deve cadere a 360x640. CPM_FOTO=1 scrive le foto in out/pop-1647/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/pop-1647'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TAGLIE = [[360, 640, 30], [384, 758, 30]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const esiti = [];
await Promise.all(TAGLIE.map(async ([w, h, pc], ti) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([r, pc]) => { window.__CPM_GLB = false; window.__CPM_SCMS681 = 60000; if (r) window.__CPM_NO_G1647 = 1; try { localStorage.setItem('cpm-testo-grande', String(pc)); } catch (e) {} }, [ROSSO, pc]);
  await openMatch(page, port, { skipLoadAll: true, name: 'Censo' + w });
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
  righe[ti] = (`${w}x${h} testo grande +${pc}%: ${vista ? `scheda ${m.cima}-${m.fondo} su ${m.H} px · scelte ${m.bt.join('/')} px · «${m.testo}»` : 'scheda MAI apparsa (non giudicato)'}${err.length ? ' · errori ' + err.join(' | ') : ''} ${ok ? '✓' : '✗'}`);
  await ctx.close();
}));
await b.close(); srv.close();
righe.forEach(r => console.log(r));
const n = esiti.filter(Boolean).length;
if (ROSSO) { const cade = !esiti[0]; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = n === TAGLIE.length; console.log(ok ? `VERDE: PASSA (${n}/${TAGLIE.length})` : `VERDE: CADE (${n}/${TAGLIE.length})`); process.exit(ok ? 0 : 1);
