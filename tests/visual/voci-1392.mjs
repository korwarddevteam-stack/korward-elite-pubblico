#!/usr/bin/env node
/* [giro 1392 · PO-1619, coordinatore 22/12 «testi contro fatti: messaggi e chat dei compagni»]
   GUARDIANO: LO SPOGLIATOIO COMMENTA SOLO CIO' CHE L'EROE HA FATTO. Carriera vera (gestori veri), poi la voce dello spogliatoio
   (mateEcho di src/18, esposta solo al banco come __CPM_CAREER.mateEcho1392) sullo stato vero con l'ultima gara ritoccata:
   (A) gara vinta da squalificato (come nelle carriere vere: squalificato:true, voto nullo) + mentore: nessuna voce
       (prima: «Non hai segnato, ma hai fatto girare la squadra»);
   (B) fascia tolta (isCaptain false) + ex capitano + pari con voto 8: niente «La fascia l'ho lasciata alla persona giusta»;
   (C) con la fascia la stessa riga c'e' ancora;  (D) gara giocata, vinta senza gol: il mentore la commenta ancora;
   (E) rosso window.__CPM_NO_G1392: A e B tornano (deve uscire rosso). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Voce Spogliatoio', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 72, position: 'ATT', tutorialDone: true, popularity: 40,
    club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let i = 0; i < 4; i++) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
const misura = () => page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
  const vera = (p.matchHistory || []).filter(m => m && !m.injured).slice(-1)[0] || {};
  const con = (arch, last, cap) => { const r = C.mateEcho1392({ ...p, isCaptain: cap, teammates: [{ name: 'Marco Bianchi', archetype: arch, icon: '🧠', bond: 50 }], matchHistory: [...(p.matchHistory || []), { ...vera, week: p.week, opponent: 'FC Prova', ...last }] }); return r ? r.line : null; };
  return { gare: (p.matchHistory || []).length,
    A: con('mentore', { won: true, drew: false, goals: 0, assists: 0, rating: null, squalificato: true }, false),
    B: con('ex_capitano', { won: false, drew: true, goals: 0, assists: 0, rating: 8 }, false),
    C: con('ex_capitano', { won: false, drew: true, goals: 0, assists: 0, rating: 8 }, true),
    D: con('mentore', { won: true, drew: false, goals: 0, assists: 0, rating: 6.8 }, false) }; });
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1392 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  if (!V.gare) no('nessuna gara giocata nella carriera: non giudicato');
  if (V.A !== null) no(`A: da squalificato il mentore dice ancora: ${V.A}`);
  if (/fascia/i.test(V.B || '')) no(`B: senza fascia l'ex capitano dice: ${V.B}`);
  if (!/fascia/i.test(V.C || '')) no(`C: col capitano la riga della fascia manca: ${V.C}`);
  if (!/Non hai segnato/.test(V.D || '')) no(`D: gara giocata e vinta senza gol, voce attesa del mentore, trovato: ${V.D}`);
  if (!(/Non hai segnato/.test(R.A || '') && /fascia/i.test(R.B || ''))) no('E rosso: col vecchio comportamento A e B dovevano tornare: il guardiano non separa');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1392: VERDE' : 'voci-1392: ROSSO'); process.exit(ok ? 0 : 1);
