#!/usr/bin/env node
/* [giro 4049 · PO-4276, Antonio 31/12/2026 «Volti secondo la nazione»] IL VOLTO SEGUE LA NAZIONE, MA NESSUN PAESE HA UNA FACCIA SOLA.
   A ogni volto ha il suo gruppo d'aspetto e il suo file. B 400 nomi per gruppo di nomi: aspetti attesi in maggioranza, mai uno solo (salvo Africa e Asia orientale), almeno 40 volti diversi; i gruppi nuovi (I Messico e Ande, R Marocco ed Egitto) si vedono.
   C stesso nome, stesso volto da compagno e da avversario. D carriera gia' cominciata (salvataggio vero di prova): rosa, compagni e rivale tengono la faccia di prima, eroe compreso; chi non
   conosce segue la nazione; migrazione idempotente. E doppioni negli undici dei club non piu' di prima. Rosso __CPM_NO_G4049: il sorteggio di prima, B deve fallire.
   Uso: node volti-nazione-4049.mjs (~5 s) */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const R = new URL('../../', import.meta.url).pathname, guai = [], no = m => guai.push(m), fx = JSON.parse(fs.readFileSync(R + 'tests/visual/fixtures/italia-s5-1868.json', 'utf8'));
const srv = await startServer(), b = await launchBrowser();
const giro = async rosso => { const x = await b.newContext(), p = await x.newPage(); await installCdnRoutes(x); if (rosso) await p.addInitScript(() => { window.__CPM_NO_G4049 = 1; });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await p.evaluate(() => _caricaVolti23()); await p.waitForFunction(() => VOLTI23.idx);
  const r = await p.evaluate(fx => { const v = (n, t) => voltoId23(t || 'avversario', n), gr = n => n > 1172 ? 'R' : n > 1148 ? 'I' : n > 1000 ? 'A' : VISTA4276[n - 1], o = { nomi: {}, cambia: 0, doppi: 0 };
    o.senza = VOLTI23.idx.g.filter(q => !/[NEMLXBAIR]/.test(gr(q.n) || '')).map(q => q.n); o.file = VOLTI23.idx.g.map(q => q.f); o.asia = VOLTI23.idx.g.filter(q => q.n > 1000).length;
    for (const [k, P] of Object.entries({ ...NAME_BY_NAT, ...NOMI_NAZ713 })) { const c = {}, S = new Set(); for (let i = 0; i < 400; i++) { const nm = P.first[(i * 7 + (i / P.first.length | 0)) % P.first.length] + ' ' + P.last[(i * 11 + (i / P.last.length | 0)) % P.last.length], n = v(nm); if (n !== v(nm, 'giocatore')) o.cambia++; S.add(n); c[gr(n)] = (c[gr(n)] || 0) + 1; } o.nomi[k] = { c, diversi: S.size }; }
    for (const c of CLUBS) if (new Set(generateTeamRoster(c, 3, true).slice(0, 11).map(q => v(q.name))).size < 11) o.doppi++;
    /* F [giro 4146 · PO-4373]: undici delle Nazionali con due facce uguali, stagioni 1-20; col rosso __CPM_NO_G4146 devono tornare */
    const nat = () => { let d = 0; for (let s = 1; s <= 20; s++) for (const c of Object.values(NAT_CLUB_DATA)) if (new Set(generateTeamRoster(c, s, true).slice(0, 11).map(q => v(q.name))).size < 11) d++; return d; };
    o.naz = nat(); window.__CPM_NO_G4146 = 1; o.nazRosso = nat(); window.__CPM_NO_G4146 = 0;
    /* D: la stessa persona prima e dopo l'aggiornamento */
    const M = migratePlayer(fx).player, N = migratePlayer(M).player, chi = [...generateTeamRoster(fx.club, fx.season, true).map(q => q.name), ...(fx.teammates || []).map(q => q.name), fx.rival && fx.rival.name].filter(Boolean);
    const tutti = p => { pubblicaEroe23(p); return chi.map(n => v(n, 'giocatore')).concat(chi.map(n => v(n, 'avversario')), v('eroe-1', 'giocatore'), v(fx.name, 'giocatore')); };
    o.noti = (M.volti4276 || []).length; o.idem = JSON.stringify(M.volti4276) === JSON.stringify(N.volti4276); o.chi = chi.length; o.dopo = tutti(M);
    const ign = generateTeamRoster(Object.values(NAT_CLUB_DATA).find(c => c.id === 'sen-nt'), 1, true).map(q => q.name).filter(n => !(M.volti4276 || []).includes(_slugVolto(n))); o.ignoti = ign.length; o.ignotiB = ign.filter(n => gr(v(n)) === 'B').length;
    window.__CPM_NO_G4049 = 1; o.prima = tutti(fx); return o; }, fx); await x.close(); return r; };
