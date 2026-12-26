#!/usr/bin/env node
/* [giro 2907] TEMPI DI APERTURA: monta una scena fuori partita N volte nella stessa pagina, processore rallentato x2, e scompone il
   velo: corpi in scena, volti, disegni. Uso: node tempi-aperture-2907.mjs ritiro,autografi  CPM_VOLTE=2 CPM_CPU=2 CPM_FLAG=__X PROF=1 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import fs from 'node:fs';
const E = process.env, VOLTE = +(E.CPM_VOLTE || 2), CPU = +(E.CPM_CPU || 2), FL = (E.CPM_FLAG || '').split(',').filter(Boolean), DIR = '/tmp/b/ap/';
const srv = await startServer(), b = await launchBrowser();
for (const nome of (process.argv[2] || 'ritiro,autografi').split(',')) {
  const [comp, props] = SCENE[nome], ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_T502 = []; window.__CPM_T2908 = {}; let _T; Object.defineProperty(window, 'THREE', { configurable: true, get: () => _T, set: v => { _T = v; } }); for (const k of f) { const [n, v] = k.split('='); window[n] = v || 1; } }, FL);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  const cdp = await ctx.newCDPSession(page);
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const O = THREE.Scene.prototype.add || THREE.Object3D.prototype.add; THREE.Scene.prototype.add = function (...a) { window.__SC2907 = this; return THREE.Object3D.prototype.add.apply(this, a); }; });
  if (nome === 'ritiro') props.nomi = await page.evaluate(c => { const ros = generateTeamRoster(c, 1) || []; return { eroe: 'Marco Ferrante', mister: 'Renato Bassi', compagni: ros.slice(0, 12).map(x => x && x.name).filter(Boolean).slice(0, 10) }; }, props.club);
  if (nome === 'parata') Object.assign(props, { nome: 'Marco Ferrante', coachName: 'Renato Bassi' }, await page.evaluate(c => ({ rosa: rosaParata2452({ name: 'Marco Ferrante', club: c, season: 1, position: 'ATT', avatarId: 3, coach: { name: 'Renato Bassi' }, proStatus: 'pro' }) }), props.club));
  if (E.PRE) { /* i volti pronti prima, come li prepara il gioco (2228 nel percorso d'apertura, 2715 dalla Home) */
    await page.evaluate(([nome, p]) => voltiPronti225(8000, false).then(() => { const L = nome === 'parata' ? [p.nome].concat((p.rosa || []).map(x => x.n), [aspettoFigurina225(p.coachName, 'mister')], [0, 1, 2, 3, 4, 5].map(k => 'tifoso2831/' + k), window.__CPM_NO_G2907B ? [] : [aspettoFigurina225(chiAutista2450(p.club), 'staff')]) : nome === 'ritiro' ? [p.nomi.eroe].concat(p.nomi.compagni, [aspettoFigurina225(p.nomi.mister, 'mister')], window.__CPM_NO_G2907 ? [] : [0, 1, 2, 3, 4, 5].map(k => 'tifoso968/' + k)) : (ch => [p.nome].concat([0, 1, 2, 3, 4, 5, 6, 7].map(ch)))(sceltaTifosi2715(semeAut2715(p.club, p.gradino, p.stagione, p.nome), p.nome)); preparaTeste502(L); }), [nome, props]);
    await page.waitForFunction(() => { const P = window.__CPM_PRE502; return P && P.chiesti > 0 && P.pronti >= P.chiesti; }, null, { timeout: 120000, polling: 500 }); await sleep(500); console.log(nome, 'volti pronti', JSON.stringify(await page.evaluate(() => window.__CPM_PRE502))); }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  for (let v = 1; v <= VOLTE; v++) {
    if (E.PROF) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); }
    const r = await page.evaluate(([comp, props]) => new Promise(ok => { const C = window[comp] || eval(comp), el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      const W0 = { ...(window.__CPM_VELO1029 || {}) }, t0 = performance.now(), ev = [], st = {}; const seg = (k, x) => { const j = JSON.stringify(x); if (st[k] !== j) { st[k] = j; ev.push([Math.round(performance.now() - t0), k, x]); } };
      let blocco = 0, ult = t0, max = 0; const root = ReactDOM.createRoot(el); root.render(React.createElement(C, props)); window.__R2907 = { root, el };
      const giro = () => { const t = performance.now(), W = window.__CPM_VELO1029 || {}, cv = el.querySelector('canvas'); if (t - ult > 50) blocco += t - ult; max = Math.max(max, t - ult); ult = t;
        seg('tela', !!cv); seg('velate', (W.velate | 0) - (W0.velate | 0)); seg('tetto', (W.tetto | 0) - (W0.tetto | 0)); seg('attesa', !!document.querySelector('[data-att1175a]'));
        try { seg('teste', TESTE470 && { p: Object.keys(TESTE470.pronte || TESTE470.map || {}).length }); } catch (_e) {}
        const su = (W.rivelate | 0) - (W0.rivelate | 0) >= 1; if (su || t - t0 > 90000) { seg('fine', su); const TT = []; try { const D = window.__CPM_R481_DBG || window.__CPM_A883_DBG; const vis = (x) => { for (let p = x; p; p = p.parent) if (p.visible === false) return 0; return 1; }; const S0 = window.__SC2907; S0 && S0.traverse(o => { const U = o.userData && o.userData.testa470; if (U) TT.push([U.n, U.pronta ? 1 : 0, vis(o), (o.userData.chi240 || {}).nome || '']); }); } catch (_e) {} ev.push([0, 'TT', TT]); ev.push([0, 'T502', (window.__CPM_T502 || []).splice(0)]); ok({ ms: Math.round(t - t0), blocco: Math.round(blocco), max: Math.round(max), ev, W }); } else requestAnimationFrame(giro); }; requestAnimationFrame(giro); }), [comp, props]);
    if (E.PROF) { const { profile } = await cdp.send('Profiler.stop'); fs.writeFileSync(`${DIR}${nome}-${v}${E.TAG || ''}.cpuprofile`, JSON.stringify(profile)); }
    console.log(`${nome} apertura ${v}: ${r.ms} ms · pagina ferma ${r.blocco} · compito max ${r.max}`); if (E.PROF || E.EV) console.log('   ' + r.ev.map(e => `${e[0]} ${e[1]}=${JSON.stringify(e[2])}`).join(' | ') + '\n   ' + JSON.stringify(r.W));
    if (E.FOTO) { await sleep(1500); await page.screenshot({ path: `${DIR}${nome}-${v}${E.TAG || ''}.png` }); }
    if (E.EV || E.PROF) console.log('   riusi', JSON.stringify(await page.evaluate(() => window.__CPM_T2908)));
    await page.evaluate(() => { window.__R2907.root.unmount(); window.__R2907.el.remove(); }); await sleep(4000); }
  await ctx.close(); }
await b.close(); srv.close();
