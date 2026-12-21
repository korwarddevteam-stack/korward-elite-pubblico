#!/usr/bin/env node
/* [giro 1073 · PO-1303, provvisori] SONDA (non guardiano): QUANTO JAVASCRIPT COSTA UN FOTOGRAMMA DELLE SCENE 3D. Monta la scena da sola
   come censimento-scene-1029 (pagina nuova, 412x915, corpi accesi), aspetta CPM_ATTESA s, poi profilo CPU per CPM_SEC s: divide il
   tempo in JavaScript del gioco, disegno della scheda grafica software «(program)», spazzino e riposo, e lo riporta per fotogramma.
   Il JavaScript per fotogramma e' l'unico numero che vale anche per il telefono (la scheda del banco e' software). Tutto a console.
   Uso: node costo-scene-1073.mjs [parata,autografi,firma] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
};
const scelte = process.argv[2] ? process.argv[2].split(',') : ['parata', 'autografi', 'firma'];
const ATT = +(process.env.CPM_ATTESA || 8), SEC = +(process.env.CPM_SEC || 6), CPU = +(process.env.CPM_CPU || 1);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
  await page.addInitScript(() => { window.__CPM_GLB = true; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try { const C = eval(comp); const W = window.__R1073 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene) W.n++; return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e.message); } }, [comp, props]);
  if (mont !== true) { console.log(nome, 'non montata:', mont); await ctx.close(); continue; }
  await sleep(ATT * 1000);
  const cdp = await ctx.newCDPSession(page); if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 });
  const n0 = await page.evaluate(() => window.__R1073.n); await cdp.send('Profiler.start'); await sleep(SEC * 1000);
  const { profile } = await cdp.send('Profiler.stop'); const fr = (await page.evaluate(() => window.__R1073.n)) - n0;
  const byId = new Map(profile.nodes.map(n => [n.id, n])); const dt = profile.timeDeltas; const cat = { js: 0, program: 0, gc: 0, idle: 0 }, self = {};
  profile.samples.forEach((id, i) => { const cf = byId.get(id).callFrame, d = (dt[i + 1] || 0) / 1000, f = cf.functionName;
    const k = f === '(idle)' ? 'idle' : f === '(program)' ? 'program' : f === '(garbage collector)' ? 'gc' : 'js'; cat[k] += d;
    if (k === 'js') { const key = `${f || '(anon)'}:${cf.lineNumber + 1}`; self[key] = (self[key] || 0) + d; } });
  const pf = x => (x / Math.max(1, fr)).toFixed(1); console.log(nome, "velo", JSON.stringify(await page.evaluate(() => window.__CPM_VELO1029 || null)));
  console.log(`=== ${nome}: ${fr} fotogrammi in ${SEC} s (CPU x${CPU}) · per fotogramma: JS ${pf(cat.js)} ms · disegno software ${pf(cat.program)} ms · spazzino ${pf(cat.gc)} ms · riposo ${pf(cat.idle)} ms`);
  for (const [k, v] of Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, +(process.env.CPM_TOP || 12))) console.log(`  ${pf(v).padStart(6)} ms/fot ${k}`);
  if (process.env.CPM_PILE) { const par = new Map(); for (const n of profile.nodes) for (const c of (n.children || [])) par.set(c, n.id); const pile = {};
    profile.samples.forEach((id, i) => { const cf = byId.get(id).callFrame; if (/^\((idle|program|garbage collector)\)$/.test(cf.functionName)) return; const p = []; let x = id;
      while (x) { const q = byId.get(x).callFrame; if (q.functionName !== '(root)') p.push(`${q.functionName || '(anon)'}:${q.lineNumber + 1}`); x = par.get(x); }
      const k = p.reverse().slice(0, +process.env.CPM_PILE).join(' > '); pile[k] = (pile[k] || 0) + (dt[i + 1] || 0) / 1000; });
    for (const [k, v] of Object.entries(pile).sort((a, b) => b[1] - a[1]).slice(0, 10)) console.log(`  pila ${pf(v)} ms/fot: ${k}`); }
  await ctx.close();
}
await b.close(); srv.close();
