#!/usr/bin/env node
/* [giro 3033 · PO-3260] QUANTO CI METTE OGNI SCENA 3D FUORI PARTITA A COMPARIRE (Antonio 26/12: «occhio ai tempi di caricamento delle scene
   3D, a volte ci mettono davvero tanto»). Build del sito (dist-web), telefono 384x758 col tocco, CPU x2. Per ogni scena tre aperture:
     prima    app mai aperta: i modelli arrivano dalla rete (CPM_KBS KB/s in un tubo solo), nessun volto sul disco;
     seconda  la stessa scena chiusa e riaperta nella stessa sessione;
     riapre   app chiusa e riaperta: modelli gia' sul telefono (il service worker li tiene), volti cotti sul disco.
   Il tempo va dal montaggio al primo fotogramma visibile: tela disegnata, nessuna schermata d'attesa sopra, nessun filtro nero.
   Guardiano: npm run carico-3033 (verde e rosso) · npm run carico-3033:tutte (tutte le scene col loro limite).
   Uso: node carico-3033.mjs [scena|fam.chiave,...]  CPM_PAR=2 CPM_CPU=2 CPM_KBS=2000 CPM_PROF=1 (profilo) CPM_FASI=prima,seconda,riapre
        CPM_SITO_DIR=<cartella> per non ricostruire · CPM_FLAGS='{"__CPM_..":1}' · CPM_OUT=file.json */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser, sleep } = await import('./lib/harness.mjs');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const KBS = +(process.env.CPM_KBS || 2000), LAT = 80, CPU = +(process.env.CPM_CPU || 2), PAR = +(process.env.CPM_PAR || 2), PROF = process.env.CPM_PROF === '1', TETTO = +(process.env.CPM_TETTO || 60);
const DOPO = process.argv[2] === '--dopo';/* [giro 3076 · PO-3303] npm run dopo-partita-3076: la scena aperta subito dopo una partita, rosso CPM_ROSSO3076=1 */
const INSIEME = process.argv[2] === '--insieme';/* [giro 3077 · PO-3304] npm run insieme-3077: la scena aperta mentre la Home prepara il volto di un altro, coi due bracci nella stessa corsa, rosso CPM_ROSSO3077=1 */
const NOZZE = process.argv[2] === '--nozze';/* [giro 3273 · PO-3500] npm run nozze-3273: la carriera con la scelta «Il matrimonio d'estate» in Home; i volti di
   invitati e padre si preparano mentre la scelta e' sullo schermo, e la scena si apre senza aspettarli. Rosso CPM_ROSSO3273=1 (window.__CPM_NO_G3273) */
const AUTISTA = process.argv[2] === '--autista';/* [giro 3317 · PO-3544] npm run autista-3317: il pullman, coi modelli e gli abiti gia' sul telefono; l'autista si veste a fette
   e nessun compito supera 400 ms (prima: 0,7-0,8 s in un colpo solo, a scena gia' visibile). Rosso CPM_ROSSO3317=1 (window.__CPM_NO_G3317) */
