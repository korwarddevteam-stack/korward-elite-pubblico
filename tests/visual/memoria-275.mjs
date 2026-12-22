#!/usr/bin/env node
/* [giro 53 — PO-275] MEMORIA FRA DUE PARTITE NELLA STESSA PAGINA, con GC FORZATO (Chromium --js-flags=--expose-gc).
   Collaudo 7.999.171: heap 220→388 MB nel 1° provino e 507 MB all'inizio del 2° — senza GC forzato non si separa una perdita vera
   dalla spazzatura non ancora raccolta. Qui ad ogni tappa: gc() due volte, poi usedJSHeapSize e il CONTEGGIO degli oggetti vivi
   per prototipo (Runtime.queryObjects via CDP): Object3D, Mesh, SkinnedMesh, Texture, BufferGeometry, Material, AnimationMixer,
   WebGLRenderer, HTMLCanvasElement. Una perdita vera = il residuo dopo GC cresce da una partita all'altra.
   Uso: node memoria-275.mjs [--guardiano]  ·  CPM_ROSSO=__CPM_NO_X per il braccio rosso  ·  CPM_GLB=0 per GLB spento. */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs'; /* [giro 542 PO-529] servizi del browser spenti */
const ROSSO = process.env.CPM_ROSSO || '', GLB = process.env.CPM_GLB !== '0', PARTITE = +(process.env.CPM_PARTITE275 || 2);
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--js-flags=--expose-gc'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(opts));
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { /* [diagnosi] conta i callback rAF per sorgente: un ciclo di una partita smontata che gira ancora si vede qui */
  const raf = window.requestAnimationFrame.bind(window); window.__RAF275 = new Map();
  window.requestAnimationFrame = cb => { try { const k = String(cb).slice(0, 60); const m = window.__RAF275; const e = m.get(k) || { n: 0, fns: new WeakSet(), d: 0 }; e.n++; if (!e.fns.has(cb)) { e.fns.add(cb); e.d++; } m.set(k, e); } catch (e) {} return raf(cb); }; });