const [V, K] = await Promise.all([giro(false), giro(true)]); await b.close(); srv.close();
const q = (r, k, g) => { const c = r.nomi[k].c; return [...g].reduce((a, x) => a + (c[x] || 0), 0) / 400; };
const ATTESI = [['🇮🇹', 'MEL', .85], ['🇪🇸', 'MEL', .85], ['nordico', 'NE', .75], ['slavo', 'NE', .7], ['🇩🇪', 'NEM', .75], ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'NE', .5], ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'BX', .2], ['🇫🇷', 'BXL', .4], ['🇧🇷', 'XB', .45], ['🇧🇷', 'ML', .3], ['🇦🇷', 'MEL', .9], ['🇹🇷', 'ML', .85], ['arabo', 'RLMX', .95], ['arabo', 'R', .4], ['africa', 'BX', .95], ['andino', 'IXL', .7], ['andino', 'I', .38], ['caraibico', 'XB', .6], ['messicano', 'ILX', .7], ['messicano', 'I', .28]];
const falle = r => ATTESI.filter(([k, g, m]) => q(r, k, g) < m).map(([k, g, m]) => `${k} ${g} ${(q(r, k, g) * 100).toFixed(0)}% (minimo ${m * 100}%)`);
if (V.senza.length) no('A: volti senza gruppo ' + V.senza.slice(0, 8)); for (const f of V.file) if (!fs.existsSync(R + 'assets/portraits/ai/' + f)) no('A: manca il ritratto ' + f);
falle(V).forEach(m => no('B: ' + m)); for (const k in V.nomi) { const { c, diversi } = V.nomi[k]; if (!/^(africa|giappone|corea)$/.test(k) && Object.keys(c).length < 3) no(`B: ${k} ha un aspetto solo`); if (diversi < 40) no(`B: ${k} usa solo ${diversi} volti`); }
if (!V.asia) no('B: mancano i volti di Giappone e Corea del Sud'); else for (const k of ['giappone', 'corea']) if (q(V, k, 'A') < 1) no(`B: ${k} ${(q(V, k, 'A') * 100).toFixed(0)}% di volti dell'Asia orientale`);
if (V.cambia) no(`C: ${V.cambia} nomi cambiano faccia fra compagno e avversario`);
const diversi = V.dopo.filter((n, i) => n !== V.prima[i]).length; if (diversi) no(`D: ${diversi} volti noti su ${V.dopo.length} sono cambiati`); if (V.noti < 20 || V.noti > 600) no(`D: nomi noti ${V.noti}`); if (!V.idem) no('D: migrazione non idempotente'); if (!V.ignoti || V.ignotiB / V.ignoti < .9) no('D: chi non si conosce non segue la nazione');
if (V.doppi > K.doppi * 1.25 + 3) no(`E: doppioni negli undici ${V.doppi}, prima ${K.doppi}`);
if (V.naz > 3) no(`F: ${V.naz} undici di Nazionale su 640 con due facce uguali: rifare la tabella, node tools/volti-doppi-4146.mjs --scrivi`); if (V.nazRosso < 30) no(`F rosso: il difetto non si vede (${V.nazRosso})`);
console.log(`F Nazionali con doppioni: ${V.naz} su 640, rosso ${V.nazRosso}, prima dei volti per nazione ${K.naz}`);
console.log(`verde: ${Object.entries(V.nomi).map(([k, r]) => k + ' ' + JSON.stringify(r.c).replace(/["{}]/g, '') + ' (' + r.diversi + ')').join(' · ')}`);
console.log(`D noti ${V.noti}, controllati ${V.dopo.length}, cambiati ${diversi} · ignoti ${V.ignotiB}/${V.ignoti} · E doppioni ${V.doppi} (prima ${K.doppi}) · volti asiatici ${V.asia}`);
console.log(`rosso: ${falle(K).length} attese mancate su ${ATTESI.length}`); if (falle(K).length < 8) no('rosso: il difetto non si vede');
console.log(guai.length ? '❌ volti-nazione-4049\n  · ' + guai.join('\n  · ') : '✅ volti-nazione-4049: il volto segue la nazione, con varieta\' (rosso confermato)'); process.exit(guai.length ? 1 : 0);
