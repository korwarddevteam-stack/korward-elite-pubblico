#!/usr/bin/env node
/* [giro 1394 · PO-1621, coordinatore 22/12 «testi contro fatti: dialoghi con l'agente»]
   GUARDIANO: IL PROCURATORE GIUDICA I NUMERI SECONDO IL RUOLO. Carriera vera (gestori veri), poi agentAdvice/agentCheckinAsk sullo
   stato vero con ruolo e stagione ritoccati (8 gare):
   (A) difensore 2 gol + 1 assist, media 6,5: niente tema «rendimento» ne' «I numeri non stanno arrivando» (prima si');
   (B) difensore 0 gol, media 6,0: «rendimento»;  (C) difensore 0 gol, media 6,8: niente «rendimento»;
   (D) attaccante 1 gol, media 6,8: «rendimento» (l'attaccante resta giudicato sui gol);
   (E) rosso window.__CPM_NO_G1394: A e C tornano «rendimento». */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Agente Vero', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 72, position: 'Difensore', tutorialDone: true, popularity: 10,
    club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let i = 0; i < 3; i++) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
const misura = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const sn = p.season || 1;
  const ag = p.agent || { arch: 'boutique', rapport: 60, since: { s: 1, w: 1 }, memory: { amb: [] } };
  const con = (pos, g, a, voto) => ({ ...p, position: pos, hasAgent: true, agent: ag, matches: 8, goals: g, assists: a, coachTrust: 60, morale: 70,
    matchHistory: Array.from({ length: 8 }, (_, i) => ({ season: sn, week: 10 + i, opponent: 'FC Prova', won: true, drew: false, goals: i < g ? 1 : 0, assists: 0, rating: voto })) });
  const esito = (q) => ({ r: agentAdvice(q, ag).temi.indexOf('rendimento') >= 0, l: agentCheckinAsk(q, ag).lettura });
  return { A: esito(con('Difensore', 2, 1, 6.5)), B: esito(con('Difensore', 0, 0, 6.0)), C: esito(con('Difensore', 0, 0, 6.8)), D: esito(con('Attaccante', 1, 0, 6.8)) }; });
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1394 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  if (V.A.r || /numeri non stanno arrivando/.test(V.A.l)) no('A: difensore da 2 gol e 1 assist in 8 gare giudicato senza numeri');
  if (!V.B.r) no('B: difensore senza contributi e media 6,0 non ha il tema rendimento');
  if (V.C.r) no('C: difensore con media 6,8 giudicato senza numeri');
  if (!V.D.r) no('D: attaccante con 1 gol in 8 gare non ha piu\' il tema rendimento');
  if (!(R.A.r && R.C.r)) no('E rosso: A e C dovevano tornare «rendimento»: il guardiano non separa');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1394: VERDE' : 'voci-1394: ROSSO'); process.exit(ok ? 0 : 1);
