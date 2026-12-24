#!/usr/bin/env node
/* [giro 2039 · PO-2266] SONDA: LE GRAFICHE TV DELLA PARTITA SU SCHERMI ESTREMI. Modo CPM_MODO=rigori (finale di coppa ai rigori, corpi accesi):
   a lotteria aperta gira lo schermo fra le misure e per ognuna confronta il rettangolo del tabellone dei rigori con pallone, pali e testa del
   rigorista proiettati. Modo CPM_MODO=recupero (partita vera fino al 90'): col cartello del recupero aperto gira le misure e misura quanta
   parte del campo copre e se tocca la barra o esce dallo schermo. Foto out/tv-2039-<modo>-<misura>.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const MODO = process.env.CPM_MODO || 'rigori';
const VPS = (process.env.CPM_VPS || '384x758,360x640,412x960,915x412,740x360,1180x820,820x1180,884x1104').split(',').map(s => s.split('x').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: VPS[0][0], height: VPS[0][1] }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
let SAVE;
if (MODO === 'rigori') SAVE = { phase: 'career', player: { name: 'Lotteria Probe', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, weekLived: true, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNumSeason: 4, presidentModalSeason: 4, seasonPledge: { season: 4, tone: 'equilibrato' },
  cup: { active: true, round: 4, eliminated: false, champion: false, results: [{ round: 1, name: 'Sedicesimi', opponent: 'FC Rovigo', homeScore: 2, awayScore: 0, won: true }] },
  calendar: [{ matchday: 992, week: 12, opponentId: 'inter', opponentName: 'FC Internazionale', isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 4, cupRoundName: 'Finale' }],
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega B' },
  stats: { 'velocità': 80, tecnica: 79, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 81, posizionamento: 80 }, form: 70, fatigue: 10, morale: 68, contract: { duration: 3, wage: 12000, expiresAtSeason: 7 } } };
else SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
await pg.addInitScript(([sv, glb]) => { window.__CPM_GLB = glb; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(sv));
  const W = window.__R2039 = { sc: null, cam: null, rr: null }; const tenta = () => { if (typeof THREE === 'undefined' || !THREE.WebGLRenderer || THREE.WebGLRenderer.__w2039) return false;
    const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera) { W.sc = s; W.cam = c; W.rr = rr; } return Or(s, c); }; return rr; };
    N.prototype = Orig.prototype; N.__w2039 = true; THREE.WebGLRenderer = N; return true; };
  const iv = setInterval(() => { if (tenta()) clearInterval(iv); }, 5); }, [SAVE, MODO === 'rigori']);
await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1500);
try { await pg.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let a = 0; a < 16; a++) { if (await pg.evaluate(() => typeof window.__CPM_PHASE === 'function')) break; await pg.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); if (C.playMatch() === true) return; C.step(); }); await sleep(1500); }
await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
const misura = (sel) => pg.evaluate((sel) => { const out = { vw: innerWidth, vh: innerHeight, fase: window.__CPM_PHASE && window.__CPM_PHASE() };
  const rs = [...document.querySelectorAll(sel)].filter(e => !e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }).filter(r => r[2] - r[0] > 2 && r[3] - r[1] > 2);
  out.g = rs.map(r => r.map(Math.round)); const bar = document.querySelector('[data-cpm="barra"]'); out.barra = bar ? Math.round(bar.getBoundingClientRect().bottom) : null;
  out.fuori = rs.some(r => r[0] < -0.5 || r[2] > innerWidth + 0.5 || r[1] < -0.5 || r[3] > innerHeight + 0.5);
  const cvs = [...document.querySelectorAll('canvas')].map(c => c.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height); const C = cvs[0];
  if (C) { out.campo = [C.left, C.top, C.width, C.height].map(Math.round); let a = 0; for (const r of rs) { const w = Math.max(0, Math.min(r[2], C.right) - Math.max(r[0], C.left)), h = Math.max(0, Math.min(r[3], C.bottom) - Math.max(r[1], C.top)); a += w * h; } out.copreCampo = +(a / (C.width * C.height)).toFixed(3); }
  const W = window.__R2039; if (W && W.cam && W.rr && W.rr.domElement.isConnected) { const cam = W.cam, rc = W.rr.domElement.getBoundingClientRect(); cam.updateMatrixWorld(true); const V = new THREE.Vector3();
    const pt = (x, y, z) => { V.set(x, y, z).project(cam); if (V.z > 1) return null; return [rc.left + (V.x + 1) / 2 * rc.width, rc.top + (1 - V.y) / 2 * rc.height]; };
    const sotto = p => !p ? 'dietro' : (p[0] < rc.left || p[0] > rc.right || p[1] < Math.max(0, rc.top) || p[1] > Math.min(innerHeight, rc.bottom)) ? 'fuori' : rs.some(r => p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3]) ? 'coperto' : 'ok';
    const B = window.__CPM_BALL && window.__CPM_BALL(); if (B) out.palla = sotto(pt(B.x - 50, Math.max(0.11, B.worldY), (B.y - 50) * 0.68));
    out.palo1 = sotto(pt(48.6, 2.3, -3.35)); out.palo2 = sotto(pt(48.6, 2.3, 3.35)); out.palo1b = sotto(pt(-48.6, 2.3, -3.35)); out.palo2b = sotto(pt(-48.6, 2.3, 3.35)); }
  return out; }, sel);
const ris = [];
if (MODO === 'rigori') {
  await pg.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
  await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await pg.evaluate(() => window.__CPM_SO_FORCE && window.__CPM_SO_FORCE());
  await pg.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'shootout', null, { timeout: 30000 }).catch(() => {});
  await pg.waitForSelector('[data-cpm="tabellone214"]', { timeout: 30000 }).catch(() => {}); await sleep(3000);
  for (let giro = 0; giro < 2; giro++) for (const [w, h] of VPS) { await pg.setViewportSize({ width: w, height: h }); await sleep(1500); const m = await misura('[data-cpm="tabellone214"]'); m.k = w + 'x' + h; m.giro = giro; ris.push(m);
    if (giro === 0) await pg.screenshot({ path: `out/tv-2039-rigori-${m.k}.jpg`, type: 'jpeg', quality: 60 }); console.log(JSON.stringify(m)); }
} else {
  await pg.waitForFunction(() => window.__CPM_CLOCK && window.__CPM_CLOCK() >= 89, null, { timeout: 540000, polling: 50 });
  await pg.waitForSelector('[data-cpm="recupero2009"]', { timeout: 30000 }).catch(() => {}); await pg.evaluate(() => { window.__CPM_FROZEN = true; });
  for (const [w, h] of VPS) { await pg.setViewportSize({ width: w, height: h }); await sleep(500); const m = await misura('[data-cpm="recupero2009"] > *'); m.k = w + 'x' + h; ris.push(m);
    await pg.screenshot({ path: `out/tv-2039-recupero-${m.k}.jpg`, type: 'jpeg', quality: 60 }); console.log(JSON.stringify(m)); }
}
fs.writeFileSync(`out/tv-2039-${MODO}.json`, JSON.stringify({ ris, errs }, null, 1)); console.log('errori', errs.length, errs.slice(0, 2)); await b.close(); srv.close();
