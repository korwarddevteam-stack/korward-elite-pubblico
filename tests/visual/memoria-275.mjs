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
const PIANO3091 = process.env.CPM_PIANO3091 === '1'; /* [giro 3091] la memoria si ferma: penultima e ultima partita pulite a confronto */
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
/* [giro 3091 · PO-3318] CPM_DISCO502=1 accende il disco dei volti come sul telefono (sotto ?cpmtest=1 e' spento): il 3083 toglie lo spessore
   dei capelli solo dopo che la testa e' sul disco, quindi senza disco il banco tiene ~12 MB che il telefono non tiene. */
await page.addInitScript(([g, r, dsk]) => { window.__CPM_GLB = g; window.__CPM_PRESENT = 1; if (dsk) window.__CPM_DISCO502 = 1; if (r) r.split('+').forEach(k => window[k] = 1); }, [GLB, ROSSO, process.env.CPM_DISCO502 === '1']);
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
/* [giro 1423 · PO-1650] le tappe «avvio» si prendono a corpi pronti (la stessa prontezza che sotto il gioco vero trattiene il fischio, giro 196):
   sotto ?cpmtest=1 il fischio non aspetta i corpi, e col Chrome 161 del runner la 1ª tappa contava 874 corpi animati (sul banco col 158: 1076), e
   il confronto con la 2ª (1090, tetto x1,05) usciva rosso senza nessuna partita trattenuta. Tetto 120 s; se non arrivano lo si dice. */
async function pronti1422() { const t0 = Date.now(); const ok = await page.waitForFunction(() => { try { const r = window.__CPM_PRONTI196 && window.__CPM_PRONTI196(); return !!(r && r.pronti); } catch (e) { return false; } }, null, { timeout: 120000, polling: 500 }).then(() => true).catch(() => false);
  console.log(`corpi pronti: ${ok ? 'si' : 'NO'} dopo ${((Date.now() - t0) / 1000).toFixed(1)} s`); return ok; }
