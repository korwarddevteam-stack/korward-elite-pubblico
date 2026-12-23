#!/usr/bin/env node
/* [giro 1305 · PO-1532] GUARDIANO «il nome del club che offre non si spezza a meta' parola».
   Censimento 1305: nella fascia dell'offerta ufficiale (offerta-v2) il nome del club andava a capo con overflowWrap:anywhere; sui 252
   club, a 360 px, 58 nomi spezzati col testo al 130% e 7 col testo normale («FC SAMPIERDA / RENA»). Apre l'offerta vera (forceOffer)
   per OGNI club a 360x800 (testo +30% e normale) e 412x915, e su `offerta-nome1305` pretende: nessuna parola spezzata (Range parola
   per parola), al massimo due righe, niente fuori dalla colonna. Rosso (--rosso, __CPM_NO_G1305): deve cadere.
   Uso: node offerta-nomi-1305.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 21, age: 21, ovr: 74, tutorialDone: true, hasAgent: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const CONF = [['360g', 360, 800, '30'], ['360n', 360, 800, '0'], ['412n', 412, 915, '0']];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = await Promise.all(CONF.map(async ([nome, w, h, t]) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1305 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  const r = await page.evaluate(async () => {
    const C = window.__CPM_CAREER; C.dismiss(); const fr = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const ids = [...new Map(CLUBS.map(c => [c.n, c.id])).values()]; const bad = [], tre = [], fuori = []; let visti = 0;
    for (const id of ids) {
      C.forceOffer(id); await fr(); await fr(); await fr();
      const el = document.querySelector('[data-cpm="offerta-nome1305"]'); if (!el) continue; visti++;
      const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2; const tn = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null;
      if (tn) { const re = /\S+/g; let x; while ((x = re.exec(tn.data))) { const rg = document.createRange(); rg.setStart(tn, x.index); rg.setEnd(tn, x.index + x[0].length); if (new Set([...rg.getClientRects()].map(q => Math.round(q.top))).size > 1) { bad.push(tn.data); break; } } }
      if (el.getBoundingClientRect().height > lh * 2 + 2) tre.push(el.innerText); if (el.scrollWidth > el.clientWidth + 0.5) fuori.push(el.innerText);
    }
    return { tot: ids.length, visti, bad, tre, fuori };
  });
  await ctx.close();
  const ok = r.visti === r.tot && !r.bad.length && !r.tre.length && !r.fuori.length && !err.length;
  console.log(`${nome}: ${r.visti}/${r.tot} offerte · spezzati ${r.bad.length} · oltre 2 righe ${r.tre.length} · fuori ${r.fuori.length}${r.bad.length ? ' (' + r.bad.slice(0, 4).join(' | ') + ')' : ''}${err.length ? ' · errori ' + err[0].slice(0, 100) : ''}`);
  return { ok, cade: r.bad.length > 0 };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
