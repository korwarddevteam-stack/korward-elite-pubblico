#!/usr/bin/env node
/* GUARDIANO [giro 2456 · PO-2683] OGNI SETTIMANA HA IL SUO TITOLO, PRESO DA UN FATTO VERO.
   A. fatti veri su stati costruiti: andata coi gol dell'eroe, ex squadra, sosta, infortunio, partita gia' giocata (mai detta «sosta»), ultima giornata
   B. la frase non contraddice il calendario: risultato, avversaria, giornate che restano
   C. una stagione vera cogli handler del gioco: titoli diversi e memoria scritta nel salvataggio
   D. in Home il titolo si legge sul tasto «Vivi la settimana» (dal giro 2548 non ripetuto sulla riga chiusa) a 360 (testo 130 %), 384 e 412, senza uscire dallo schermo
   E. nessun errore di pagina
   Uso: CPM_CHROME=... node titoli-2456.mjs [--rosso] (rosso = __CPM_NO_G2456) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = process.argv.includes('--rosso'), OUT = new URL('./out/titoli-2456/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), err = [], S = 4;
const base = { name: 'Dino Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 24, ovr: 74, tutorialDone: true, position: 'ATT', club: { id: 'milan', n: 'AC Milano', a: 'MIL', p: 88, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 74])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: S + 5 }, estateSeason955: S, campDone: true, presidentModalSeason: S, jerseyNumSeason: S, drawSeen: S, mercatoSeen: S, presentSeason: S };
async function apri(w, zoom, pl) {
  const page = await b.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 2, ...(zoom ? { isMobile: true, hasTouch: true } : {}) }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  if (zoom) await page.addInitScript(z => { const f = () => { const e = document.createElement('style'); e.id = 'testo130'; e.textContent = `html{-webkit-text-size-adjust:${z}% !important;text-size-adjust:${z}% !important}`; document.head.appendChild(e); }; document.head ? f() : addEventListener('DOMContentLoaded', f); }, Math.round(zoom * 100)); /* i testi del gioco sono in px: setFontSizes non li ingrandiva */
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2456 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [{ phase: 'career', player: pl || base }, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(500); return page;
}
const esiti = {}; const ok = (k, v, m) => { (esiti[k] = esiti[k] || []).push(!!v); console.log(`  ${v ? '✓' : '✗'} ${k} ${m}`); };
let page = await apri(384);
/* A e B: stati costruiti, funzione vera del gioco */
const A = await page.evaluate((B) => { const f = (x) => { try { return settimana2456(x); } catch (e) { return null; } };
  const N = ['aa', 'bb', 'cc', 'dd', 'ee', 'ff'], nm = (i) => 'FC ' + ['Granata', 'Sardo', 'Salento', 'Friulano', 'Bergamo', 'Felsineo'][i];
  const W = [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14]; /* pausa alla 5 e alla 8 */
  const cal = (w, giocate) => W.map((k, i) => ({ matchday: i + 1, week: k, opponentId: N[i % 6], opponentName: nm(i % 6), isHome: i % 2 === (i < 6 ? 0 : 1), played: k < w || (giocate && k === w), result: k < w || (giocate && k === w) ? (i === 1 ? { homeScore: 0, awayScore: 1, won: false, drew: false } : i % 3 ? { homeScore: 2, awayScore: 1, won: true, drew: false } : { homeScore: 1, awayScore: 1, won: false, drew: true }) : null }));
  const st = ['milan', ...N].map((id, i) => ({ id, n: id, pts: 20 - i * 4, played: 6, wins: 3, draws: 2, losses: 1, gd: 0, gf: 0, ga: 0 }));
  const p = (w, o, g) => ({ ...B, week: w, matches: 6, goals: 2, calendar: cal(w, g), standings: st, history: [], ...o });
  const mh = [{ season: B.season, week: 3, opponent: nm(2), goals: 1, rating: 7 }];
  return { conto: f(p(10, { sett2456: { s: B.season, w: 9, k: 'x', v: ['m5'] } })), segnato: f(p(11, { matchHistory: mh })), ex: f(p(3, { history: [{ season: 2, clubId: 'cc', club: nm(2), goals: 7, matches: 20 }] })), sosta: f(p(5)), inj: f(p(6, { injured: true, injuryWeeks: 2, originalInjuryWeeks: 3 })), gia: f(p(6, {}, true)), fine: f(p(14)), u18: f(p(6, { proStatus: 'u18' })), sv: f(p(6, { contractExpired: true })), vuoto: f({ proStatus: 'pro' }) }; }, base);
