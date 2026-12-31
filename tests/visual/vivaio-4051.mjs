#!/usr/bin/env node
/* [giro 4051 · PO-4278] GUARDIANO «I PRIMI PASSI»: la stagione in Primavera e' un racconto.
   A ogni momento, nelle tre case (fuori, casa, estero), ha testo intero, due o piu' scelte, titolo; la mamma non vive in convitto e chi e' a casa non telefona a casa.
   B quattro stagioni vere, settimana per settimana, scegliendo a schermo: almeno 12 momenti, quattro nelle prime sei settimane, mai due uguali, mai piu' di quattro
     settimane vissute senza un momento, il sogno e il compagno restano nel salvataggio, la notte della firma riprende il sogno.
   C il Profilo mostra sogno e momenti; un professionista non vede niente di tutto questo; un salvataggio senza i campi nuovi funziona.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G4051) = nessun racconto: buono solo se trova i guai. CPM_FOTO=<cartella>. */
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
  await page.addInitScript(([r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G4051 = 1; }, [ROSSO]);
  const url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, su = () => page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, null, { timeout: 120000 });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await su();
  await page.evaluate(([p, club]) => { const c = [...U18_CLUBS, ...U18_CLUBS_P2].find(x => x.id === club); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { ...p, club: c } })); }, [p, club]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await su();
  await page.getByText(/CONTINUA|CONTINUE/i).first().click({ timeout: 15000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  return page;
}
const C = (p, k, ...a) => p.evaluate(([k, a]) => window.__CPM_CAREER[k](...a), [k, a]);
async function funzione() {
  const page = await apri(eroe('Prova Funzione', 60), 'milan');
  const r = await page.evaluate(() => { const P = window.__CPM_P4051, s = window.__CPM_CAREER.snapshot(), g = [], n = {}, altro = [...U18_CLUBS, ...U18_CLUBS_P2].find(c => c.id !== s.club.id);
    const case3 = { fuori: { dreamClub: null }, casa: { dreamClub: { id: s.club.id, n: s.club.n } }, estero: { nation: 'Brasile', dreamClub: { id: altro.id, n: altro.n } } };
    for (const [k, x] of Object.entries(case3)) { const b = { ...s, impulseSeen: {}, regia2593: null, injured: false, ...x }; n[k] = {};
      if (P.dati(b).dove !== k) g.push(k + ' letta come ' + P.dati(b).dove);
      for (const im of P.L) { let t = '', c = [], w0 = 0; for (let w = im.viv4051.da; w <= im.viv4051.a && !t; w++) { const p = { ...b, week: w, calendar: [{ week: w, opponentName: 'Virtus Prova', isHome: true }], impMem: { wi_viv_auto: { c: 0 }, wi_viv_scuola: { c: 0 } }, sogno4051: { id: 'gol' } }; if (im.cond(p)) { t = im.f2457(p); c = im.scelte4051(p); w0 = w; if (im.cond({ ...p, impulseSeen: { [im.id]: 1 } })) g.push(im.id + ' torna due volte'); if (im.cond({ ...p, proStatus: 'pro' })) g.push(im.id + ' da professionista'); if (im.cond({ ...p, injured: true })) g.push(im.id + ' da infortunato'); } }
        if (!(t.length > 60) || /undefined|NaN|null|\{|\bfalse\b/.test(t) || c.length < 2 || !im.tit4051 || c.some(q => !q.ef || !q.txt)) g.push(`${k}/${im.id}: «${t}» ${c.length} scelte`); if (k === 'casa' && /convitto\. Due letti|chiamata della domenica|Luci spente|aereo/.test(t)) g.push('a casa ma lontano: ' + im.id); if (k === 'casa' && c.some(q => /Chiamo casa: «Tutto/.test(q.txt))) g.push('a casa ma telefona'); n[k][im.id] = w0; } }
    { const g0 = P.L.find(x => x.id === 'wi_viv_sogno'), z = (n, w, x = {}) => g0.cond({ ...s, week: w, injured: false, sogno4051: undefined, impulseSeen: n ? { wi_viv_sogno: n } : {}, ...x }); if (!z(0, 3) || !z(1, 4) || !z(2, 20) || z(3, 6) || z(1, 4, { sogno4051: { id: 'gol' } })) g.push('sogno chiuso senza risposta: non si richiede bene'); }
    const so = P.sogni({ ...s, dreamClub: { id: altro.id } }); if (so.map(x => x.id).join() !== 'squadra,nazionale,famiglia,gol' || P.sogni({ ...s, dreamClub: null }).length !== 3) g.push('sogni');
    return { g, n: P.L.length, w: n.fuori, palle: P.palle(s), usato: P.scegli({ ...s, week: 2, impulseSeen: {}, regia2593: null }) }; });
  ok(!r.g.length && r.n >= 15, `${r.n} momenti per tre case, testi interi e coerenti ${r.g.slice(0, 4).join(' · ')}`); ok(r.palle && r.palle.opp, `la serata da raccattapalle e' una gara vera della prima squadra: settimana ${r.palle && r.palle.w}, ${r.palle && r.palle.opp}`); ok(!!r.usato, 'alla seconda settimana il racconto e\' partito');
  await page.close();
}
async function stagione(nome, p, club, casa) {
  const page = await apri(p, club), visti = [], vissute = new Set(); let doppie = 0;
  for (let i = 0; i < 230; i++) {
    const s = await page.evaluate(() => { const c = window.__CPM_CAREER, s = c.snapshot(), f = c.finestra2393(); return { sch: c.screen(), w: s.week, vis: s.weekLived, inf: !!s.injured, f, dlg: document.querySelectorAll('[role="dialog"]').length }; });
    if (s.sch === 'proTransition') break; if (s.sch === 'seasonAwards' || s.sch === 'seasonEnd') { await C(page, 'startNewSeason').catch(() => {}); await sleep(700); continue; }
    if (s.f) { if (s.dlg > 1) doppie++; if (/^wi_viv_/.test(s.f.id || '')) { if (!visti.length || visti[visti.length - 1][1] !== s.f.id.slice(7)) visti.push([s.w, s.f.id.slice(7), s.f.txt]);
        if (FOTO) { await sleep(500); await page.screenshot({ path: `${FOTO}/${nome}-${String(s.w).padStart(2, '0')}-${s.f.id.slice(7)}.png` }); } }
      if (s.f.n) await C(page, 'scegli', visti.length % 2); else await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(90); continue; }
    if (s.vis && !s.inf) vissute.add(s.w);
    await page.evaluate(async () => { try { window.__CPM_CAREER.step(); } catch (e) {} const t = ms => new Promise(r => setTimeout(r, ms)); await t(180); await t(0); await t(20); }); /* attesa sull'orologio della pagina: la finestra si apre 50 ms dopo, e sotto carico un'attesa da fuori la chiudeva prima di vederla */ const f = await C(page, 'finestra2393'); if (!f) await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  }
  const s = await C(page, 'snapshot'), W = visti.map(v => v[0]); console.log(`  ${nome}: ${visti.map(v => v[0] + ' ' + v[1]).join(' · ')} (settimana ${s.week})`);
  let buco = 0, corrente = 0; for (let w = 2; w <= 38; w++) { corrente = W.includes(w) ? 0 : corrente + (vissute.has(w) ? 1 : 0); buco = Math.max(buco, corrente); }
  ok(visti.length >= 12 && W.filter(w => w <= 7).length >= 4, `${nome}: ${visti.length} momenti, ${W.filter(w => w <= 7).length} nelle prime settimane`); ok(new Set(visti.map(v => v[1])).size === visti.length, `${nome}: nessuno si ripete`); ok(buco <= 4 && vissute.size > 20, `${nome}: al massimo ${buco} settimane vissute di fila senza un momento (${vissute.size} vissute)`); ok(!doppie, `${nome}: una finestra alla volta (${doppie})`);
  const v = visti.find(x => x[1] === 'vigilia'); ok(s.sogno4051 && s.sogno4051.id && s.sogno4051.s && s.sogno4051.p.compagno && v && /quella sera/.test(v[2]) && v[2].includes(s.sogno4051.p.compagno.split(' ')[0]), `${nome}: il sogno resta («${s.sogno4051 && s.sogno4051.s}», ${s.sogno4051 && s.sogno4051.p.compagno}) e torna la notte della firma`);
  const sch = await C(page, 'screen'); if (sch === 'proTransition') { await sleep(1200); ok(await page.evaluate(() => !!document.querySelector('[data-cpm="sogno4051"]')), `${nome}: il sogno sta sulla schermata della firma`); if (FOTO) await page.screenshot({ path: `${FOTO}/${nome}-firma.png`, fullPage: true }); } else ok(false, `${nome}: non arriva alla firma (${sch})`);
  await page.close(); return s;
}
async function profilo(nome, x) {
  const page = await apri(eroe('Prova Profilo', 60, { week: 20, ...x }), 'milan'); await C(page, 'goTab', 'profile').catch(() => {}); await sleep(1200); await page.evaluate(() => { const t = [...document.querySelectorAll('.cpm-nav-tabs button')][1]; if (t) t.click(); }); for (const k of ['attributi', 'ruolo']) { await page.waitForSelector(`[data-porta="${k}"]`, { timeout: 20000 }).catch(() => {}); if (FOTO) await page.screenshot({ path: `${FOTO}/profilo-${nome}-${k}.png` }); await page.evaluate(k => { const e = document.querySelector(`[data-porta="${k}"]`); if (e) e.click(); }, k); await sleep(700); }
  const r = await page.evaluate(() => { const q = document.querySelector('[data-cpm="passi4051"]'); return { s: !!document.querySelector('[data-cpm="sogno4051"]'), n: q ? q.children.length - 1 : 0, largo: document.documentElement.scrollWidth <= innerWidth + 1, l: document.body.innerText.length }; });
  if (FOTO) { await page.evaluate(() => { const e = document.querySelector('[data-cpm="primavera4050"]'); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(400); await page.screenshot({ path: `${FOTO}/profilo-${nome}.png` }); } await page.close(); return r;
}
const E = (n, o = 60, x = {}) => eroe(n, o, x);
try {
  if (ROSSO) await stagione('fuori', E('Bruno Prova'), 'cre');
  else {
    const giro = [() => stagione('fuori', E('Fulvio Prova'), 'cre'), () => stagione('casa', E('Casimiro Prova', 62, { dreamClub: { id: 'milan', n: 'AC Milano' } }), 'milan'), () => stagione('estero', E('Edu Prova', 56, { nation: 'Brasile' }), 'cre'), () => stagione('forte', E('Forte Prova', 72, { coachTrust: 80, form: 80, dreamClub: { id: 'inter', n: 'Inter' } }), 'milan')];
    await Promise.all([funzione(), ...giro.map(f => f())]);
    const d = [['notte', 'La prima notte', 2], ['sogno', 'Cosa vuoi diventare?', 3]].map(([k, h, w]) => ({ season: 1, week: w, type: 'story', e: '🌱', viv4051: k, headline: h, body: 'Prova' }));
    const [a, z] = await Promise.all([profilo('racconto', { diary: d, sogno4051: { id: 'gol', s: 'Segnare davanti a uno stadio pieno', p: { compagno: 'Ugo Prova' } } }), profilo('vecchio', {})]);
    ok(a.s && a.n === 2 && a.largo, 'il Profilo mostra il sogno e i momenti vissuti'); ok(!z.s && !z.n && z.l > 200, 'un salvataggio senza i campi nuovi si apre come prima');
  }
} catch (e) { ok(false, 'eccezione: ' + String(e.message).slice(0, 200)); }
ok(!err.length, 'nessun errore in pagina ' + [...new Set(err)].slice(0, 2).join(' | '));
await b.close(); srv.close();
if (ROSSO) { const s = guai.length >= 3 && guai.some(g => /0 momenti/.test(g)); console.log(s ? `VERDE braccio rosso vivaio-4051: ${guai.length} guai trovati` : 'ROSSO braccio rosso vivaio-4051: non separa'); process.exit(s ? 0 : 1); }
console.log(guai.length ? `ROSSO vivaio-4051 (${guai.length}): ${guai.join(' · ')}` : 'VERDE vivaio-4051'); process.exit(guai.length ? 1 : 0);
