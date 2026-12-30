#!/usr/bin/env node
/* [giro 3838 · Antonio 30/12 09:01 «Il campo sembra deformato»] GUARDIANO — IL CAMPO DELLE FORMAZIONI SI LEGGE.
   Carriera di prova (save-1540), interfaccia nuova, i moduli piu' affollati (__CPM_MOD3838: 3-5-2, 4-2-3-1, 5-3-2) a 360x640, 412x915 e PC.
   Sul telefono si guardano tutte e due le meta' campo (scheda «Avversari»). Per ogni giocatore sul campo [data-g3838]:
   verde: il cognome [data-nome3838] non e' coperto dal volto di nessun altro, non finisce coi puntini, volto e cognome stanno dentro il prato
          [data-vero3838], il campo ha il rapporto dichiarato (data-asp3838, scarto < 3%), 11 per squadra.
   Ogni vista ha anche il volto minimo (telefono 30 px, PC 34) e il cognome mai sopra il proprio volto.
   rosso (CPM_ROSSO=1 → __CPM_NO_G3838L, volti senza il limite del passo e cognomi senza stringere): deve trovare nomi coperti o tagliati. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = !!process.env.CPM_ROSSO;
const MOD = [['3-5-2', '4-2-3-1'], ['4-2-3-1', '5-3-2'], ['5-3-2', '3-5-2']];
const DIM = process.env.DIM ? JSON.parse(process.env.DIM) : [[360, 640], [412, 915], [1272, 1078]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let difetti = 0, giudicati = 0;
const leggi = page => page.evaluate(() => {
  const cv = document.querySelector('[data-vero3838]'); if (!cv) return null; const C = cv.getBoundingClientRect();
  const G = [...cv.querySelectorAll('[data-g3838]')].map(g => { const f = g.querySelector('[data-tondo3838]') || g.querySelector('[data-cpm-figurina]'); const nm = g.querySelector('[data-nome3838]');
    return { f: f && f.getBoundingClientRect().toJSON(), n: nm && nm.getBoundingClientRect().toJSON(), t: nm ? nm.innerText : '', cut: nm ? (getComputedStyle(nm).textOverflow === 'ellipsis' && nm.scrollWidth > nm.clientWidth + 1) : true }; });
  const inter = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const dentro = r => r.left >= C.left - 1 && r.right <= C.right + 1 && r.top >= C.top - 1 && r.bottom <= C.bottom + 1;
  const err = [];
  G.forEach((g, i) => { if (!g.f || !g.n) { err.push('manca volto o nome ' + i); return; }
    if (g.cut) err.push('cognome coi puntini: ' + g.t);
    if (inter(g.n, g.f) > 4) err.push('cognome sopra il proprio volto: ' + g.t);
    if (!dentro(g.f)) err.push('volto fuori dal prato: ' + g.t); if (!dentro(g.n)) err.push('cognome fuori dal prato: ' + g.t);
    G.forEach((h, j) => { if (j !== i && h.f && inter(g.n, h.f) > 4) err.push('cognome ' + g.t + ' coperto dal volto di ' + h.t + (window.__DBG3838 ? ' ' + JSON.stringify({ n: [g.n.left, g.n.right, g.n.top, g.n.bottom].map(Math.round), f: [h.f.left, h.f.right, h.f.top, h.f.bottom].map(Math.round), gf: [g.f.top, g.f.bottom].map(Math.round) }) : '')); }); });
  return { n: G.length, vmin: Math.min(...G.filter(g => g.f).map(g => Math.min(g.f.width, g.f.height))), asp: Math.abs(C.width / C.height / parseFloat(cv.getAttribute('data-asp3838')) - 1), err };
});
for (const [W, H] of DIM) for (const [noi, loro] of MOD) {
  const mob = W < 900;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_MOD3838 = { noi: o.noi, loro: o.loro }; if (o.dbg) window.__DBG3838 = 1; if (o.r) window.__CPM_NO_G3838L = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO, noi, loro, dbg: !!process.env.DBG });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-vero3838]'), null, { timeout: 20000 });
  await sleep(2500);
  const viste = [await leggi(page)];
  if (mob) { await page.locator('[role="tab"]').nth(1).click(); await sleep(1500); viste.push(await leggi(page)); }
  fs.writeFileSync(`out/campo-3838-${ROSSO ? 'rosso' : 'verde'}-${W}-${noi}.png`, await page.screenshot());
  viste.forEach((v, k) => { const tag = `${W} ${noi}/${loro}${mob ? (k ? ' avversari' : ' noi') : ''}`;
    if (!v) { difetti++; console.log(`${tag}: campo non trovato`); return; } giudicati++;
    const att = mob ? 11 : 22; const e = [...v.err]; if (v.n !== att) e.push(`giocatori ${v.n} invece di ${att}`); if (v.asp >= 0.03) e.push('rapporto del campo sbagliato ' + v.asp.toFixed(3));
    const vm = mob ? 30 : 34; if (!(v.vmin >= vm)) e.push(`volto piu' piccolo ${Math.round(v.vmin)} px (minimo ${vm})`);
    if (errs.length) e.push('errori di pagina: ' + errs[0]);
    if (e.length) { difetti++; console.log(`${tag}: ${e.length} difetti · ${e.slice(0, 4).join(' | ')}`); } else console.log(`${tag}: a posto (volto minimo ${Math.round(v.vmin)} px)`); });
  await ctx.close();
}
await b.close(); srv.close();
let esito;
if (ROSSO) { esito = difetti > 0 ? 0 : 1; console.log(difetti > 0 ? `ROSSO VISTO: ${difetti} viste con difetti su ${giudicati}` : 'ROSSO NON VISTO'); }
else { esito = (difetti === 0 && giudicati === DIM.reduce((a, [w]) => a + (w < 900 ? 2 : 1) * MOD.length, 0)) ? 0 : 1; console.log(esito ? `ROSSO: ${difetti} viste con difetti` : `VERDE: ${giudicati} viste, nessun nome coperto, nessun volto fuori dal campo`); }
process.exit(esito);
