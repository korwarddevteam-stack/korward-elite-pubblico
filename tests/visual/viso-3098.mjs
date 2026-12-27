#!/usr/bin/env node
/* [giri 3098-3103 · PO-3325-3330] SCENE FUORI DAL CAMPO: POCO VISO DELL'EROE, TANTO LUOGO (Antonio 27/12 «non far vedere spesso il viso
   dell'eroe, cura le scene 3d»). Telefono 384x758, corpi accesi. Ogni 200 ms si misura sulle ossa quanto e' alta la testa dell'eroe nel quadro:
     A  conferenza stampa, zona mista, firma: testa sopra il 15% del quadro al massimo nel 5% del tempo (prima 66, 72 e 38%);
     B  brindisi del club, quando tocca a te scegliere: testa sotto il 10% (prima 12,5%, ferma finche' non sceglievi);
     C  serata dei premi: nel primo istante in cui si vedono, i due presentatori sono gia' vestiti e pettinati;
     D  sorteggio: «dell'Atletico», non «del Atletico»; contestazione: la scritta della facciata non spunta dietro lo striscione.
   npm run viso-3098 (verde e rosso, ~4 min) · CPM_SOLO=sala,firma · CPM_BRACCIO=verde|rosso. Rosso: window.__CPM_NO_G3098 … __CPM_NO_G3103. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, E = { avatarId: 3, heroNum: 9 };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const COMP = ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map((n, i) => ({ name: 'A. ' + n, num: i + 2 }));
const DISC = { tipo: 'natale', testata: 'Sala del club', chi: 'Presidente', frase1: 'Quinti alla sosta.', frase2: 'Godetevi le feste.', brindisi: 'Alla squadra!', domanda: 'Tocca a te dire due parole.', scelte: [{ k: 'compagni', t: 'Brinda ai compagni', dici: 'Ai compagni!', eff: '' }, { k: 'presidente', t: 'Ringrazia il presidente', dici: 'Grazie.', eff: '' }] };
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')).player;
const V = {/* nome: [componente, dati, secondi, da che secondo, soglia della testa, quota massima verde %, quota minima rosso %] */
  sala: ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', eroe: 'Marco Ferrante' }, 22, 0, 0.15, 5, 40],
  zonamista: ['ZonaMista2048', { avatarId: 3, club: CLUB, jName: 'Laura Benni', eroe: 'Marco Ferrante' }, 22, 0, 0.15, 5, 20],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', ...E }, 13, 0, 0.15, 5, 15],
  brindisi: ['DiscorsoStage2588', { club: CLUB, dati: DISC, ...E, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: COMP, trofei: [] }, 21, 10.5, 0.10, 0, 90],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }, 12],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD' }], comp: 'UCL', turno: 'Fase a gironi' }, 1],
  contesta: ['tensione.contesta', null, 1] };
const NOMI = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : Object.keys(V), BRACCI = process.env.CPM_BRACCIO ? [process.env.CPM_BRACCIO] : ['verde', 'rosso'];
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let male = 0;
const dillo = (ok, t) => { console.log((ok ? '✅ ' : '❌ ') + t); if (!ok) male++; };
/* nella pagina: il disegnatore dice scena e camera; il velo alzato fa partire l'orologio */
const DENTRO = () => { const T = CanvasRenderingContext2D.prototype.fillText; window.__TX = []; CanvasRenderingContext2D.prototype.fillText = function (s) { if (s === 'CENTRO TECNICO') window.__TX.push(s); return T.apply(this, arguments); };
  window.__apri3098 = (comp, props) => { const W = window.__W3098 = { c: [], t0: null }, O = THREE.WebGLRenderer; const F = function (o) { const r = new O(o), R = r.render; r.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera) { W.s = s; W.k = c; W.cv = r.domElement; } return R.apply(this, arguments); }; return r; }; F.prototype = O.prototype; F.__v1029 = O.__v1029; THREE.WebGLRenderer = F;
    const ro = document.getElementById('root'); ro.style.display = 'none'; const el = document.createElement('div'); el.id = 'b3098'; el.style.cssText = 'position:fixed;inset:0;overflow:hidden'; document.body.appendChild(el); const h = React.createElement, D = ReactDOM.createRoot(el);
    if (comp.includes('.')) { const [fam, k] = comp.split('.'); window.__CPM_TIENI1095 = 1; D.render(h(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k, liv: 2 }, player: props, onFine: () => {} })); } else { if (typeof window[comp] !== 'function') return 'manca ' + comp; D.render(h(window[comp], props)); }
    const vis = e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; }, v = new THREE.Vector3(), u = new THREE.Vector3();
    setInterval(() => { if (!W.s) return; if (W.t0 == null) { if (/brightness\(0\)/.test(W.cv.style.filter || '') || [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].some(vis)) return; W.t0 = performance.now(); }
      if (!W.fig && window.__CPM_FIG948) { let n = 0; W.s.traverse(o => { if (!o.isSkinnedMesh || ![].concat(o.material).some(m => /_body/.test(m && m.name || ''))) return; /* [giro 3226] solo i presentatori: l'eroe premiato puo' essere gia' sul palco */ for (let a = o; a; a = a.parent) if (!a.visible) return; n++; }); if (n) { const g = window.__CPM_FIG948(); W.fig = [g.presentatore, g.presentatrice].map(x => !!(x && x.esito)); } }
      let ero = 0; W.s.traverse(o => { if (!o.isBone || o.name !== 'head') return; let ch = null; for (let a = o; a; a = a.parent) { if (!a.visible) return; if (a.userData && a.userData.chi240) ch = a.userData.chi240; } if (!ch || !/eroe/i.test(ch.ruolo || '')) return; W.eroe = 1; o.getWorldPosition(v); u.copy(v); v.y += .14; u.y -= .10; v.project(W.k); u.project(W.k); if (Math.abs(v.x) < 1 && v.y < 1.05 && u.y > -1 && v.z < 1) ero = Math.max(ero, Math.abs(v.y - u.y) / 2); });
      W.c.push([(performance.now() - W.t0) / 1000, ero]); }, 200); return true; }; };