const FASI = (AUTISTA ? 'prima,riapre' : NOZZE ? 'riapre' : INSIEME ? 'prima,seconda' : DOPO ? 'prima,seconda,dopo' : process.env.CPM_FASI || 'prima,seconda,riapre').split(',');
const DIR = path.resolve(ROOT, process.env.CPM_SITO_DIR || 'dist-web');
if (!process.env.CPM_SITO_DIR) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
/* [giro 3273] la stessa carriera alla settimana 1, in coppia dalla stagione prima e senza partite giocate: e' la condizione in cui la Home mostra il matrimonio */
const SAVE_N = NOZZE ? (() => { const v = JSON.parse(SAVE), p = v.player || v, sn = p.season || 1; p.life = { ...(p.life || {}), stage: 'coppia', name: 'Giulia', since: { s: sn, w: 1 } }; p.week = 1;
  p.season = sn + 1;/* il matrimonio arriva dalla stagione dopo quella in cui ci si mette in coppia (lifeView: sn > since.s) */
  p.calendar = (p.calendar || []).map(m => ({ ...m, played: false, result: null })); delete p.playedMd; const Z = ['played', 'pts', 'gf', 'ga', 'gd', 'w', 'd', 'l', 'won', 'drawn', 'lost', 'wins', 'draws', 'losses'];
  p.standings = (p.standings || []).map(r => { const o = { ...r }; Z.forEach(k => { if (typeof o[k] === 'number') o[k] = 0; }); return o; });
  p.matchHistory = (p.matchHistory || []).filter(h => (h.season || 1) !== sn + 1);/* senza, la Home ripara le giornate «gia' giocate» e la settimana 1 non e' piu' prima della prima partita */ return JSON.stringify(v); })() : SAVE;
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const E = { avatarId: 3, heroNum: 9 }, N = { nome: 'Marco Ferrante' };
const SCENE = {
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, ...E }], parata: ['ParataBus3D', { club: CLUB, euroWin: false, ...E }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }], ritiro: ['RitiroStage481', { club: CLUB, idea: 'campo', modo: 'vivo', stagione: 1, ...E }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, heroName: 'Marco Ferrante', tipo: 'derby', ...E }], pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  aereo: ['Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }], spot: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, stagione: 1, ...E, ...N }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, stagione: 1, ...E, ...N }], scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, stagione: 1, ...E, ...N }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, ...E, ...N }], firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', ...E, ...N }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }], autografi: ['AutografiStage883', { club: CLUB, stagione: 1, gradino: 2, ...E, ...N }],
  sala: ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', eroe: 'Marco Ferrante' }], zonamista: ['ZonaMista2048', { avatarId: 3, club: CLUB, jName: 'Laura Benni', eroe: 'Marco Ferrante' }],
};
const VITA = ['staff.prep1', 'staff.trainer2', 'staff.mental1', 'staff.piano-palla', 'inv.su', 'beni.casamare', 'vita.matrimonio', 'vita.nascita', 'vita.pallone', 'gente.murale', 'gente.accademia1', 'gente.campetto', 'tensione.contesta', 'tensione.lite', 'estate.vacanza', 'estate.preparazione'];
/* GUARDIANO: --guardia (cinque scene, le tre curate dai giri 3033-3035) o --tutte (ogni scena, nel treno grande). Due giudizi:
     a contatore (non dipende dalla macchina): alla seconda apertura i programmi si trovano pronti, a gioco riaperto gli abiti si riprendono dal disco;
     a tempo: ogni scena sta sotto il suo LIMITE in secondi. I limiti sono presi sul banco (CPU x2) con margine circa doppio sulla misura, e si allargano con
     l'indice della macchina (un conto fisso in JavaScript, 1 = banco), mai si stringono.
   CPM_ROSSO3033=1 spegne le tre correzioni: la prova deve bocciare il tempo e i contatori. */
