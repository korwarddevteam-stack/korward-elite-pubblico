#!/usr/bin/env node
/* GUARDIANO del giro 1049 (PO-1251, Antonio 17/12 «L'infermiera migliorarla. Luccica in alcuni punti»). Corpi accesi, telefono 390x844 a densita' 3.
   Cause misurate (sonda misura-1049.mjs: corpi a colori pieni, trame marcate, coordinate di trama a schermo), tutte nel vestito in tuta
   (_vesti573 / _trama573 / _pantaloni581, src/12), quindi anche mister, vice e chi altro va in tuta:
     1 · allargando la gamba a pantalone dritto i triangoli dell'incavo del ginocchio si ribaltano e, col materiale a due facce, si vedevano
         dal rovescio: chiazze scure «a lettere» dietro il ginocchio → materiale delle gambe solo dal dritto, normali piegate col vertice;
     2 · la scarpa era «le ultime righe della trama», dove stanno anche pezzi del ginocchio → scarpa = triangoli delle ossa del piede;
     3 · le zone fisse della mano (riquadro e striscia in fondo alla trama) lasciavano pelle su un pezzetto del braccio sotto la manica
         → con le mani prese dalle ossa le zone fisse non si usano;
     4 · la fascia dei calzoncini (giu' fino a 0,78) si dava il cambio coi pantaloni sulla coscia → disegnata un poco dietro.
   Giudica sulla visita medica vera (trasferimento): una foto con le luci della scena e una a tinte piene (calzoncini ROSSI, gambe BLU,
   braccia VERDI, resto grigio) per sapere di chi e' ogni pixel. Poi:
     A · medico in tuta col segno dei rimedi (fronte1049, dietro1049, normali1049);
     B · gambe viste dal rovescio (nella foto a tinte il rovescio dei triangoli delle gambe e' giallo) <= 0,2% dei pixel delle gambe;
     C · pelle sul braccio: pixel arancio del braccio nella parte alta (sopra il 65% del braccio, la mano e' sotto) <= 3;
     D · (detto, non giudicato) quota dei calzoncini sotto le gambe.
   Gambe misurate almeno 3000 px e braccio almeno 800, se no «non giudicato» = rosso.
   CPM_ROSSO=1 arma __CPM_NO_G1049 (rimedi spenti): B o C deve cadere. CPM_FOTO=1 scrive out/g1049/guardiano-<braccio>-{luce,tinte}.png. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
import { PNG } from 'pngjs';
const ROSSO = process.env.CPM_ROSSO === '1', W = ROSSO ? { __CPM_NO_G1049: true, __CPM_NO_G2183: true /* dal giro 2183 la vita non sta piu' sulla coscia: senza spegnerlo il difetto D non torna */ } : {}, SCURO = 0.002, ARANCIO = 3, MINB = 3000, MINA = 800, CLIP = { x: 200, y: 120, width: 140, height: 340 };
if (process.env.CPM_W) Object.assign(W, JSON.parse(process.env.CPM_W));/* solo sonda: interruttori in piu' */
const base = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } };
fs.mkdirSync('out/g1049', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: o.p })); localStorage.setItem('cpm-intro-seen', '1');
  Object.assign(window, { __CPM_GLB: true, __CPM_INFERMERIA1018: 1 }, o.w); }, { p: base, w: W });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
