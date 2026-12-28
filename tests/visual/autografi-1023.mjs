#!/usr/bin/env node
/* GUARDIANO del giro 1023 · PO-1212 (Antonio 15/12 22:46: «Gli autografi con i bambini sono terribili, cambia completamente le scene...con
   adulti e tifosi in generale senza mettersi in fila»). Telefono 412x915, corpi accesi, salvataggio Primavera (numero 19). Testimone
   __CPM_AUT883._mis() nel primo tempo (autografi) e in tre campioni della foto ricordo. Giudica:
     S scala   · testa dell'eroe fra 1,55 e 1,98 m; ogni tifoso adulto (testa fra 0,82 e 1,08 di quella dell'eroe); nella foto ogni tifoso
                 alto a schermo fra 0,75 e 1,15 dell'eroe (nessun gigante, nessun bambino);
     P piedi   · eroe e tifosi con la suola entro 0,08 m da terra in ogni campione;
     F capannello · nessuna fila: tifosi su entrambi i lati dell'eroe, tutti entro 2 m da lui, distanza mediana entro 1,4 m, nessuna transenna;
     N vestiti · nessun numero, nessuna divisa (tute), almeno 3 sciarpe e 2 telefoni;
     T quadro  · almeno 7 tifosi su 8 dentro il quadro all'apertura (nel primo secondo di scena) e nella foto. [giro 2671] Dal giro 2445 la camera
                 parte dal capannello intero e si stringe apposta su chi firma: a scena avanzata i tifosi escono dal quadro perche' lo vuole la regia
                 (la taglia di chi firma la giudica autografi-1719).
   Rosso: CPM_ROSSO=1 arma window.__CPM_NO_G1023 (= la scena del giro 991, bambini in fila): deve cadere su S, F e N. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const OUT = process.env.CPM_OUT || 'out/g1023'; fs.mkdirSync(OUT, { recursive: true });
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
const w = { __CPM_GLB: true, __CPM_AUTOGRAFI883: 1, ...(process.env.CPM_ROSSO === '1' ? { __CPM_NO_G1023: true } : {}) };
await page.addInitScript(o => { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w);
  /* i campioni dell'apertura si prendono a ogni fotogramma, sull'orologio della scena: aspettare un tempo fisso misurava la camera gia' stretta */
  /* [giro 3395] sul banco il primo fotogramma misurabile cadeva a 1,1-1,6 s: finche' non ci sono sei campioni l'orologio della scena va a un quarto */
  { const vero = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); let q = 1, base = 0, da = 0; const ora = () => base + (vero() - da) * q, vai = k => { if (k !== q) { base = ora(); da = vero(); q = k; } };
    performance.now = ora; window.requestAnimationFrame = f => raf(() => { vai(window.__CPM_AUT883 && (window.__AP1023 || []).length < 6 ? 0.25 : 1); f(ora()); }); }
  const ap = window.__AP1023 = []; const gira = () => { try { const s = window.__CPM_AUT883; if (s && s.pronta && s.fase === 'fila' && ap.length < 60) { const m = s._mis(); if (m && m.bimbi) ap.push([Math.round(performance.now() - s.t0), m.bimbi.length, m.bimbi.filter(c => c.dentro).length]); } } catch (e) {} requestAnimationFrame(gira); }; requestAnimationFrame(gira); }, { s: save, w });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => window.__CPM_AUT883 && window.__CPM_AUT883.pronta, null, { timeout: 90000 }).catch(() => {});