const GUARDIA = process.argv[2] === '--guardia', TUTTE = process.argv[2] === '--tutte', ROSSO = process.env.CPM_ROSSO3033 === '1';
const IND0 = 87;/* ms del conto fisso sul banco del 26/12 */ const LIM = { prima: 40, seconda: 8, riapre: 30 }, LIM_S = { parata: { prima: 55, seconda: 24, riapre: 50 }, ritiro: { seconda: 15 }, autografi: { seconda: 10 }, 'gente.murale': { seconda: 10 }, 'tensione.contesta': { seconda: 11 }, 'vita.matrimonio': { seconda: 14 }, aereo: { seconda: 6 }, sorteggio: { prima: 8, seconda: 3, riapre: 8 } };
const FLAGS = { ...(process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {}), ...(ROSSO ? { __CPM_NO_G3033: 1, __CPM_NO_G3034: 1, __CPM_NO_G3035: 1 } : {}), ...(process.env.CPM_ROSSO3076 === '1' ? { __CPM_NO_G3076: 1 } : {}), ...(process.env.CPM_ROSSO3077 === '1' ? { __CPM_NO_G3077: 1 } : {}), ...(process.env.CPM_ROSSO3273 === '1' ? { __CPM_NO_G3273: 1, __CPM_NO_G3396: 1/* [giro 3451] coi volti gia' pronti la scena si apriva intera anche senza preparazione: il braccio rosso era cieco */ } : {}), ...(process.env.CPM_ROSSO3317 === '1' ? { __CPM_NO_G3317: 1 } : {}) };
const scelte = AUTISTA ? ['pullman'] : NOZZE ? ['vita.matrimonio'] : INSIEME ? ['firma'] : DOPO ? ['firma', 'spogliatoio'] : GUARDIA ? (ROSSO ? ['spogliatoio', 'tensione.contesta'] : ['tensione.contesta', 'gente.murale', 'firma', 'spogliatoio', 'ritiro']) : process.argv[2] && !TUTTE ? process.argv[2].split(',') : [...Object.keys(SCENE), ...VITA];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gz': 'application/gzip' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent((q.url || '/').split('?')[0]); if (p === '/') p = '/index.html'; const fp = path.join(DIR, p);
  if (!fp.startsWith(DIR)) { r.writeHead(403); return r.end(); } fs.readFile(fp, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
/* il cronometro sta nella pagina: un campione dal banco arriva quando la pagina e' libera, cioe' tardi */
const CRONO = () => { const L = window.__L3033 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => L.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
  window.__apri3033 = (comp, props, vita) => { const W = window.__R3033 = { t0: performance.now(), n: 0, tela: null, primo: null, corpi: null, vis: null, buco: 0, stacco: 0 };
    if (!window.__ORIG3033) { const O = window.__ORIG3033 = THREE.WebGLRenderer; const F = function (o) { const rr = new O(o), w = window.__R3033; if (w.tela == null) w.tela = performance.now() - w.t0; const Or = rr.render.bind(rr);
        rr.render = function (s, c) { const w = window.__R3033; if (s && s.isScene) { w.n++; w.sc = s; if (c && c.isPerspectiveCamera) w.cam = c; if (w.primo == null) w.primo = performance.now() - w.t0; if (w.corpi == null) { let k = 0; s.traverse(o => { if (o.isSkinnedMesh && o.visible) k++; }); if (k) w.corpi = performance.now() - w.t0; } } if (w.ferma && w.n % 8) return; return Or(s, c); }; return rr; };
      F.prototype = O.prototype; THREE.WebGLRenderer = F; }
    const root = document.getElementById('root'); root.style.display = 'none'; const el = document.createElement('div'); el.id = 'banco3033'; el.style.cssText = 'position:fixed;inset:0;overflow:hidden'; document.body.appendChild(el);
    const h = React.createElement; el._r = ReactDOM.createRoot(el);
    if (vita) { const [fam, k] = comp.split('.'); const p = JSON.parse(props).player; window.__CPM_TIENI1095 = 1; el._r.render(h(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: p, onFine: () => { W.fine = 1; } })); }
    else { const C = window[comp]; if (typeof C !== 'function') return 'manca ' + comp; el._r.render(h(C, props)); }
    const v0 = e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; }; let prec = performance.now();
    const giro = () => { if (window.__R3033 !== W) return; const t = performance.now(); if (W.vis != null) { W.buco = Math.max(W.buco, t - prec); if (t - W.t0 - W.vis > 4000) { W.chiuso = true; return; } } prec = t;
      if (W.vis == null && W.n > 0) { const cv = [...el.querySelectorAll('canvas')].filter(c => c.width > 50 && !/brightness\(0\)/.test(c.style.filter || '')); const veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].some(v0); if (cv.length && !veli) { W.vis = t - W.t0; try { const L = [], v = new THREE.Vector3(), w = new THREE.Vector3(), c = W.cam, f = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); c.getWorldPosition(w); W.sc.traverse(x => { const U = x.userData && (x.userData.testa470 || x.userData.testa467); if (!U || U.pronta) return; for (let p = x; p; p = p.parent) if (!p.visible) return; x.getWorldPosition(v); v.y += 1.6; if (f.containsPoint(v)) L.push(Math.round(.25 * innerHeight / (2 * Math.tan(c.fov * Math.PI / 360)) / v.distanceTo(w))); }); W.manca = L.length ? L.length + '(' + L.sort((a, b) => b - a).slice(0, 4).join(',') + ' px)' : '0'; } catch (e) { W.manca = String(e.message).slice(0, 40); } } }
      requestAnimationFrame(giro); }; requestAnimationFrame(giro); return true; };
  window.__chiudi3033 = () => { window.__R3033 = { n: 0 }; const e = document.getElementById('banco3033'); if (e) { e._r.unmount(); e.remove(); } }; };
