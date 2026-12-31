#!/usr/bin/env node
/* [bug 30/12 · Antonio «Il colore dei portieri, delle maglie dei portieri nella partita 2D è differente da quella della partita 3D»]
   GUARDIANO «un colore dei portieri per tutti» — `npm run portieri-3012`.
   A · TUTTE LE COPPIE (pagina del banco, nessuna partita): per ogni coppia ordinata di club (e di nazionali), con l'eroe in casa e in
       trasferta, le maglie del giorno come le sceglie la partita (selectMatchKits, poi resolveKitConflict come nel 3D) e i pallini del 2D
       (_kit917). Il colore dei due portieri (portieri3012) deve: stare lontano dalle due maglie del 3D e dai due pallini del 2D (distanza
       RGB >= SOGLIA), stare lontano dall'altro portiere, e non essere verde come l'erba. Stampa la distanza minima e le coppie peggiori.
   B · PARTITA VERA (Derby MCR-MCH della foto, 384x853, corpi accesi): i portieri disegnati nel campo 2D (__CPM_GK2D3012) e i portieri
       vestiti nella scena 3D (__CPM_GK3D3012, kit dei corpi) sono lo stesso colore, per entrambe le squadre.
   ROSSO window.__CPM_NO_GGK3012 (le liste di prima): nella partita vera 2D e 3D devono tornare diversi. Uscita 0 solo se verde E rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const SOGLIA = +(process.env.CPM_SOGLIA || 100);/* misurata sulla regola unica: minimo 111 su 128.488 coppie */
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
{ const P = base.player; P.coachPactSeason = P.season; P.tutorialDone = true;
  const C = { id: 'mun', n: 'Manchester Rovers', a: 'MCR', p: 97, c: '#dc2626', c2: '#f5f5f5', nat: P.club.nat, lg: 'Premier Division', isU18: false, transferType: 'trasferimento definitivo' };
  P.club = C; P.presentedClub = 'mun'; if (P.statoRosa911) P.statoRosa911.club = 'mun'; if (P.clubArrivo409) P.clubArrivo409.id = 'mun';
  if (P.social) { P.social.club = 'mun'; if (P.social.up) P.social.up.cid = 'mun'; } if (P.stanceSeen) P.stanceSeen.cid = 'mun'; if (P.clubProjSeen) P.clubProjSeen.cid = 'mun';
  const e = P.calendar.find(c => !c.played); e.opponentId = 'mcy'; e.opponentName = 'FC Manchester'; e.isHome = true; }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const URL0 = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`;

async function tutteLeCoppie() {
  const page = await b.newPage(); await installCdnRoutes(page);
  await page.goto(URL0, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof portieri3012 === 'function', null, { timeout: 60000 });
  const r = await page.evaluate((SOGLIA) => {
    const hx = a => '#' + a.map(v => ('0' + Math.round(v).toString(16)).slice(-2)).join('');
    const club = CLUBS.filter(c => c && c.c);
    const naz = Object.entries(NAT_CLUB_DATA).map(([n, d]) => ({ id: d.id, n, a: d.a, c: d.c, c2: d.c2, lg: 'Nazionale' }));
    let coppie = 0, erba = 0, min = 1e9; const brutte = [], mov = { uguali: 0, erba: 0, vicine: 0, altro: [] };
    const prova = (H, A) => {
      for (const eroeCasa of [true, false]) {
        const mk = selectMatchKits(H, A); const hero = eroeCasa ? mk.homeShirt : mk.awayShirt, opp = eroeCasa ? mk.awayShirt : mk.homeShirt;
        const as = resolveKitConflict(hero, opp); const K = _kit917(hero, as); const pal = [hx(K.casa), hx(K.osp)];
        const g = portieri3012(hero, as); coppie++;
        /* i giocatori di movimento: il pallino del 2D e' la maglia del 3D, salvo le due regole dichiarate del 2D (_kit917): maglia verde come
           l'erba → chiara; due maglie a meno di 150 → l'ospite in bianco o blu notte */
        for (const [p2, m3, i] of [[pal[0], hero, 0], [pal[1], as, 1]]) { { const a = hexToRgb(p2), c = hexToRgb(m3); if (a.r === c.r && a.g === c.g && a.b === c.b) { mov.uguali++; continue; } }
          if (erbaGk3012(m3)) { mov.erba++; continue; }
          if (i === 1) { const a = hexToRgb(pal[0]), c = hexToRgb(m3); if (Math.abs(a.r - c.r) + Math.abs(a.g - c.g) + Math.abs(a.b - c.b) < 150) { mov.vicine++; continue; } }
          if (mov.altro.length < 6) mov.altro.push(`${H.a}-${A.a} ${i ? 'ospiti' : 'casa'}: 2D ${p2} 3D ${m3}`); mov.altro.n = (mov.altro.n || 0) + 1; }
        for (const [k, gk, altro] of [['casa', g.casa, g.osp], ['osp', g.osp, g.casa]]) {
          if (erbaGk3012(gk)) erba++;
          const d = Math.min(colorDist(gk, hero), colorDist(gk, as), colorDist(gk, pal[0]), colorDist(gk, pal[1]), colorDist(gk, altro));
          if (d < min) min = d;
          if (d < SOGLIA && brutte.length < 12) brutte.push(`${H.a || H.n}-${A.a || A.n}${eroeCasa ? '' : ' (eroe fuori)'} portiere ${k} ${gk} a ${Math.round(d)} da maglie ${hero}/${as}, pallini ${pal.join('/')}`);
          if (d < SOGLIA) brutte.n = (brutte.n || 0) + 1;
        } } };
    for (const H of club) for (const A of club) if (H !== A) prova(H, A);
    for (const H of naz) for (const A of naz) if (H !== A) prova(H, A);
    return { coppie, erba, min: Math.round(min), sotto: brutte.n || 0, brutte, mov, movAltro: mov.altro.n || 0 };
  }, SOGLIA);
  await page.close(); return r;
}

async function partita(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 853 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); const errori = [];
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; if (r) window.__CPM_NO_GGK3012 = 1;
    localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '2'); }, [base, rosso]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  const R = { errori };
  try {
    await page.goto(URL0, { waitUntil: 'load', timeout: 120000 });
    for (let i = 0; i < 60; i++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break;
      await premi('^Continua') || await premi('^«') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
    await sleep(900); await premi('^Gioca la partita');
    const t0 = Date.now();
    while (Date.now() - t0 < 300000) {
      const s = await page.evaluate(() => ({ f: window.__CPM_PHASE && window.__CPM_PHASE(), d2: window.__CPM_GK2D3012 || null, d3: window.__CPM_GK3D3012 || null }));
      R.d2 = s.d2; R.d3 = s.d3; R.fase = s.f;
      if (s.d2 && s.d3 && s.d3.corpi !== 'procedurali') break;
      await premi(s.f === 'hl_choose' ? 'rischi|sicura' : s.f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(400); }
  } catch (e) { R.err = String(e && e.message || e).slice(0, 200); }
  await ctx.close(); return R;
}

const [A, V, Rr] = await Promise.all([tutteLeCoppie(), partita(false), partita(true)]);
await b.close(); srv.close();
const ko = [], koR = [];
console.log(`A · ${A.coppie} coppie (club e nazionali, eroe in casa e fuori): distanza minima del portiere da maglie, pallini e altro portiere ${A.min} (soglia ${SOGLIA}), sotto soglia ${A.sotto}, verdi come l'erba ${A.erba}`);
A.brutte.forEach(x => console.log('    ' + x));
console.log(`A · giocatori di movimento: pallino 2D = maglia 3D ${A.mov.uguali} · schiariti perche' verdi come l'erba ${A.mov.erba} · ospite separato da maglia troppo vicina ${A.mov.vicine} · diversi senza regola ${A.movAltro}`);
A.mov.altro.forEach(x => console.log('    ' + x));
if (A.movAltro) ko.push(`A: ${A.movAltro} pallini del 2D diversi dalla maglia del 3D senza una regola dichiarata`);
if (A.sotto) ko.push(`A: ${A.sotto} portieri a meno di ${SOGLIA} da una maglia, un pallino o l'altro portiere`);
if (A.erba) ko.push(`A: ${A.erba} portieri verdi come l'erba`);
const riga = (n, r) => console.log(`${n} · 2D ${r.d2 ? r.d2.casa + ' / ' + r.d2.osp : '-'} · 3D ${r.d3 ? r.d3.casa + ' / ' + r.d3.osp + ' (' + (r.d3.corpi || 'corpi veri') + ')' : '-'} · fase ${r.fase}${r.err ? ' · ERRORE ' + r.err : ''}${r.errori.length ? ' · pagina: ' + r.errori.join(' | ') : ''}`);
riga('B verde', V); riga('B rosso', Rr);
const giudicato = r => r.d2 && r.d3 && r.d3.corpi !== 'procedurali' && !r.err && !r.errori.length;
if (!giudicato(V)) ko.push('B: partita non giudicata (mancano i portieri 2D o 3D coi corpi veri)');
else if (V.d2.casa !== V.d3.casa || V.d2.osp !== V.d3.osp) ko.push(`B: 2D ${V.d2.casa}/${V.d2.osp} contro 3D ${V.d3.casa}/${V.d3.osp}`);
if (!giudicato(Rr)) koR.push('rosso non giudicato');
else if (Rr.d2.casa === Rr.d3.casa && Rr.d2.osp === Rr.d3.osp) koR.push('col rosso 2D e 3D coincidono: il guardiano non vede il difetto');
console.log(ko.length ? '✗ VERDE rosso:\n  ' + ko.join('\n  ') : '✓ verde: un colore dei portieri, lo stesso in 2D e in 3D, lontano da maglie, pallini ed erba');
console.log(koR.length ? '✗ ROSSO non caduto: ' + koR.join(' · ') : '✓ rosso (__CPM_NO_GGK3012): 2D e 3D tornano diversi');
process.exit(ko.length || koR.length ? 1 : 0);
