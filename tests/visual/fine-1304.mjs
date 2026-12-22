#!/usr/bin/env node
/* [giro 1304 · PO-1531] GUARDIANO «a fine partita il nome della squadra non si spezza a meta' parola e il tasto per andare avanti si vede».
   Sonda 1304: nel tabellone di fine partita («Zona Mista», fase ended) il nome andava a capo con overflowWrap:break-word e a 360 px
   col testo al 130% usciva «POLISPORTI / VA CENTRO». Gioca il provino col pilota automatico fino al fischio, a 360x740 col testo al
   130% e a 412x915 al 100%, e su ogni nome del tabellone (post-nome-squadra) pretende: nessuna parola spezzata su due righe (Range
   parola per parola), al massimo due righe, niente fuori dalla colonna; e il piede (piede202, «Risultati provino» / «Torna alla Home»)
   dentro lo schermo senza scorrere. Rosso (--rosso, __CPM_NO_G1304): devono cadere entrambe le cose a 360.
   CPM_FOTO=1 scrive le foto in out/fine-1304/. Uso: node fine-1304.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/fine-1304'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TAGLIE = [[360, 740, 130], [412, 915, 100]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
await Promise.all(TAGLIE.map(async ([w, h, pc], ti) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1304 = 1; }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Fine' + w });
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  const fine = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'ended' && document.querySelectorAll('[data-cpm="post-nome-squadra"]').length >= 2, null, { timeout: 480000, polling: 500 }).then(() => true).catch(() => false);
  await sleep(1500);
  const m = fine ? await page.evaluate(() => [...document.querySelectorAll('[data-cpm="post-nome-squadra"]')].map(el => {
    const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.15; const t = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null;
    const spezzate = []; if (t) { const re = /\S+/g; let x; while ((x = re.exec(t.data))) { const rg = document.createRange(); rg.setStart(t, x.index); rg.setEnd(t, x.index + x[0].length); const tops = new Set([...rg.getClientRects()].map(r => Math.round(r.top))); if (tops.size > 1) spezzate.push(x[0]); } }
    return { testo: el.innerText.replace(/\n/g, '/'), spezzate, righe: Math.round(el.scrollHeight / lh), fuori: el.scrollWidth > el.clientWidth + 0.5 };
  })) : null;
  const piede = fine ? await page.evaluate(() => { const p = document.querySelector('[data-cpm="piede202"]'); if (!p) return null; const r = p.getBoundingClientRect(); const bt = p.querySelector('button'); const q = bt && bt.getBoundingClientRect(); return { top: Math.round(r.top), bot: Math.round(r.bottom), H: innerHeight, tasto: bt ? bt.innerText.trim().slice(0, 24) : null, th: q ? Math.round(q.height) : 0 }; }) : null;
  const piedeOk = !!piede && piede.bot <= piede.H + 1 && piede.top >= 0 && piede.th >= 44;
  if (fine && process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  esiti[ti] = { ok: !!m && m.every(x => !x.spezzate.length && x.righe <= 2 && !x.fuori) && piedeOk && !err.length, cade: (!!m && m.some(x => x.spezzate.length)) && !piedeOk };
  righe[ti] = `${w}x${h} testo ${pc}%: ` + (m ? m.map(x => `«${x.testo}» ${x.righe} righe${x.spezzate.length ? ' SPEZZATA ' + x.spezzate.join(',') : ''}${x.fuori ? ' FUORI' : ''}`).join(' · ') : 'fischio finale MAI arrivato (non giudicato)') + (piede ? ` · piede ${piede.top}-${piede.bot} su ${piede.H} «${piede.tasto}» ${piedeOk ? '✓' : '✗'}` : '') + (err.length ? ' · errori ' + err.join('; ').slice(0, 120) : '');
  await ctx.close();
}));
await b.close(); srv.close();
righe.forEach(r => console.log(r));
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; const ok = n === TAGLIE.length; console.log(ok ? `VERDE: PASSA (${n}/${TAGLIE.length})` : `VERDE: CADE (${n}/${TAGLIE.length})`); process.exit(ok ? 0 : 1);
