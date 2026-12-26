#!/usr/bin/env node
/* [giro 2850 · PO-3077/3079, Antonio 26/12 dalla foto: conferenza dopo Valenciano-Atletico 1-2] GUARDIANO: le domande di conferenze e interviste
   seguono i FATTI DOPO LA PARTITA. (A) il titolo che si vince in quella gara non riceve «Siamo alla volata per il titolo»: escono le domande sul
   trionfo; (B) a titolo gia' vinto/perso nessuna domanda di corsa al titolo, nemmeno nel rilancio; (C) a titolo aperto la volata resta possibile;
   (D) la vigilia/settimana non parla di storie chiuse; (E) la sigla della squadra sul punteggio della sala stampa si legge su OGNI colore di club
   (contrasto >= 4,5 : 1). Rosso: CPM_ROSSO_2850=1 → __CPM_NO_G2850 (le regole di prima) → DEVE uscire 1. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO_2850 === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
let out = null;
try {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
  await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2850 = 1; }, ROSSO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof poolPost183 === 'function' && typeof esitoTurno211 === 'function' && typeof rilancio24 === 'function' && typeof pickInterviewByCtx === 'function' && typeof inchiostro2850 === 'function', null, { timeout: 60000 });
  out = await page.evaluate(() => {
    const club = { id: 'k1', n: 'Mio' };
    const tm = (id, pts) => ({ id, n: id, pts, played: 30, wins: 0, draws: 0, losses: 0, gf: 30, ga: 30, gd: 0, p: 60, prestige: 60 });
    const cal = (n, wk) => Array.from({ length: n }, (_, i) => ({ week: i + 1, type: 'league', played: i + 1 < wk, opponentId: 'z' }));
    const base = (wk, pts) => ({ season: 1, week: wk, club, proStatus: 'pro', age: 25, ovr: 75, matchHistory: [], history: [], calendar: cal(34, wk), standings: pts.map((v, i) => tm(i === 0 ? 'k1' : i === pts.length - 1 ? 'z' : 'a' + i, v)) });
    const r = { context: 'career', won: true, drew: false, homeScore: 2, awayScore: 1, opponent: 'z', opponentId: 'z', goals: 0, assists: 0, rating: 6.5, isHome: false };
    const TIT = /titolo|volata|scudetto/i;
    const dom = (p, posta) => { const P = poolPost183(p, r, posta); return (P.pool || []).map(q => ({ q: q.q, t: !!q.t2850 })); };
    const res = {};
    // A: 3 gare da giocare (questa compresa), 70 contro 61: con la vittoria 73 > 61+6 → campioni IN QUESTA gara
    const A = base(32, [70, 61, 55, 50, 40, 20]);
    const eA = esitoTurno211(A, r);
    res.A = { appena: !!(eA && eA.verd && eA.verd.appena && eA.verd.appena.titolo), pool: dom(A, '🏆 Corsa al titolo — ultime giornate'), chiusa: !!(eA && eA.chiusa) };
    const ivA = intervista183(A, { type: 'league', opponentId: 'z', opponentName: 'z', week: 32 }, r);
    res.A.iv = ivA && ivA.q ? { q: ivA.q.q, t: !!ivA.q.t2850 } : null;
    // B: titolo vinto da tempo: ne' domande ne' rilancio di titolo/classifica
    const B = base(30, [90, 40, 30, 25, 20, 10]);
    const eB = esitoTurno211(B, r); let rl = 0;
    for (const tone of ['diretto', 'diplomatico', 'umile']) for (let s = 0; s < 300; s++) { const x = rilancio24(tone, 'q' + s, eB); if (TIT.test(x.q) || /classifica|prossima partita/i.test(x.q)) rl++; }
    res.B = { pool: dom(B, '🏆 Corsa al titolo — ultime giornate'), rl };
    // C: titolo aperto: la volata resta una domanda possibile
    const C = base(30, [60, 58, 55, 50, 40, 20]);
    res.C = { pool: dom(C, '🏆 Corsa al titolo — ultime giornate') };
    // D: vigilia/settimana a titolo vinto: «cambiare la stagione» (prematch) e «obiettivi stagionali» non si chiedono
    const stag = INTERVIEW_QS.find(q => /cambiare la stagione/.test(q.q));
    res.D = { stag: !!stag, chiusaB: !!(stag && temaChiusoSett2850(stag, B)), chiusaC: !!(stag && temaChiusoSett2850(stag, C)) };
    // F: Europa di campionato gia' certa (B: primi con 50 punti di vantaggio) o gia' persa (ultimi): «zona europea» non si chiede; a Europa aperta si'
    const qEu = INTERVIEW_QS.find(q => /zona europea/.test(q.q));
    const F = base(30, [5, 60, 55, 50, 45, 40]);
    res.F = { q: !!qEu, certa: !!(qEu && temaChiuso2850(qEu, esitoTurno211(B, r))), persa: !!(qEu && temaChiuso2850(qEu, esitoTurno211(F, r))), aperta: !!(qEu && temaChiuso2850(qEu, esitoTurno211(base(30, [50, 52, 51, 49, 48, 47]), r))) };
    // E: contrasto della sigla su tutti i colori di club
    const lum = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; const v = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const rap = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    let peggiore = 99, n = 0; const male = [];
    for (const c of (typeof CLUBS !== 'undefined' ? CLUBS : [])) { if (!c || !/^#[0-9a-f]{6}$/i.test(String(c.c))) continue; n++; const k = rap(c.c, inchiostro2850(c.c)); if (k < 4.5) male.push(c.a + ':' + k.toFixed(2)); peggiore = Math.min(peggiore, k); }
    res.E = { n, peggiore: +peggiore.toFixed(2), male: male.slice(0, 6), nmale: male.length, val: inchiostro2850('#f5f5f5') };
    return res;
  });
  if (errs.length) out.errs = errs;
} finally { await browser.close(); srv.close(); }
console.log(JSON.stringify(out));
const f = []; const TIT = /titolo|volata|scudetto/i;
if (!out.A.appena) f.push('A: titolo vinto in questa gara non riconosciuto');
if (out.A.pool.some(x => TIT.test(x.q) && !x.t)) f.push('A: a titolo appena vinto esce «' + out.A.pool.find(x => TIT.test(x.q) && !x.t).q + '»');
if (!out.A.pool.length || !out.A.pool.every(x => x.t)) f.push('A: a titolo appena vinto non escono SOLO le domande sul trionfo');
if (!out.A.iv || !out.A.iv.t) f.push('A: l\'intervista scelta non e\' una domanda sul trionfo');
if (out.B.pool.some(x => TIT.test(x.q) && !x.t)) f.push('B: a titolo gia\' vinto esce una domanda di corsa al titolo');
if (out.B.rl) f.push('B: ' + out.B.rl + ' rilanci di titolo/classifica a titolo gia\' vinto');
if (!out.C.pool.some(x => /volata/.test(x.q))) f.push('C: a titolo aperto la volata non esce piu\' (regola allargata troppo)');
if (!out.D.stag || !out.D.chiusaB) f.push('D: a titolo vinto la vigilia chiede ancora «cambiare la stagione»');
if (out.D.chiusaC) f.push('D: a titolo aperto la domanda di vigilia e\' stata tolta');
if (out.E.n < 20 || out.E.nmale) f.push('E: sigla illeggibile su ' + out.E.nmale + ' colori di club su ' + out.E.n + ' (peggiore ' + out.E.peggiore + ': ' + out.E.male.join(' ') + ')');
if (!out.F.q || !out.F.certa) f.push('F: a Europa gia\' certa la domanda sulla zona europea esce ancora');
if (!out.F.persa) f.push('F: a Europa gia\' persa la domanda sulla zona europea esce ancora');
if (out.F.aperta) f.push('F: a Europa aperta la domanda e\' stata tolta');
if (out.errs) f.push('errori di pagina: ' + out.errs[0]);
console.log(f.length ? '✗ ' + f.join(' · ') : '✓ domande-2850 verde');
process.exit(f.length ? 1 : 0);
