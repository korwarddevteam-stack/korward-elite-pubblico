#!/usr/bin/env node
/* SONDA (thread «Tenere fluido il gioco dopo molte partite», 21/12): ogni scena 3D fuori partita montata e smontata N volte di fila,
   GC forzato dal protocollo dopo ogni smontaggio. Conta cio' che resta vivo: scene THREE (WeakRef), renderer (WeakRef, e se hanno
   perso il contesto), tele nel DOM, heap usato dopo GC. Una scena che lascia in vita qualcosa a ogni giro e' una perdita.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node misura-scene-memoria.mjs [CPM_SCENE=Spogliatoio854,Aereo1348] [CPM_GIRI=3] [CPM_MS=9000] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1', n: 'Real Borgo', a: 'RBO', c: '#1d3f8a', c2: '#ffffff', p: 68, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  Spogliatoio854: { tipo: 'derby', heroName: 'Marco Ferrante', avatarId: 3, heroNum: 9 },
  Aereo1348: { opp: OPP, stadio: 'Stadio Borgo' },
  Pullman1020: { opp: OPP, stadio: 'Stadio Borgo' },
  Sorteggio1021: { forma: 'girone', avv: [] },
  UfficioStage862: { coachName: 'Rossi', tema: 'fiducia' },
  ImpegnoStage863: { tipo: 'spot', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 },
  InfermeriaStage1018: { tipo: 'visita', avatarId: 3, nome: 'Marco Ferrante' },
  FirmaStage1019: { tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3 },
  BordoCampoStage876: { coachName: 'Rossi' },
  AutografiStage883: { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 },
  RitiroStage481: { avatarId: 3, heroNum: 9 },
  GalaStage3D: { beat: 2, heroWins: true, avatarId: 3, act: 1 },
  ParataCompleta198: { avatarId: 3, heroNum: 9 },
  PresentationStage3D: { beat: 2, total: 6 },
  InterviewStage3D: { avatarId: 3, ctx: 'win' },
};
const scelte = (process.env.CPM_SCENE || Object.keys(SCENE).join(',')).split(',');
const GIRI = +(process.env.CPM_GIRI || 3), MS = +(process.env.CPM_MS || 9000);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
let troppi = 0; page.on('console', m => { if (/Too many active WebGL contexts/i.test(m.text())) troppi++; });
await page.addInitScript(() => { window.__CPM_GLB = true; });
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => { document.getElementById('root').style.display = 'none';
  const W = window.__MS = { sc: [], rn: [], tx: [], gm: [] };
  const avvolgi = (nome, lista, extra) => { const O = THREE[nome]; const N = function (...a) { const o = new O(...a); lista.push({ w: new WeakRef(o), t: window.__MSTAG || '?' }); if (extra) extra(o); return o; };
    N.prototype = O.prototype; Object.setPrototypeOf(N, O); for (const k of Object.keys(O)) N[k] = O[k]; THREE[nome] = N; };
  avvolgi('Scene', W.sc);
});
const cdp = await ctx.newCDPSession(page);
const gc = async () => { for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(400); } };
const contesti = async () => { let n = 0; for (const pr of ['WebGL2RenderingContext', 'WebGLRenderingContext']) { const { result } = await cdp.send('Runtime.evaluate', { expression: pr + '.prototype', objectGroup: 'ms' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId, objectGroup: 'ms' });
  const { result: l } = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.filter(c=>{try{return !c.isContextLost()}catch(e){return false}}).length}', returnByValue: true }); n += l.value; await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'ms' }); } return n; }; /* il gruppo si rilascia: senza, la sonda stessa trattiene i contesti (misurato: +1 a ogni giro) */
const contaP = async expr => { const { result } = await cdp.send('Runtime.evaluate', { expression: expr, objectGroup: 'ms2' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId, objectGroup: 'ms2' });
  const { result: l } = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.length}', returnByValue: true }); await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'ms2' }); return l.value; };
const stato = async () => ({ ...(await stato0()), ctx: process.env.CPM_NOCTX ? -1 : await contesti(), tex: await contaP('THREE.Texture.prototype'), geo: await contaP('THREE.BufferGeometry.prototype'), o3d: await contaP('THREE.Object3D.prototype'), cv: await contaP('HTMLCanvasElement.prototype') });
const stato0 = () => page.evaluate(() => { const W = window.__MS; const vivi = l => l.filter(e => e.w.deref()); const per = l => { const m = {}; for (const e of vivi(l)) m[e.t] = (m[e.t] || 0) + 1; return m; };
  return { heap: Math.round(performance.memory.usedJSHeapSize / 1048576), scene: per(W.sc), tele: document.querySelectorAll('canvas').length }; });
await gc(); const base = await stato(); console.log('base', JSON.stringify(base));
const righe = [];
for (const nome of scelte) {
  const props = { club: CLUB, ...(SCENE[nome] || {}) }; const heaps = [];
  for (let g = 0; g < GIRI; g++) {
    const ok = await page.evaluate(([nome, props]) => { if (typeof window[nome] !== 'function' && typeof eval(nome) !== 'function') return false; window.__MSTAG = nome;
      const el = document.createElement('div'); el.id = 'ms'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      window.__MSR = ReactDOM.createRoot(el); window.__MSR.render(React.createElement(eval(nome), props)); return true; }, [nome, props]).catch(e => String(e));
    if (ok !== true) { console.log(nome, 'non montabile', ok); break; }
    await sleep(MS);
    await page.evaluate(() => { window.__MSR.unmount(); window.__MSR = null; document.getElementById('ms').remove(); window.__MSTAG = '?'; if (!window.__MSHOOK) for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k) && k !== '__CPM_GLB') { try { window[k] = null; delete window[k]; } catch (e) {} } });
    await sleep(2500); await gc(); const s = await stato(); heaps.push(s.heap);
    console.log(`${nome} giro ${g + 1}: avvisi «troppi contesti» ${troppi} · heap ${s.heap} MB · scene vive ${JSON.stringify(s.scene)} · contesti WebGL ATTIVI ${s.ctx} · tele DOM ${s.tele} · Texture ${s.tex} · Geometrie ${s.geo} · Object3D ${s.o3d} · tele vive ${s.cv}`);
  }
  righe.push(`${nome}: heap ${heaps.join(' → ')}`);
}
console.log('\nRIEPILOGO (base ' + base.heap + ' MB)\n' + righe.join('\n')); if (pe.length) console.log('ERRORI', [...new Set(pe)].slice(0, 5).join(' | '));
await ctx.close(); await b.close(); srv.close();