async function prova(nome, rosso) { const [comp, props, dur, da, soglia, max, min] = V[nome], ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  try { await installCdnRoutes(page); await page.addInitScript(r => { Object.assign(window, { __CPM_PRESENT: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_T196ON: 1, __CPM_SCENE2569: 1 }); if (r) for (let i = 3098; i < 3104; i++) window['__CPM_NO_G' + i] = 1; }, rosso); await page.addInitScript(DENTRO);
    await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
    const m = await page.evaluate(([c, p]) => window.__apri3098(c, p), [comp, props || SAVE]); if (m !== true) throw new Error(m); let testo = '';
    if (nome === 'sorteggio') testo = await (await page.waitForFunction(() => (document.getElementById('b3098').textContent.match(/Comincia il sorteggio.{6,14}/) || [''])[0], null, { timeout: 40000 })).jsonValue(); /* letta nello stesso istante in cui compare */
    await page.waitForFunction(() => window.__W3098.t0 != null, null, { timeout: 60000 }); await page.waitForFunction(d => (performance.now() - window.__W3098.t0) / 1000 > d, dur, { timeout: 60000 });
    const w = await page.evaluate(() => ({ c: window.__W3098.c, fig: window.__W3098.fig, eroe: window.__W3098.eroe, tx: window.__TX.length })), B = rosso ? 'rosso' : 'verde'; let ok, t;
    if (nome === 'gala') { const n = Array.isArray(w.fig) ? w.fig.filter(Boolean).length : -1; ok = rosso ? n >= 0 && n < 2 : n === 2; t = `presentatori gia' vestiti quando compaiono ${Math.max(0, n)} su 2`; }
    else if (nome === 'sorteggio') { ok = rosso ? /del Atl/.test(testo) : /dell'Atl/.test(testo); t = '«' + testo + '»'; }
    else if (nome === 'contesta') { ok = rosso ? w.tx > 0 : w.tx === 0; t = `scritta della facciata disegnata ${w.tx} volte`; }
    else { const c = w.c.filter(x => x[0] >= da && x[0] <= dur), q = Math.round(100 * c.filter(x => x[1] >= soglia).length / Math.max(1, c.length)); ok = c.length >= 8 && w.eroe && (rosso ? q >= min : q <= max); t = `testa dell'eroe sopra il ${soglia * 100}% del quadro nel ${q}% del tempo (${c.length} misure, massima ${(100 * Math.max(0, ...c.map(x => x[1]))).toFixed(1)}%)`; }
    dillo(ok && !err.length, `[${B}] ${nome}: ${t}${err.length ? ' · errori: ' + err[0] : ''}`);
  } catch (e) { dillo(false, `[${rosso ? 'rosso' : 'verde'}] ${nome}: non giudicata, ${String(e.message).slice(0, 160)}`); } await ctx.close(); }
const coda = BRACCI.flatMap(a => NOMI.map(n => [n, a === 'rosso'])); await Promise.all([0, 1, 2].map(async () => { while (coda.length) await prova(...coda.shift()); }));
await b.close(); srv.close(); console.log(male ? `❌ viso-3098: ${male} prove rosse` : '✅ viso-3098: scene larghe sul luogo, presentatori pronti, testi a posto'); process.exit(male ? 1 : 0);