await page.addInitScript(([g, r]) => { window.__CPM_GLB = g; window.__CPM_PRESENT = 1; if (r) r.split('+').forEach(k => window[k] = 1); }, [GLB, ROSSO]);
const cdp = await ctx.newCDPSession(page);
const PROTO = { O3D: 'THREE.Object3D.prototype', Mesh: 'THREE.Mesh.prototype', Skin: 'THREE.SkinnedMesh.prototype', Tex: 'THREE.Texture.prototype', Geo: 'THREE.BufferGeometry.prototype', Mat: 'THREE.Material.prototype', Mix: 'THREE.AnimationMixer.prototype', Rend: 'THREE.WebGLRenderer.prototype', Canvas: 'HTMLCanvasElement.prototype', Scene: 'THREE.Scene.prototype' };
async function conta() {
  const o = {};
  for (const [k, expr] of Object.entries(PROTO)) {
    try { const p = await cdp.send('Runtime.evaluate', { expression: expr }); if (!p.result.objectId) { o[k] = null; continue; }
      const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId });
      const n = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.length;}', returnByValue: true });
      o[k] = n.result.value; await cdp.send('Runtime.releaseObject', { objectId: q.objects.objectId }); await cdp.send('Runtime.releaseObject', { objectId: p.result.objectId });
    } catch (e) { o[k] = 'err'; }
  }
  try { let n = 0; for (const pr of ['WebGL2RenderingContext', 'WebGLRenderingContext']) { /* [molte partite] contesti WebGL ancora ATTIVI (il browser ne tiene ~16) */
      const p = await cdp.send('Runtime.evaluate', { expression: pr + '.prototype', objectGroup: 'gl275' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId, objectGroup: 'gl275' });
      const r = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, functionDeclaration: 'function(){return this.filter(c=>{try{return !c.isContextLost()}catch(e){return false}}).length}' }); n += r.result.value; }
    o.GLatt = n; await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'gl275' }); } catch (e) { o.GLatt = 'err'; }
  return o;
}
async function tappa(nome) {
  const pre = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6));
  await page.evaluate(async () => { for (let i = 0; i < 3; i++) { window.gc(); await new Promise(r => setTimeout(r, 200)); } });
  await sleep(500); await page.evaluate(() => window.gc());
  const post = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6));
  const c = await conta();
  let tele = null; /* [giro B] tele vive per misura (LxA:quante) e megapixel totali: la memoria delle tele sta fuori dall'heap JS */
  try { const p = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId });
    const n = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, functionDeclaration: 'function(){const h={};let px=0;for(const c of this){const k=c.width+"x"+c.height;h[k]=(h[k]||0)+1;px+=c.width*c.height;}return {mpx:Math.round(px/1e5)/10,h:Object.entries(h).sort((a,b)=>b[1]-a[1]).slice(0,6).map(e=>e.join(":")).join(" ")};}' });
    tele = n.result.value; await cdp.send('Runtime.releaseObject', { objectId: q.objects.objectId }); } catch (e) { tele = 'err'; }
  const rit = await page.evaluate(() => { try { const v = Object.values(TESTE470.rit).filter(R => R && R.ok); return { n: v.length, cotte: v.filter(R => R.tex).length, trattenute: v.filter(R => R.tex && typeof R.lib === 'function').length }; } catch (e) { return null; } }); /* [indagine degrado] figurine in cache: cotte che tengono ancora la foto letta */
  const glbp = await page.evaluate(async () => { try { let n = 0, k = 0; for (const pr of Object.values(_glbCache)) { let g = null; try { g = await pr; } catch (e) {} if (!g) continue; k++; if (g.parser) n++; } return { modelli: k, conLettore: n }; } catch (e) { return null; } }); /* [ottimizzazione 12/12] modelli in cache che tengono ancora il file GLB */
  const kit = await page.evaluate(() => { try { return Object.keys(_kitTexCache).length; } catch (e) { return null; } }); /* [giro B] voci nella cache delle maglie */
  let rss = null; /* [giro B] RSS di tutti i processi del browser (MB): la grandezza che guarda Google Play, tele e texture comprese */
  try { const { execSync } = await import('child_process'); const root = process.pid; /* i processi del browser discendono da questa sonda */
    if (root) { const ps = execSync('ps -eo pid=,ppid=,rss=').toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number));
      const fig = new Set([root]); let cresce = true; while (cresce) { cresce = false; for (const [pid, pp] of ps) if (fig.has(pp) && !fig.has(pid)) { fig.add(pid); cresce = true; } }
      rss = Math.round(ps.filter(([pid]) => fig.has(pid)).filter(([pid]) => pid !== root).reduce((a, [, , r]) => a + r, 0) / 1024); } } catch (e) { rss = 'err'; }
  const r = { nome, pre, post, rss, rit, glbp, kit, tele, ...c }; console.log(JSON.stringify(r)); return r;
}
const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
const T = [];
/* [giro 1038 · PO-1235] CPM_CARRIERA1235=1: dopo i tre provini il gioco passa alle offerte dei club (misurato: «PROVINO 3 DI 3 · COMPLETATO»), quindi oltre la 3ª partita
   la sonda gioca PARTITE DI CARRIERA con un salvataggio da professionista (playMatch; senza giornata da giocare avanza la settimana). Stesso conto di memoria-275. */
const CARRIERA = !!process.env.CPM_CARRIERA1235;
const CLUB1235 = { id: 'liv', n: 'FC Merseyside', a: 'MER', p: 80, c: '#dc2626', c2: '#f5f5f5', nat: '🏴', lg: 'Premier Division' };
function salva1235() { const s = 78; return { name: 'Memoria Carriera', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 8, weekLived: false, age: 25, ovr: s, tutorialDone: true, position: 'ATT',
  club: CLUB1235, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, form: 70, morale: 70, fatigue: 10, coachTrust: 70, teamChemistry: 60, popularity: 40,
  contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matchHistory: [], matches: 0, goals: 0, assists: 0, bankBalance: 80000, history: [], worldMemory: [], rival: null, totalMatches: 40, totalGoals: 15, log: [], diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 }; }