/* profilo: il tempo di ogni campione va alla funzione del gioco piu' interna fra quelle che contano; il resto resta col nome della foglia */
function riassumi(prof, da, a) { const N = new Map(prof.nodes.map(n => [n.id, n])), pa = new Map(); prof.nodes.forEach(n => (n.children || []).forEach(c => pa.set(c, n.id)));
  const CAT = [['materiali', /^(acquireProgram|getProgramInfoLog|getShaderInfoLog)$/], ['trame', /^(texImage2D|texSubImage2D|safeSetTexture2D|generateMipmap)$/], ['volti', /^(_msg534|_cuoci470g|_cotto496|testa470|_leggi470|_tex502)$/], ['vestiti', /^(_vesti573g?|_giaccaTex573|_applyHyperKit|_trama573|cop1106|_socksTex061|_calza1745|_shirtGeoMap)$/], ['modelli', /^(_drena720|_passi1942|_va1942|parse|loadGLB|_liscio2186|_tondo2186)$/], ['corpi', /^(persona|staff|uomo2570g?|donna2570|tifosi1023|_gen1521|gen|clone|_autista2450)$/], ['disegno', /^renderBufferDirect$|^renderObjects?$/], ['ciclo', /^(tick|loop|ciclo|animate|F\.rr\.render)$/], ['pezzi', /^giro$/]], cat = {};
  const dentro = {}, foglia = {}; let t = prof.startTime, tot = 0; prof.samples.forEach((id, i) => { t += prof.timeDeltas[i]; const ms = prof.timeDeltas[i] / 1000, r = (t - prof.startTime) / 1000; if (r < da || r > a) return; const nf = N.get(id).callFrame.functionName || '(anonima)'; if (nf === '(idle)') return; tot += ms; foglia[nf] = (foglia[nf] || 0) + ms;
    { let c = null; for (let q = id; q != null && !c; q = pa.get(q)) { const f = N.get(q).callFrame.functionName; c = (CAT.find(x => x[1].test(f)) || [])[0]; } c = c || (nf === '(program)' ? 'nativo' : nf === '(garbage collector)' ? 'pulizia' : 'altro'); cat[c] = (cat[c] || 0) + ms; }
    const v = new Set(); for (let q = id; q != null; q = pa.get(q)) { const f = N.get(q).callFrame.functionName; if (f && !v.has(f)) { v.add(f); dentro[f] = (dentro[f] || 0) + ms; } } });
  const top = (o, n) => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, n).map(([k, v]) => k + ' ' + Math.round(v)); return { tot: Math.round(tot), cat: top(cat, 20).join(' · '), foglie: top(foglia, 14), dentro: top(dentro, 60) }; }