async function tappa(nome) {
  if (/^avvio-\d+$/.test(nome) && !process.env.CPM_NO_P1422) await pronti1422();/* CPM_NO_P1422=1 = sonda di prima (col 161: 63-874 corpi alla 1ª, rossa) */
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
/* [giro 4011 · PO-4238] STESSO PUNTO PER TUTTE LE PARTITE: IL 3D DI QUESTA PARTITA E' MONTATO. Sulla 833 la 3ª era misurata PRIMA del montaggio (0 maglie in cache,
   177 oggetti disegnati: 191 MB) e la 4ª DOPO (23 maglie, 2757 oggetti: 292 MB): il «+101 MB» era la partita montata, non memoria rimasta. La fase «playing» da sola
   non basta; la cache delle maglie si svuota allo smontaggio e si riempie al montaggio, quindi dice se il 3D e' di questa partita. Non montata = sonda cieca. */
let _cieca4011 = false;
/* La partita gioca mentre si misura: un momento 3D appena aperto pesa fino a 15 MB in piu' (misurato su sei partite: 288, 274, 289, 280), poi li rende. Per la penultima
   e l'ultima vale la lettura piu' BASSA di quattro a 6 s l'una dall'altra, tutte dopo raccolta: cio' che resta davvero non scende mai. Tetto invariato. */
async function bassa4011(t) { const L = [t.post]; for (let i = 0; i < 3; i++) { await sleep(6000); L.push(await page.evaluate(async () => { for (let k = 0; k < 3; k++) { window.gc(); await new Promise(r => setTimeout(r, 200)); } return Math.round(performance.memory.usedJSHeapSize / 1e6); })); }
  t.post = Math.min(...L); console.log(`${t.nome}: letture ${L.join(', ')} MB, vale ${t.post}`); return t; }
async function montata4011(g) { const t0 = Date.now(); let st = null;
  while (Date.now() - t0 < 180000) { st = await page.evaluate(() => { try { const r = window.__CPM_PRONTI196 && window.__CPM_PRONTI196(); return { maglie: Object.keys(_kitTexCache).length, pronti: !!(r && r.pronti), fase: window.__CPM_PHASE && window.__CPM_PHASE() }; } catch (e) { return { err: String(e.message) }; } });
    if (st.maglie > 0 && st.pronti) { console.log(`partita ${g + 2} montata dopo ${((Date.now() - t0) / 1000).toFixed(1)} s ${JSON.stringify(st)}`); return true; }
    await page.evaluate(s => { try { window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 300 }); } catch (e) {} }, 555 + g * 99); await sleep(3000); }
  console.log(`partita ${g + 2} NON montata`, JSON.stringify(st)); _cieca4011 = true; return false; }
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
  let ok = false;
  if (CARRIERA) { ok = await prossima1235(); if (!ok) { T.push(await tappa(`avvio-${g + 2}-NON-RAGGIUNTO`)); break; } }
  for (let k = 0; k < 14 && !ok; k++) {
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Risultati provino|Vai al Provino|Prossimo|Continua|Inizia il provino|Gioca/i.test(b.textContent || '')); if (x) x.click(); });
    await sleep(2500); const f = await fase(); if (f === 'playing' || f === 'walkout' || f === 'matchday') ok = true;
  }
  await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
  if (PIANO3091) await montata4011(g);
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
  if (PIANO3091 && (g + 3 === PARTITE || (process.env.CPM_OGNI3091 && g + 2 < PARTITE))) { /* [giro 3091 · PO-3318] avvio della penultima: tolti gli agganci di collaudo TRANNE autoplay, fase e carriera (servono a giocarla e ad arrivare alla prossima);
     quelli che il montaggio della prossima partita rimette si tolgono di nuovo al suo avvio. Cosi' la penultima e l'ultima si misurano entrambe pulite. */
    const n = await page.evaluate(() => { let k = 0; for (const key of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(key) && !/^__CPM_(AUTOPLAY|PHASE|CAREER)$/.test(key)) { try { window[key] = null; delete window[key]; k++; } catch (e) {} } return k; });
    console.log('agganci __CPM* tolti (penultima, restano autoplay, fase e carriera)', n); T.push(await bassa4011(await tappa(`avvio-${g + 2}-senza-__CPM`))); }
  if (process.env.CPM_VIAHOOK275 && g + 2 === PARTITE) { /* [giro rallentamenti] solo all'avvio dell'ULTIMA partita: tolti gli agganci l'autoplay non c'e' piu' (con CPM_PARTITE275=3 la sonda moriva alla 2ª) */ /* tutti gli agganci di collaudo window.__CPM* (funzioni E oggetti): quello che resta e' produzione */
    const n = await page.evaluate(() => { let k = 0; for (const key of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(key)) { try { window[key] = null; delete window[key]; k++; } catch (e) {} } return k; });
    console.log('agganci __CPM* tolti', n);
    if (CARRIERA) { /* [giro 1038] diagnosi: cosa c'e' sullo schermo subito dopo, e dopo 3 s (la partita e' ancora montata?) */
      for (const w of [0, 3000]) { await sleep(w); const d = await page.evaluate(() => ({ canvas: document.querySelectorAll('canvas').length, testo: (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 260) })); console.log('DIAG1235 dopo-rimozione +' + w + 'ms', JSON.stringify(d)); } }
    { const t = await tappa(`avvio-${g + 2}-senza-__CPM`); T.push(PIANO3091 ? await bassa4011(t) : t); } }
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
  if (PIANO3091) { /* [giro 3091 · PO-3318] LA MEMORIA SI FERMA. Misurato sulla 754: la cache dei volti si riempie (48 teste) alla 3ª partita, poi il robot
       coi tocchi veri resta a 392-393 MB fino alla 7ª. Verde = a partita montata nessuna scena vecchia e heap <= penultima + CPM_PIANO_MB3091 MB (10).
       Rosso (CPM_ROSSO, es. __CPM_NO_G2482: la scena vecchia resta) = scene in piu' o heap oltre la penultima + 10. */
    const p = T.find(t => t.nome === `avvio-${PARTITE - 1}-senza-__CPM`), D = +(process.env.CPM_PIANO_MB3091 || 10);
    if (!p || _cieca4011) { console.log(`❌ sonda cieca: ${p ? 'una partita misurata senza il 3D montato' : 'penultima pulita non misurata'}`); await b.close(); srv.close(); process.exit(2); }
    const sMax = Math.max(1, a1.Scene) + 1/* [giro 4011] a partita montata le scene sono quelle dell'avvio della 1ª (campo e due piccole) piu' al massimo UNA preparata in anticipo: la sala stampa, tenuta apposta sui telefoni con memoria (src/15, giro 3658). La penultima vale quanto l'ultima: nel rosso ne tiene 9 */, v = Math.max(p.Scene, g.Scene) <= sMax && g.post <= p.post + D, okP = ROSSO ? !v : v;
    console.log(`${okP ? '✅' : '❌'} ${ROSSO ? (okP ? 'ROSSO come atteso' : 'il rosso non riproduce') : (okP ? 'PASS piano-3091' : 'FAIL piano-3091')}: heap dopo GC ${PARTITE - 1}ª ${p.post} MB → ${PARTITE}ª ${g.post} MB (tetto +${D}) · scene ${p.Scene} → ${g.Scene} (max ${sMax}) · ritratti ${p.rit && p.rit.n} → ${g.rit && g.rit.n} · avvio-1 ${a1.post} MB`);
    await b.close(); srv.close(); process.exit(okP ? 0 : 1);
  }
  if (process.env.CPM_MB938) {
    const B = +process.env.CPM_MB938, mbOk = g.post <= B, scOk = g.Scene <= Math.max(1, a1.Scene)/* [giro 3476] all'avvio della 1ª partita ci sono gia' due scene piccole di preparazione, che a fine partita non ci sono piu': la 3ª non deve averne piu' della 1ª */, v = scOk && mbOk;
    const okB = ROSSO ? !v : v;
    console.log(`${okB ? '✅' : '❌'} ${ROSSO ? (okB ? 'ROSSO come atteso' : 'il rosso non riproduce') : (okB ? 'PASS memoria-938' : 'FAIL memoria-938')}: heap dopo GC alla ${PARTITE}ª partita ${g.post} MB (budget ${B}) · scene ${g.Scene} (alla 1ª ${a1.Scene}) · avvio-1 ${a1.post} MB`);
    await b.close(); srv.close(); process.exit(okB ? 0 : 1);
  }
  const _S3012 = Math.max(1, a1.Scene)/* [bug 31/12] come memoria-938 dal giro 3476: le scene piccole di preparazione della partita dopo ci sono gia' all'avvio della 1ª, non sono una perdita; si contano contro la 1ª */;
  const ok = /__CPM_NO_GLBP/.test(ROSSO) ? (g.Scene <= _S3012 && !!(g.glbp && g.glbp.conLettore > 0)) : /__CPM_NO_RITB/.test(ROSSO) ? (g.Scene <= _S3012 && !!(g.rit && g.rit.trattenute > 0)) : /__CPM_NO_KITB/.test(ROSSO) ? (g.Scene <= _S3012 && !kitOk) : ROSSO ? g.Scene > _S3012 : (g.Scene <= _S3012 && g.Skin <= a1.Skin * 1.05 && g.Rend <= a1.Rend && kitOk && ritOk && glbOk);
  console.log(`${ok ? '✅' : '❌'} ${ROSSO ? (ok ? 'ROSSO come atteso' : 'il rosso non riproduce') : (ok ? 'PASS memoria-275' : 'FAIL memoria-275')}: scene ${g.Scene} · renderer ${a1.Rend}→${g.Rend} · corpi animati ${a1.Skin}→${g.Skin} · cache maglie ${a1.kit}→${g.kit} · figurine cotte ${g.rit && g.rit.cotte} (tengono la foto ${g.rit && g.rit.trattenute}) · modelli GLB ${g.glbp && g.glbp.modelli} (col file ${g.glbp && g.glbp.conLettore}) · tele ${a1.tele && a1.tele.mpx}→${g.tele && g.tele.mpx} Mpx · RSS ${a1.rss}→${g.rss} MB · heap dopo GC ${g.post} MB`);
  await b.close(); srv.close(); process.exit(ok ? 0 : 1);
}
await b.close(); srv.close();