async function prossima1235() { /* entra nella prossima partita di carriera; ritorna l'ultimo esito (true = in partita) */
  let r = null;
  for (let k = 0; k < 40; k++) {
    r = await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { return window.__CPM_CAREER.playMatch(); } catch (e) { return 'err:' + e.message; } });
    if (r === true) { const ok = await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).then(() => true).catch(() => false); if (ok) return true; }
    if (r === 'nomatch') { await page.evaluate(() => { try { return window.__CPM_CAREER.avanza912(); } catch (e) {} }); }
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Continua|Ho letto|Chiudi|Salta|Vai al|Prossim/i.test(b.textContent || '')); if (x) x.click(); });
    await sleep(2000);
  }
  console.log('DIAG1235 prossima partita non raggiunta, ultimo esito:', r, JSON.stringify(await page.evaluate(() => ({ fase: window.__CPM_PHASE && window.__CPM_PHASE(), bottoni: [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => (b.textContent || '').trim().slice(0, 30)).slice(0, 15), testo: document.body.innerText.slice(0, 500) }))));
  return false; }
if (CARRIERA) {
  await page.addInitScript(pl => { localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, salva1235());
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(1500);
  if (!(await prossima1235())) { await b.close(); srv.close(); process.exit(3); }
} else {
await openMatch(page, port, { skipLoadAll: true, name: 'Memoria' });
}
T.push(await tappa('avvio-1'));
if (process.env.CPM_SNAP1_275) { await page.evaluate(() => window.gc()); const ws = (await import('fs')).createWriteStream(process.env.CPM_SNAP1_275); /* [indagine degrado] istantanea di riferimento alla 1ª partita */
  const h = e => ws.write(e.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', h); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); cdp.off('HeapProfiler.addHeapSnapshotChunk', h); await new Promise(r => ws.end(r)); console.log('snapshot 1 scritto'); }
for (let g = 0; g < PARTITE; g++) {
  if (g > 0 && g === PARTITE - 1 && process.env.CPM_VIAHOOK275) break; /* tolti gli agganci all'avvio dell'ultima, l'ultima non si gioca */
  await page.evaluate(s => window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 300 }), 555 + g * 99);
  const t0 = Date.now(); let p = null;
  while (Date.now() - t0 < 420000) { await sleep(700); p = await fase(); if (p === 'ended' || p === 'ceremony') break; }
  T.push(await tappa(`fine-${g + 1} (${p})`));
  if (process.env.CPM_SCENE275) { /* [molte partite, numero dal treno] fra una partita e l'altra le scene 3D fuori partita, montate e smontate in un
     contenitore sopra il gioco (corpi accesi, 4 s l'una): la carriera vera le alterna alle partite. Elenco separato da virgole, nomi dei componenti di src/16. */
    const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, OPP = { id: 'opp1', n: 'Real Borgo', a: 'RBO', c: '#1d3f8a', c2: '#ffffff', p: 68, lg: 'ita', nat: '🇮🇹' };
    const PR = { Spogliatoio854: { tipo: 'derby', heroName: 'Marco Ferrante', avatarId: 3, heroNum: 9 }, Aereo1348: { opp: OPP, stadio: 'Stadio Borgo' }, Pullman1020: { opp: OPP, stadio: 'Stadio Borgo' },
      UfficioStage862: { coachName: 'Rossi', tema: 'fiducia' }, InfermeriaStage1018: { tipo: 'visita', avatarId: 3, nome: 'Marco Ferrante' }, FirmaStage1019: { tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3 },
      ImpegnoStage863: { tipo: 'spot', avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }, AutografiStage883: { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 },
      GalaStage3D: { beat: 2, heroWins: true, avatarId: 3, act: 1 }, ParataCompleta198: { avatarId: 3, heroNum: 9 }, InterviewStage3D: { avatarId: 3, ctx: 'win' }, BordoCampoStage876: { coachName: 'Rossi' } };
    for (const nome of process.env.CPM_SCENE275.split(',')) {
      const ok = await page.evaluate(([n, pr]) => { let C = null; try { C = eval(n); } catch (e) {} if (typeof C !== 'function') return false; const el = document.createElement('div'); el.id = 'sc275'; el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el);
        window.__SC275 = ReactDOM.createRoot(el); window.__SC275.render(React.createElement(C, pr)); return true; }, [nome, { club: CLUB, ...(PR[nome] || {}) }]).catch(() => false);
      if (!ok) { console.log('scena non montabile', nome); continue; }
      await sleep(4000); await page.evaluate(() => { try { window.__SC275.unmount(); } catch (e) {} window.__SC275 = null; const el = document.getElementById('sc275'); if (el) el.remove(); }); await sleep(800);
    }
    T.push(await tappa(`scene-dopo-${g + 1}`));
  }
  if (g === PARTITE - 1) break;
  if (process.env.CPM_PULISCI_OGNI275) { /* [molte partite, numero dal treno] gli agganci di collaudo della partita finita si tolgono SUBITO (la partita dopo
     li rimette montando): misurato su Actions, con gli agganci il residuo cresce ~190 MB a partita (2.371 MB alla 6ª), senza torna a 309. Cosi' si
     giudicano 10 e piu' partite, ognuna sul suo punto pulito. Resta solo __CPM_CAREER (serve per entrare nella prossima). */
    await page.evaluate(() => { for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k) && !/^__CPM_(CAREER|GLB|PRESENT)$/.test(k)) { try { window[k] = null; delete window[k]; } catch (e) {} } });
    T.push(await tappa(`fine-${g + 1}-senza-agganci`));
  }
  let ok = false;
  if (CARRIERA) { ok = await prossima1235(); if (!ok) { T.push(await tappa(`avvio-${g + 2}-NON-RAGGIUNTO`)); break; } }
  for (let k = 0; k < 14 && !ok; k++) {
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Risultati provino|Vai al Provino|Prossimo|Continua|Inizia il provino|Gioca/i.test(b.textContent || '')); if (x) x.click(); });
    await sleep(2500); const f = await fase(); if (f === 'playing' || f === 'walkout' || f === 'matchday') ok = true;
  }
  await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
  T.push(await tappa(`avvio-${g + 2}`));
  if (process.env.CPM_PULISCI275) { /* esperimento: chi trattiene la partita vecchia? si tolgono gli agganci di collaudo e si rimisura */
    const n = await page.evaluate(re => { let k = 0; for (const key of Object.keys(window)) if (new RegExp(re).test(key) && typeof window[key] === 'function') { try { delete window[key]; k++; } catch (e) {} } return k; }, process.env.CPM_PULISCI275);
    console.log('agganci tolti', n); T.push(await tappa(`avvio-${g + 2}-senza-agganci`)); }
  if (process.env.CPM_DIAG275) {
    const r2 = await page.evaluate(async () => { const m = window.__RAF275; const prima = new Map([...m].map(([k, e]) => [k, e.n])); await new Promise(r => setTimeout(r, 3000));
      const giri = [...m].map(([k, e]) => ({ k, n3s: e.n - (prima.get(k) || 0), funzioniDistinte: e.d })).filter(x => x.n3s > 0);
      const cv = [...document.querySelectorAll('canvas')].map(c => ({ w: c.width, h: c.height, vis: !!c.offsetParent, gl: !!(c.getContext && (c.__gl || null)) }));
      return { giri, canvasNelDom: cv }; });
    console.log('rAF attivi (3 s):', JSON.stringify(r2.giri)); console.log('canvas nel DOM:', JSON.stringify(r2.canvasNelDom));
 /* chi della cache GLB ha un genitore (o un antenato) in una scena? */
    const r = await page.evaluate(async () => { const out = []; for (const [u, pr] of Object.entries(_glbCache)) { let g = null; try { g = await pr; } catch (e) {} if (!g || !g.scene) continue;
        let n = g.scene, d = 0; while (n.parent) { n = n.parent; d++; } const sub = []; g.scene.traverse(o => { if (o !== g.scene && o.parent && o.parent !== g.scene && !g.scene.getObjectById(o.parent.id)) sub.push(o.name); });
        out.push({ u: u.slice(-40), radice: n === g.scene ? 'se stesso' : (n.isScene ? 'SCENA ' + n.uuid.slice(0, 6) : n.type), d, figli: g.scene.children.length }); }
      return out; });
    console.log('cache GLB:', JSON.stringify(r.filter(x => x.radice !== 'se stesso')), 'in tutto', r.length);
  }
  if (process.env.CPM_BISEZIONE275) { /* esperimento: proprieta' NON standard di window, per gradi */
    for (const [tag, re] of [['underscore', '^_'], ['tutte', '.']]) {
      const n = await page.evaluate(re => { const f = document.createElement('iframe'); document.body.appendChild(f); const std = new Set(Object.getOwnPropertyNames(f.contentWindow)); f.remove();
        let k = 0; const nomi = []; for (const key of Object.getOwnPropertyNames(window)) { if (std.has(key) || !new RegExp(re).test(key)) continue; try { window[key] = null; delete window[key]; k++; nomi.push(key); } catch (e) {} } return { k, nomi: nomi.filter(x => !/^__CPM_/.test(x)).slice(0, 80) }; }, re);
      console.log('tolte', tag, n.k, JSON.stringify(n.nomi)); T.push(await tappa(`avvio-2-senza-${tag}`)); }
  }
  if (CARRIERA && process.env.CPM_VIAHOOK275 && g + 2 === PARTITE) { /* [giro 1038] il punto pulito vale solo con la partita montata: fase 'playing' e almeno una tela. Se siamo ancora sulla scheda prepartita, si preme Gioca (con gli agganci ancora accesi) fino a montarla. */
    for (let k = 0; k < 12; k++) { const st = await page.evaluate(() => ({ fase: window.__CPM_PHASE && window.__CPM_PHASE(), canvas: document.querySelectorAll('canvas').length }));
      console.log('DIAG1235 prima-rimozione', k, JSON.stringify(st)); if (st.fase === 'playing' && st.canvas > 0) break;
      console.log('DIAG1235 bottoni', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => (b.textContent || '').trim().slice(0, 28)).slice(0, 14))));
      await page.evaluate(s => { try { window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 300 }); } catch (e) {} }, 555 + g * 99); /* l'autoplay porta da solo la scheda prepartita e le formazioni fino al gioco */
      await sleep(4000); }
    await sleep(2000); }
  if (process.env.CPM_VIAHOOK275 && g + 2 === PARTITE) { /* [giro rallentamenti] solo all'avvio dell'ULTIMA partita: tolti gli agganci l'autoplay non c'e' piu' (con CPM_PARTITE275=3 la sonda moriva alla 2ª) */ /* tutti gli agganci di collaudo window.__CPM* (funzioni E oggetti): quello che resta e' produzione */
    const n = await page.evaluate(() => { let k = 0; for (const key of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(key)) { try { window[key] = null; delete window[key]; k++; } catch (e) {} } return k; });
    console.log('agganci __CPM* tolti', n);
    if (CARRIERA) { /* [giro 1038] diagnosi: cosa c'e' sullo schermo subito dopo, e dopo 3 s (la partita e' ancora montata?) */
      for (const w of [0, 3000]) { await sleep(w); const d = await page.evaluate(() => ({ canvas: document.querySelectorAll('canvas').length, testo: (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 260) })); console.log('DIAG1235 dopo-rimozione +' + w + 'ms', JSON.stringify(d)); } }
    T.push(await tappa(`avvio-${g + 2}-senza-__CPM`)); }
  if (process.env.CPM_SNAP275 && g + 2 === PARTITE) { /* solo all'avvio dell'ultima, dopo aver tolto gli agganci */ await page.evaluate(() => window.gc()); const ws = (await import('fs')).createWriteStream(process.env.CPM_SNAP275);
    cdp.on('HeapProfiler.addHeapSnapshotChunk', e => ws.write(e.chunk)); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); await new Promise(r => ws.end(r)); console.log('snapshot scritto', process.env.CPM_SNAP275); }
  if (process.env.CPM_STOP275) break;
}
console.log('pageerror', errs.length, errs.slice(0, 2));
const a1 = T.find(t => t.nome === 'avvio-1'), a2 = T.find(t => t.nome === 'avvio-2');
if (a1 && a2) console.log(`RESIDUO dopo GC: avvio-1 ${a1.post} MB → avvio-2 ${a2.post} MB (Δ ${a2.post - a1.post}) · Object3D ${a1.O3D}→${a2.O3D} · Texture ${a1.Tex}→${a2.Tex} · Geo ${a1.Geo}→${a2.Geo} · Renderer ${a1.Rend}→${a2.Rend} · Mixer ${a1.Mix}→${a2.Mix}`);
/* GIUDIZIO (giro 53): si giudica la tappa «avvio-2-senza-__CPM» — tolti gli agganci di collaudo window.__CPM*, che sotto ?cpmtest=1
   trattengono da soli la partita vecchia (misurato: ~40 chiusure a GLB acceso) e in produzione non esistono. Verde = all'avvio della
   2ª partita vive UNA scena e lo stesso numero di corpi animati della 1ª. Rosso (__CPM_NO_MEM275) = la scena vecchia resta. */
