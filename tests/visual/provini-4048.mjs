#!/usr/bin/env node
/* [giro 4048 · PO-4275, Antonio 31/12 «il risultato dei provini è un po' troppo severo… Non deve essere facilissimo andare nel top club di Serie A in primavera, però nemmeno
   difficilissimo»] LE OFFERTE DEI PROVINI CRESCONO COL TORNEO. A regola su 2.000 giocatori per torneo: sempre tre club diversi, stesse offerte rifacendo il conto, mai le ultime
   quattro Primavere con un torneo normale, grande club (primi cinque) raro con un torneo discreto, possibile con uno buono, certo con uno ottimo, e mai peggio salendo di gol o
   di voto · B schermate vere, dal riepilogo alle offerte: titolo, frase e offerte dicono la stessa cosa nei tre casi (grande, Primavera 1, solo Primavera 2) e la
   schermata non scorre a 360x640. ROSSO (sempre girato, __CPM_NO_G4048 = due club, i piu' deboli): deve cadere. CPM_FOTO=cartella. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const cad = [], ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) cad.push(t); return !!c; };
const R = (...x) => x.map(([goals, assists, rating]) => ({ goals, assists, rating }));
const TORNEI = { scarso: R([0, 0, 6.1], [0, 0, 6], [0, 0, 6.3]), discreto: R([1, 0, 7.4], [0, 1, 6.5], [0, 0, 6.5]), buono: R([1, 0, 7.4], [0, 1, 6.6], [3, 0, 8.1]), 'molto buono': R([1, 1, 8], [1, 1, 7.4], [2, 0, 7.8]), ottimo: R([2, 1, 8.2], [1, 1, 7.6], [2, 0, 7.8]) };
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, b = await launchBrowser();
const EROE = nome => ({ seme1968: 1, name: nome, nation: 'Italia', avatarId: 0, foot: 'R', position: 'Attaccante', age: 16, proStatus: 'u18', season: 1, week: 1, ovr: 62, totalGoals: 0, totalAssists: 0, totalMatches: 0,
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(x => [x, 62])) });
async function apri(busta, rosso) {
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => cad.push('errore di pagina: ' + String(e.message).slice(0, 140)));
  await p.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_RIEPILOGO915 = 1; if (r) window.__CPM_NO_G4048 = 1; if (!sessionStorage.getItem('p4048')) { sessionStorage.setItem('p4048', '1'); localStorage.setItem('cpm-intro-seen', '1'); if (s) localStorage.setItem('cpm-trial-prog', s); } }, [busta, rosso]);
  await p.goto(url + '?filo=1', { waitUntil: 'load', timeout: 120000 }); return p; }
/* dal riepilogo del terzo provino alle offerte, coi tocchi */
async function schermate(nome, res, id, rosso) {
  const p = await apri(JSON.stringify({ ph: 'trial', p: EROE(nome), tn: 2, res, opps: ['t_reg', 't_acc', 't_rap'], slot: 0 }), rosso), t = s => p.$eval(`[data-cpm="${s}"]`, e => e.innerText.replace(/\s+/g, ' '));
  await p.waitForSelector('[data-cpm="provino-post"]', { timeout: 90000 }); await sleep(900); const post = await t('provino-post'); if (FOTO) await p.screenshot({ path: `${FOTO}/${id}-riepilogo.png` });
  await p.tap('[data-cpm="provini-offerte"]'); await p.waitForSelector('[data-cpm="offerte3002"]', { timeout: 60000 }); await sleep(900); if (FOTO) await p.screenshot({ path: `${FOTO}/${id}-offerte.png` });
  const testa = await t('offerte3002'), carte = await p.$$eval('[data-cpm="offerta915"]', e => e.map(x => x.innerText.replace(/\s+/g, ' '))), scorre = await p.$eval('[data-cpm="offerte3002"]', e => e.firstElementChild.scrollHeight - e.firstElementChild.clientHeight);
  await p.context().close(); return { post, testa, carte, scorre }; }
