#!/usr/bin/env node
/* [giro 965 · PO-1168, rifacimento del pezzo 2 del giro 881] GUARDIANO: LA VERIFICA DEL COMPITO DEL MISTER.
   Salvataggio S12 (fixtures/save-190-s12-ovr93.json, titolo tenuto aperto come in bordocampo-876): settimana 38, big match → il compito
   si assegna da solo (window.__CPM_BC876=1, corpi spenti: qui non si giudica la scena). Poi la fine VERA di una gara di campionato
   (onMatchEnd, hook __CPM_CAREER.fine965) col risultato chiesto, una pagina nuova per braccio.
   VERDE  ok     : risultato che rispetta il compito → fiducia +4, compito876.esito.ok=true, una voce 🎯 nel diario, una riga nel registro,
                   l'avviso accodato («rispettato»); la stessa fine ripassata (il recupero dopo una chiusura) NON conta due volte.
   VERDE  ko     : risultato che lo manca → fiducia −1, esito.ok=false, avviso «mancato».
   VERDE  panca  : voto 0 (non sei entrato) → fiducia invariata, esito.ok=null, avviso «non giudicato».
   ROSSO  window.__CPM_NO_G965 col risultato che lo rispetta: nessun esito, fiducia invariata, nessuna voce. Errori di pagina = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
{ const pl = save.player || save; const A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
{ const pl = save.player || save; pl.coachTrust = 60; }/* la fiducia del salvataggio e' 100: al tetto il +4 non si vedrebbe */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const risultato = (c, tipo) => { const V = (c && c.ver) || {};
  if (tipo === 'ok') return { goals: Math.max(V.goals || 0, V.ga || 0), assists: V.assists || 0, rating: V.rating ? V.rating + 0.1 : 6.4 };
  if (tipo === 'ko') return { goals: 0, assists: 0, rating: V.rating ? V.rating - 0.6 : 6.4 };
  return { goals: 0, assists: 0, rating: 0, minutesPlayed: 0 }; };
async function braccio(nome, tipo, flag) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, f]) => { window.__CPM_BC876 = 1; window.__CPM_GLB = false; if (f) window[f] = 1; localStorage.setItem('cpm-glb', '0'); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, flag || null]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(800);
  const R = { nome, tipo };
  try { await page.waitForFunction(() => { const c = window.__CPM_CAREER.compito876(); return c && c.id; }, null, { timeout: 20000 }); } catch (e) {}
  R.c0 = await page.evaluate(() => window.__CPM_CAREER.compito876());
  await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /Ricevuto, mister/.test(q.textContent || '')); if (x) x.click(); }); await sleep(600);
  R.s0 = await page.evaluate(() => window.__CPM_CAREER.stato965());
  await page.evaluate(() => { window.__CPM_NOTIFQ223 = []; });
  R.r = risultato(R.c0, tipo);
  R.f1 = await page.evaluate(r => window.__CPM_CAREER.fine965(r), R.r); await sleep(1500);
  R.s1 = await page.evaluate(() => window.__CPM_CAREER.stato965());
  R.f2 = await page.evaluate(r => window.__CPM_CAREER.fine965(r), R.r); await sleep(1500);/* il recupero dopo una chiusura: la stessa fine una seconda volta */
  R.s2 = await page.evaluate(() => window.__CPM_CAREER.stato965());
  R.avvisi = await page.evaluate(() => (window.__CPM_NOTIFQ223 || []).filter(m => /Compito del mister/.test(m)));
  if (tipo === 'ok' && !flag) R.tab = await page.evaluate(() => COMPITI876.map(c => { const p = { season: 1, week: 1, compito876: { s: 1, w: 1, ver: c.ver } };
    const g = (r) => { const e = esito965(p, { context: 'career', minutesPlayed: 90, ...r }); return e ? e.ok : 'nessuno'; };
    return { id: c.id, si: g({ goals: 1, assists: 1, rating: 7.2 }), no: g({ goals: 0, assists: 0, rating: 6.0 }), coppa: esito965(p, { context: 'cup', goals: 1, assists: 1, rating: 7.2 }) }; }));/* le cinque regole del compito, sulla funzione del gioco */
  R.pageerror = pe; await ctx.close(); return R; }
