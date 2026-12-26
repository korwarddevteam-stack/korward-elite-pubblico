/* [giro 2922 · PO-3149] GUARDIANO: il matrimonio si costruisce un invitato alla volta, la pagina non resta ferma.
   Antonio 26/12: «le animazioni 3d caricano lente». Misurato (banco, CPU x2, alla prima apertura): dopo il giro 2921 il matrimonio costruiva
   ancora gli invitati in UN compito da 12-16 s (abiti, sposa, amica): pagina ferma e velo immobile. Ora (src/16) uomo2570g veste a pezzi e
   montaNozze2571 passa da _pezzi1521, che tiene su il velo finche' gli invitati non sono tutti in scena. Rosso del gioco: window.__CPM_NO_G2922.
   Due bracci, ognuno su pagina nuova, prima apertura: G (gioco) e R (sempre __CPM_NO_G2922). Giudica:
     A · ogni apertura arriva alla prima immagine senza velo;
     B · stessa scena: stesso numero di corpi, scena pronta PRIMA che il velo si alzi, stessi pixel degli abiti (tele con userData.disegnati573 della scena disegnata);
     C · pagina ferma (fotogramma piu' lungo) G <= 0,5 x R;
     D · la prima immagine non arriva piu' tardi: G <= 1,15 x R + 1,5 s.
   Prova del rosso: CPM_ROSSO=1 mette __CPM_NO_G2922 anche in G e il guardiano deve uscire rosso (C).
   Uso: npm run nozze-2922 (verde) · npm run nozze-2922:rosso (deve fallire). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPU || 2), TMAX = 45;
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = { 'vita.matrimonio': ['__2569', ['vita', 'matrimonio']] };
import fs from 'node:fs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function giro(nome, flags) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 816 }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  await page.addInitScript(([f, s]) => { window.__CPM_SCENE2569 = 1; window.__SAVE2921 = s; window.__CPM_PRESENT = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_T196ON = 1; window.__CPM_COMEVERO703 = 1; window.__CPM_H2921 = 1; for (const k of f) window[k] = 1;
    /* fine del montaggio = prima immagine disegnata sullo schermo senza velo (tre puntini del 1029, attesa233, tela annerita) */
    const vis = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
    window.__S21 = { gap: [] }; let ul = 0; const g = n => { const S = window.__S21; if (ul && n - ul > 50) S.gap.push([ul, n - ul]); ul = n;
      if (S.t0 != null && S.vis == null && S.el) { const W = window.__R2921 || {}; let velo = [...S.el.querySelectorAll('[data-cpm="attesa233"],.a1029v')].some(vis) || [...S.el.querySelectorAll('canvas')].some(c => vis(c) && /brightness\(0\)/.test(c.style.filter || '')); if ((W.n || 0) > 0 && !velo) { S.vis = n - S.t0; const V = window.__CPM_VITA2570; S.pv = !!(V && V.pronta); S.corpi = V ? V.corpi : null; } }
      requestAnimationFrame(g); }; requestAnimationFrame(g); }, [flags, SAVE]);
  const cdp = await ctx.newCDPSession(page);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const out = { max: [], h: [] };
  for (let volta = 0; volta < 1; volta++) {
    await page.evaluate(([comp, props]) => { const S = window.__S21; window.__CPM_H2921L = []; window.__R2921 = { n: 0 };
      if (!THREE.WebGLRenderer._g2921) { const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && !rr.getRenderTarget()) { window.__R2921.n++; window.__SC2922 = s; } return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; N._g2921 = 1; THREE.WebGLRenderer = N; } document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); S.el = el; S.vis = null; S.gap = []; S.t0 = performance.now(); S.root = ReactDOM.createRoot(el);
      if (comp === '__2569') { const p = JSON.parse(window.__SAVE2921).player; const [fam, k] = props; S.root.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: p, onFine: () => {} })); }
      else S.root.render(React.createElement(window[comp], props)); }, [comp, props]);
    const tq = Date.now(); let vv = null; while (Date.now() - tq < TMAX * 1000) { vv = await page.evaluate(() => window.__S21.vis).catch(() => null); if (vv != null) break; await sleep(250); }
    out.vis = (out.vis || []).concat([vv == null ? null : Math.round(vv)]); await sleep(3000);
    const r = await page.evaluate(() => { const S = window.__S21; const G = S.gap.filter(x => x[0] + x[1] >= S.t0); return { pv: S.pv, corpi: S.corpi, corpiF: (window.__CPM_VITA2570 || {}).corpi, max: Math.round(Math.max(0, ...G.map(x => x[1]))), h: (() => { const H = new Map(), sc = window.__SC2922; try { sc && sc.traverse(m => { for (const mt of [].concat(m.material || [])) { const t = mt && mt.map; if (!t || !t.userData || t.userData.disegnati573 == null || !t.image || !t.image.getContext || H.has(t.image)) continue; const a = t.image.getContext('2d').getImageData(0, 0, t.image.width, t.image.height).data; let h = 2166136261; for (let i = 0; i < a.length; i += 3) h = Math.imul(h ^ a[i], 16777619); H.set(t.image, t.image.width + ':' + (h >>> 0)); } }); } catch (e) {} return [...H.values()].sort(); })() }; });/* [giro 2922 sulla 746] impronta delle tele degli abiti (trame con userData.disegnati573) lette dalla scena disegnata: non dipende piu' dal testimone del giro 2921 */
    out.max.push(r.max); out.h.push(r.h); out.pv = r.pv; out.corpi = r.corpiF;
    await page.evaluate(() => { const S = window.__S21; try { S.root.unmount(); } catch (e) {} S.el.remove(); }); await sleep(3000);
  }
  out.T = await page.evaluate(() => window.__CPM_T2921 || null); out.err = err;
  await ctx.close(); return out;
}
const ko = [], fatti = [];
const ok = (c, m) => { (c ? fatti : ko).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const flG = ROSSO ? ['__CPM_NO_G2922'] : [], flR = ['__CPM_NO_G2922'];
console.log(`nozze-2922 · CPU x${CPU} · braccio G ${ROSSO ? '(ROSSO: tutto in un colpo)' : '(gioco)'} contro R (tutto in un colpo)`);
const nome = 'vita.matrimonio', R = await giro(nome, flR), G = await giro(nome, flG);
console.log(`  prima immagine G ${G.vis[0]} ms · R ${R.vis[0]} ms · fotogramma piu' lungo G ${G.max[0]} ms · R ${R.max[0]} ms · corpi G ${G.corpi} R ${R.corpi}`);
ok(G.vis[0] != null && R.vis[0] != null, `ogni apertura arriva alla prima immagine senza velo (entro ${TMAX} s)`);
ok(G.corpi >= 4 && G.corpi === R.corpi, `stessi corpi in scena (G ${G.corpi}, R ${R.corpi})`);
ok(G.pv && R.pv, `scena pronta prima che il velo si alzi (G ${G.pv}, R ${R.pv})`);
{ const g = G.h[0].slice().sort().join(), r = R.h[0].slice().sort().join(); ok(G.h[0].length >= 4 && g === r, `stessi pixel degli abiti nei due bracci (G ${G.h[0].length}, R ${R.h[0].length} tele)`); }
ok(!G.err.length && !R.err.length, 'nessun errore di pagina' + (G.err[0] || R.err[0] ? ': ' + (G.err[0] || R.err[0]) : ''));
ok(G.max[0] <= 0.5 * R.max[0], `pagina ferma ${G.max[0]} ms contro ${R.max[0]} (tetto 0,5 x = ${Math.round(0.5 * R.max[0])})`);
ok(G.vis[0] != null && R.vis[0] != null && G.vis[0] <= 1.15 * R.vis[0] + 1500, `prima immagine ${G.vis[0]} ms contro ${R.vis[0]} (tetto 1,15 x + 1,5 s = ${Math.round(1.15 * (R.vis[0] || 0) + 1500)})`);
await b.close(); srv.close();
console.log(ko.length ? `ROSSO nozze-2922: ${ko.length} su ${ko.length + fatti.length}` : `VERDE nozze-2922: ${fatti.length} su ${fatti.length}`);
process.exit(ko.length ? 1 : 0);