await page.evaluate(() => { const O = THREE.WebGLRenderer; const N = function (a) { const r = new O(a); const f = r.render; r.render = function (s, c) { window.__S1049 = s; window.__C1049 = c; window.__R1049 = r; return f.call(r, s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; });
await page.evaluate(() => { const C = window.__CPM_CAREER; const k = CLUBS.find(x => x.id !== C.snapshot().club.id && (x.lg || '') !== 'Lega A' && x.p >= 80) || CLUBS[5];
  const o = generateTransferOffer(C.snapshot()) || { wage: 30000, duration: 3 }; o.club = { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }; o.type = 'Trasferimento'; o.isRenewal = false; window.__o = o; });
for (let t = 0; t < 4; t++) { await page.evaluate(() => window.__CPM_CAREER.setOffer(window.__o)); await sleep(700); await page.evaluate(() => window.__CPM_CAREER.acceptOffer()); await sleep(900);
  if (await page.evaluate(() => !!document.querySelector('[data-cpm=infermeria1018]'))) break; }
await page.waitForFunction(() => window.__CPM_INF1018 && window.__CPM_INF1018.pronta, null, { timeout: 60000 });
await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
await sleep(2200);
const info = await page.evaluate(() => { const S = window.__S1049; let med = null; S.traverse(o => { if (o.userData && o.userData.abito573 && !med) { const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x > 0.3) med = o; } });
  if (!med) return { med: false }; const a = med.userData.abito573; let normali = 0;
  med.traverse(o => { if (o.isMesh && o.geometry && o.geometry.userData && o.geometry.userData.normali1049) normali += o.geometry.userData.normali1049; });
  window.__MED1049 = med; return { med: true, abito: a.abito, fronte: a.fronte1049 || 0, dietro: !!(a.dietro1049 || a.fuori2183/* [giro 2183] la vita non sta piu' sulla coscia: fuori sopra, dentro i pantaloni sotto */), normali }; });
/* [giro 2183] le due foto erano a 1,5 s l'una dall'altra e il medico respira: fra 0 e 14 px di mano finivano sul braccio, a caso, in tutti e due i bracci. Ora la scena si ferma: stesso fotogramma, due disegni. */
await page.evaluate(() => { window.requestAnimationFrame = () => 0; }); await sleep(300); await page.evaluate(() => window.__R1049.render(window.__S1049, window.__C1049));
const luce = await page.screenshot({ clip: CLIP });
await page.evaluate(() => { window.__MED1049.traverse(o => { if (!o.isMesh) return; const m0 = Array.isArray(o.material) ? o.material[0] : o.material; const n = (m0 && m0.name) || '';
    const col = n === 'HyperShorts' ? '#ff0000' : n === 'HyperLegLeft' ? '#0000ff' : n === 'HyperLegRight' ? '#ff00ff' : n === 'Material.001' ? '#00ff00' : '#808080';
    const m = new THREE.MeshBasicMaterial({ color: col, skinning: !!o.isSkinnedMesh, side: m0 ? m0.side : THREE.FrontSide });
    if (m0) { m.polygonOffset = m0.polygonOffset; m.polygonOffsetFactor = m0.polygonOffsetFactor; m.polygonOffsetUnits = m0.polygonOffsetUnits;
      if (m0.onBeforeCompile && n === 'HyperShorts') { m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; } if (/^HyperLeg/.test(n)) { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif(!gl_FrontFacing)gl_FragColor=vec4(1.0,1.0,0.0,1.0);'); }; m.customProgramCacheKey = () => 'rovescio1049'; } }
    /* giro 2014: la manica lunga e' un pezzo della maglia (vertici da `da` in poi), non piu' la pelle del braccio tinta: si dipinge verde come il braccio */
    const mm = o.geometry && o.geometry.userData && o.geometry.userData.maniche2014; if (mm) { const g = o.geometry.clone(), c = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < c.length; i++) c[i] = i < mm.da * 3 ? 0.5 : (i % 3 === 1 ? 1 : 0); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); o.geometry = g; m.color.set('#ffffff'); m.vertexColors = true; }
    /* [giro 3071] coi corpi di oggi l'incavo del ginocchio non si ribalta piu' da solo e il rosso non cadeva: lo si provoca, uguale nei due bracci (un triangolo della gamba su 40 girato). Col rimedio non si vede, senza si'. */
    if (/^HyperLeg/.test(n) && o.geometry.index) { const g = o.geometry.clone(), I = g.index; for (let t = 0; t + 2 < I.count; t += 120) { const q = I.getX(t + 1); I.setX(t + 1, I.getX(t + 2)); I.setX(t + 2, q); } o.geometry = g; }
    o.material = m; }); window.__R1049.render(window.__S1049, window.__C1049); });
await sleep(200);
const tinte = await page.screenshot({ clip: CLIP });
const braccio = ROSSO ? 'rosso' : 'verde';
if (process.env.CPM_FOTO) { fs.writeFileSync(`out/g1049/guardiano-${braccio}-luce.png`, luce); fs.writeFileSync(`out/g1049/guardiano-${braccio}-tinte.png`, tinte); }
const L = PNG.sync.read(luce), T = PNG.sync.read(tinte), Wd = T.width, Hd = T.height;
const chi = i => { const r = T.data[i], g = T.data[i + 1], b2 = T.data[i + 2]; if (r > 150 && b2 > 150 && g < 0.4 * Math.min(r, b2)) return 'g2'; if (r > 150 && r > 2.5 * g && r > 2.5 * b2) return 'c'; if (b2 > 150 && b2 > 2.5 * r && b2 > 2.5 * g) return 'g'; if (g > 150 && g > 2.5 * r && g > 2.5 * b2) return 'b'; return ''; };
/* D: calzoncini sotto le gambe (colonna per colonna) */
let Rs = 0, Bs = 0; for (let x = 0; x < Wd; x++) { let sopra = false; for (let y = 0; y < Hd; y++) { const k = chi(4 * (y * Wd + x)); if (k === 'c' && sopra) Rs++; else if (k === 'g' || k === 'g2') { Bs++; sopra = true; } } }
/* righe occupate da gambe e braccio */
let gy0 = 1e9, gy1 = -1, by0 = 1e9, by1 = -1; for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const k = chi(4 * (y * Wd + x)); if (k === 'g' || k === 'g2') { gy0 = Math.min(gy0, y); gy1 = Math.max(gy1, y); } else if (k === 'b') { by0 = Math.min(by0, y); by1 = Math.max(by1, y); } }
/* B: triangoli delle gambe visti dal ROVESCIO (giallo pieno nella foto a tinte): sono le chiazze scure dietro il ginocchio */
let nG = 0, scuri = 0; for (let q = 0; q < Wd * Hd; q++) { const i = 4 * q, r = T.data[i], g = T.data[i + 1], b2 = T.data[i + 2], k = chi(i); if (k === 'g' || k === 'g2') nG++; else if (r > 200 && g > 200 && b2 < 60) { nG++; scuri++; } }
const G = { length: nG }, qScuri = scuri / Math.max(1, nG);
/* C: pelle sul braccio sopra la mano */
let A = 0, aran = 0; const yMano = by0 + 0.65 * (by1 - by0);
/* [treno grande 51155370941, rosso infermiera-1049 C] dal pezzo SF4 (f9230466, braccia_SF3 anche sul medico: braccio che pende a 12 gradi)
   la mano sta piu' in alto nel riquadro del braccio e il taglio fisso al 65% prendeva il dorso della mano accanto al polsino (163-166 px:
   con __CPM_NO_GSF3 0). La pelle «sul braccio» e' quella che ha MANICA SOTTO nella stessa colonna: un'isola di pelle sopra la fine della
   manica, il difetto del giro 1049 (zone della mano sotto la manica); la mano sta sotto la manica e non conta. Il taglio al 65% resta. */
const isAr = i => { const r = L.data[i], g = L.data[i + 1], b2 = L.data[i + 2]; return r > b2 + 20 && r > g + 8; };
const isGr = i => { const r = L.data[i], g = L.data[i + 1], b2 = L.data[i + 2]; return Math.abs(r - b2) < 16 && Math.abs(r - g) < 16 && r < 180; };/* manica grigia scura (86-110): senza tinta e piu' scura del muro (220), che le due foto non allineate al pixel mettono sotto la mano */
const manicaSotto = new Int32Array(Wd).fill(-1); { let bx0 = 1e9, bx1 = -1; for (let q = 0; q < Wd * Hd; q++) if (chi(4 * q) === 'b') { const x = q % Wd; bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); }
  /* la manica si cerca nella SOLA foto con le luci (le due foto non sono lo stesso fotogramma: il medico respira), dentro il riquadro del braccio e sopra il taglio della mano (sotto ci sono i pantaloni scuri) */
  for (let x = Math.max(0, bx0 - 4); x <= Math.min(Wd - 1, bx1 + 4); x++) for (let y = Math.min(Hd - 1, Math.floor(yMano)); y >= by0; y--) { const i = 4 * (y * Wd + x); if (isGr(i) && L.data[i] < 140) { manicaSotto[x] = y; break; } } }