const V1 = await braccio('verde-ok', 'ok'), V2 = await braccio('verde-ko', 'ko'), V3 = await braccio('verde-panca', 'panca'), R1 = await braccio('rosso965', 'ok', '__CPM_NO_G965');
/* [giro 1325] la fiducia di fine partita ha anche la sua regola generale (voto 5,9 → −0,3; gara senza minuti → −1,2, misurato col compito spento): il compito si giudica sulla DIFFERENZA col braccio rosso dello stesso risultato */
const RK = await braccio('rosso-ko', 'ko', '__CPM_NO_G965'), RP = await braccio('rosso-panca', 'panca', '__CPM_NO_G965'); const uguale = (a, b) => a != null && b != null && Math.abs(a - b) < 1e-6;
await b.close(); srv.close();
for (const x of [V1, V2, V3, R1]) console.log(x.nome + ' ' + JSON.stringify(x));
const es = []; let ok = true; const s = (p, t) => { es.push(`${p ? '✅' : '❌'} ${t}`); ok = ok && p; };
const d = (x, a = 's0', c = 's1') => (x[c] && x[a]) ? x[c].fiducia - x[a].fiducia : null;
const ves = x => (x.s1 && x.s1.compito && x.s1.compito.esito) || null;
for (const x of [V1, V2, V3, R1]) s(!!(x.c0 && x.c0.id && x.c0.ver), `${x.nome}: compito assegnato → ${x.c0 && x.c0.id} «${x.c0 && x.c0.breve}» · risultato ${JSON.stringify(x.r)}`);
{ const e = ves(V1); s(e && e.ok === true && d(V1) === 4 && V1.s1.diario - V1.s0.diario === 1 && V1.s1.log965.length === 1 && /rispettato/.test(V1.s1.log965[0]) && V1.avvisi.length === 1 && /rispettato/.test(V1.avvisi[0]),
    `verde-ok: esito ${JSON.stringify(e)} · fiducia ${V1.s0 && V1.s0.fiducia}→${V1.s1 && V1.s1.fiducia} (${d(V1)}) · diario +${V1.s1 && V1.s0 && V1.s1.diario - V1.s0.diario} · registro «${V1.s1 && V1.s1.log965}» · avvisi ${V1.avvisi.length}`);
  s(d(V1, 's1', 's2') === 0 && V1.s2.diario === V1.s1.diario, `verde-ok: la stessa fine ripassata non conta due volte (fiducia ${d(V1, 's1', 's2')}, diario ${V1.s1 && V1.s1.diario}→${V1.s2 && V1.s2.diario})`); }
{ const e = ves(V2); s(e && e.ok === false && uguale(d(V2) - d(RK), -1) && V2.s1.diario - V2.s0.diario === 1 && V2.avvisi.length === 1 && /mancato/.test(V2.avvisi[0]),
    `verde-ko: esito ${JSON.stringify(e)} · fiducia ${d(V2)} (base senza compito ${d(RK)}) · avviso «${V2.avvisi[0] || '-'}»`); }
{ const e = ves(V3); s(e && e.ok === null && uguale(d(V3) - d(RP), 0) && V3.avvisi.length === 1 && /non giudicato/.test(V3.avvisi[0]),
    `verde-panca: esito ${JSON.stringify(e)} · fiducia ${d(V3)} (base senza compito ${d(RP)}) · avviso «${V3.avvisi[0] || '-'}»`); }
{ s(!ves(R1) && d(R1) === 0 && R1.s1 && R1.s0 && R1.s1.diario === R1.s0.diario && R1.avvisi.length === 0,
    `rosso __CPM_NO_G965: esito ${JSON.stringify(ves(R1))} · fiducia ${d(R1)} · avvisi ${R1.avvisi.length} (atteso: nessun effetto)`); }
s(Array.isArray(V1.tab) && V1.tab.length === 5 && V1.tab.every(t => t.si === true && t.no === false && t.coppa === null), `regole dei cinque compiti (gol, assist, decisivo, solido, leader): ${JSON.stringify(V1.tab)} · in coppa nessuna verifica`);
for (const x of [V1, V2, V3, R1]) s(!x.pageerror.length && x.f1 === true, `${x.nome}: fine965 ${x.f1} · errori di pagina ${x.pageerror.length ? x.pageerror.join(' | ') : 0}`);
console.log(es.join('\n')); console.log(ok ? '✅ compito-965 VERDE' : '❌ compito-965 ROSSO'); process.exit(ok ? 0 : 1);