const browser = await launchBrowser();
async function prova(nome) { const vita = nome.includes('.'); const [comp, props] = vita ? [nome, NOZZE ? SAVE_N : SAVE] : SCENE[nome]; const ctx = await browser.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  let libero = 0, rete = true, tubo = { byte: 0, file: 0, ult: 0 };
  await ctx.route(/\/assets\//, async r => { const u = new URL(r.request().url()); let byte = 0; try { byte = fs.statSync(path.join(DIR, decodeURIComponent(u.pathname))).size; } catch (e) {} tubo.file++; tubo.byte += byte;
    if (rete && KBS > 0) { const ora = Date.now(), fine = Math.max(ora + LAT, libero) + byte / KBS; libero = fine; await sleep(fine - ora); } tubo.ult = Date.now(); try { await r.fallback(); } catch (e) {} });
  const out = { scena: nome, errori: [] };
  const pagina = async (fasePag) => { const page = await ctx.newPage(); page.on('pageerror', e => out.errori.push(String(e.message).slice(0, 140)));
    await page.route(/^https?:\/\//, r => /^https?:\/\/localhost/.test(r.request().url()) ? r.fallback() : r.abort());
    await page.addInitScript(f => { Object.assign(window, { __CPM_T502: [], __CPM_PRESENT: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_T196ON: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1 }, f || {}); }, FLAGS); await page.addInitScript(CRONO);
    await page.goto(`http://localhost:${port}/?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
    if (NOZZE && fasePag === 'riapre') {/* [giro 3273] dal salvataggio: Continua, poi la Home col tempo di leggere la scelta */
      await page.evaluate(s => { localStorage.setItem('cpm-v3', s); }, SAVE_N); await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
      await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 15000 }).catch(e => out.errori.push('continua ' + e.message.slice(0, 60)));
      const cd = await ctx.newCDPSession(page); if (CPU > 1) await cd.send('Emulation.setCPUThrottlingRate', { rate: CPU }); const q0 = Date.now();
      /* si apre dopo il tempo di leggere la scelta (CPM_LEGGE, 10 s), contati da quando la scelta e' in Home: restando in Home un minuto e mezzo i compagni
         li cuoce comunque la sua fila, ed e' l'apertura svelta a lasciarli provvisori (misurato: rosso a 30 s 2 volti mancanti, a 90 s nessuno) */
      while (Date.now() - q0 < 60000 && !await page.evaluate(() => (window.__CPM_N3273 | 0) > 0)) await sleep(250); await sleep(+(process.env.CPM_LEGGE || 10000));
      out.home = await page.evaluate(() => ({ carta: (window.__CPM_N3273 | 0) > 0, g3273: window.__CPM_G3273 ? window.__CPM_G3273.L : null })); out.home.s = Math.round((Date.now() - q0) / 1000); await cd.detach().catch(() => {}); }
    const cdp = await ctx.newCDPSession(page); if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return [page, cdp]; };
  const misura = async (page, cdp, fase) => { tubo = { byte: 0, file: 0, ult: 0 }; const T0 = Date.now(); if (PROF) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await cdp.send('Profiler.start'); }
    const g0 = await page.evaluate(() => ({ ...window.__CPM_R3033 }));
    const m = await page.evaluate(([c, p, v]) => window.__apri3033(c, p, v), [comp, props, vita]); if (m !== true) throw new Error(m);
    let w; for (;;) { await sleep(700); w = await page.evaluate(() => ({ ...window.__R3033, sc: null, ora: performance.now() })); if (w.chiuso || w.fine || w.ora - w.t0 > TETTO * 1000) break; }
    const L = (await page.evaluate(() => window.__L3033)).filter(x => x[0] >= w.t0 - 60 && x[0] < w.t0 + (w.vis ?? 1e9)); const s = x => x == null ? null : +(x / 1000).toFixed(1);
    const r = { vis: s(w.vis), tela: s(w.tela), primo: s(w.primo), corpi: s(w.corpi), rete: tubo.ult ? +((tubo.ult - T0) / 1000).toFixed(1) : 0, mb: +(tubo.byte / 1e6).toFixed(1), fermo: s(L.reduce((a, x) => a + x[1], 0)), fermoMax: s(Math.max(0, ...L.map(x => x[1]))), buco: s(w.buco) };
    const g1 = await page.evaluate(() => ({ ...window.__CPM_R3033 })); const a1 = await page.evaluate(() => ({ ...window.__CPM_G3034 })); r.abiti = [a1.dipinte | 0, a1.riprese | 0, a1.kb | 0];/* giacche dipinte, riprese dal magazzino (dall'apertura della pagina), kb */ r.prog = [(g1.link | 0) - (g0.link | 0), (g1.pronti | 0) - (g0.pronti | 0), s((g1.attesa || 0) - (g0.attesa || 0))];/* programmi compilati, trovati pronti, secondi ad aspettarli */
    r.volti = await page.evaluate(() => { const g = window.__CPM_G3035; return g ? JSON.stringify(g) : ''; });
    r.manca = await page.evaluate(() => (window.__R3033.manca ?? '-'));/* corpi in quadro ancora senza la loro testa quando la scena si vede (altezza in pixel) */
    if (PROF) r.prof = riassumi((await cdp.send('Profiler.stop')).profile, 0, w.vis ?? 1e9);
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/${nome}-${fase}.jpg`, type: 'jpeg', quality: 70 }).catch(() => {});
    /* chi gioca guarda la scena: si chiude quando i volti hanno finito di arrivare (al massimo 60 s), non a meta' della loro preparazione */
    if (fase !== 'riapre') { const q0 = Date.now(); await page.evaluate(() => { window.__R3033.ferma = 1; });/* il disegno simulato lascia posto alla preparazione dei volti (un fotogramma su otto): sul banco una testa ci metteva 15-20 s, e la seconda apertura misurava la loro cottura invece del caricamento */ const manca = () => page.evaluate(() => { let n = 0; const s = window.__R3033.sc; if (s) s.traverse(x => { const U = x.userData && (x.userData.testa470 || x.userData.testa467); if (U && !U.pronta) n++; }); return n; }); while (Date.now() - q0 < 60000 && await manca()) await sleep(700); r.restano = await manca(); r.arrivo = Math.round((Date.now() - q0) / 1000); r.stato = await page.evaluate(() => JSON.stringify({ w: window.__CPM_T502, d: window.__CPM_DISCO502S, e: window.__CPM_ERR470, l: window.__CPM_G3015 }).slice(0, 700)); await sleep(3500); }
    if (AUTISTA) { const q0 = Date.now(); while (Date.now() - q0 < 30000 && !(await page.evaluate(() => !!window.__CPM_W3317))) await sleep(300); r.w3317 = await page.evaluate(() => window.__CPM_W3317 || null); }/* [giro 3317] l'autista arriva a scena aperta: si aspetta che sia seduto */
    await page.evaluate(() => window.__chiudi3033()); return r; };
  try { let [page, cdp] = await pagina(); if (FASI.includes('prima') || FASI.includes('seconda')) { out.prima = await misura(page, cdp, 'prima'); await sleep(2500); if (FASI.includes('seconda')) { out.seconda = await misura(page, cdp, 'seconda'); await sleep(2500); } }
    if (DOPO) { const conta = () => page.evaluate(() => Object.values(window.__CPM_R3033.posti).map(c => c.n));
      /* la partita: un disegnatore con le sue richieste (powerPreference), come quello di ThreeMatchView */
      const partita = () => page.evaluate(() => { const g = new THREE.WebGLRenderer({ powerPreference: 'high-performance' }); g.forceContextLoss(); g.dispose(); });
      await partita(); out.tenuti = await conta(); out.dopo = await misura(page, cdp, 'dopo'); await sleep(2500);
      await page.evaluate(() => { const C = Object.values(window.__CPM_R3033.posti)[0]; if (!C) return; const g = C.gl; for (let i = 0; i < 50; i++) { const p = g.createProgram(); for (const [t, x] of [[g.VERTEX_SHADER, `void main(){gl_Position=vec4(${i}.);}`], [g.FRAGMENT_SHADER, 'void main(){}']]) { const h = g.createShader(t); g.shaderSource(h, x); g.compileShader(h); g.attachShader(p, h); } g.linkProgram(p); g.deleteProgram(p); } });
      const pieno = await conta(); await partita(); out.tetto = [pieno[0] | 0, (await conta())[0] | 0];
      await page.evaluate(() => { window.__CPM_RAM3076 = 4; }); await partita(); out.piccolo = await conta(); }
    if (INSIEME) { rete = false; out.coppie = []; for (const n of ['sola', 'insieme', 'insieme', 'sola']) { await page.close(); [page, cdp] = await pagina(); await sleep(1500);
        if (n === 'insieme') await page.evaluate(sv => { const p = JSON.parse(sv).player; p.club = { ...p.club, id: 'z' + Math.random() }; scaldaPersone3013(p, true); }, SAVE);
        const q0 = Date.now(); if (n === 'insieme') while (Date.now() - q0 < 30000 && !await page.evaluate(() => _CODA496.q.length && _CODA496.fette > 1)) await sleep(150);/* si apre a cottura cominciata, non dopo un tempo fisso */
        const m = await misura(page, cdp, 'riapre'); const t = await page.evaluate(() => window.__CPM_G3077); let dopo = null;
        if (n === 'insieme') { const q1 = Date.now(); while (Date.now() - q1 < 45000 && !(dopo = await page.evaluate(() => { return window.__CPM_G3077.riprese > 0 && _CODA496.fette; }))) await sleep(500); }
        out.coppie.push({ n, vis: m.vis, manca: m.manca, messe: t.messe, riprese: await page.evaluate(() => window.__CPM_G3077.riprese) }); } }
    if (FASI.includes('riapre')) { await page.close(); rete = false; [page, cdp] = await pagina('riapre'); out.riapre = await misura(page, cdp, 'riapre'); } } catch (e) { out.errore = String(e.message).slice(0, 200); }
  await ctx.close(); return out; }
