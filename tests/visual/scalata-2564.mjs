#!/usr/bin/env node
/* [giri 2564-2566 · PO-2791-2793] GUARDIANO scalata-2564 — un club piccolo può diventare grande, e il gioco lo sa ovunque.
   A. Regole pure: la stella che resta spinge, il buon giocatore poco, chi se ne va o retrocede niente; nessun club oltre 99.
   B. Salvataggio vecchio (solo clubPrestigeShifts): al cambio di stagione vero la crescita passa nel prestigio del club, il totale non
      si perde, gli ambienti seguono, la tappa finisce nel diario una volta sola, nessuna finestra in più.
   C. Scheda Club a 384×758: la riga della crescita c'è e non esce dai bordi. Ricaricando la pagina il prestigio resta.
   D. L'albo è condiviso: uscendo dalla carriera il club torna al suo valore, una carriera nuova non eredita niente.
   E. Il passo indietro: sotto la soglia di 4 punti la tappa si perde e il diario lo dice.
   Rosso: __CPM_NO_G2564 (com'era: club.p fermo a 45) DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node scalata-2564.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const KST = ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'];
fs.mkdirSync('out', { recursive: true });
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const URL0 = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;

async function braccio(flag) {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
  const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 });
  await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([f, K]) => {
    window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window[f] = 1;
    let a = 77; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    if (!localStorage.getItem('cpm-v3')) { const st = {}; K.forEach(k => st[k] = 86);
      localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sogno Guardiano', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 5, week: 36, age: 22, ovr: 86, tutorialDone: true, club: { id: 'sal' }, stats: st, form: 72, morale: 75, fatigue: 10, coachTrust: 85, contract: { duration: 4, wage: 9000, expiresAtSeason: 9 }, clubPrestigeShifts: { sal: 12 }, fanLegend: [{ clubId: 'sal', seasons: 4 }] } })); }
  }, [flag, KST]);
  const apri = async () => {
    await page.goto(URL0, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => typeof CLUBS !== 'undefined' && document.getElementById('root').children.length > 0, null, { timeout: 60000 });
  };
  const entra = async () => {
    await sleep(1000); await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 20000 });
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  };
  await apri();
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); if (!s.player.club.n) { s.player.club = { ...CLUBS.find(c => c.id === 'sal') }; localStorage.setItem('cpm-v3', JSON.stringify(s)); } });
  await apri();

  /* A */
  const A = await page.evaluate(() => { const q = { ovr: 88, forza: 60, gol: 20, assist: 5, presenze: 34, stagioni: 5, resta: true, retrocesso: false, sottoAttese: false }, s = o => spintaStella2564({ ...q, ...o }); return { stella: s({}), primo: s({ stagioni: 1 }), buono: s({ ovr: 74 }), via: s({ resta: false }), giu: s({ retrocesso: true }), panchina: s({ presenze: 9 }), delude: s({ sottoAttese: true }) }; });
  ok(A.stella >= 3 && A.stella <= 4 && A.primo <= A.stella * 0.6, `A stella che resta spinge (${A.stella.toFixed(1)}), il primo anno la metà (${A.primo.toFixed(1)})`);
  ok(A.buono < A.stella * 0.35, `A un buon giocatore da solo no (${A.buono.toFixed(1)})`);
  ok(A.via === 0 && A.giu === 0 && A.panchina === 0 && A.delude < A.stella, 'A zero se va via, retrocede o non gioca');

  /* B */
  await entra();
  let ult = null;
  for (let i = 0; i < 120; i++) {
    ult = await page.evaluate(() => { const C = window.__CPM_CAREER; const r = C.step(); C.dismiss(); try { C.chiudi163(); } catch (e) {} if (String(r).startsWith('blocked:')) C.clearTournaments(); return r; });
    if (ult === 'seasonEnd') break; await sleep(80);
  }
  ok(ult === 'seasonEnd', 'B la stagione arriva in fondo');
  await page.evaluate(() => window.__CPM_CAREER.patch({ goals: 24, assists: 6, matches: 34 })); await sleep(200);
  await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1200);
  const leggi = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, id: p.club.id, p: p.club.p, sh: (p.clubPrestigeShifts || {}).sal || 0, f: (p.forza2564 || {}).sal || 0, albo: CLUBS.find(c => c.id === 'sal').p, liv: livello2413(p.club), sc: p.scalata2564 || null, diario: (p.diary || []).filter(d => d && d.k2564).map(d => d.headline), max: Math.max(...CLUBS.filter(c => !c.isU18).map(c => c.p + ((p.clubPrestigeShifts || {})[c.id] || 0))) }; });
  const B = await leggi(); console.log('   ', JSON.stringify(B));
  ok(B.s === 6 && B.id === 'sal' && (flag || (B.sc && B.sc.da === 45)), 'B stagione nuova nello stesso club');
  ok(B.p >= 55 && B.p === 45 + B.f && Math.abs(B.sh) <= 0.51, `B la crescita è nel prestigio del club (${B.p}, resto ${B.sh})`);
  ok(B.albo === B.p, `B classifica, mercato e avversari leggono lo stesso valore (${B.albo})`);
  ok(B.max <= 99.05, `B nessun club oltre 99 (${B.max})`);
  /* la tappa: si parte appena sotto la soglia dei 58 e la si passa con la stessa funzione del cambio di stagione */
  const T = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), b = { ...p, scalata2564: { id: 'sal', da: 45, s: 1, tappa: 0, ora: 57 }, diary: [] };
    const su = consolida2564(b, { ...b, season: 7, club: { ...b.club } }, { ...(b.clubPrestigeShifts || {}), sal: 14.3 });
    const di = x => (x.diary || []).filter(d => d.k2564);
    const fermo = consolida2564(su, { ...su, season: 8 }, { ...su.clubPrestigeShifts, sal: 15.1 }), giu = consolida2564(fermo, { ...fermo, season: 9 }, { ...fermo.clubPrestigeShifts, sal: 7 });
    return { p: su.club.p, sh: su.clubPrestigeShifts.sal, n: di(su).length, h: (di(su)[0] || {}).headline, liv: livello2413(su.club), liv45: livello2413({ ...su.club, p: 45 }), n2: di(fermo).length, giu: di(giu).length, hg: (di(giu).slice(-1)[0] || {}).headline, tg: (giu.scalata2564 || {}).tappa }; });
  console.log('   ', JSON.stringify(T));
  ok(T.p === 59 && Math.abs(T.sh - 0.3) < 0.01, 'B il totale si conserva (45 + 14,3 = 59,3)');
  ok(T.n === 1 && T.n2 === 1, `B la tappa si racconta una volta sola («${T.h}»)`);
  ok(T.liv !== T.liv45, `B gli ambienti seguono il club (livello ${T.liv45} → ${T.liv})`);
  ok(T.giu === 2 && T.tg === 0 && /passo indietro/.test(T.hg || ''), 'E chi ricade perde la tappa e il diario lo dice');

  /* C */
  await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); C.dismiss(); C.patch({ scalata2564: { id: 'sal', da: 45, s: 1, tappa: 1, sTappa: p.season, ora: 59 }, week: 5 }); C.goTab('club'); });
  await sleep(1200);
  const C = await page.evaluate(() => { const e = document.querySelector('[data-cpm="scalata-2566"]'); if (!e) return null; const r = e.getBoundingClientRect(), s = e.closest('section').getBoundingClientRect(); e.scrollIntoView({ block: 'center' }); return { t: e.innerText, dentro: r.left >= s.left && r.right <= s.right, orizz: document.documentElement.scrollWidth <= 385, prog: /La scalata/.test(e.parentElement.innerText) }; });
  for (let i = 0; i < 6; i++) { const f = page.getByText(/^(🎉 )?(Festeggia|Annulla)$/).first(); if (!(await f.count())) break; await f.click({ timeout: 2000 }).catch(() => {}); await sleep(500); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400); }
  await sleep(300); await page.screenshot({ path: `out/scalata-2564-club${flag ? '-rosso' : ''}.png` });
  ok(C && C.t.includes(`da 45 a ${B.p}`) && C.dentro && C.orizz, `C riga nella scheda Club (${C && C.t})`);
  ok(C && C.prog, 'C il progetto del club è «La scalata»');
  await sleep(800); await apri(); await entra(); const R = await leggi();
  ok(R.p === B.p && R.albo === B.p && R.sh === B.sh, `C ricaricando resta uguale (${R.p})`);

  /* D */
  const D = await page.evaluate(() => { applicaForza2564(null); const v = CLUBS.find(c => c.id === 'sal').p; const t = CLUBS.reduce((n, c) => n + (c.p !== prestigioAlbo2564(c.id || c.n, c.p) ? 1 : 0), 0); return { v, t }; });
  ok(D.v === 45 && D.t === 0, `D fuori dalla carriera l'albo è intatto (${D.v}, ${D.t} club diversi)`);
  ok(!errori.length, 'nessun errore di pagina ' + errori.slice(0, 2).join(' | '));
  await page.close(); return fails;
}
console.log('VERDE'); const v = await braccio(null);
console.log('ROSSO (__CPM_NO_G2564)'); const r = await braccio('__CPM_NO_G2564').catch(e => ['fermo: ' + e.message]);
await browser.close(); srv.close();
const rossoOk = r.length >= 4, bene = !v.length && rossoOk;
console.log(`verde: ${v.length} difetti · rosso: ${r.length} bocciature${rossoOk ? '' : ' (POCHE)'}`);
console.log(bene ? '✅ PASS scalata-2564' : '❌ FAIL scalata-2564: ' + (v.join(' · ') || 'il rosso non è stato bocciato'));
process.exit(bene ? 0 : 1);
