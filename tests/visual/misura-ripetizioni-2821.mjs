#!/usr/bin/env node
/* [giro 2821 PO-3048] SONDA: LE RIPETIZIONI NEGLI HIGHLIGHT. Gioca piu' partite vere di fila della stessa carriera (settimane di campionato consecutive, stessa memoria
   del telefono) a passo fisso, senza disegnare, e per ogni highlight scrive titolo, opzioni, giocata scelta ed esito letti dal gioco (testimone __CPM_G2821).
   CPM_SETT=10,11,12 (settimane) · CPM_POL (politica del pilota) · CPM_RUOLO · CPM_NOME · CPM_FLAGS · CPM_JSON=file. Stampa quante volte titolo, opzione, giocata
   e frase d'esito tornano nella stessa partita e nella partita dopo. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const E = process.env, SETT = (E.CPM_SETT || '10,11,12,13').split(',').map(Number);
const testo = fs.readFileSync(new URL('./fixtures/' + (E.CPM_SAVE || 'save-1534-inizio-st4.json'), import.meta.url), 'utf8');
const OROLOGIO = () => { /* orologio della pagina guidato dalla sonda */
    const rNow = performance.now.bind(performance), rST = window.setTimeout.bind(window), rDate = Date.now(), r0 = rNow();
    let off = 0, film = false, V = 0, id = 1; const T = new Map(), R = new Map(); const now = () => film ? V : rNow() + off;
    performance.now = now; const _D = Date; window.Date = class extends _D { constructor(...a) { if (a.length) super(...a); else super(rDate + now() - r0); } static now() { return rDate + now() - r0; } };
    window.setTimeout = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(0, +d || 0), f, a }); return i; };
    window.setInterval = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(1, +d || 0), f, a, p: Math.max(1, +d || 0) }); return i; };
    window.clearTimeout = window.clearInterval = i => { T.delete(i); };
    window.requestAnimationFrame = f => { const i = id++; R.set(i, f); return i; }; window.cancelAnimationFrame = i => { R.delete(i); };
    const chiama = (f, a) => { try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { rST(() => { throw e; }, 0); } };
    const timer = () => { const n = now(); let g = 0; for (;;) { let k = null, kt = n; for (const [i, q] of T) if (q.t <= kt) { kt = q.t; k = i; } if (k == null || ++g > 200) break; const q = T.get(k); if (q.p) q.t = Math.max(q.t + q.p, n - q.p); else T.delete(k); chiama(q.f, q.a); } };
    const raf = () => { const L = [...R.values()]; R.clear(); const n = now(); for (const f of L) chiama(f, [n]); };
    const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, P1 = window.WebGLRenderingContext && WebGLRenderingContext.prototype;
    for (const p of [P, P1]) if (p) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) if (p[m]) { const o = p[m]; p[m] = function (...a) { if (window.__SALTA) return; return o.apply(this, a); }; }
    const ciclo = () => { if (!film) { timer(); raf(); } rST(ciclo, 8); }; rST(ciclo, 8);
    window.__FILM = { on() { V = now(); film = true; }, off() { off = V - rNow(); film = false; window.__SALTA = false; },
      async passo(ms, salta) { window.__SALTA = !!salta; V += ms; for (const a of document.getAnimations()) { try { if (!a.__f) { a.__f = 1; a.pause(); } a.currentTime = (+a.currentTime || 0) + ms; } catch (e) {} } timer(); raf(); await new Promise(r => rST(r, 0)); } }; };
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 });
const partite = [];
for (const w of SETT) {
  const save = JSON.parse(testo), pl = save.player || save; pl.week = w; pl.totalMatches = (pl.totalMatches | 0) + partite.length; pl.weekLived = true; if (E.CPM_NOME) pl.name = E.CPM_NOME; if (E.CPM_RUOLO) pl.position = E.CPM_RUOLO;
  const page = await ctx.newPage(), errori = []; await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  await page.addInitScript(OROLOGIO);
  await page.addInitScript(([s, fl]) => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; for (const f of fl) { const [k, v] = f.split('='); window[k] = +(v == null ? 1 : v); }
    localStorage.setItem('cpm-match-speed', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  const att = async (f, ms = 90000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await page.evaluate(f)) return true; } catch (e) {} await sleep(100); } return false; };
  await att(() => !!document.getElementById('root').children.length); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await att(() => !!window.__CPM_CAREER, 20000); await sleep(1200);
  let r = ''; for (let k = 0; k < 6; k++) { r = await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} return window.__CPM_CAREER.playMatch(); }); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(600); }
  await page.evaluate(() => window.__FILM.on()); const ok = await att(() => !!window.__CPM_AUTOPLAY, 20000);
  if (!ok) { console.log('settimana', w, 'partita non aperta', r, errori[0] || ''); await page.close(); continue; }
  await page.evaluate(([seed, policy]) => window.__CPM_AUTOPLAY(true, { seed, policy, tickMs: 150 }), [w * 7 + 1, E.CPM_POL || 'seeded']);
  const t0 = Date.now(); let ph = '';
  while (Date.now() - t0 < 420000) { ph = await page.evaluate(async () => { for (let i = 0; i < 4; i++) { const q = window.__CPM_PHASE() || ''; await window.__FILM.passo(q.startsWith('hl_') ? 50 : 100, true); } return window.__CPM_PHASE(); }).catch(() => ''); if (ph === 'ended') break; }
  const S = await page.evaluate(() => window.__CPM_G2821 || []); partite.push({ w, fine: ph, s: +((Date.now() - t0) / 1000).toFixed(0), S, errori }); await page.close();
}
await b.close(); srv.close(); if (E.CPM_JSON) fs.writeFileSync(E.CPM_JSON, JSON.stringify(partite));
const pul = t => String(t || '').replace(/\b[A-ZÀ-Ý][A-ZÀ-Ý'’-]{2,}\b/g, 'X'); /* i nomi non contano: conta la frase */
const VOCI = { titolo: q => [pul(q.tit)], opzioni: q => q.az.map(pul), giocata: q => [pul(q.sc)], cronaca: q => [pul(q.txt)], riquadro: q => [pul(q.ovl)] }, C = {}; let tot = 0;
for (const v in VOCI) C[v] = { n: 0, stessa: 0, prima: 0 };
partite.forEach((p, i) => { for (const v in VOCI) { const visti = new Set(), prec = new Set((partite[i - 1] ? partite[i - 1].S : []).flatMap(VOCI[v])); for (const q of p.S) { const L = VOCI[v](q); for (const x of L) { C[v].n++; if (visti.has(x)) C[v].stessa++; else if (prec.has(x)) C[v].prima++; } L.forEach(x => visti.add(x)); } } tot += p.S.length;
  console.log(`\n— settimana ${p.w} · ${p.fine} · ${p.s} s ${p.errori[0] || ''}`); for (const q of p.S) console.log(` ${q.min}' ${q.tipo} (${q.x},${q.y}) «${q.tit}» [${q.az.join(' | ')}] → ${q.sc} · ${q.key}/${q.kind} · ${q.txt} · ${q.ovl}`); });
console.log(`\nTOTALE ${partite.length} partite, ${tot} highlight`); for (const v in C) console.log(`${v}: ${C[v].n} · gia' vista nella stessa partita ${C[v].stessa} · nella partita prima ${C[v].prima}`);