if (process.env.CPM_RET275) { /* [molte partite, numero dal treno] chi sono le tele di una misura (es. 410x810) che restano vive: attributi, proprieta'
     aggiunte, tipo di contesto, se e' nel documento. L'istantanea dell'heap a 12 partite supera il tetto di una stringa (0x1fffffe8): qui si interroga la tela. */
  try { const [W, H] = process.env.CPM_RET275.split('x').map(Number);
    const p = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype', objectGroup: 'r275' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId, objectGroup: 'r275' });
    const r = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, arguments: [{ value: W }, { value: H }], functionDeclaration: `function(W,H){return this.filter(c=>c.width===W&&c.height===H).map(c=>{let tipo='?';try{tipo=c.getContext('2d')?'2d':'webgl'}catch(e){tipo='err'}
      const at=[...c.attributes].map(a=>a.name+'='+String(a.value).slice(0,60)).join(' ');const k=Object.keys(c).concat(Object.getOwnPropertyNames(c)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,20).join(',');
      return {conn:c.isConnected,par:c.parentNode?c.parentNode.nodeName:null,at,k,tipo};})}` });
    console.log('RET275 tele', JSON.stringify(r.result.value, null, 0)); await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'r275' });
    await page.evaluate(() => { for (let i = 0; i < 3; i++) window.gc(); });
    const fs = await import('fs'); const f = '/tmp/ret275.heapsnapshot'; const ws = fs.createWriteStream(f); const h = e => ws.write(e.chunk);
    cdp.on('HeapProfiler.addHeapSnapshotChunk', h); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); cdp.off('HeapProfiler.addHeapSnapshotChunk', h); await new Promise(r2 => ws.end(r2));
    const { catene } = await import('./lib/heap-catena.mjs'); const c = catene(f, new RegExp(`^<canvas[^>]*(width="${W}"[^>]*height="${H}"|height="${H}"[^>]*width="${W}")`), 3);
    console.log('RET275 bersagli nell\'istantanea', c.bersagli); for (const p2 of c.catene) console.log('RET275 via:\n   ' + p2.slice(-14).join('\n   '));
  } catch (e) { console.log('RET275 errore', String(e).slice(0, 200)); }
}
if (process.env.CPM_TELE275) { /* [molte partite, numero dal treno] GUARDIANO tele della partita staccate (CPM_TELE275=410x810, la misura della
     tela 3D della partita sul banco): dopo GC si contano le tele WebGL di quella misura FUORI dal documento. Verde <= 2; rosso
     (CPM_ROSSO=__CPM_NO_GMF3: il renderer resta appeso alle geometrie in cache) >= PARTITE/2. A 6 partite i due bracci non si separano
     (verde 2, rosso 1, corsa 50932378544): le tele si accumulano dalla 7a in poi, quindi 12 partite. */
  const [W, H] = process.env.CPM_TELE275.split('x').map(Number);
  await page.evaluate(async () => { await new Promise(r => setTimeout(r, 3000)); try { if (window.__CPM_SMONTA219) window.__CPM_SMONTA219(); } catch (e) {} for (let i = 0; i < 3; i++) window.gc(); });
  const p = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype', objectGroup: 't275' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId, objectGroup: 't275' });
  const r = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, arguments: [{ value: W }, { value: H }], functionDeclaration: `function(W,H){return this.filter(c=>c.width===W&&c.height===H&&!c.isConnected).length}` });
  await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 't275' });
  const n = r.result.value, v = n <= 2, okT = ROSSO ? n >= Math.ceil(PARTITE / 2) : v;
  console.log(`${okT ? '✅' : '❌'} ${ROSSO ? (okT ? 'ROSSO come atteso' : 'il rosso non riproduce') : (okT ? 'PASS tele-mf' : 'FAIL tele-mf')}: tele ${W}x${H} staccate e vive dopo ${PARTITE} partite: ${n}`);
  await b.close(); srv.close(); process.exit(okT ? 0 : 1);
}
if (process.argv.includes('--guardiano')) {
  const g = T.find(t => t.nome === `avvio-${PARTITE}-senza-__CPM`);
  if (!a1 || !g) { console.log('❌ sonda cieca: tappa senza agganci non raggiunta (serve CPM_VIAHOOK275=1)'); await b.close(); srv.close(); process.exit(2); }
  /* [giro B] cache delle maglie: all'avvio dell'ultima partita restano solo le voci di QUESTA partita (prima: +11 tele 512x512 per avversario, mai liberate).
     Rosso __CPM_NO_KITB = la cache cresce. */
  /* [indagine degrado] figurine cotte che tengono ancora la foto letta (~1,5 MB l'una): verde 0, rosso __CPM_NO_RITB > 0 */
  const ritOk = !!(g.rit && g.rit.cotte > 0 && g.rit.trattenute === 0);
  const kitOk = g.kit != null && a1.kit != null && g.kit <= Math.ceil(a1.kit * 1.3);
  const glbOk = !!(g.glbp && g.glbp.modelli > 0 && g.glbp.conLettore === 0); /* rosso __CPM_NO_GLBP: i modelli tengono il file */
  /* [giro 938] BUDGET DI MEMORIA su 3 partite di fila (CPM_MB938=<MB>): heap dopo GC all'avvio della 3ª, tolti gli agganci di collaudo.
     Misurato 317 MB sul 7.999.287 (prima delle correzioni 282-286: 581 MB gia' alla 2ª). Verde = una scena sola E heap <= budget;
     rosso (CPM_ROSSO=__CPM_NO_GLOFF o altra correzione tolta) = scene >= 2 O heap > budget. Blocca il rilascio se la memoria torna a crescere. */
  if (process.env.CPM_MB938) {
    const B = +process.env.CPM_MB938, mbOk = g.post <= B, scOk = g.Scene === 1, v = scOk && mbOk;
    const okB = ROSSO ? !v : v;
    console.log(`${okB ? '✅' : '❌'} ${ROSSO ? (okB ? 'ROSSO come atteso' : 'il rosso non riproduce') : (okB ? 'PASS memoria-938' : 'FAIL memoria-938')}: heap dopo GC alla ${PARTITE}ª partita ${g.post} MB (budget ${B}) · scene ${g.Scene} · avvio-1 ${a1.post} MB`);
    await b.close(); srv.close(); process.exit(okB ? 0 : 1);
  }
  const ok = /__CPM_NO_GLBP/.test(ROSSO) ? (g.Scene === 1 && !!(g.glbp && g.glbp.conLettore > 0)) : /__CPM_NO_RITB/.test(ROSSO) ? (g.Scene === 1 && !!(g.rit && g.rit.trattenute > 0)) : /__CPM_NO_KITB/.test(ROSSO) ? (g.Scene === 1 && !kitOk) : ROSSO ? g.Scene >= 2 : (g.Scene === 1 && g.Skin <= a1.Skin * 1.05 && g.Rend <= a1.Rend && kitOk && ritOk && glbOk);
  console.log(`${ok ? '✅' : '❌'} ${ROSSO ? (ok ? 'ROSSO come atteso' : 'il rosso non riproduce') : (ok ? 'PASS memoria-275' : 'FAIL memoria-275')}: scene ${g.Scene} · renderer ${a1.Rend}→${g.Rend} · corpi animati ${a1.Skin}→${g.Skin} · cache maglie ${a1.kit}→${g.kit} · figurine cotte ${g.rit && g.rit.cotte} (tengono la foto ${g.rit && g.rit.trattenute}) · modelli GLB ${g.glbp && g.glbp.modelli} (col file ${g.glbp && g.glbp.conLettore}) · tele ${a1.tele && a1.tele.mpx}→${g.tele && g.tele.mpx} Mpx · RSS ${a1.rss}→${g.rss} MB · heap dopo GC ${g.post} MB`);
  await b.close(); srv.close(); process.exit(ok ? 0 : 1);
}
await b.close(); srv.close();
