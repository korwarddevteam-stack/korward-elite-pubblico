#!/usr/bin/env node
/* [giro 2593 · PO-2820] GUARDIANO DELLA REGIA: il registro unico di scene ed eventi speciali (src/03, p.regia2593).
   A regole pure: un salvataggio senza memoria va bene · lo stesso id non torna prima di `ogni` · due scene di colore stanno lontane `dist` ·
     le varianti mai viste escono prima di quelle gia' viste, poi la piu' vecchia · cio' che si vede in partita conta subito · memoria piccola.
   B scene dopo una scelta (decidi2569): `sempre` passa in ogni caso, con due scene in quattro settimane le altre si fermano o, con `rimanda`, aspettano.
   C carriera vera: gli autografi aspettano se c'e' appena stata una scena e partono se no; una scena rimandata si apre e lascia la coda.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2593) = nessuna regia: buono solo se trova i guai. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, err = [];
const player = (x) => ({ name: 'Dino Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 10, weekLived: false, age: 22, ovr: 72, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: 'Lega B' },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 72])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 45, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: 8 }, estateSeason955: 3, campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, autografi883: 2, ...x });
const apri = async (x) => { const page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([d, r]) => { window.__CPM_SCENE2569 = 1; window.__CPM_AUTOGRAFI883 = 1; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2593 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: d })); }, [player(x), ROSSO]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length && !!window.__CPM_P2593, null, { timeout: 90000 }); return page; };
const p1 = await apri({});
const d = await p1.evaluate(() => { const R = window.__CPM_P2593, S = window.__CPM_P2569, r = {}; let p = { name: 'Dino Prova', season: 3, week: 1 };
  const vai = (id, o, w) => { p = { ...p, season: 3 + Math.floor((w - 1) / 38), week: 1 + (w - 1) % 38 }; const x = R.puo(p, id, o); if (x.si) p = { ...p, regia2593: R.segna(p, id, x.variante) || undefined }; return x; };
  r.vuoto = R.puo({ season: 1, week: 1 }, 'x').si; r.uno = vai('a', {}, 1).si; r.vicina = vai('b', {}, 2).si; r.conta = vai('c', { dist: 0 }, 2).si; r.lontana = vai('b', {}, 6).si; r.presto = vai('a', {}, 30).si; r.dopo = vai('a', {}, 39).si;
  const V = []; for (let i = 0; i < 8; i++) V.push(vai('v', { ogni: 0, dist: 0, varianti: 4 }, 50 + i * 4).variante); r.V = V;
  R.nota('partita', 0); r.nota = R.puo(p, 'partita', { dist: 0 }).si; R.NOTE.length = 0;
  let q = { name: 'x', season: 5, week: 5 }; for (let i = 0; i < 400; i++) q = { ...q, season: 5 + Math.floor(i / 38), regia2593: R.segna(q, 'k' + i, i % 5) || undefined }; r.peso = JSON.stringify(q.regia2593 || {}).length;
  const reg = eval('registraScene2569'); reg('banco', () => null, { a: {}, b: {}, c: {}, d: { rimanda: true }, m: { sempre: true }, t: { ogni: 38, varianti: 3 } }); let z = { name: 'Dino Prova', season: 4, week: 1 };
  const sc = (k, w) => { z = { ...z, season: 4 + Math.floor((w - 1) / 38), week: 1 + (w - 1) % 38 }; const x = S.decidi(z, 'banco', k); if (x && !x.rimanda) z = { ...z, scene2569: x.memoria, regia2593: R.segna(z, 'banco.' + k, x.variante, k === 'm') || undefined }; return x ? (x.rimanda ? 'aspetta' : 'si' + x.variante) : 'no'; };
  r.sc = [sc('a', 1), sc('b', 2), sc('c', 3), sc('d', 3), sc('m', 3), sc('c', 8), sc('a', 60)]; r.t = [sc('t', 70), sc('t', 80), sc('t', 110), sc('t', 150)]; return r; });
ok(d.vuoto && d.uno, 'salvataggio senza memoria: la prima scena passa'); ok(!d.vicina, 'scena di colore a una settimana da un\'altra: aspetta'); ok(d.conta, 'cio\' che conta (dist 0) passa'); ok(d.lontana, 'a quattro settimane: passa');
ok(!d.presto, 'la stessa scena nella stessa stagione: no'); ok(d.dopo, 'una stagione dopo: si\''); ok(new Set(d.V.slice(0, 4)).size === 4 && d.V.slice(4).join() === d.V.slice(0, 4).join(), 'varianti: prima le mai viste, poi la piu\' vecchia: ' + d.V.join(' ')); ok(!d.nota, 'vista in partita, conta subito'); ok(d.peso > 50 && d.peso < 9000, 'memoria piccola dopo 400 scene: ' + d.peso + ' caratteri');
ok(d.sc.join() === 'si0,si0,no,aspetta,si0,si0,no', 'scene dopo una scelta: ' + d.sc.join(' ')); ok(d.t[0] !== 'no' && d.t[1] === 'no' && d.t[2] !== 'no' && d.t[3] !== 'no' && new Set([d.t[0], d.t[2], d.t[3]]).size === 3, '`ogni`: torna dopo una stagione con una variante mai vista: ' + d.t.join(' '));
await p1.context().close();
const carriera = async (x, prima) => { const p = await apri(x); if (prima) await p.evaluate(prima); await p.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await p.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); return p; };
const aspetta = (p, s, ms) => p.waitForSelector(s, { timeout: ms }).then(() => true, () => false), A = 2 * 38 + 10;
let p = await carriera({ autografi883: 1, regia2593: { u: A - 1 } }); ok(!(await aspetta(p, '[data-cpm="autografi883"]', 6000)), 'autografi a una settimana da un\'altra scena: aspettano'); await p.context().close();
p = await carriera({ autografi883: 1 }); ok(await aspetta(p, '[data-cpm="autografi883"]', 30000), 'autografi in un salvataggio vecchio: partono'); await sleep(400); ok(await p.evaluate(() => { const m = window.__CPM_CAREER.snapshot().regia2593; return !!(m && m.v && m.v.autografi883); }), 'e restano nel registro'); await p.context().close();
p = await carriera({ regia2593: { q: [{ fam: 'banco', k: 'd', dati: { x: 7 }, a: A - 2 }, { fam: 'banco', k: 'vecchia', dati: null, a: A - 9 }] } }, () => { const V = eval('Velo2569'); eval('registraScene2569')('banco', ({ sc, onFine }) => React.createElement(V, { titolo: 'Rimandata ' + sc.x, durata: 60000, onFine }), { d: { rimanda: true }, vecchia: {} }); });
ok(await aspetta(p, '[data-cpm="scelta2569"]', 30000), 'scena rimandata: si apre alla settimana libera'); await sleep(400); const q = await p.evaluate(() => { const m = window.__CPM_CAREER.snapshot().regia2593; return { t: (document.querySelector('[data-cpm="scelta2569"]') || {}).innerText || '', q: m && m.q }; }); ok(/Rimandata 7/.test(q.t) && q.q && !q.q.length, 'coi suoi dati, e la coda resta vuota: ' + JSON.stringify(q.q)); await p.context().close();
const acciacco = { injured: true, injuryWeeks: 5, originalInjuryWeeks: 5, injuryType: 'stiramento', injurySeverity: 'medio', returnPenaltyWeeks: 0 };
const infermeria = async (week, ms) => { const c = await carriera({ week, ...acciacco }, () => { window.__CPM_INFERMERIA1018 = 1; }); await c.evaluate(() => window.__CPM_CAREER.step()); const si = await aspetta(c, '[data-cpm="infermeria1018"]', ms); await c.context().close(); return si; };
ok(await infermeria(12, 20000), 'infortunio a meta\' stagione: l\'infermeria si apre'); ok(!(await infermeria(39, 6000)), 'infortunio nell\'ultima settimana: niente infermeria sotto il gala\'');
ok(!err.length, 'nessun errore in pagina ' + (err[0] || '')); await b.close(); srv.close();
if (ROSSO) { console.log(guai.length >= 5 ? `VERDE braccio rosso regia-2593: ${guai.length} guai trovati` : 'ROSSO braccio rosso regia-2593: non separa'); process.exit(guai.length >= 5 ? 0 : 1); }
console.log(guai.length ? `ROSSO regia-2593 (${guai.length}): ${guai[0]}` : 'VERDE regia-2593'); process.exit(guai.length ? 1 : 0);