const R = [], coda = [...scelte]; const riga = r => r ? `${String(r.vis).padStart(5)} s (corpi ${r.corpi} · fermo ${r.fermo}/${r.fermoMax} · rete ${r.rete} ${r.mb} MB · dopo ${r.buco} · programmi ${r.prog.join('/')} · abiti ${r.abiti.join('/')} · volti mancanti all'apertura ${r.manca})` : '-';
await Promise.all(Array.from({ length: Math.min(PAR, coda.length) }, async () => { while (coda.length) { const r = await prova(coda.shift()); R.push(r); if (PROF) for (const f of FASI) if (r[f] && r[f].prof) console.log('   ' + r.scena + '/' + f + ' ' + r[f].prof.tot + ' ms: ' + r[f].prof.cat); if (process.env.CPM_VOLTI) for (const f of FASI) if (r[f]) console.log('   ' + r.scena + '/' + f + ' ' + r[f].volti + ' restano ' + r[f].restano + ' dopo ' + r[f].arrivo + ' s · ' + r[f].stato);console.log(`${r.scena.padEnd(22)} prima ${riga(r.prima)} | seconda ${riga(r.seconda)} | riapre ${riga(r.riapre)}${r.errore ? ' ERRORE ' + r.errore : ''}${r.errori.length ? ' PAGINA ' + r.errori[0] : ''}`); } }));
if (NOZZE) { let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); }; const RS = process.env.CPM_ROSSO3273 === '1';
  for (const x of R) { if (x.errore || x.errori.length || !x.riapre || !x.home) { ok(false, `${x.scena}: ${x.errore || x.errori[0] || 'non giudicata'}`); continue; }
    const r = x.riapre, h = x.home; console.log(`  ${RS ? 'rosso' : 'verde'}: Home ${h.s} s, preparati ${JSON.stringify(h.g3273)}, scena visibile dopo ${r.vis} s, volti mancanti ${r.manca}`);
    ok(h.carta, 'la Home ha la scelta «Il matrimonio d\'estate» (testimone __CPM_N3273)');
    ok(RS ? h.g3273 == null : Array.isArray(h.g3273) && h.g3273.length >= 4, `volti degli invitati preparati dalla Home: ${h.g3273 ? h.g3273.length : 0}`);
    ok(r.vis != null && String(r.manca) === '0', `la scena si apre con tutti i volti in quadro pronti (mancanti ${r.manca})`); }
  console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : 'VERDE: gli invitati del matrimonio hanno il volto pronto'); process.exitCode = rossi ? 1 : 0;
  /* il braccio rosso vale solo se la scelta c'era e nessuno ha preparato gli invitati: altrimenti non e' giudicato (uscita 2, e l'npm lo boccia) */
  if (RS && (R.length !== 1 || !R[0].home || !R[0].home.carta || R[0].home.g3273 != null || !R[0].riapre || R[0].riapre.vis == null)) { console.log('NON GIUDICATO: il braccio rosso non ha la scena da confrontare'); process.exitCode = 2; } }
