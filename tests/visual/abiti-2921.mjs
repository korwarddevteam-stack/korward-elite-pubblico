/* [giro 2921 · PO-3148] GUARDIANO: gli abiti dei ruoli non si ridisegnano da capo.
   Antonio 26/12: «le animazioni 3d caricano lente». Misurato (banco, CPU x2): il matrimonio teneva la pagina ferma 19-20 s a OGNI apertura,
   15 dei quali per dipingere pixel per pixel quattro abiti da cerimonia (_giaccaTex573, src/12), che sono lo stesso abito su quattro corpi
   uguali con quattro colori. Ora (src/12): (1) la tela di un abito gia' disegnato si tiene fra una scena e l'altra (copia fatta subito: dopo
   il disegno la tela viene ritoccata), tetto 48 MB; (2) la FORMA degli strati (quale strato copre quale texel e quanto) si calcola una volta
   per corpo + stile e si riusa per gli altri colori, tetto 32 MB; (3) la mappa del busto si tiene per impronta dei vertici (bit esatti), non
   per copia del corpo. Rosso del gioco: window.__CPM_NO_G2921 (com'era prima).
   Due bracci sulla stessa macchina, alternati, ognuno su pagina nuova: G (gioco come e') e R (sempre __CPM_NO_G2921). Per ogni scena due
   aperture nella stessa pagina. Giudica:
     A · stessi pixel: le impronte delle tele degli abiti (testimone solo collaudo __CPM_H2921) sono le stesse nei due bracci, apertura per apertura;
     B · il riuso c'e' davvero: in G almeno una tela ripresa e almeno una forma riusata sul matrimonio;
     C · tempi sul matrimonio (fotogramma piu' lungo, cioe' pagina ferma): 2a apertura G <= 0,5 x R, 1a apertura G <= 0,85 x R.
   Prova del rosso: CPM_ROSSO=1 mette __CPM_NO_G2921 anche nel braccio G e il guardiano deve uscire rosso (B e C).
   Uso: npm run abiti-2921 (verde) · npm run abiti-2921:rosso (deve fallire). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPU || 2), TMAX = 45;
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = { 'vita.matrimonio': ['__2569', ['vita', 'matrimonio']], parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }] };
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
      if (S.t0 != null && S.vis == null && S.el) { const W = window.__R2921 || {}; let velo = [...S.el.querySelectorAll('[data-cpm="attesa233"],.a1029v')].some(vis) || [...S.el.querySelectorAll('canvas')].some(c => vis(c) && /brightness\(0\)/.test(c.style.filter || '')); if ((W.n || 0) > 0 && !velo) S.vis = n - S.t0; }
      requestAnimationFrame(g); }; requestAnimationFrame(g); }, [flags, SAVE]);
  const cdp = await ctx.newCDPSession(page);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const out = { max: [], h: [] };
  for (let volta = 0; volta < 2; volta++) {
    await page.evaluate(([comp, props]) => { const S = window.__S21; window.__CPM_H2921L = []; window.__R2921 = { n: 0 };
      if (!THREE.WebGLRenderer._g2921) { const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && !rr.getRenderTarget()) window.__R2921.n++; return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; N._g2921 = 1; THREE.WebGLRenderer = N; } document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); S.el = el; S.vis = null; S.gap = []; S.t0 = performance.now(); S.root = ReactDOM.createRoot(el);
      if (comp === '__2569') { const p = JSON.parse(window.__SAVE2921).player; const [fam, k] = props; S.root.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: p, onFine: () => {} })); }
      else S.root.render(React.createElement(window[comp], props)); }, [comp, props]);
    const tq = Date.now(); let vv = null; while (Date.now() - tq < TMAX * 1000) { vv = await page.evaluate(() => window.__S21.vis).catch(() => null); if (vv != null) break; await sleep(250); }
    out.vis = (out.vis || []).concat([vv == null ? null : Math.round(vv)]); await sleep(3000);
    const r = await page.evaluate(() => { const S = window.__S21; const G = S.gap.filter(x => x[0] + x[1] >= S.t0); return { max: Math.round(Math.max(0, ...G.map(x => x[1]))), h: (window.__CPM_H2921L || []).map(x => x[0] + '|' + x[1] + '|' + x[3]).sort() }; });
    out.max.push(r.max); out.h.push(r.h);
    await page.evaluate(() => { const S = window.__S21; try { S.root.unmount(); } catch (e) {} S.el.remove(); }); await sleep(3000);
  }
  out.T = await page.evaluate(() => window.__CPM_T2921 || null); out.err = err;
  await ctx.close(); return out;
}
const ko = [], fatti = [];
const ok = (c, m) => { (c ? fatti : ko).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const flG = ROSSO ? ['__CPM_NO_G2921'] : [], flR = ['__CPM_NO_G2921'];
console.log(`abiti-2921 · CPU x${CPU} · braccio G ${ROSSO ? '(ROSSO: riuso spento)' : '(gioco)'} contro R (riuso spento)`);
for (const nome of Object.keys(SCENE)) {
  const R = await giro(nome, flR), G = await giro(nome, flG);
  console.log(`  ${nome}: prima immagine G ${G.vis.join(' / ')} ms · R ${R.vis.join(' / ')} ms · fotogramma piu' lungo G ${G.max.join(' / ')} ms · R ${R.max.join(' / ')} ms · tele G ${JSON.stringify(G.T)}`);
  ok(G.vis.every(x => x != null) && R.vis.every(x => x != null), `${nome}: ogni apertura arriva alla prima immagine senza velo (entro ${TMAX} s)`);
  ok(G.h[0].length > 0 && R.h[0].length > 0, `${nome}: tele degli abiti contate (G ${G.h[0].length}+${G.h[1].length}, R ${R.h[0].length}+${R.h[1].length})`);
  /* abito per abito: la parata veste i lontani anche dopo il velo, quindi le due aperture non contano sempre le stesse tele; si confrontano quelle presenti in entrambi */
  for (let v = 0; v < 2; v++) { const m = H => { const o = {}; for (const x of H) { const i = x.lastIndexOf('|'); (o[x.slice(0, i)] = o[x.slice(0, i)] || new Set()).add(x.slice(i + 1)); } return o; };
    const g = m(G.h[v]), r = m(R.h[v]), com = Object.keys(g).filter(k => r[k]), div = com.filter(k => [...g[k]].sort().join() !== [...r[k]].sort().join());
    ok(com.length >= 1 && !div.length, `${nome}, ${v + 1}a apertura: stessi pixel degli abiti nei due bracci (${com.length} abiti in comune, ${div.length} diversi)`); }
  ok(!G.err.length && !R.err.length, `${nome}: nessun errore di pagina` + (G.err[0] || R.err[0] ? ': ' + (G.err[0] || R.err[0]) : ''));
  if (nome === 'vita.matrimonio') {
    const T = G.T || {};
    ok((T.presi || 0) >= 1 && (T.forme || 0) >= 1, `matrimonio: riuso davvero acceso (tele riprese ${T.presi || 0}, forme riusate ${T.forme || 0})`);
    ok(G.max[1] <= 0.5 * R.max[1], `matrimonio, 2a apertura: pagina ferma ${G.max[1]} ms contro ${R.max[1]} (tetto 0,5 x = ${Math.round(0.5 * R.max[1])})`);
    ok(G.max[0] <= 0.85 * R.max[0], `matrimonio, 1a apertura: pagina ferma ${G.max[0]} ms contro ${R.max[0]} (tetto 0,85 x = ${Math.round(0.85 * R.max[0])})`);
  }
}
await b.close(); srv.close();
console.log(ko.length ? `ROSSO abiti-2921: ${ko.length} su ${ko.length + fatti.length}` : `VERDE abiti-2921: ${fatti.length} su ${fatti.length}`);
process.exit(ko.length ? 1 : 0);