try {
  let p = await apri(''); await p.waitForFunction(() => typeof window.__CPM_OFF4048 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const m = await p.evaluate(T => { const F = window.__CPM_OFF4048, l = [...ALL_U18_CLUBS].sort((a, c) => c.p - a.p).map(c => c.id), out = {}, esempi = {}, N = 2000;
    for (const k in T) { let grande = 0, prim1 = 0, posto = 0, ultimo = 0, guai = 0, max = 0; for (let i = 0; i < N; i++) { const pl = { name: 'Eroe ' + i, nation: 'Italia' }, o = F(pl, T[k]), r = o.map(c => l.indexOf(c.id)).sort((x, y) => x - y);
        if (o.length !== 3 || new Set(r).size !== 3 || r.includes(-1) || JSON.stringify(o.map(c => c.id)) !== JSON.stringify(F(pl, T[k]).map(c => c.id))) guai++;
        const g = r[0] < 5, a = o.some(c => c.lg === 'Primavera 1'); grande += g; prim1 += a; posto += r[0] + 1; ultimo += r[2] + 1; max = Math.max(max, r[2]); const e = k + (g ? '+grande' : a ? '+prim1' : '+prim2'); esempi[e] = esempi[e] || pl.name; }
      out[k] = { grande: +(100 * grande / N).toFixed(1), prim1: +(100 * prim1 / N).toFixed(1), posto: +(posto / N).toFixed(1), ultimo: +(ultimo / N).toFixed(1), max, guai }; }
    /* mai peggio: posto medio dei tre club al crescere di gol e voto */
    const media = res => { let s = 0; for (let i = 0; i < 1500; i++) s += F({ name: 'S' + i, nation: 'Italia' }, res).reduce((x, c) => x + l.indexOf(c.id), 0); return s / 4500; }, gol = [0, 1, 2, 3, 4, 5, 6].map(g => media([{ goals: g, assists: 1, rating: 7 }, { goals: 0, assists: 0, rating: 7 }, { goals: 0, assists: 0, rating: 7 }])), voti = [6, 6.5, 7, 7.5, 8, 8.5].map(v => media([0, 1, 2].map(() => ({ goals: 1, assists: 0, rating: v }))));
    const padre = F({ name: 'Figlio', nation: 'Italia', famiglia: { padre: { vivaioId: l[20] } } }, T.buono); return { out, esempi, gol, voti, padre: padre.length === 3 && padre[0].id === l[20] }; }, TORNEI);
  await p.context().close(); for (const k in m.out) console.log(`    ${k}: grande club ${m.out[k].grande}% · Primavera 1 ${m.out[k].prim1}% · il migliore e' in media ${m.out[k].posto}° su 36, il terzo ${m.out[k].ultimo}°`);
  const o = m.out; ok(Object.values(o).every(x => !x.guai), 'A sempre tre club diversi, gli stessi rifacendo il conto');
  ok(o.discreto.max < 32 && o.buono.max < 32, 'A con un torneo normale mai le ultime quattro'); ok(o.discreto.prim1 > 50 && o.discreto.grande < 5, 'A torneo discreto: spesso Primavera 1, quasi mai una grande');
  ok(o.buono.grande >= 15 && o.buono.grande <= 35, 'A torneo buono (4 gol, media 7,4): grande club possibile'); ok(o['molto buono'].grande > o.buono.grande + 8 && o['molto buono'].grande < 80, 'A torneo molto buono: probabile, non garantito'); ok(o.ottimo.grande === 100, 'A torneo ottimo (5 gol, media 7,9): grande club sicuro');
  ok(o.scarso.grande === 0, 'A torneo scarso: nessuna grande'); ok([m.gol, m.voti].every(s => s.every((x, i) => !i || x <= s[i - 1] + 0.05)), 'A piu\' gol o voto piu\' alto non peggiorano mai le offerte'); ok(m.padre, 'A il club del padre resta in testa, tre offerte in tutto');
  for (const [id, k, re, forte] of [['grande', 'buono+grande', /ti cercheranno tre club, c'è anche una grande/, true], ['primavera1', 'buono+prim1', /ti cercheranno tre club, anche di Primavera 1/, false], ['primavera2', 'discreto+prim2', /ti cercheranno tre club di Primavera 2/, false]]) {
    const s = await schermate(m.esempi[k], TORNEI[k.split('+')[0]], id), lega = s.carte.some(x => /Primavera 1/.test(x));
    console.log(`    ${id}: ${s.carte.map(x => x.split(' Primavera')[0]).join(' | ')}`);
    ok(s.carte.length === 3 && re.test(s.post) && /I club più forti ti vogliono/.test(s.post) === forte && /C'è anche una grande/.test(s.testa) === forte && lega === (id !== 'primavera2') && s.scorre <= 1, `B ${id}: titolo, frase e offerte coerenti, niente da scorrere (${s.scorre})`); }
  const r = await schermate('Eroe 1', TORNEI.buono, 'rosso', true); ok(r.carte.length === 2 && r.carte.every(x => /Primavera 2/.test(x)), 'ROSSO cade: con lo stesso torneo buono prima arrivavano ' + r.carte.map(x => x.split(' Primavera')[0]).join(' e '));
} catch (e) { cad.push('interrotto: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); for (const x of cad) console.log('  ✗ ' + x);
console.log(cad.length ? '✗ provini-4048' : '✓ provini-4048'); process.exit(cad.length ? 1 : 0);
