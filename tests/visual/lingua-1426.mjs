/* [giro 1426 · PO-1653, coordinatore 23/12 «cerca errori di italiano in tutti i testi composti a pezzi … generali con tutte
   le combinazioni di valori veri … e lascia un controllo automatico»]
   GUARDIANO lingua-1426. Due fonti di testo, giudicate con le regole di lib/lingua-1426.mjs:
   A) ENUMERAZIONE con i valori veri del gioco: tutte le nazionali e tutti i club con ogni preposizione (artNaz1426,
      artClub1426), i posti 1-20 (posto1426), «1 punto/2 punti» (quanti1426), le doti della panchina, il giornale locale
      (generateLocalPressAnalysis) con squadra = ogni nazionale, tre club e il ripiego «la squadra», contro ogni nazionale,
      su vittoria/pari/sconfitta, finale vinta, eliminazione ai rigori.
   B) CARRIERA VERA sulla pagina coi testi composti registrati (lib/testi-1426.mjs): PASSI settimane coi gestori veri, il
      giocatore clicca il primo pulsante delle finestre; si leggono tutti i testi composti dal codice + il testo a schermo.
   Verde: zero errori. Rosso (CPM_ROSSO1426=1 → __CPM_NO_G1426, le correzioni del giro tolte): deve trovare gli errori di
   prima in A («1 punti», «al 8°», «contro Francia», «il la squadra»). Env: PASSI (default 90, una stagione). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { cartellaTesti1426 } from './lib/testi-1426.mjs';
import { errori1426 } from './lib/lingua-1426.mjs';
import path from 'path'; import { fileURLToPath } from 'url';
const R1377 = process.env.CPM_ROSSO1377 === '1';/* [giro 1377] rosso dei nomi femminili («il Polisportiva Centro») */
const ROSSO = process.env.CPM_ROSSO1426 === '1' || R1377, PASSI = +(process.env.PASSI || 90);
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'out', '.lingua-1426');
await cartellaTesti1426(REPO, DIR);
process.env.CPM_BABEL_BROWSER = '1';/* la pagina e' gia' tradotta (e strumentata): servirla com'e' */
const srv = await startServer(DIR); const port = srv.address().port; const browser = await launchBrowser();
const errs = [];
/* [giro 1428] due carriere: attaccante italiano al FC Bologna e attaccante argentino all'AT Manzanares (Liga Iberica):
   i testi della Nazionale e del club con nomi che non sono italiani ne' «FC …». */