if (INSIEME) { let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };
  for (const x of R) { if (x.errore || x.errori.length || !x.coppie) { ok(false, `${x.scena}: ${x.errore || x.errori[0] || 'non giudicata'}`); continue; }
    const med = n => { const v = x.coppie.filter(c => c.n === n).map(c => c.vis); return v.some(z => z == null) ? NaN : (v[0] + v[1]) / 2; }, I = x.coppie.filter(c => c.n === 'insieme'); const a = med('sola'), b = med('insieme');
    ok(b <= a * 1.25 + 0.5, `${x.scena}: visibile dopo ${b.toFixed(1)} s mentre la Home prepara un altro volto, ${a.toFixed(1)} s da sola`);
    ok(I.every(c => c.messe > 0), `${x.scena}: volto della Home messo da parte ${I.map(c => c.messe).join()}`); ok(I.every(c => c.riprese > 0), `${x.scena}: ripreso quando la scena si vede ${I.map(c => c.riprese).join()}`);
    ok(x.coppie.every(c => String(c.manca) === '0'), `${x.scena}: volti della scena mancanti ${x.coppie.map(c => c.manca).join()}`); }
  console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : 'VERDE: la scena non aspetta i volti che la Home prepara per altri'); process.exitCode = rossi ? 1 : 0; }
