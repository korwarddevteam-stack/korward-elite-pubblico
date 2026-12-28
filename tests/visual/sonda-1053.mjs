#!/usr/bin/env node
/* SONDA del giro 1053 (PO-1256, volti in partita al tramonto e al sole) — il guardiano e' volti-1053.mjs.
   Partita vera (save di prova), solo dentro gli highlight (il 3D della partita), testimone 532 (resa con le luci e ritratto cotto sugli
   STESSI pixel, foto del viso). Per ogni foto: scuri = % pixel oltre SOGLIA L* SOTTO il ritratto nelle guance (misura di guance-627),
   chiari = % pixel oltre SOGLIA L* SOPRA il ritratto nelle guance (la «macchia chiara» sul lato al sole), tolta la mediana del viso; dL mediano.
   Uso: node sonda-1053.mjs · CPM_ORE=dusk,day · CPM_FLAG=__CPM_NO_G1053 · CPM_FOTO=cartella · CPM_N=10 (foto per ora) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { lab, med, attendiTeste } from './misura-532.mjs';
import { apriRitiro, attendiPronta, vaiAllaFoto } from './misura-489.mjs';
const RAGGIO = +(process.env.CPM_RAGGIO || 0.18);
/* come passata() di misura-532, col lato del riquadro scelto (W.raggio): 0,18 e' il riquadro di guance-627, 0,26 prende anche gli zigomi */
export async function passata(page, scena, fotoMax, raggio = RAGGIO) {
  await page.evaluate(([s, fm, rg]) => { window.__CPM_G240W = { chiedi: true, scena: s, esiti: [], raggio: rg, rif532: true, foto532: fm ? [] : null, fotoMax532: fm || 0 }; }, [scena, fotoMax || 0, raggio]);
  await page.waitForFunction(() => { const W = window.__CPM_G240W; return W && (W.esiti.length > 0 || W.errore); }, null, { timeout: 30000 }).catch(() => {});
  return page.evaluate(() => { const W = window.__CPM_G240W; const E = W && W.esiti[0]; if (!E) return { errore: (W && W.errore) || 'il testimone non ha risposto' };
    return { corpi: E.corpi.filter(c => c.nome).map(c => ({ nome: c.nome, cotta: !!c.cotta532, rif: c.rif532 || null, reso: c.reso532 || null })), foto: W.foto532 || null }; }); }
export async function ritiroFoto(b, port, tod, flags, nFoto) { const w = { __CPM_GLB: true, __CPM_TOD: tod }; for (const f of flags) w[f] = 1;
  const { ctx, page, err } = await apriRitiro(b, port, w); try { await attendiPronta(page);
    await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.uomini.length && D.uomini.every(u => { const h = u.av.userData.cpmNativeHair; return h && h.applied; }); }, null, { timeout: 60000 }).catch(() => {});
    await vaiAllaFoto(page); await sleep(3000); await attendiTeste(page); const foto = [], corpi = []; let passate = 0;
    for (let g = 0; g < 8 && foto.length < nFoto; g++) { const q = await passata(page, 'ritiro', Math.min(6, nFoto - foto.length)); passate++; if (q.errore) { await sleep(700); continue; }
      for (const c of q.corpi) if (c.cotta && c.rif) corpi.push({ nome: c.nome, dL: +(lab(c.reso)[0] - lab(c.rif)[0]).toFixed(1) }); for (const x of (q.foto || [])) foto.push(x); await sleep(1500); }
    return { foto, corpi, passate, err: err.slice(0, 3) }; } finally { await ctx.close(); } }
import { PNG } from 'pngjs';
import fs from 'node:fs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
/* [giro 3221] opz.pelle: si giudica la sola PELLE DEL VISO. Fuori i capelli del ritratto (oltre 20 L* sotto la sua mediana: in partita li ridisegna lo shader a fili
   veri del 2111, piu' scuri) e le orecchie (oltre il bordo del viso alle tempie, piu' 5 % del riquadro: hanno la loro luce in trasparenza). */
