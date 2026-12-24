/* [giro 1351 · PO-1578] Guardiano «i testi dicono i fatti». Misurato in carriere vere (sonda tests/visual/_dump1351 del giro):
   A) la gara della sosta col CT che vale per le qualificazioni, simulata, finiva nelle Notizie e negli avvisi come «Amichevole»
      (accanto a «Qualificazioni Europeo, giornata 1»): qui una carriera vera fino alla prima sosta, e nessun «Amichevole» quella settimana;
   B) le funzioni pure: nome della gara della sosta, andata/ritorno nello storico della Nazionale, avviso del CT;
   C) i punti fermi nel sorgente: eliminazione ai rigori detta anche nella Coppa e nei KO europei simulati, finale vinta = «Coppa vinta»,
      punti delle qualificazioni dal girone vero, niente «ti avrebbe convocato, ma» nella sosta della qualificazione.
   Rosso: CPM_NO_G1351=1 (arma window.__CPM_NO_G1351) → A e B devono fallire. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G1351;
const fail = []; const ok = m => console.log('  ✓ ' + m); const ko = m => { fail.push(m); console.log('  ✗ ' + m); };
const html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
console.log('C) sorgente');
(html.split('const cpPen=!sim.won&&sim.drew&&(cupWon||!_no1351())').length - 1 === 2) ? ok('Coppa simulata: rigori detti anche all\'eliminazione (2 percorsi)') : ko('Coppa simulata: cpPen senza il caso eliminazione');
html.includes('const cpPen=!sim.won&&sim.drew&&(koWon||!_no1351())') ? ok('KO europeo simulato: rigori detti anche all\'eliminazione') : ko('KO europeo simulato: cpPen senza il caso eliminazione');
(html.split('cupRound===4&&!_no1351()?"Coppa vinta":"passi il turno"').length - 1 === 2) ? ok('finale vinta = «Coppa vinta» nelle Notizie (2 percorsi)') : ko('finale vinta scritta «passi il turno»');
html.includes('won?(isChamp&&!_no1351()?"🏆 CAMPIONE":"✅ PASSA"):perso1867(phase==="final","❌ ELIMINATO")}${sim.drew&&!_no1351()?" · ai rigori":""}')/* [giro 1867] la sconfitta in finale e' «finale persa» */ ? ok('KO europeo simulato (Simula): campione e rigori detti') : ko('KO europeo simulato (Simula): finale vinta «PASSA», rigori taciuti');
html.includes('classifica440(_c440n)||[]).find(x=>x.n===_c440n.nation)') ? ok('punti delle qualificazioni dal girone vero') : ko('punti delle qualificazioni contati solo sul ritorno');
html.includes('_em35.phase==="qualificazioni"&&(_em35.qualWeeks||[]).indexOf(weekVal)>=0') ? ok('sosta della qualificazione: niente «ti avrebbe convocato, ma»') : ko('sosta della qualificazione: torna «ti avrebbe convocato, ma»');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([R]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (R) window.__CPM_NO_G1351 = 1;
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Testi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 24, ovr: 84, tutorialDone: true, nationalCaps: 10, popularity: 60,
    club: { id: 'mcy', n: 'FC Manchester', a: 'MCH', p: 98, c: '#6cabdd', c2: '#ffffff', nat: '🏴', lg: 'Premier Division' }, stats: { 'velocità': 84, tecnica: 84, fisico: 84, 'mentalità': 84, tiro: 84, passaggio: 84, dribbling: 84, posizionamento: 84 },
    form: 70, morale: 72, fatigue: 10, contract: { duration: 5, wage: 90000, expiresAtSeason: 6 } } })); }, [ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
console.log('B) funzioni pure');
const B = await page.evaluate(() => { const md = (r) => ({ type: 'national', q440: r, s440: 2, week: 9, competition: `Qualificazioni Europeo · giornata ${r} di 8` });
  const p = { nation: 'Italia', week: 9, season: 2, nationalCaps: 5, cammino440: { tipo: 'Europeo', sT: 2 }, calendar: [{ ...md(5), played: false, opponentName: 'Svizzera' }] };
  const c = convocazione848(p, { tipo: 'national', opp: 'Svizzera' });
  return { a: compNaz1351(md(1), 'Amichevole'), s1: storiaNaz1351(p, md(1), 'Amichevole'), s5: storiaNaz1351(p, md(5), 'Amichevole'), am: compNaz1351({ type: 'national' }, 'Amichevole'), conv: c && (c.avviso || (c.dati && c.dati.avversario)) }; });
/Qualificazioni Europeo/.test(B.a) ? ok('gara della sosta: ' + B.a) : ko('gara della sosta chiamata «' + B.a + '»');
B.s1 === 'Qualif. Europeo (andata)' && B.s5 === 'Qualif. Europeo (ritorno)' ? ok('storico: ' + B.s1 + ' · ' + B.s5) : ko(`storico: «${B.s1}» · «${B.s5}»`);
B.am === 'Amichevole' ? ok('un\'amichevole vera resta «Amichevole»') : ko('amichevole vera chiamata «' + B.am + '»');
/Qualificazioni Europeo/.test(B.conv || '') ? ok('avviso del CT: ' + B.conv) : ko('avviso del CT: «' + B.conv + '»');
console.log('A) carriera vera fino alla prima sosta');
let vista = null;
for (let i = 0; i < 40; i++) {
  const st = await page.evaluate(() => { const C = window.__CPM_CAREER; window.__N1351 = (window.__CPM_NOTIFQ223 || []).length; window.__P1351 = C.snapshot(); return String(C.step()); });
  await sleep(250);
  const r = await page.evaluate((res) => { const C = window.__CPM_CAREER; const n0 = window.__N1351, pre = window.__P1351;
    const p = C.snapshot(); const nq = c => (c.calendar || []).filter(m => m && m.type === 'national' && m.q440 && m.played).length;
    const fatto = nq(p) > nq(pre);
    return { res, fatto: !!fatto, w: pre.week, log: (p.log || []).slice(0, 6), nq: (window.__CPM_NOTIFQ223 || []).slice(n0), }; }, st);
  await page.evaluate(() => window.__CPM_CAREER.dismiss());
  if (process.env.DBG) console.log(r.w, r.res, r.fatto, r.nq.join(' / ').slice(0,200));
  if (r.fatto) { vista = r; break; }
  if (r.res.startsWith('error')) { ko('step: ' + r.res); break; }
}
if (!vista) ko('nessuna gara di qualificazione simulata in 40 passi (non giudicato)');
else { const testi = [...vista.log, ...vista.nq].filter(t => /🏳️/.test(t)); console.log('   settimana ' + vista.w + ': ' + testi.join(' | ').slice(0, 300));
  testi.length ? ok(testi.length + ' testi della gara letti') : ko('nessun testo della gara (non giudicato)');
  testi.some(t => /Amichevole/.test(t)) ? ko('la qualificazione e\' scritta «Amichevole»') : ok('nessun «Amichevole» per la qualificazione');
  testi.some(t => /Qualificazioni/.test(t)) ? ok('la gara porta il nome «Qualificazioni»') : ko('la gara non porta il nome delle qualificazioni'); }
if (errors.length) ko('errori di pagina: ' + errors.join(' | '));
await browser.close(); srv.close();
console.log(`${ROSSO ? 'BRACCIO ROSSO' : 'BRACCIO VERDE'} · ${fail.length ? 'ROSSO: ' + fail.length + ' controlli falliti' : 'VERDE'}`);
process.exit(fail.length ? 1 : 0);
