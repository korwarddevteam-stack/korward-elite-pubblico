#!/usr/bin/env node
/* [giro 1373 · PO-1600] GUARDIANO «nel tabellone e nella striscia della partita si legge tutto».
   Misura 1373 (partita di carriera, testo +30%): il nome della competizione sotto il minuto aveva un tetto di 118 px
   («PREMIER DIVI…» a 360 e a 412), e nella striscia delle statistiche l'xG «0,00 · 0,11» andava a capo a 360.
   Gioca la partita di carriera vera (salvataggio S12) a 360x740 e 412x915, testo normale e grande. In gioco fluido scrive nel
   DOM, per misurarli, i nomi di competizione piu' lunghi del gioco e i valori piu' larghi della striscia, e pretende:
   nome intero (niente puntini), ogni valore su una riga, la striscia senza scorrimento, sigle delle squadre intere.
   Rosso (--rosso, __CPM_NO_G1373): deve cadere. Uso: node tabellone-1373.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const CASI = [['360g', 360, 740, true], ['412g', 412, 915, true], ['360n', 360, 740, false], ['412n', 412, 915, false]];
const NOMI = ['Premier Division', 'Ligue Nationale 2', 'Deutsche Liga 2', 'Liga Anatolica', '⭐ KCC', '🌍 Mondiale', '🏆 Coppa', 'Fine partita'];
const VAL = { possesso: '75% · 25%', tiri: '18 · 12', 'in porta': '9 · 7', xg: '2,35 · 1,80' };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function caso([nome, w, h, grande]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, r, g]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1373 = 1; localStorage.setItem('cpm-match-speed', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); if (g) localStorage.setItem('cpm-testo-grande', '30'); }, [save, ROSSO, grande]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2000);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  for (let i = 0; i < 16; i++) { if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing')) break;
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui|Avanti|Salta e gioca|Salta formazioni e ingresso/i.test(b.textContent || '') && !/Chiudi la stagione|Vivi la Settimana/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(900); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 40000 }).catch(() => {});
  await sleep(6000);
  if (process.env.CPM_FOTO) { fs.mkdirSync('out/tabellone-1373', { recursive: true }); await page.screenshot({ path: `out/tabellone-1373/${ROSSO ? 'rosso' : 'verde'}-${nome}.png` }); }
  try { await page.click('[data-cpm="pausa475"]', { timeout: 3000 }); } catch (e) {} await sleep(600);
  const r = await page.evaluate(([NOMI, VAL]) => {
    const out = { tagli: [], capo: [], scorre: false, sigle: [], trovato: false };
    const tag = document.querySelector('[data-cpm="comp1373"]') || [...document.querySelectorAll('div')].find(d => d.style.maxWidth === '118px' && d.style.textOverflow === 'ellipsis');
    if (tag) { out.trovato = true; const t0 = tag.textContent;
      for (const n of NOMI) { tag.textContent = n; if (tag.scrollWidth > tag.clientWidth + 1) out.tagli.push(n); } tag.textContent = t0; }
    const st = document.querySelector('[data-cpm="striscia918"]');
    if (st) { const cel = st.children[1] ? [...st.children[1].children] : [];
      for (const c of cel) { const lab = (c.children[0]?.textContent || '').toLowerCase(); const v = c.children[1]; if (!v) continue; const v0 = v.innerHTML;
        const nv = VAL[lab]; if (nv) { const p = nv.split(' · '); v.children[0].textContent = p[0]; v.children[2].textContent = p[1]; }
        const fs = parseFloat(getComputedStyle(v).fontSize); if (v.getBoundingClientRect().height > fs * 1.75) out.capo.push(lab);
        const l = c.children[0]; if (l.getBoundingClientRect().height > parseFloat(getComputedStyle(l).fontSize) * 1.75) out.capo.push('etichetta ' + lab); }
      if (st.scrollWidth > st.clientWidth + 1 || (st.children[1] && st.children[1].scrollWidth > st.children[1].clientWidth + 1)) out.scorre = true; }
    for (const s of ['scudo-casa', 'scudo-ospiti']) { const e = document.querySelector(`[data-cpm="${s}"]`); if (e && e.scrollWidth > e.clientWidth + 1) out.sigle.push(s); }
    return out;
  }, [NOMI, VAL]);
  await ctx.close();
  const ok = r.trovato && !r.tagli.length && !r.capo.length && !r.scorre && !r.sigle.length && !err.length;
  console.log(`${nome}: nomi tagliati ${r.tagli.length ? r.tagli.join(', ') : 0} · a capo ${r.capo.length ? r.capo.join(', ') : 0} · striscia che scorre ${r.scorre ? 'si' : 'no'} · sigle strette ${r.sigle.length}${r.trovato ? '' : ' · ETICHETTA NON TROVATA'}${err.length ? ' · errori ' + err[0].slice(0, 90) : ''}`);
  return { ok, giudicato: r.trovato };
}
const esiti = await Promise.all(CASI.map(caso)); await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => e.giudicato && !e.ok); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede il difetto'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CASI.length ? `VERDE: PASSA (${n}/${CASI.length})` : `VERDE: CADE (${n}/${CASI.length})`); process.exit(n === CASI.length ? 0 : 1);