if (DOPO) { let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };
  for (const x of R) { if (x.errore || x.errori.length) { ok(false, `${x.scena}: ${x.errore || x.errori[0]}`); continue; }
    const [n, p] = x.dopo.prog; ok(p > 0 && p >= 4 * n, `${x.scena} dopo la partita: programmi compilati ${n}, trovati pronti ${p}`);
    ok(x.dopo.vis != null && x.dopo.vis <= x.seconda.vis * 1.6 + 0.4, `${x.scena}: visibile dopo ${x.dopo.vis} s, senza partita in mezzo ${x.seconda.vis} s`);
    ok(x.tenuti.length === 1 && x.tenuti[0] <= 36, `${x.scena}: durante la partita resta un solo contesto, programmi ${x.tenuti.join()}`);
    ok(x.tetto[0] > 36 && x.tetto[1] === 36, `${x.scena}: pieno (${x.tetto[0]}) la partita lo riduce a ${x.tetto[1]}`);
    ok(x.piccolo.length === 0, `${x.scena}: telefono con 4 GB, contesti tenuti ${x.piccolo.length}`); }
  console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : 'VERDE: dopo una partita la scena si apre come prima'); process.exitCode = rossi ? 1 : 0; }
if (AUTISTA) { let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };
  const x = R[0] || {}, w = x.riapre && x.riapre.w3317;
  if (x.errore || !w) { console.log('NON GIUDICATO: ' + (x.errore || "l'autista non si e' seduto entro 30 s")); process.exitCode = 2; }
  else { ok(w.pezzi >= 3, `autista vestito in ${w.pezzi} pezzi`); ok(w.mx <= 400, `il pezzo piu' lungo dura ${w.mx} ms (tetto 400)`); ok(x.riapre.vis != null, `scena visibile dopo ${x.riapre.vis} s`);
    console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : "VERDE: l'autista del pullman arriva senza fermare la scena"); process.exitCode = rossi ? 1 : 0; } }
if (GUARDIA || TUTTE) {
  const conto = () => { const g = () => { const t = performance.now(); let a = 1; for (let i = 0; i < 6e7; i++) a = Math.imul(a ^ i, 2654435761); return [performance.now() - t, a]; }; g(); return Math.min(g()[0], g()[0], g()[0]); };
  const IND = Math.max(1, conto() / IND0); let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };
  console.log(`indice della macchina ${IND.toFixed(2)}${ROSSO ? ' · ROSSO: correzioni spente' : ''}`);
  for (const x of R) { if (x.errore || x.errori.length) { ok(false, `${x.scena}: ${x.errore || x.errori[0]}`); continue; }
    for (const f of FASI) { const l = ((LIM_S[x.scena] || {})[f] || LIM[f]) * IND, v = x[f] && x[f].vis; ok(v != null && v <= l, `${x.scena} ${f}: visibile dopo ${v ?? '—'} s (limite ${l.toFixed(1)})`); }
    if (x.seconda) { const [n, p] = x.seconda.prog; ok(p > 0 && p >= 2 * n, `${x.scena} seconda: programmi compilati ${n}, trovati pronti ${p}`); }
    if (x.riapre && x.prima && x.prima.abiti[0]) ok(x.riapre.abiti[1] > 0 && x.riapre.abiti[0] <= 1, `${x.scena} riapre: abiti ripresi dal disco ${x.riapre.abiti[1]}, ridipinti ${x.riapre.abiti[0]}`); }
  console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : 'VERDE: ogni scena si vede entro il suo limite'); process.exitCode = rossi ? 1 : 0; }
await browser.close(); srv.close(); if (process.env.CPM_OUT) fs.writeFileSync(process.env.CPM_OUT, JSON.stringify(R, null, 1));
