#!/usr/bin/env node
/* [giro 1393 · PO-1620, testi contro fatti; regola approvata dal coordinatore 22/12 23:57]
   GUARDIANO: LA VERIFICA TRIMESTRALE DEL MISTER SENTE FORMA, VOTI, PRESENZE E RUOLO. Carriera vera (gestori veri), poi sullo stato
   vero con forma 77 e le ultime 4 gare ritoccate (stesse forme delle carriere misurate):
   (A) voti 6,2 6,2 6,5 7,2 → mazzo medio (prima «eccellente»);  (B) voti 7,2 7,4 7,0 7,5 → eccellente;
   (C) due gare da 7,5 e due senza voto (squalificato) → medio (ha giocato poco);
   (D) riserva, mazzo eccellente, 40 verifiche diverse: mai una battuta sul ruolo (RUOLO1393); titolare: almeno una;
   (E) le 5 battute di RUOLO1393 esistono nel mazzo; (F) rosso window.__CPM_NO_G1393: A eccellente e riserva con battute di ruolo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Verifica Vera', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 72, position: 'ATT', tutorialDone: true, popularity: 40,
    club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let i = 0; i < 4; i++) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
const misura = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const sn = p.season || 1;
  const con = (voti, extra) => ({ ...p, form: 77, coachTrust: 70, ...(extra || {}), matchHistory: [...(p.matchHistory || []), ...voti.map((v, i) => ({ season: sn, week: 20 + i, opponent: 'FC Prova', won: true, drew: false, goals: 0, assists: 0, rating: v, ...(v == null ? { squalificato: true } : {}) }))] });
  const ruolo = (role, noR) => { let n = 0; for (let w = 1; w <= 40; w++) { const l = pickCoachReview(con([7.4, 7.4, 7.4, 7.4], { squadRole: role, week: w, recentCoachLines: [] }), 'excellent', w).line; if (RUOLO1393.has(l)) n++; } return n; };
  const deck = (MONTHLY_COACH_REVIEWS.find(r => r.perf === 'excellent') || {}).lines || [];
  return { gare: (p.matchHistory || []).length, A: perfVerifica1393(con([6.2, 6.2, 6.5, 7.2])), B: perfVerifica1393(con([7.2, 7.4, 7.0, 7.5])), C: perfVerifica1393(con([7.5, null, 7.5, null])),
    Driserva: ruolo('riserva'), Dtitolare: ruolo('titolare'), E: [...RUOLO1393].filter(l => deck.indexOf(l) < 0).length }; });
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1393 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  if (V.A !== 'medium') no(`A: media 6,5 con forma 77 → ${V.A}, atteso medium`);
  if (V.B !== 'excellent') no(`B: media 7,3 con forma 77 → ${V.B}, atteso excellent`);
  if (V.C !== 'medium') no(`C: 2 gare giocate su 4 → ${V.C}, atteso medium`);
  if (V.Driserva !== 0) no(`D: a una riserva ${V.Driserva} battute sul ruolo su 40`);
  if (V.Dtitolare < 1) no('D: a un titolare nessuna battuta sul ruolo su 40: non giudicato');
  if (V.E) no(`E: ${V.E} battute di RUOLO1393 non sono nel mazzo (testo cambiato?)`);
  if (!(R.A === 'excellent' && R.Driserva > 0)) no('F rosso: A doveva tornare eccellente e la riserva sentire battute di ruolo: il guardiano non separa');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1393: VERDE' : 'voci-1393: ROSSO'); process.exit(ok ? 0 : 1);