await sleep(800); await page.screenshot({ path: `${OUT}/fila.jpg`, quality: 85, type: 'jpeg' });
const m1 = await page.evaluate(() => { const s = window.__CPM_AUT883; return s && { fase: s.fase, mis: s._mis && s._mis(), alt: s._alt, maglie: s.maglie, el: Math.round(performance.now() - s.t0) }; });
const AP = await page.evaluate(() => window.__AP1023);
await page.waitForFunction(() => window.__CPM_AUT883 && window.__CPM_AUT883.fase === 'foto', null, { timeout: 30000 }).catch(() => {});
const m2 = [];
for (let k = 0; k < 3; k++) { await sleep(k ? 700 : 900); m2.push(await page.evaluate(() => { const s = window.__CPM_AUT883; return s && s._mis && s._mis(); })); }
await page.screenshot({ path: `${OUT}/foto.jpg`, quality: 85, type: 'jpeg' });
await b.close(); srv.close();
const ROSSO = process.env.CPM_ROSSO === '1', guasti = [], cad = new Set();
const g = (c, t) => { guasti.push(c + ': ' + t); cad.add(c); };
const M1 = m1 && m1.mis, F = m2.filter(x => x && x.fase === 'foto');
if (!M1 || !M1.eroe || M1.bimbi.length !== 8) g('A', 'testimone fila ' + JSON.stringify(m1).slice(0, 200));
if (F.length < 3) g('A', 'foto ricordo: ' + F.length + ' campioni su 3');
const hero = 19;
const apre = (AP || []).filter(a => a[0] <= 1000 && a[1] === 8), apreMax = Math.max(-1, ...apre.map(a => a[2]));
if (!apre.length) g('A', 'apertura non campionata nel primo secondo (' + JSON.stringify((AP || []).slice(0, 3)) + ')'); else if (apreMax < 7) g('T', `apertura: ${apreMax} tifosi nel quadro`);
for (const M of [M1, ...F].filter(Boolean)) {
  if (!M.eroe) continue; const e = M.eroe;
  if (!(e.testa >= 1.55 && e.testa <= 1.98)) g('S', `${M.fase}: testa eroe ${e.testa} m`);
  M.bimbi.forEach((c, i) => { const r = c.testa / e.testa; if (!(r >= 0.82 && r <= 1.08)) g('S', `${M.fase}: tifoso ${i} testa ${c.testa} contro eroe ${e.testa}`);
    if (M.fase === 'foto') { const q = c.schermo / e.schermo; if (!(q >= 0.75 && q <= 1.15)) g('S', `foto: tifoso ${i} alto a schermo ${c.schermo} contro eroe ${e.schermo}`); }
    if (!(Math.abs(c.piedi) <= 0.08)) g('P', `${M.fase}: tifoso ${i} piedi a ${c.piedi} m`); });
  if (!(Math.abs(e.piedi) <= 0.08)) g('P', `${M.fase}: eroe piedi a ${e.piedi} m (sospeso)`);
  const dentro = M.bimbi.filter(c => c.dentro).length; if (M.fase === 'foto' && dentro < 7) g('T', `${M.fase}: ${dentro} tifosi nel quadro`);
  if (M.fila) g('F', `${M.fase}: c'e' la fila con la transenna`);
  const d = M.bimbi.map(c => Math.hypot(c.x - e.x, c.z - e.z)).sort((a, b) => a - b);
  if (!d.length || d[d.length - 1] > 2.0 || d[d.length >> 1] > 1.4) g('F', `${M.fase}: tifosi lontani dall'eroe (distanze ${d.map(v => v.toFixed(1)).join(',')})`);
  if (!(M.bimbi.some(c => c.x < e.x - 0.3) && M.bimbi.some(c => c.x > e.x + 0.3))) g('F', `${M.fase}: tifosi tutti da un lato`);
}
if (M1) { if (M1.maglie.length < 8 || M1.maglie.some(n => n != null)) g('N', 'numeri ' + JSON.stringify(M1.maglie) + ' (servono 8 tifosi senza numero)');
  if (!M1.vestiti || !M1.vestiti.every(v => v && v.tuta)) g('N', 'tifosi senza tuta (divisa o pantaloncini)');
  if (!(M1.sciarpe >= 3)) g('N', 'sciarpe ' + M1.sciarpe); if (!(M1.telefoni >= 2)) g('N', 'telefoni ' + M1.telefoni); }
if (err.length) g('E', 'errori pagina ' + err.join(' | '));
const uniq = [...new Set(guasti)];
console.log(JSON.stringify({ apertura: (AP || []).slice(0, 8), primo: M1 && { eroe: M1.eroe, testa: M1.bimbi.map(c => c.testa), sciarpe: M1.sciarpe, telefoni: M1.telefoni, dentro: M1.bimbi.filter(c => c.dentro).length }, foto: F.map(M => ({ eroe: M.eroe.schermo, schermo: M.bimbi.map(c => c.schermo), dentro: M.bimbi.filter(c => c.dentro).length })) }));
uniq.slice(0, 14).forEach(t => console.log('  ✗ ' + t));
if (ROSSO) { const vede = cad.has('S') && cad.has('N') && cad.has('F');
  console.log(`BRACCIO ROSSO (__CPM_NO_G1023): cadute ${[...cad].join(',') || 'nessuna'} → ${vede ? 'il guardiano VEDE il difetto' : 'il guardiano NON vede il difetto'}`); process.exit(vede ? 0 : 1); }
console.log(`BRACCIO VERDE: ${uniq.length} guasti → ${uniq.length ? 'ROSSO' : 'VERDE'}`); process.exit(uniq.length ? 1 : 0);
