#!/usr/bin/env node
/* SONDA del giro 1056 (PO-1259, ombra sotto il mento nelle riprese dal basso). Testimone _basso1056 (src/16) dentro misuraPelle240:
   camera sotto il mento che guarda in su, mediane L* delle facce rivolte in basso («sotto») e del davanti del viso («viso») nella resa e
   nel ritratto cotto. dL = sotto - viso (negativo = ombra). Partita vera (highlight) con sonda-1053.partitaFoto.
   Uso: node sonda-1056.mjs · CPM_ORE=night,day,dusk · CPM_FLAG=__CPM_NO_G1056 · CPM_FOTO=cartella · CPM_N=4 · CPM_ANG=35 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { partitaFoto } from './sonda-1053.mjs';
import fs from 'node:fs';
import { apriRitiro, attendiPronta, vaiAllaFoto } from './misura-489.mjs';
import { attendiTeste } from './misura-532.mjs';
const med = a => { const s = a.filter(x => x != null).sort((x, y) => x - y); return s.length ? +s[s.length >> 1].toFixed(1) : null; };
export async function basso(page, scena, opz = {}) {
  await page.evaluate(([s, fm, ang]) => { window.__CPM_G240W = { chiedi: true, scena: s, esiti: [], basso1056: true, ang1056: ang, foto1056: fm ? [] : null, fotoMax1056: fm || 0 }; }, [scena, opz.foto || 0, opz.ang ?? 35]);
  await page.waitForFunction(() => { const W = window.__CPM_G240W; return W && (W.esiti.length > 0 || W.errore); }, null, { timeout: 30000 }).catch(() => {});
  return page.evaluate(() => { const W = window.__CPM_G240W; const E = W && W.esiti[0]; if (!E) return { errore: (W && W.errore) || 'il testimone non ha risposto' };
    return { corpi: E.corpi.filter(c => c.nome && c.b1056).map(c => Object.assign({ nome: c.nome }, c.b1056)), foto: W.foto1056 || [] }; }); }
export async function partitaBasso(b, port, tod, flags, nPassate, opz = {}) {
  const corpi = [], foto = [];
  const r = await partitaFoto(b, port, tod, flags, nPassate, { raggio: 0.18, dopoPassata: async (p) => { const q = await basso(p, 'partita:', { foto: Math.max(0, (opz.foto || 0) - foto.length), ang: opz.ang });
    if (!q.errore) { for (const c of q.corpi) corpi.push(c); for (const f of q.foto) foto.push(f); } } });
  return { corpi, foto, passate: r.passate, err: r.err };
}

const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
async function apri(b, port, tod, flags, vp) {
  const ctx = await b.newContext({ viewport: vp || { width: 800, height: 450 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([o, f, tod]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; for (const k of f) window[k] = 1; localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, flags, tod]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1200); try { await p.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  return { ctx, p, err }; }
const cotte = (p, min, t) => p.waitForFunction((m) => { let n = 0, ok = 0; const sc = []; if (window.__CPM3D && window.__CPM3D.scene) sc.push(window.__CPM3D.scene); if (window.__CPM_PRES142 && window.__CPM_PRES142.men) for (const x of window.__CPM_PRES142.men) sc.push(x);
  for (const s of sc) s.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome) { n++; if (u.testa470 && u.testa470.pronta) ok++; } }); return n >= m && ok >= n - 1; }, min, { timeout: t || 180000 }).catch(() => {});
/* INGRESSO IN CAMPO: come misura-1046 (teste pronte in formazioni, CPU x6 per tenere la fila in scena) */
export async function walkBasso(b, port, tod, flags, opz = {}) { const { ctx, p, err } = await apri(b, port, tod, flags); const corpi = [], foto = [];
  try { await p.evaluate(() => window.__CPM_CAREER.playMatch()); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    const clic = (re) => p.evaluate((s) => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(q => new RegExp(s, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re).catch(() => false);
    let pre = false; for (let k = 0; k < 200; k++) { const f = await ph(); if (f === 'walkout') break;
      if (f === 'formations' && !pre) { pre = true; await p.waitForFunction(() => { const P = window.__CPM_PRE502; return P && P.chiesti >= 20 && P.pronti >= P.chiesti; }, null, { timeout: 300000 }).catch(() => {}); }
      await clic('Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await cotte(p, 20);
    for (let g = 0; g < 2; g++) { if (await ph() !== 'walkout') break; const q = await basso(p, 'partita:', { foto: Math.max(0, (opz.foto || 0) - foto.length), ang: opz.ang }); if (q.errore) { await sleep(500); continue; } corpi.push(...q.corpi); foto.push(...q.foto); await sleep(700); }
    return { corpi, foto, passate: 2, err: err.slice(0, 3) }; } finally { await ctx.close(); } }
/* SERATA DI PRESENTAZIONE (apriPresentazione come pelle-240) */
export async function serataBasso(b, port, tod, flags, opz = {}) { const { ctx, p, err } = await apri(b, port, tod, flags, { width: 375, height: 812 }); const corpi = [], foto = [];
  try { await p.evaluate(() => window.__CPM_CAREER.apriPresentazione(1));
    await p.waitForFunction(() => window.__CPM_PRES142 && window.__CPM_PRES142.men && window.__CPM_PRES142.men.length >= 2, null, { timeout: 90000 }).catch(() => {});
    await p.waitForFunction(() => window.__CPM_PRES142.men.every(m => { const h = m.userData && m.userData.cpmNativeHair; return h && h.applied; }), null, { timeout: 60000 }).catch(() => {});
    await p.waitForFunction(() => { let ok = 0; for (const m of window.__CPM_PRES142.men) m.traverse(o => { if (o.userData && o.userData.testa470 && o.userData.testa470.pronta) ok++; }); return ok >= 1; }, null, { timeout: 120000 }).catch(() => {}); await sleep(2500);
    for (let g = 0; g < 3; g++) { const q = await basso(p, 'presentazione', { foto: Math.max(0, (opz.foto || 0) - foto.length), ang: opz.ang }); if (q.errore) { await sleep(800); continue; } corpi.push(...q.corpi); foto.push(...q.foto); await sleep(1200); }
    return { corpi, foto, passate: 3, err: err.slice(0, 3) }; } finally { await ctx.close(); } }
/* RITIRO (foto di squadra, come sonda-1053.ritiroFoto) */
export async function ritiroBasso(b, port, tod, flags, opz = {}) { const w = { __CPM_GLB: true, __CPM_TOD: tod }; for (const f of flags) w[f] = 1; const { ctx, page, err } = await apriRitiro(b, port, w); const corpi = [], foto = [];
  try { await attendiPronta(page); await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.uomini.length && D.uomini.every(u => { const h = u.av.userData.cpmNativeHair; return h && h.applied; }); }, null, { timeout: 60000 }).catch(() => {});
    await vaiAllaFoto(page); await sleep(3000); await attendiTeste(page);
    for (let g = 0; g < 2; g++) { const q = await basso(page, 'ritiro', { foto: Math.max(0, (opz.foto || 0) - foto.length), ang: opz.ang }); if (q.errore) { await sleep(700); continue; } corpi.push(...q.corpi); foto.push(...q.foto); await sleep(1500); }
    return { corpi, foto, passate: 2, err: err.slice(0, 3) }; } finally { await ctx.close(); } }
export function riassunto(corpi) { const v = corpi.filter(c => c.dL != null);
  return { n: v.length, ombra: med(v.map(c => c.dL - c.dLrit)), dL: med(v.map(c => c.dL)), dLrit: med(v.map(c => c.dLrit)), sotto: med(v.map(c => c.sotto)), viso: med(v.map(c => c.viso)) }; }
if (import.meta.url === `file://${process.argv[1]}`) {
  const ORE = (process.env.CPM_ORE || 'night,day,dusk').split(','), FL = (process.env.CPM_FLAG || '').split(',').filter(Boolean), FOTO = process.env.CPM_FOTO || '', N = +(process.env.CPM_N || 4);
  const srv = await startServer(); const b = await launchBrowser();
  for (const tod of ORE) { const F = { partita: partitaBasso, ingresso: walkBasso, serata: serataBasso, ritiro: ritiroBasso }[process.env.CPM_SCENA || 'partita']; const r = await F(b, srv.address().port, tod, FL, N, { foto: FOTO ? 6 : 0, ang: process.env.CPM_ANG ? +process.env.CPM_ANG : undefined });
    if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); r.foto.forEach((f, i) => fs.writeFileSync(`${FOTO}/${tod}-${i}.jpg`, Buffer.from(f.img.split(',')[1], 'base64'))); }
    console.log(`${tod} ${FL.join(',')} passate ${r.passate} err ${r.err} ·`, JSON.stringify(riassunto(r.corpi)));
    if (process.env.CPM_DETT) for (const c of r.corpi.slice(0, 12)) console.log('  ', JSON.stringify(c)); }
  await b.close(); srv.close(); }
