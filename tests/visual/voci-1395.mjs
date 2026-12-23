#!/usr/bin/env node
/* [giro 1395 · PO-1622, coordinatore 22/12 «testi contro fatti: notizie della settimana»]
   GUARDIANO: UN EVENTO SETTIMANALE CHE AFFERMA UN FATTO ESCE SOLO SE IL FATTO E' VERO. Carriera vera (gestori veri), poi il mazzo
   degli eventi casuali della settimana (WEEKLY_RANDOM_EVENTS, stesso filtro dell'avanzamento: !e.cond || e.cond(p)) sullo stato vero ritoccato:
   per ciascuno dei cinque eventi, col fatto falso l'evento NON e' nel mazzo, col fatto vero c'e';
   rosso window.__CPM_NO_G1395: col fatto falso tornano tutti e cinque. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Notizia Vera', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 72, position: 'Attaccante', tutorialDone: true, popularity: 30,
    club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
for (let i = 0; i < 3; i++) { await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
const misura = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const sn = p.season || 1;
  const gare = (v) => Array.from({ length: 8 }, (_, i) => ({ season: sn, week: 10 + i, opponent: 'FC Prova', won: true, drew: false, goals: 0, assists: 0, rating: v }));
  const nel = (q, pre) => WEEKLY_RANDOM_EVENTS.filter(e => !e.cond || e.cond(q)).some(e => String(e.txt || '').startsWith(pre));
  const casi = [
    ['📱 Un tuo gol va virale', { goals: 0 }, { goals: 2 }],
    ['💬 Il capitano elogia il tuo impegno', { isCaptain: true }, { isCaptain: false }],
    ['📊 Il club pubblica le statistiche stagionali', { matches: 8, matchHistory: gare(6.2) }, { matches: 8, matchHistory: gare(7.3) }],
    ['🤝 Il tuo agente chiama', { hasAgent: false, agent: null }, { hasAgent: true, agent: { arch: 'boutique', rapport: 60 } }],
    ['🤫 Il ds ti confida', { transferListed: true }, { transferListed: false }],
  ];
  return casi.map(([pre, falso, vero]) => ({ pre, falso: nel({ ...p, ...falso }, pre), vero: nel({ ...p, ...vero }, pre) })); });
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1395 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  V.forEach(c => { if (c.falso) no(`col fatto falso esce ancora: ${c.pre}`); if (!c.vero) no(`col fatto vero manca (testo cambiato?): ${c.pre}`); });
  if (!R.every(c => c.falso)) no('rosso: col vecchio comportamento i cinque eventi dovevano tornare: il guardiano non separa');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1395: VERDE' : 'voci-1395: ROSSO'); process.exit(ok ? 0 : 1);