const CARRIERE = [{ nome: 'Lingua Vera', naz: 'Italia', club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' } },
  { nome: 'Lingua Lontana', naz: 'Argentina', club: { id: 'atm', n: 'AT Manzanares', a: 'ATM', p: 92, c: '#dc2626', c2: '#f5f5f5', nat: '🇪🇸', lg: 'Liga Ibérica' } }];
const schermo = []; const T = {}; let enumA = [];
for (const [ci, CA] of CARRIERE.entries()) {
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(([R, CA]) => { if (R === 1377) window.__CPM_NO_G1377 = 1; else if (R) window.__CPM_NO_G1426 = 1; window.__CPM_POP224 = 1; window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: CA.nome, nation: CA.naz, avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 21, ovr: 72, position: 'Attaccante', tutorialDone: true, popularity: 30,
    club: CA.club, stats: st, form: 70, morale: 70, coachTrust: 60, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); }, [R1377 ? 1377 : ROSSO, CA]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
/* A) enumerazione (una volta) */
if (ci === 0) enumA = await page.evaluate(() => { const o = [];
  const NAZ = Object.keys(NAT_CLUB_DATA), CL = [...(typeof CLUBS !== 'undefined' ? CLUBS : []), ...(typeof TRIAL_OPPONENTS !== 'undefined' ? TRIAL_OPPONENTS : [])].map(c => c.n).filter(Boolean).concat(['Selezione Montagna']);/* [giro 1377] anche gli avversari del provino e le selezioni delle amichevoli del ritiro («la Polisportiva Centro», «la Selezione …») */
  for (const n of NAZ) for (const p of ['', 'contro', 'da', 'di', 'a', 'con']) o.push('Partita ' + artNaz1426(n, p) + ' finita.');
  for (const n of [...NAZ, ...CL, 'la squadra']) for (const p of ['', 'di', 'a', 'da', 'in', 'con', 'su', 'contro']) o.push('Notizia: ' + artClub1426(n, p) + ' oggi.');
  for (let i = 1; i <= 20; i++) for (const p of ['', 'a', 'di', 'da', 'in']) o.push('Squadra ' + posto1426(i, p) + ' posto.');
  for (let i = 0; i <= 3; i++) for (const [a, b] of [['punto', 'punti'], ['giornata', 'giornate'], ['gara', 'gare']]) o.push('Con ' + quanti1426(i, a, b) + ' finora.');
  for (const k of ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento']) o.push('Mi manca ' + tuaDote1397(k) + ' oggi.');
  const sq = [...NAZ, 'FC Sardo', 'AT Manzanares', 'Torino Athletic', undefined];
  const casi = [{ won: true, homeScore: 2, awayScore: 0 }, { drew: true, homeScore: 1, awayScore: 1 }, { won: false, homeScore: 0, awayScore: 1 }];
  const ctxs = [{}, { titleWon: true, titleName: 'Coppa delle Nazioni' }, { elim: true, koPen: true }];
  let i = 0; for (const c of sq) for (const opp of [NAZ[(i * 7) % NAZ.length], 'FC Laguna']) for (const r of casi) for (const x of ctxs) { i++;
    try { const t = generateLocalPressAnalysis({ ...r, opponent: opp }, { name: 'Lingua Vera', club: c, goals: i % 3, assists: i % 2, rating: 6 + (i % 4) / 2, oppPrestige: 70 }, { season: 1 + i % 5, week: 1 + i % 30, age: 21, ...x });
      (function cammina(v) { if (typeof v === 'string') o.push(v); else if (Array.isArray(v)) v.forEach(cammina); else if (v && typeof v === 'object') Object.values(v).forEach(cammina); })(t); } catch (e) { o.push('ERRORE ' + e.message); } }
  return o; });
/* B) carriera vera */
for (let i = 0; i < PASSI; i++) {
  const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(200);
  schermo.push(...await page.evaluate(() => document.body.innerText.split('\n').map(x => x.trim()).filter(x => x.length >= 20)));
  for (let g = 0; g < 10; g++) { const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); if (!dl) return null;
      const bt = [...dl.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !/^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
      if (!bt.length) return null; bt[0].click(); return 1; }); if (!t) break; await sleep(220); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(60);
  if (r === 'seasonEnd' || String(r).startsWith('error')) break;
}
const Tp = await page.evaluate(() => window.__T1426S || {});
for (const [k, v] of Object.entries(Tp)) T[k + (ci ? '·' + CA.naz : '')] = v;
await page.close();
}
await browser.close(); srv.close();
const trov = []; const vedi = (src, t) => { for (const [k, m] of errori1426(t)) trov.push({ k, m, src, t: String(t).slice(0, 140) }); };
enumA.forEach(t => { vedi('enum', t); if (/^ERRORE /.test(t)) trov.push({ k: 'eccezione nel generatore', m: t.slice(7, 60), src: 'enum', t }); }); schermo.forEach(t => vedi('schermo', t));
let nT = 0; for (const [s, v] of Object.entries(T)) { if (/^(19|11):/.test(s)) continue;/* src/19 = fogli di stile */ for (const t of Object.keys(v)) { nT++; vedi(s, t); } }
const tipi = {}; for (const x of trov) { const key = x.k + '|' + x.src + '|' + x.m; if (!tipi[key]) tipi[key] = x; }
console.log(`[lingua-1426] braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · enumerazione ${enumA.length} testi · 2 carriere (Italia, Argentina) da ${PASSI} passi: ${nT} testi composti, ${schermo.length} righe a schermo · errori pagina ${errs.length}`);
for (const x of Object.values(tipi).slice(0, 40)) console.log('  ✗', x.k.padEnd(26), ('«' + x.m + '»').padEnd(24), x.src.padEnd(8), '|', x.t);
const enumErr = trov.filter(x => x.src === 'enum').length;
if (ROSSO) { const ok = enumErr > 0; console.log(ok ? `✅ ROSSO: senza le correzioni ${enumErr} errori nell'enumerazione` : '❌ ROSSO: nessun errore senza le correzioni (il controllo non vede)'); process.exit(ok ? 0 : 1); }
const cieco = nT < 400 || enumA.length < 500;
const ok = !trov.length && !cieco && !errs.length;
console.log(ok ? '✅ VERDE: nessun errore d\'italiano nei testi composti' : cieco ? '❌ CIECO: troppo pochi testi raccolti' : `❌ ${Object.keys(tipi).length} errori d'italiano${errs.length ? ' · errori pagina: ' + errs.join(' | ') : ''}`);
process.exit(ok ? 0 : 1);
