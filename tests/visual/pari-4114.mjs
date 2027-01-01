#!/usr/bin/env node
/* [giro 4114 · PO-4341] GUARDIANO pari-4114 — a pari gol (o assist) il premio si divide, non va a caso all'altro.
   Caso di Antonio 1/1/2027: l'eroe chiude la stagione con gli stessi gol del primo della classifica marcatori e il premio
   di capocannoniere va all'altro (l'eroe entrava in lista per ultimo e l'ordinamento stabile lo lasciava dietro).
   A PREMI (generateSeasonAwards vera, 3 leghe x 2 stagioni): eroe a pari gol col primo → posto 1, playerWins, `pari` con l'altro.
   B CLASSIFICHE (primi4114/posto4114/nomi4114): due non-eroi a pari gol stanno entrambi al 1° posto e l'albo li nomina tutti e due.
   C SCHERMATA (SeasonAwardsScreen vera, italiano e ?lang=en): la riga del premio dice «a pari merito con …» / «Joint …».
   Rosso `CPM_ROSSO=1` → window.__CPM_NO_G4114: il guardiano deve ritrovare il difetto (premio all'altro, un solo primo).
   «Non giudicato» (pagina in errore, funzione assente) = rosso.
   Uso: cd tests/visual && node pari-4114.mjs   ·   CPM_ROSSO=1 node pari-4114.mjs (deve uscire 1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();

async function braccio(rosso, lingua) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_LINGUA_LOG = {}; if (r) window.__CPM_NO_G4114 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1${lingua ? '&lang=' + lingua : ''}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof generateSeasonAwards === 'function' && typeof SeasonAwardsScreen === 'function' && typeof primi4114 === 'function', null, { timeout: 90000 });
  const v = await page.evaluate(async () => {
    const out = { A: [], B: null, C: null };
    let caso = null;
    for (const lg of ['Lega A', 'Premier Division', 'Deutsche Liga']) for (const season of [2, 5]) {
      const clubs = CLUBS.filter(c => c && !c.isU18 && c.lg === lg).sort((a, b) => b.p - a.p);
      const hero = clubs[3];
      const mk = g => ({ name: 'Eroe Prova', season, week: 38, age: 25, ovr: 84, proStatus: 'pro', club: hero, goals: g, assists: 6, matches: 34,
        matchHistory: Array.from({ length: 34 }, (_, i) => ({ goals: i < g ? 1 : 0, assists: i < 6 ? 1 : 0 })), leagueRecordOverrides: {}, totalGoals: g, cup: { champion: false }, euro: null });
      const top = generateLeagueScorers(mk(0), { week: 38, all: true }).filter(x => !x.isPlayer)[0].goals;
      const P = mk(top); const st = [hero, ...clubs.filter(c => c.id !== hero.id)];
      const aw = generateSeasonAwards(P, st); const t = aw.leagueTopScorer;
      out.A.push({ lg, season, top, pos: t.playerPos, vince: !!t.playerWins, pari: (t.pari || []).map(x => x.name) });
      if (!caso) caso = { P, aw };
    }
    const L = [{ name: 'Aldo Neri', goals: 14 }, { name: 'Bruno Sala', goals: 14 }, { name: 'Carlo Riva', goals: 9 }];
    out.B = { primi: primi4114(L, 'goals').map(x => x.name), posto2: posto4114(L, 1, 'goals'), nomi: nomi4114(primi4114(L, 'goals'), 1) };
    /* C — schermata vera dei premi col caso di pari */
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0d0f14;overflow:auto'; document.body.appendChild(d);
    const r = ReactDOM.createRoot(d);
    r.render(React.createElement(SeasonAwardsScreen, { awards: caso.aw, player: caso.P, season: caso.P.season, club: caso.P.club, onContinue() {} }));
    await new Promise(x => setTimeout(x, 1500));
    try { [...d.querySelectorAll('button')].find(b => /Salta|Skip/i.test(b.textContent))?.click(); } catch (e) {}
    await new Promise(x => setTimeout(x, 900));
    const txt = (d.innerText || '').replace(/\s+/g, ' ');
    /* il motore della lingua rilegge lo schermo in italiano (textContent/innerText): l'inglese si legge dal suo registro */
    const LOG = window.__CPM_LINGUA_LOG || {}; const enPari = Object.entries(LOG).filter(([k]) => /a pari merito/i.test(k));
    out.C = { it: /a pari merito/i.test(txt), en: !!window.__LINGUA && enPari.length > 0 && enPari.every(([, v]) => /shared|joint/i.test(v) && !window.__LINGUA.resti(v)), enRighe: enPari.map(([, v]) => v), altro: (caso.aw.leagueTopScorer.pari || []).every(x => txt.includes(x.name)), campione: txt.slice(0, 600) };
    try { r.unmount(); d.remove(); } catch (e) {}
    return out;
  });
  await ctx.close();
  return { ...v, err };
}

const V = await braccio(ROSSO, null);
const E = await braccio(ROSSO, 'en');
await browser.close(); srv.close();
const giud = b => !b.err.length && b.A.length === 6 && b.B && b.C;
const okA = b => b.A.every(x => x.pos === 0 && x.vince && x.pari.length >= 1);
const okB = b => b.B.primi.length === 2 && b.B.posto2 === 0 && /Aldo Neri/.test(b.B.nomi) && /Bruno Sala/.test(b.B.nomi);
V.A.forEach(x => console.log(`A ${x.lg} S.${x.season}: eroe ${x.top} gol come il primo → posto ${x.pos + 1} · premio ${x.vince ? "all'eroe" : "all'altro"}${x.pari.length ? ' · pari con ' + x.pari.join(', ') : ''}`));
console.log(`B primi ${JSON.stringify(V.B.primi)} · posto del secondo a pari ${V.B.posto2 + 1} · albo «${V.B.nomi}»`);
console.log(`C inglese a schermo: ${JSON.stringify(E.C.enRighe)}`);
console.log(`C italiano: «a pari merito» ${V.C.it ? 'SI' : 'NO'}, coprotagonista nominato ${V.C.altro ? 'SI' : 'NO'} · inglese: «Joint/shared» ${E.C.en ? 'SI' : 'NO'}, nominato ${E.C.altro ? 'SI' : 'NO'}`);
if (V.err.length || E.err.length) console.log('errori pagina: ' + [...V.err, ...E.err].join(' | '));
let ok;
if (!giud(V) || !giud(E)) { console.log('NON GIUDICATO'); ok = false; }
else if (!ROSSO) ok = okA(V) && okB(V) && V.C.it && V.C.altro && E.C.en && E.C.altro && okA(E);
else ok = V.A.every(x => !x.vince) && V.B.primi.length === 1 && !V.C.it;
console.log(ROSSO ? `braccio rosso (__CPM_NO_G4114): ${ok ? 'ritrova il difetto' : 'NON lo ritrova'}` : `pari-4114 ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
