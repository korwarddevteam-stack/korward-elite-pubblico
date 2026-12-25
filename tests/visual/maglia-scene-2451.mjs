#!/usr/bin/env node
/* [giro 2451 · PO-2678 «migliora tutti i dettagli 3D»] GUARDIANO: LA MAGLIA DELLA PARTITA IN OGNI SCENA. Autografi, infermeria, spot e festa sul pullman, montate da sole
   nella pagina del gioco: si leggono dalla scena disegnata i corpi con la divisa del club (userData.kit868) e le loro gambe.
   VERDE: autografi, infermeria e spot, l'eroe col motivo del club (la fascia di questo club di prova) e il suo secondo colore; pullman, almeno 6 corpi, TUTTI col motivo,
   lo sponsor e i calzettoni dipinti. ROSSO (__CPM_NO_G2451): eroe a tinta unita nelle prime tre, nessuna divisa sul pullman.
   «Non giudicato» (scena non montata, corpi non trovati, errori di pagina) = rosso. Uso: node maglia-scene-2451.mjs */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, P = { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 };
const SCENE = { autografi: ['AutografiStage883', { ...P, gradino: 2 }], infermeria: ['InfermeriaStage1018', { ...P, tipo: 'fisio' }], spot: ['ImpegnoStage863', { ...P, tipo: 'spot' }], pullman: ['ParataBus3D', { ...P, euroWin: false }] };
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, g = [];
async function leggi(nome, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2451 = 1; }, rosso);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof kitPatternFor === 'function' && !!document.getElementById('root').children.length, null, { timeout: 90000 });
  const atteso = await p.evaluate(([comp, props]) => { const W = window.__S2451 = {}, O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), d = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && !s.userData.sagome1895) W.s = s; return d(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    window.__L2451 = () => { const out = []; if (W.s) W.s.traverse(o => { const k = o.userData && o.userData.kit868, corpo = o.userData && o.userData.kit868 !== undefined; if (!corpo) return; let gambe = 0, visto = true; for (let q = o; q; q = q.parent) if (!q.visible) visto = false;
      o.traverse(m => { for (const c of m.isMesh && m.material ? [].concat(m.material) : []) if (c && c.userData && c.userData.scarpa1790) gambe++; }); if (visto) out.push({ pat: k.pat, sp: !!k.sp, c: k.shirt, c2: k.c2, gambe }); }); return out; };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); return kitPatternFor(props.club) || 'solid'; }, SCENE[nome]);
  /* si aspetta che la scena abbia i corpi (evento), poi che il numero di divise non cambi piu' per 3 s; sul pullman rosso le divise non arrivano mai: basta la scena disegnata coi corpi */
  let L = [], fermo = 0; const t0 = Date.now(); while (Date.now() - t0 < 70000 && fermo < 4) { await p.waitForTimeout(1000); const r = await p.evaluate(() => { let ossa = 0; if (window.__S2451.s) window.__S2451.s.traverse(o => { if (o.isSkinnedMesh) ossa++; }); return { L: window.__L2451(), ossa }; }); fermo = r.ossa && r.L.length === L.length && (r.L.length || (rosso && nome === 'pullman')) ? fermo + 1 : 0; L = r.L; L.ossa = r.ossa; }
  await ctx.close(); return { L, atteso, err, ossa: L.ossa };
}
const giri = Object.keys(SCENE).flatMap(n => [[n, false], [n, true]]), ris = {}; await Promise.all([0, 1, 2].map(async () => { for (let x; (x = giri.shift());) ris[x[0] + x[1]] = await leggi(...x); }));
for (const n of Object.keys(SCENE)) for (const rosso of [false, true]) { const { L, atteso, err, ossa } = ris[n + rosso], w = `${rosso ? 'rosso' : 'verde'} ${n}`;
  if (err.length || !ossa || atteso === 'solid') { g.push(`${w}: NON GIUDICATO ${err[0] || 'corpi ' + ossa}`); continue; }
  const eroe = L.filter(k => k.c === CLUB.c && k.gambe), ok = n === 'pullman' ? L.filter(k => k.pat === atteso && k.sp && k.gambe) : eroe.filter(k => k.pat === atteso && k.c2 === CLUB.c2);
  console.log(`[maglia-scene-2451] ${w}: corpi in divisa ${n === 'pullman' ? L.length : eroe.length}, col motivo «${atteso}» ${ok.length}`);
  if (n !== 'pullman' && !eroe.length) g.push(`${w}: NON GIUDICATO, eroe non trovato`); else if (!rosso && !(n === 'pullman' ? ok.length >= 6 && L.filter(k => k.pat).every(k => k.pat === atteso || !k.gambe) : ok.length === eroe.length)) g.push(`${w}: motivo ${ok.length} su ${L.length}`); else if (rosso && ok.length) g.push(`${w}: il difetto non si vede`); }
await b.close(); srv.close(); if (g.length) { console.log('ROSSO maglia-scene-2451'); g.forEach(x => console.log('  · ' + x)); process.exit(1); } console.log('VERDE · rosso come atteso'); process.exit(0);