let aran65 = 0;
for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const i = 4 * (y * Wd + x); if (chi(i) !== 'b') continue; A++; if (y > yMano) continue; if (isAr(i)) { aran65++; if (process.env.CPM_TAGLIO65 || y < manicaSotto[x]) { aran++; if (process.env.CPM_MASK) { L.data[i] = 255; L.data[i + 1] = 0; L.data[i + 2] = 255; } } } }
if (process.env.CPM_MASK) fs.writeFileSync(process.env.CPM_MASK, PNG.sync.write(L));
const guasti = [];
if (!info.med || info.abito !== 'tuta') guasti.push('A: medico in tuta non trovato ' + JSON.stringify(info));
else if (!ROSSO && !(info.fronte >= 2 && info.dietro && info.normali > 0)) guasti.push('A: rimedi 1049 assenti ' + JSON.stringify(info));
if (G.length < MINB) guasti.push('B: non giudicato (gambe ' + G.length + ' px)'); else if (qScuri > SCURO) guasti.push(`B: gambe viste dal rovescio ${(qScuri * 100).toFixed(2)}% > ${SCURO * 100}%`);
if (A < MINA) guasti.push('C: non giudicato (braccio ' + A + ' px)'); else if (aran > ARANCIO) guasti.push(`C: pelle sul braccio ${aran} px > ${ARANCIO}`);
if (Rs > 30) guasti.push(`D: vita e gambe che si danno il cambio, ${Rs} px > 30`);/* [giro 2183] misurati 0-3 col rimedio e 140-171 senza */
if (err.length) guasti.push('errori pagina: ' + err.join(' | '));
await b.close(); srv.close();
const ok = guasti.length === 0;
console.log(`gambe ${G.length} px · dal rovescio ${scuri} (${(qScuri * 100).toFixed(2)}%) · braccio ${A} px · arancio in alto ${aran} (sopra la fine della manica; al 65% ${aran65}) · calzoncini sotto le gambe ${Rs} px (${(Rs / Math.max(1, Rs + Bs) * 100).toFixed(2)}%, detto) · ${JSON.stringify(info)}`);
if (ROSSO) { console.log(`BRACCIO ROSSO (__CPM_NO_G1049): ${ok ? 'NON cade → il guardiano e\' cieco' : 'cade come deve (' + guasti.join('; ') + ')'} → ${ok ? 'ROSSO' : 'VERDE'}`); process.exit(ok ? 1 : 0); }
console.log(`BRACCIO VERDE: ${guasti.length ? guasti.join('; ') : 'nessun guasto'} → ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
