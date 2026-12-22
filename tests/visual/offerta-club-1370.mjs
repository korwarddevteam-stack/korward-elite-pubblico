#!/usr/bin/env node
/* [giro 1370 · PO-1597] GUARDIANO «la situazione del club nell'offerta si legge su una riga per cifra».
   Censimento 1246 rifatto (360 px, testo +30%): nel riquadro «La situazione del club» dell'offerta i quattro numeri stavano in quattro
   colonne strette e andavano a capo a meta' («11ª su / 18», «7 · 5 / · 8», etichetta «V · N / · P»). Apre l'offerta vera (forceOffer)
   per i club di tutte le leghe a 360x800 (testo +30% e normale), 412x915 (+30% e normale), e su `club-situazione23` pretende: ogni
   cifra e ogni etichetta su una riga sola, niente fuori dalla sua casella. Rosso (--rosso, __CPM_NO_G1370): deve cadere a 360 col
   testo grande. CPM_FOTO=1 scrive una foto per taglia in out/offerta-club-1370/. Uso: node offerta-club-1370.mjs [--rosso] */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/offerta-club-1370'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 21, age: 21, ovr: 74, tutorialDone: true, hasAgent: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const CONF = [['360g', 360, 800, '30'], ['360n', 360, 800, '0'], ['412g', 412, 915, '30'], ['412n', 412, 915, '0']];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = await Promise.all(CONF.map(async ([nome, w, h, t]) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1370 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  const r = await page.evaluate(async () => {
    const C = window.__CPM_CAREER; C.dismiss(); const fr = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const perLega = new Map(); CLUBS.forEach(c => { const k = c.lg; const a = perLega.get(k) || []; if (a.length < 4) a.push(c.id); perLega.set(k, a); });
    const ids = [...perLega.values()].flat(); const rotti = []; let visti = 0, primo = null;
    const righe = (el) => { const tn = [...el.childNodes].filter(n => n.nodeType === 3); if (!tn.length) return 1; const rg = document.createRange(); rg.selectNodeContents(el); return new Set([...rg.getClientRects()].map(q => Math.round(q.top))).size; };
    for (const id of ids) {
      C.forceOffer(id); await fr(); await fr(); await fr();
      const g = document.querySelector('[data-cpm="club-situazione23"] [data-cpm="situazione1370"]') || document.querySelector('[data-cpm="club-situazione23"] > div:nth-child(2)'); if (!g) continue; visti++;
      if (!primo) primo = id;
      for (const cell of g.children) for (const el of cell.children) {
        const n = righe(el); const fuori = el.scrollWidth > el.clientWidth + 0.5 || el.getBoundingClientRect().right > cell.getBoundingClientRect().right + 1;
        if (n > 1 || fuori) rotti.push(el.innerText.replace(/\s+/g, ' ') + (fuori ? ' (fuori)' : ' (' + n + ' righe)'));
      }
    }
    return { tot: ids.length, visti, rotti, primo, col: document.querySelector('[data-cpm="club-situazione23"] > div:nth-child(2)') ? getComputedStyle(document.querySelector('[data-cpm="club-situazione23"] > div:nth-child(2)')).gridTemplateColumns.split(' ').length : 0 };
  });
  if (process.env.CPM_FOTO && r.primo) { await page.evaluate(id => window.__CPM_CAREER.forceOffer(id), r.primo); await sleep(500);
    await page.evaluate(() => document.querySelector('[data-cpm="club-situazione23"]')?.scrollIntoView({ block: 'center' })); await sleep(300);
    await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${nome}.png` }); }
  await ctx.close();
  const uniq = [...new Set(r.rotti)];
  const ok = r.visti >= Math.min(20, r.tot) && !r.rotti.length && !err.length;
  console.log(`${nome}: ${r.visti}/${r.tot} offerte con la situazione · colonne ${r.col} · caselle a capo o fuori ${r.rotti.length}${uniq.length ? ' (' + uniq.slice(0, 4).join(' | ') + ')' : ''}${err.length ? ' · errori ' + err[0].slice(0, 100) : ''}`);
  return { ok, cade: r.rotti.length > 0 };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti[0].cade; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