export function macchie(resa, rit, soglia = 12, opz = {}) { const A = PNG.sync.read(Buffer.from(resa.split(',')[1], 'base64')), B = PNG.sync.read(Buffer.from(rit.split(',')[1], 'base64'));
  const W = B.width, H = B.height, px = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, r = [B.data[i], B.data[i + 1], B.data[i + 2]]; if (r[1] > 200 && r[0] < 60 && r[2] < 60) continue;
    px.push([x / W, y / H, lab([A.data[i], A.data[i + 1], A.data[i + 2]])[0] - lab(r)[0], lab(r)[0]]); }
  if (px.length < 300) return null; const s = px.map(p => p[2]).sort((a, b) => a - b), m0 = s[s.length >> 1];
  let n = 0, sc = 0, ch = 0, nl = [0, 0], cl = [0, 0], buio = -1, uS = -1, uD = 2;
  if (opz.pelle) { const l = px.map(p => p[3]).sort((a, b) => a - b); buio = l[l.length >> 1] - 20; const te = px.filter(p => p[1] >= 0.2 && p[1] < 0.3).map(p => p[0]); if (te.length < 50) return null; uS = te.reduce((a, b) => Math.min(a, b)) + 0.05; uD = te.reduce((a, b) => Math.max(a, b)) - 0.05; }
  for (const [u, v, d, l] of px) { if (l < buio || u < uS || u > uD) continue; const gu = v >= 0.25 && v < 0.95 && (u < 0.3 || u >= 0.7); if (!gu) continue; n++; const lato = u < 0.3 ? 0 : 1; nl[lato]++;
    if (d - m0 < -soglia) sc++; if (d - m0 > soglia) { ch++; cl[lato]++; } }
  const p = (a, b) => b >= 150 ? +(100 * a / b).toFixed(2) : null;
  return { scuri: p(sc, n), chiari: p(ch, n), chiariLato: [p(cl[0], nl[0]), p(cl[1], nl[1])], dL: +m0.toFixed(1), px: px.length }; }
export async function partitaFoto(b, port, tod, flags, nFoto, opz = {}) {
  const ctx = await b.newContext({ viewport: { width: 800, height: 450 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([o, f, tod]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; for (const k of f) window[k] = 1; localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, flags, tod]);
  try { await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1200); try { await p.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await p.evaluate(() => window.__CPM_CAREER.playMatch());
    const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    const clic = (re) => p.evaluate((s) => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(q => new RegExp(s, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re).catch(() => false);
    for (let k = 0; k < 400; k++) { const f = await ph(); if (/^hl_/.test(f || '')) break; await clic('Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
    await p.waitForFunction(() => { let n = 0, ok = 0; const s = window.__CPM3D && window.__CPM3D.scene; if (!s) return false; s.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome) { n++; if (u.testa470 && u.testa470.pronta) ok++; } }); const z = window.__z3284 = window.__z3284 || { k: '', t: 0 }, k = n + '/' + ok, ora = performance.now(); if (k !== z.k) { z.k = k; z.t = ora; } return ok >= 4 && (ok >= n - 1 || ora - z.t > 8000); /* [giro 3284] in un'azione i corpi sono 7-15, non 20: si aspettava sempre il tetto. Basta il numero di teste fermo da 8 s */ }, null, { timeout: 120000 }).catch(() => {});
    const foto = [], corpi = []; let passate = 0;
    for (let g = 0; g < 60 && foto.length < nFoto; g++) { const f = await ph(); if (f === 'ended') break;
      if (!/^hl_/.test(f || '')) { await clic('Continua'); await sleep(600); continue; }
      const q = await passata(p, 'partita:', Math.min(3, nFoto - foto.length), opz.raggio || RAGGIO); passate++; if (q.errore) { await sleep(500); continue; }
      for (const c of q.corpi) if (c.cotta && c.rif) corpi.push({ nome: c.nome, dL: +(lab(c.reso)[0] - lab(c.rif)[0]).toFixed(1) });
      for (const x of (q.foto || [])) foto.push(Object.assign({ fase: f }, x));
      if (opz.dopoPassata) await opz.dopoPassata(p);
      await sleep(900); }
    const shot = opz.shot ? await p.screenshot({ type: 'png' }) : null;
    return { foto, corpi, passate, err: err.slice(0, 3), shot }; } finally { await ctx.close(); } }
if (import.meta.url === `file://${process.argv[1]}`) {
  const ORE = (process.env.CPM_ORE || 'dusk,day').split(','), FL = (process.env.CPM_FLAG || '').split(',').filter(Boolean), FOTO = process.env.CPM_FOTO || '', N = +(process.env.CPM_N || 10), S = +(process.env.SOGLIA || 12);
  const srv = await startServer(); const b = await launchBrowser();
  for (const tod of ORE) { const r = await (process.env.CPM_SCENA === 'ritiro' ? ritiroFoto : partitaFoto)(b, srv.address().port, tod, FL, N);
    const m = r.foto.map((f, i) => { if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${FOTO}/${tod}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); } return Object.assign({ i }, macchie(f.resa, f.ritratto, S) || {}); });
    console.log(`${tod} ${FL.join(',')} passate ${r.passate} foto ${r.foto.length} err ${r.err} · dL corpi mediana ${med(r.corpi.map(c => c.dL))} (${r.corpi.length})`);
    m.forEach(x => console.log('  ', JSON.stringify(x))); }
  await b.close(); srv.close(); }
