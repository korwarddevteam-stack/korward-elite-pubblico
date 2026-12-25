/* [giro 2434 · PO-2661] GUARDIANO «Sfide da campione» (seconda ondata delle sfide da grande). Verde: prima della stagione 5 nessuna; dalla 5 le quattro tappe
   (presenze 200/300/400/500 · titoli 3/5 · coppe europee 2/3, otto in tutto) compaiono nella card del Profilo (412 px) con la barra; un eroe che ha tutto le chiude
   UNA volta (idempotente) con premio e voce nel diario; uno a metà ne chiude solo una parte. Rosso: CPM_NO_G2434=1 (nessuna tappa). */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G2434;
const U = { name: 'Eroe Campione', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 3, age: 26, ovr: 88, tutorialDone: true, position: 'Attaccante', popularity: 50, morale: 60,
  history: [{ season: 2, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 10 }], totalMatches: 120, trophies: [{ season: 4, club: 'FC Augusta', league: 'Deutsche Liga' }],
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 8 } };
const { page, browser, srv, errors } = await apri(U);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G2434 = 1; });
const T = await page.evaluate((U) => {
  const o = {}; const L = (n) => Array.from({ length: n }, (_, i) => ({ season: i + 1, club: 'X', league: 'L' }));
  o.pre = sfide2434Attive({ ...U, season: 3 }).length; o.base = sfide2434Attive(U).filter(a => a.fatta).length + '/' + sfide2434Attive(U).length;
  const meta = { ...U, trophies: L(5) }; o.meta = sfide2434Attive(meta).filter(a => a.fatta).map(a => a.id).join(',');
  const pieno = { ...U, totalMatches: 500, trophies: [...L(5), ...Array.from({ length: 3 }, (_, i) => ({ season: i + 1, club: 'X', league: 'UCL', type: 'euro' }))] };
  o.pieno = sfide2434Attive(pieno).filter(a => a.fatta).length;
  const r = passoSfide2434(pieno); o.msgs = r ? r.msgs.length : -1; o.dopo = r ? r.p.sfide2433.fatte.length : -1; o.popUp = r ? r.p.popularity - pieno.popularity : -1; o.diary = r ? (r.p.diary || []).length : -1;
  o.idem = r ? (passoSfide2434(r.p) === null ? 'null' : 'altro') : 'x'; return o; }, U);
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
await page.getByText(/^\s*carriera\s*$/i).last().click(); await sleep(1500);
const C = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sfide-390"]'); return { has: !!e, n: e ? e.querySelectorAll('[data-sfida2433]').length : 0, f: e && e.querySelector('[data-cpm="sfide2433-fatte"]') ? 1 : 0, over: document.documentElement.scrollWidth > 412 }; });
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · ${JSON.stringify(T)} · card ${JSON.stringify(C)}`);
if (T.pre !== 0) err.push('tappe aperte prima della stagione 5');
if (T.base !== '0/8') err.push('base: attese 0 su 8, trovate ' + T.base);
if (T.meta !== 'titoli3,titoli5') err.push('con 5 titoli devono essere compiuti solo i titoli 3 e 5: ' + T.meta);
if (T.pieno !== 8 || T.msgs !== 8 || T.dopo !== 8 || T.popUp < 40 || T.diary < 8) err.push('il passo non chiude le 8 tappe con premio e diario');
if (T.idem !== 'null') err.push('il passo non e idempotente');
if (!C.has || C.n !== 3 || C.f) err.push('card del Profilo: attese le prossime 3 tappe aperte e nessuna riga «raggiunte» a inizio carriera: ' + JSON.stringify(C));
if (C.over) err.push('scroll orizzontale a 412 px');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