const c = (x, t, d) => x && t.test(x.t) && d.test(x.d);
ok('A', c(A.conto, /Un conto con Sardo/, /finì 0–1 per loro/), 'andata persa: ' + JSON.stringify(A.conto));
ok('A', c(A.segnato, /Salento, segnasti tu/, /un gol/), "gol dell'eroe all'andata: " + JSON.stringify(A.segnato));
ok('A', c(A.ex, /Contro il tuo passato/, /20 partite e segnato 7 gol/), 'ex squadra: ' + JSON.stringify(A.ex));
ok('A', c(A.sosta, /La prima sosta/, /^4 giornate alle spalle: .*2 gol in 6 partite/), 'sosta: ' + JSON.stringify(A.sosta));
ok('A', c(A.inj, /Ai box per 2 settimane/, /Settimana 2 di 3.*Bergamo/), 'infortunio: ' + JSON.stringify(A.inj));
ok('B', c(A.gia, /^2–1 con Bergamo/, /vinta 2–1/), "partita gia' giocata: " + JSON.stringify(A.gia));
ok('B', c(A.fine, /L'ultima giornata/, /Felsineo/), 'ultima: ' + JSON.stringify(A.fine));
if (!ROSSO) ok('B', A.u18 === null && A.sv === null && A.vuoto === null, 'Primavera, svincolato e stato vuoto restano come prima');
/* C: una stagione cogli handler veri */
const T = []; let ult = '', meta = null;
for (let i = 0; i < 130; i++) { let p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  for (let j = 0; j < (ROSSO ? 0 : 20) && p0.week !== ult && !(p0.sett2456 && p0.sett2456.w === p0.week); j++) { await sleep(100); p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); } /* si aspetta la scrittura, non un tempo fisso */
  if (p0.season > S || p0.week > 38) break;
  const k = p0.week; if (k !== ult) { ult = k; const x = await page.evaluate((q) => { try { const z = settimana2456(q); return z && { k: z.k, t: z.t, d: z.d }; } catch (e) { return null; } }, p0); T.push({ w: k, x, m: p0.sett2456 && p0.sett2456.w });
    if (k === 22) meta = p0; }
  await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(130); await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(40); }
const tt = T.filter(x => x.x).map(x => x.x.t), div = new Set(tt).size, sporchi = T.filter(x => x.x && /undefined|NaN|null|\s{2,}|: *$/.test(x.x.t + x.x.d));
ok('C', T.length >= 30 && tt.length >= T.length - 2 && div >= tt.length * 0.85, `settimane ${T.length} · con titolo ${tt.length} · titoli diversi ${div}`);
ok('C', T.filter(x => x.m === x.w).length >= T.length - 3, `memoria scritta ${T.filter(x => x.m === x.w).length}/${T.length}`);
if (!ROSSO) ok('B', !sporchi.length, 'testi puliti ' + JSON.stringify(sporchi.slice(0, 2)));
await page.close();
/* D: sullo schermo */
for (const [w, z] of [[360, 1.3], [384, 0], [412, 0]]) { page = await apri(w, z);
  const at = await page.evaluate(() => { try { const x = settimana2456(window.__CPM_CAREER.snapshot()); return x && x.t; } catch (e) { return null; } });
  const r = await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(e => /^\s*La tua settimana/.test(e.innerText)); if (!t) return null; t.scrollIntoView({ block: 'center' }); const n = t.querySelector('.cpm-momn400'), q = (n || t).getBoundingClientRect(); return { n: n ? n.innerText : '', dx: q.right, w: innerWidth, sw: document.documentElement.scrollWidth, tasto: [...document.querySelectorAll('button')].filter(e => /vivi la settimana/i.test(e.innerText)).map(e => e.innerText).join('|') }; });
  ok('D', r && at && !r.n && /* [giro 2548 · PO-2775] prima di vivere la settimana il titolo si legge UNA volta, sul tasto: la riga chiusa non lo ripete */ r.tasto.toLowerCase().includes(at.toLowerCase()) && r.dx <= r.w && r.sw <= r.w + 1, `${w}${z ? ' testo 130 %' : ''}: riga chiusa «${r && r.n}» · tasto «${r && r.tasto.replace(/\s+/g, ' ')}»`);
  await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(e => /^\s*La tua settimana/.test(e.innerText)); if (t) { t.click(); setTimeout(() => t.scrollIntoView({ block: 'center' }), 60); } }); await sleep(400); await attendiSalvataggio543(page, { motivo: 'settimana aperta' }); await page.screenshot({ path: `${OUT}home-${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); await page.close(); }
/* foto a meta' stagione, dal salvataggio della stagione giocata sopra */
if (meta) { page = await apri(384, 0, { ...meta, weekLived: false }); const foto = async (re, n, apre) => { await page.evaluate(([q, a]) => { const t = [...document.querySelectorAll('button')].find(e => new RegExp(q, 'i').test(e.innerText)); if (t) { if (a) t.click(); setTimeout(() => t.scrollIntoView({ block: 'center' }), 60); } }, [re, apre]); await sleep(600); await page.screenshot({ path: `${OUT}${n}-${ROSSO ? 'rosso' : 'verde'}.png` }); };
  await sleep(4500);
  /* finche' una finestra copre il tasto, si risponde come farebbe il giocatore (momento, intervista, avvisi) */
  for (let i = 0; i < 15; i++) { const libero = await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(e => /vivi la settimana/i.test(e.innerText)); if (!t) return false; t.scrollIntoView({ block: 'center' }); const q = t.getBoundingClientRect(), su = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (su && t.contains(su)) return true;
      let n = su; while (n && n !== document.body && !n.querySelector('button')) n = n.parentElement; const c = n ? [...n.querySelectorAll('button')].filter(e => !e.disabled && e.offsetWidth && !/vivi la settimana/i.test(e.innerText)) : []; if (c.length) c[c.length - 1].click(); return false; });
    if (libero) break; await sleep(900); }
  await foto('vivi la settimana', 'tasto', false); await foto('^\\s*La tua settimana', 'stagione', true); await page.close(); }
ok('E', !err.length, 'errori di pagina ' + err.length + ' ' + (err[0] || ''));
await b.close(); srv.close();
const giu = Object.keys(esiti).filter(k => esiti[k].some(x => !x)), bene = ROSSO ? ['A', 'C', 'D'].every(k => giu.includes(k)) : !giu.length;
console.log(`${bene ? 'PASS' : 'FAIL'} titoli-2456 · ${ROSSO ? 'braccio rosso: cadono ' + giu.join(' ') : giu.length ? 'cadono ' + giu.join(' ') : 'tutto verde'}`); process.exit(bene ? 0 : 1);
