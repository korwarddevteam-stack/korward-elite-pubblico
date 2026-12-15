#!/usr/bin/env node
/* GUARDIANO del giro 991 · PO-1191 («Ma che cos'è sto schifo??», Antonio 15/12: la fila degli autografi sembrava una squadra in posa con un eroe
   gigante sospeso). Telefono 412x915, corpi accesi, salvataggio Primavera (numero 19). Testimone __CPM_AUT883._mis() nei due tempi
   (fila, e tre campioni nella foto ricordo). Giudica:
     S scala  · testa dell'eroe fra 1,55 e 1,98 m; ogni bambino con la testa sotto 0,68 di quella dell'eroe; nella foto ogni bambino
                alto a schermo al massimo 0,75 dell'eroe (prima stavano davanti alla camera e sembravano alti quanto lui);
     P piedi  · eroe e bambini con la suola entro 0,08 m da terra in ogni campione (l'eroe restava sospeso sopra l'ombra);
     N numeri · nessun bambino col numero dell'eroe e vestiti diversi dalla divisa (sei 19 = una squadra, non dei tifosi);
     T tifosi · almeno 5 bambini dentro il quadro in entrambi i tempi.
   Rosso: CPM_ROSSO=1 arma window.__CPM_NO_G991 (= com'era): deve cadere su S, N e P o T. CPM_OUT=dir per le foto. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const OUT = process.env.CPM_OUT || 'out/g991'; fs.mkdirSync(OUT, { recursive: true });
const save = { phase: 'career', player: { name: 'Luca Moretti', nation: 'Italia', avatarId: 3, proStatus: 'u18', season: 1, week: 14, weekLived: false, age: 17, ovr: 62, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 1, presidentModalSeason: 1, jerseyNumSeason: 1, presentSeason: 1, drawSeen: 1, jerseyNum: 19,
  squadRole: 'titolare', coachTrust: 60, value: 3, popularity: 45, autografi883: 2, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 20000,
  seasonObjectives: [], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'laguna_u18', n: 'FC Laguna Primavera', a: 'LAG', p: 60, c: '#111111', c2: '#f28c28', nat: '🇮🇹', lg: 'Lega A', isU18: true },
  stats: { 'velocità': 62, tecnica: 62, fisico: 60, 'mentalità': 62, tiro: 63, passaggio: 61, dribbling: 62, posizionamento: 62 },
  form: 70, morale: 60, fatigue: 10, contract: { duration: 3, wage: 1000, expiresAtSeason: 4 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
const w = { __CPM_GLB: true, __CPM_AUTOGRAFI883: 1, ...(process.env.CPM_ROSSO === '1' ? { __CPM_NO_G991: true } : {}) };
await page.addInitScript(o => { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => window.__CPM_AUT883 && window.__CPM_AUT883.pronta, null, { timeout: 90000 }).catch(() => {});
await sleep(800); await page.screenshot({ path: `${OUT}/fila.jpg`, quality: 85, type: 'jpeg' });
const m1 = await page.evaluate(() => { const s = window.__CPM_AUT883; return s && { fase: s.fase, mis: s._mis && s._mis(), alt: s._alt, maglie: s.maglie, el: Math.round(performance.now() - s.t0) }; });
await page.waitForFunction(() => window.__CPM_AUT883 && window.__CPM_AUT883.fase === 'foto', null, { timeout: 30000 }).catch(() => {});
const m2 = [];
for (let k = 0; k < 3; k++) { await sleep(k ? 700 : 900); m2.push(await page.evaluate(() => { const s = window.__CPM_AUT883; return s && s._mis && s._mis(); })); }
await page.screenshot({ path: `${OUT}/foto.jpg`, quality: 85, type: 'jpeg' });
await b.close(); srv.close();
const ROSSO = process.env.CPM_ROSSO === '1', guasti = [], cad = new Set();
const g = (c, t) => { guasti.push(c + ': ' + t); cad.add(c); };
const M1 = m1 && m1.mis, F = m2.filter(x => x && x.fase === 'foto');
if (!M1 || !M1.eroe || M1.bimbi.length !== 6) g('A', 'testimone fila ' + JSON.stringify(m1).slice(0, 200));
if (F.length < 3) g('A', 'foto ricordo: ' + F.length + ' campioni su 3');
const hero = 19;
for (const M of [M1, ...F].filter(Boolean)) {
  if (!M.eroe) continue; const e = M.eroe;
  if (!(e.testa >= 1.55 && e.testa <= 1.98)) g('S', `${M.fase}: testa eroe ${e.testa} m`);
  M.bimbi.forEach((c, i) => { if (!(c.testa <= 0.68 * e.testa)) g('S', `${M.fase}: bambino ${i} testa ${c.testa} contro eroe ${e.testa}`);
    if (M.fase === 'foto' && !(c.schermo <= 0.75 * e.schermo)) g('S', `foto: bambino ${i} alto a schermo ${c.schermo} contro eroe ${e.schermo}`);
    if (!(Math.abs(c.piedi) <= 0.08)) g('P', `${M.fase}: bambino ${i} piedi a ${c.piedi} m`); });
  if (!(Math.abs(e.piedi) <= 0.08)) g('P', `${M.fase}: eroe piedi a ${e.piedi} m (sospeso)`);
  const dentro = M.bimbi.filter(c => c.dentro).length; if (dentro < 5) g('T', `${M.fase}: ${dentro} bambini nel quadro`);
}
if (M1) { if (M1.maglie.length !== 6 || M1.maglie.some(n => n === hero)) g('N', 'numeri dei bambini ' + JSON.stringify(M1.maglie));
  if (!M1.vestiti || M1.vestiti.length !== 6) g('N', 'bambini con la divisa della squadra, non vestiti da tifosi'); }
if (err.length) g('E', 'errori pagina ' + err.join(' | '));
const uniq = [...new Set(guasti)];
console.log(JSON.stringify({ fila: M1 && { eroe: M1.eroe, bimbi: M1.bimbi.map(c => c.testa) }, foto: F.map(M => ({ eroe: M.eroe, schermo: M.bimbi.map(c => c.schermo), piedi: M.bimbi.map(c => c.piedi) })) }));
uniq.slice(0, 14).forEach(t => console.log('  ✗ ' + t));
if (ROSSO) { const vede = cad.has('S') && cad.has('N') && (cad.has('P') || cad.has('T'));
  console.log(`BRACCIO ROSSO (__CPM_NO_G991): cadute ${[...cad].join(',') || 'nessuna'} → ${vede ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(vede ? 0 : 1); }
console.log(`BRACCIO VERDE: ${uniq.length} guasti → ${uniq.length ? 'ROSSO' : 'VERDE'}`); process.exit(uniq.length ? 1 : 0);
