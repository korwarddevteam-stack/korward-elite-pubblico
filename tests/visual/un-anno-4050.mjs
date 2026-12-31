#!/usr/bin/env node
/* [giro 4050 · PO-4277] GUARDIANO «UN ANNO SOLO DI PRIMAVERA»: poi sempre professionisti.
   A le proposte di giugno, la funzione della schermata, su tutti i club della Primavera e tre livelli di stagione: mai «resta in Primavera»;
     sempre una proposta di seconda serie del suo Paese con posto da titolare; chi ha convinto ha per prima la prima squadra, gli altri la
     seconda serie; nessuna etichetta di bocciatura; le stesse proposte a ogni lettura.
   B tre carriere vere (ottima, media, brutta) dalla settimana 2: la stagione intera, le proposte, il tocco su «Accetta», dieci settimane da professionista.
   C un salvataggio gia' al secondo anno lo finisce e poi passa.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G4050) = il secondo anno torna: buono solo se trova i guai. CPM_FOTO=<cartella> per le foto (filo acceso). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), err = [];
const stats = v => Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v]));
const eroe = (nome, ovr, x = {}) => ({ name: nome, nation: 'Italia', avatarId: 0, proStatus: 'u18', isU18: true, season: 1, week: 2, u18Seasons: 0, weekLived: false, age: 17, ovr, tutorialDone: true, position: 'ATT', foot: 'R', stats: stats(ovr), form: 65, morale: 62, fatigue: 10,
  coachTrust: 60, popularity: 9, matchHistory: [], goals: 0, assists: 0, matches: 0, contract: null, estateSeason955: 1, campDone: true, presidentModalSeason: 1, jerseyNumSeason: 1, drawSeen: 1, mercatoSeen: 1, presentSeason: 1, ...x });
async function apri(p, club) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 })).newPage(); page.on('pageerror', e => err.push(e.message.slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(([r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G4050 = 1; }, [ROSSO]);
  const url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, su = () => page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, null, { timeout: 120000 });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await su();
  await page.evaluate(([p, club]) => { const c = [...U18_CLUBS, ...U18_CLUBS_P2].find(x => x.id === club); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { ...p, club: c } })); }, [p, club]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await su();
  await page.getByText(/CONTINUA|CONTINUE/i).first().click({ timeout: 15000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  return page;
}
/* ---------- A ---------- */
{
  const page = await apri(eroe('Prova Funzione', 60), 'milan');
  const r = await page.evaluate(() => {
    const L = { ottimo: { ovr: 70, goals: 16, matches: 32 }, medio: { ovr: 62, goals: 6, matches: 26 }, brutto: { ovr: 55, goals: 1, matches: 12 } }, out = {}, B = LEAGUE_PAIRS[0][1];
    for (const [k, v] of Object.entries(L)) { const t = { n: 0, resta: 0, senzaB: 0, prima: 0, primaB: 0, boccia: 0, cambia: 0, dup: 0, vuoti: 0, buchi: 0, estera: 0, es: null };
      for (const club of [...U18_CLUBS, ...U18_CLUBS_P2]) for (const nome of ['Ada', 'Bruno']) { t.n++; const p = { name: nome, nation: 'Italia', season: 1, age: 17, u18Seasons: 1, club, stats: {}, ...v }, g = generateProContracts(p), o = g.offers;
        if (JSON.stringify(g) !== JSON.stringify(generateProContracts(p))) t.cambia++; if (o.some(x => x.isStayU18)) t.resta++;
        const b = o.find(x => x.serieB4050); if (!b || b.club.lg !== B || b.promesso4050 !== 'titolare' || b.club.id === club.id) t.senzaB++; if (o[0].isMain && o[0].id === 'same_pro') t.prima++; if (o[0].isMain && o[0].serieB4050) t.primaB++;
        if (o.some(x => x.isNonConfirmed || /svincolo/i.test(x.contractType))) t.boccia++; if (new Set(o.map(x => x.club.id)).size !== o.length) t.dup++; if (o.length < 3) t.vuoti++; if (o.some(x => !(x.wage > 0) || !(x.duration > 0) || !CLUBS.some(c => c.lg === x.club.lg))) t.buchi++;
        const e = o.find(x => x.id === 'external'); if (k !== 'ottimo' && e && !LEAGUE_PAIRS.some(q => q[1] === e.club.lg)) t.estera++; if (!t.es) t.es = o.map(x => `${x.club.n} (${x.club.lg}) ${x.role} ${x.wage}€/sett ${x.duration}s`); }
      out[k] = t; } return out; });
  for (const [k, t] of Object.entries(r)) { console.log(`  ${k}: ${t.es.join(' | ')}`);
    ok(!t.resta, `${k}: mai «resta in Primavera» (${t.resta}/${t.n})`); ok(!t.senzaB, `${k}: sempre un posto da titolare in Lega B (manca ${t.senzaB}/${t.n})`);
    ok(k === 'ottimo' ? t.prima === t.n : t.primaB === t.n, `${k}: la prima proposta e' ${k === 'ottimo' ? 'la prima squadra' : 'la Lega B'} (${k === 'ottimo' ? t.prima : t.primaB}/${t.n})`);
    ok(!t.boccia && !t.cambia && !t.dup && !t.vuoti && !t.buchi && !t.estera, `${k}: nessuna bocciatura, proposte ferme, club diversi, almeno tre, dati interi (${[t.boccia, t.cambia, t.dup, t.vuoti, t.buchi, t.estera]})`); }
  await page.close();
}
/* ---------- B e C ---------- */
const C = (p, k, ...a) => p.evaluate(([k, a]) => window.__CPM_CAREER[k](...a), [k, a]);
async function carriera(nome, p, club, atteso) {
  console.log(`— ${nome}`); const page = await apri(p, club), S0 = p.season; let sch = '', arr = false;
  for (let i = 0; i < 160 && !arr; i++) {
    sch = await C(page, 'screen'); if (sch === 'proTransition') { arr = true; break; }
    if (sch === 'seasonAwards' || sch === 'seasonEnd') { await C(page, 'startNewSeason').catch(() => {}); await sleep(900); continue; }
    await C(page, 'step').catch(() => {}); await sleep(140); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  }
  const q = await C(page, 'snapshot'); ok(arr, `${nome}: la stagione finisce sulla schermata delle proposte (${sch}, S${q.season} W${q.week}, OVR ${q.ovr}, ${q.matches} gare, ${q.goals} gol)`); if (!arr) { await page.close(); return; }
  await sleep(1500); const v = await page.evaluate(() => ({ t: document.body.innerText, e: (document.querySelector('[data-cpm="esito4050"]') || { dataset: {} }).dataset.esito || '', largo: document.documentElement.scrollWidth <= innerWidth + 1 }));
  if (FOTO) await page.screenshot({ path: `${FOTO}/proposte-${nome}.png`, fullPage: true });
  ok(!/Resta in Primavera|Non confermato|Limite massimo|di 2\b/.test(v.t) && /Accetta/.test(v.t) && v.largo, `${nome}: a schermo nessun secondo anno e nessuna bocciatura, niente scorrimento di lato`);
  ok(v.e === atteso, `${nome}: il racconto e' «${v.e}» (atteso ${atteso})`);
  await page.getByRole('button', { name: /Accetta/ }).first().click(); await sleep(1500);
  for (let i = 0; i < 8 && await C(page, 'screen') === 'clubPresentation'; i++) { const x = page.getByRole('button', { name: /inizia la tua storia|continua|avanti|salta/i }).first(); if (await x.isVisible().catch(() => false)) await x.click().catch(() => {}); await sleep(900); }
  const s = await C(page, 'snapshot'), inB = s.club && s.club.lg === 'Lega B';
  ok(s.proStatus === 'pro' && !s.isU18 && s.season === S0 + 1 && s.proSeason === s.season && !s.loan && s.contract && s.contract.duration >= 1, `${nome}: professionista ${s.club && s.club.n} (${s.club && s.club.lg}), stagione ${s.season}, contratto ${s.contract && s.contract.duration} stagioni`);
  if (atteso === 'seconda') ok(inB && s.squadRole === 'titolare' && s.ruoloPromesso94 && s.ruoloPromesso94.s === s.season && s.coachTrust >= 65, `${nome}: titolare in Lega B (${s.squadRole}, fiducia ${s.coachTrust})`);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  if (FOTO) { await C(page, 'goTab', 'dashboard'); await sleep(1500); await page.screenshot({ path: `${FOTO}/home-pro-${nome}.png` }); }
  for (let i = 0; i < 90; i++) { const x = await C(page, 'snapshot'); if (x.week >= 14) break; await C(page, 'step').catch(() => {}); await sleep(140); await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); }
  const f = await C(page, 'snapshot'), cl = (f.standings || []); console.log(`  ${nome}: W${f.week}, ruolo ${f.squadRole}, ${f.matches} gare, ${f.goals} gol, OVR ${f.ovr}`);
  ok(f.week >= 14 && f.matches >= 3 && cl.length >= 16 && cl.length <= 20 && cl.some(t => t.id === f.club.id), `${nome}: le prime settimane da professionista si giocano (settimana ${f.week}, ${f.matches} gare, ${cl.length} squadre)`);
  if (atteso === 'seconda') ok(f.squadRole !== 'riserva' && f.squadRole !== 'primavera', `${nome}: la promessa del posto regge (${f.squadRole})`);
  await page.close();
}
try {
  if (ROSSO) await carriera('brutta', eroe('Bruno Prova', 53), 'cre', 'seconda');
  else {
    await Promise.all([/* quattro carriere insieme, ognuna nella sua pagina */
      carriera('ottima', eroe('Olmo Prova', 72, { coachTrust: 80, form: 80 }), 'milan', 'prima'),
      carriera('media', eroe('Mino Prova', 54), 'milan', 'seconda'),
      carriera('brutta', eroe('Bruno Prova', 50, { form: 45, morale: 45, coachTrust: 40 }), 'cre', 'seconda'),
      carriera('secondo-anno', eroe('Dino Prova', 58, { season: 2, u18Seasons: 1, week: 30, age: 18, estateSeason955: 2, presidentModalSeason: 2, jerseyNumSeason: 2, drawSeen: 2, mercatoSeen: 2, presentSeason: 2 }), 'cre', 'seconda')]);
  }
} catch (e) { ok(false, 'eccezione: ' + String(e.message).slice(0, 200)); }
ok(!err.length, 'nessun errore in pagina ' + [...new Set(err)].slice(0, 2).join(' | '));
await b.close(); srv.close();
if (ROSSO) { const s = guai.length >= 4 && guai.some(g => /resta in Primavera/.test(g)); console.log(s ? `VERDE braccio rosso un-anno-4050: ${guai.length} guai trovati` : 'ROSSO braccio rosso un-anno-4050: non separa'); process.exit(s ? 0 : 1); }
console.log(guai.length ? `ROSSO un-anno-4050 (${guai.length}): ${guai.join(' · ')}` : 'VERDE un-anno-4050'); process.exit(guai.length ? 1 : 0);
