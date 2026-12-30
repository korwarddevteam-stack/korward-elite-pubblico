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
const inCasa = S => { const c = JSON.parse(JSON.stringify(S)); const p = c.player || c; const i = (p.calendar || []).findIndex(x => !x.played); const prev = p.calendar.filter(x => x.played).pop(); if (i >= 0 && p.calendar[i + 1] && p.calendar[i + 1].isHome) { Object.assign(p.calendar[i], { played: true, result: prev && prev.result }); p.week = p.calendar[i + 1].week; } return c; };/* in casa: la partita dopo (in casa nel calendario) */
const MOD = [['3-5-2', '4-2-3-1'], ['4-2-3-1', '5-3-2'], ['5-3-2', '3-5-2']];
const DIM = process.env.DIM ? JSON.parse(process.env.DIM) : [[360, 640], [412, 915], [1272, 1078]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let difetti = 0, giudicati = 0;
const leggi = page => page.evaluate(() => {
  const cv = document.querySelector('[data-vero3838]'); if (!cv) return null; const C = cv.getBoundingClientRect();
  const G = [...cv.querySelectorAll('[data-g3838]')].map(g => { const f = g.querySelector('[data-tondo3838]') || g.querySelector('[data-cpm-figurina]'); const nm = g.querySelector('[data-nome3838]');
    return { td: !!g.querySelector('[data-tondo3838]'), f: f && f.getBoundingClientRect().toJSON(), n: nm && nm.getBoundingClientRect().toJSON(), t: nm ? nm.innerText : '', cut: nm ? (getComputedStyle(nm).textOverflow === 'ellipsis' && nm.scrollWidth > nm.clientWidth + 1) : true }; });
  const inter = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const dentro = r => r.left >= C.left - 1 && r.right <= C.right + 1 && r.top >= C.top - 1 && r.bottom <= C.bottom + 1;
  const err = [];
  G.forEach((g, i) => { if (!g.f || !g.n) { err.push('manca volto o nome ' + i); return; }
    if (!g.td) err.push('figurina al posto del volto tondo: ' + g.t); /* [giro 3983] Antonio: niente figurine nelle formazioni */
    if (g.cut) err.push('cognome coi puntini: ' + g.t);
    if (inter(g.n, g.f) > 4) err.push('cognome sopra il proprio volto: ' + g.t);
    if (!dentro(g.f)) err.push('volto fuori dal prato: ' + g.t); if (!dentro(g.n)) err.push('cognome fuori dal prato: ' + g.t);
    G.forEach((h, j) => { if (j !== i && h.f && inter(g.n, h.f) > 4) err.push('cognome ' + g.t + ' coperto dal volto di ' + h.t + (window.__DBG3838 ? ' ' + JSON.stringify({ n: [g.n.left, g.n.right, g.n.top, g.n.bottom].map(Math.round), f: [h.f.left, h.f.right, h.f.top, h.f.bottom].map(Math.round), gf: [g.f.top, g.f.bottom].map(Math.round) }) : '')); }); });
  return { n: G.length, vmin: Math.min(...G.filter(g => g.f).map(g => Math.min(g.f.width, g.f.height))), asp: Math.abs(C.width / C.height / parseFloat(cv.getAttribute('data-asp3838')) - 1), err };
});
/* [giro 3838] lato giusto (duello e campo PC: «Tu» sotto il suo club, casa a sinistra) e tasti mai coperti (in cima e a fine pagina) */
const controlli = (page, casa, mob) => page.evaluate(async ({ casa, mob }) => {
  const out = []; const atteso = casa ? 'sinistra' : 'destra'; const meta = r => (r.left + r.right) / 2;
  const d = document.querySelector('[data-cpm="duello3838"]');
  if (d) { const R = d.getBoundingClientRect(); const t = [...d.querySelectorAll('*')].find(e => e.children.length === 0 && /^Tu\b/.test((e.textContent || '').trim()));
    if (!t) out.push('duello senza «Tu»'); else if ((meta(t.getBoundingClientRect()) > meta(R) ? 'destra' : 'sinistra') !== atteso) out.push('«Tu» nel duello dal lato sbagliato (atteso ' + atteso + ')'); } else out.push('duello non trovato');
  if (!mob) { const e = document.querySelector('[data-vero3838] [data-cpm="eroe339"]'); const C = document.querySelector('[data-vero3838]').getBoundingClientRect();
    if (e && (meta(e.getBoundingClientRect()) > meta(C) ? 'destra' : 'sinistra') !== atteso) out.push('la tua squadra sul campo dal lato sbagliato (atteso ' + atteso + ')'); }
  for (const pos of ['in cima', 'a fine pagina']) {
    const T = document.querySelector('[data-tasti3838]'); if (!T) { out.push('tasti non trovati'); break; }
    let sc = T.parentElement; while (sc && !(sc.scrollHeight > sc.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; sc = sc || document.scrollingElement;
    sc.scrollTop = pos === 'in cima' ? 0 : sc.scrollHeight; await new Promise(r => setTimeout(r, 500));
    for (const b of T.querySelectorAll('button')) { const r = b.getBoundingClientRect(); const el = document.elementFromPoint(meta(r), (r.top + r.bottom) / 2);
      if (!el || !b.contains(el)) out.push(pos + ': tasto «' + b.innerText.trim() + '» coperto'); }
    if (pos === 'in cima') { const Rt = T.getBoundingClientRect(); /* fra i tasti e il bordo dello schermo: fondo pieno (rettangolo dei tasti + ombra piena verso il basso), mai il campo */
      const m = /(-?\d+(?:\.\d+)?)px (-?\d+(?:\.\d+)?)px/.exec(getComputedStyle(T).boxShadow || ''); const copre = Rt.bottom + (m ? Math.max(0, +m[2]) : 0);
      const C = document.querySelector('[data-vero3838]'); const Rc = C && C.getBoundingClientRect();
      if (Rc && Math.min(Rc.bottom, innerHeight) - Math.max(Rc.top, copre) > 1) out.push('in cima: sotto i tasti si vede il campo (' + Math.round(copre) + '..' + Math.round(Math.min(Rc.bottom, innerHeight)) + ' px)'); }
    if (pos === 'a fine pagina') for (const B of T.querySelectorAll('button')) { const R = B.getBoundingClientRect();
      for (const f of document.querySelectorAll('[data-vero3838] [data-g3838] [data-nome3838], [data-vero3838] [data-g3838] [data-cpm-figurina]')) { const r = f.getBoundingClientRect(); if (Math.min(r.bottom, R.bottom + 6) - Math.max(r.top, R.top - 6) > 0 && Math.min(r.right, R.right) - Math.max(r.left, R.left) > 2) { out.push('a fine pagina un giocatore sotto i tasti o a meno di 6 px' + (window.__DBG3838 ? ' ' + JSON.stringify({ g: [r.top, r.bottom].map(Math.round), t: [R.top, R.bottom].map(Math.round), sc: sc === document.scrollingElement ? 'doc' : (sc.className || sc.tagName), st: sc.scrollTop, sh: sc.scrollHeight, ch: sc.clientHeight }) : '')); break; } } } }
  { let sc = document.querySelector('[data-tasti3838]'); while (sc && !(sc.scrollHeight > sc.clientHeight + 2)) sc = sc.parentElement; if (sc) sc.scrollTop = 0; } await new Promise(r => setTimeout(r, 300)); return out; }, { casa, mob });
const CASI = process.env.SOLO_CASA ? [[...MOD[0], true]] : [...MOD.map(m => [...m, false]), [...MOD[0], true]];
for (const [W, H] of DIM) for (const [noi, loro, casa] of CASI) {
  const mob = W < 900;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.no3839) window.__CPM_NO_G3839 = 1; window.__CPM_MOD3838 = { noi: o.noi, loro: o.loro }; if (o.r) { window.__CPM_NO_G3983F = 1; window.__CPM_NO_G3838A = 1; window.__CPM_NO_G3838T = 1; window.__CPM_NO_G3838D = 1; } if (o.dbg) window.__DBG3838 = 1; if (o.r) window.__CPM_NO_G3838L = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: casa ? inCasa(SAVE) : SAVE, r: ROSSO, noi, loro, dbg: !!process.env.DBG, no3839: !!process.env.CPM_NO3839 });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  try { await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); } catch (e) { fs.writeFileSync('out/campo-3838-bloccata.png', await page.screenshot()); throw e; } await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-vero3838]'), null, { timeout: 20000 });
  await sleep(2500);
  if (process.env.FOTO) { fs.mkdirSync(process.env.FOTO, { recursive: true }); const nm = `${process.env.FOTO}/${mob ? 'telefono' : 'pc'}-${W}-${noi}-${casa ? 'casa' : 'trasferta'}`; /* FOTO=dir: schermata ferma in cima e a fine pagina */
    for (const pos of ['cima', 'fine']) { await page.evaluate(p => { let sc = document.querySelector('[data-tasti3838]'); while (sc && !(sc.scrollHeight > sc.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; sc = sc || document.scrollingElement; sc.scrollTop = p === 'cima' ? 0 : sc.scrollHeight; }, pos); await sleep(700); fs.writeFileSync(`${nm}-${pos}.png`, await page.screenshot()); } }
  if (process.env.DBG) console.log("M3839", JSON.stringify(await page.evaluate(() => window.__M3839 || null)));
  const extra = await controlli(page, casa, mob);
  const viste = [await leggi(page)];
  if (mob) { await page.locator('[role="tab"]').nth(1).click(); await sleep(1500); viste.push(await leggi(page)); }
  if (mob && process.env.FOTO) { const nm = `${process.env.FOTO}/telefono-${W}-${noi}-${casa ? 'casa' : 'trasferta'}-avversari`; for (const pos of ['cima', 'fine']) { await page.evaluate(p => { let sc = document.querySelector('[data-tasti3838]'); while (sc && !(sc.scrollHeight > sc.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; sc = sc || document.scrollingElement; sc.scrollTop = p === 'cima' ? 0 : sc.scrollHeight; }, pos); await sleep(700); fs.writeFileSync(`${nm}-${pos}.png`, await page.screenshot()); } }
  fs.writeFileSync(`out/campo-3838-${ROSSO ? 'rosso' : 'verde'}-${W}-${noi}${casa ? '-casa' : ''}.png`, await page.screenshot());
  viste.forEach((v, k) => { const tag = `${W} ${noi}/${loro}${casa ? ' in casa' : ' fuori'}${mob ? (k ? ' avversari' : ' noi') : ''}`;
    if (!v) { difetti++; console.log(`${tag}: campo non trovato`); return; } giudicati++;
    const att = mob ? 11 : 22; const e = [...v.err]; if (v.n !== att) e.push(`giocatori ${v.n} invece di ${att}`); if (v.asp >= 0.03) e.push('rapporto del campo sbagliato ' + v.asp.toFixed(3));
    const vm = mob ? 30 : 34; if (!(v.vmin >= vm)) e.push(`volto piu' piccolo ${Math.round(v.vmin)} px (minimo ${vm})`);
    if (errs.length) e.push('errori di pagina: ' + errs[0]); if (!k) e.push(...extra);
    if (e.length) { difetti++; console.log(`${tag}: ${e.length} difetti · ${e.slice(0, 4).join(' | ')}`); } else console.log(`${tag}: a posto (volto minimo ${Math.round(v.vmin)} px)`); });
  await ctx.close();
}
await b.close(); srv.close();
let esito;
if (ROSSO) { esito = difetti > 0 ? 0 : 1; console.log(difetti > 0 ? `ROSSO VISTO: ${difetti} viste con difetti su ${giudicati}` : 'ROSSO NON VISTO'); }
else { esito = (difetti === 0 && giudicati === DIM.reduce((a, [w]) => a + (w < 900 ? 2 : 1) * CASI.length, 0)) ? 0 : 1; console.log(esito ? `ROSSO: ${difetti} viste con difetti` : `VERDE: ${giudicati} viste, nessun nome coperto, nessun volto fuori dal campo`); }
process.exit(esito);
