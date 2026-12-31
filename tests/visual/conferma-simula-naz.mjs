#!/usr/bin/env node
/* [collaudo finale 31/12 · conferma Simula sulla Nazionale] Dalla qualificazione della sosta W.9 (carriera sintetica del 768) a 384 px:
   il «Simula» della Home chiede conferma con avversario e fase, in italiano e con la lingua inglese del gioco (cpm-lingua), Indietro
   annulla, «Simula» gioca. Rosso CPM_ROSSO_SIMNAZ=1 (__CPM_NO_GSIMCONF2). Origine del banco: nazionale-giocata-768.
   [giro 768 PO-967 GUARDIANO — la Nazionale GIOCATA dal vivo nell'estate e nelle soste]
   Il giro 723 prova i tornei sugli handler con la Nazionale SIMULATA (__CPM_SIM_NAT=1); la partita giocata davvero (LiveMatch, contesto
   euroMondiale_*) non era mai stata percorsa. Qui il banco gioca in autoplay la gara, esce dai pulsanti della rassegna come il giocatore
   e controlla calendario, risultato e rientro al club. Bracci (carriera sintetica del 723, Mondiale alla stagione 4, da W.8):
   G  prima gara del girone, giocata nella finestra estiva (W.39): si entra in campo, il tabellone finale e' quello registrato nel torneo
      (groupMatches[0], groupMatchIdx 1), la settimana resta la 39, nessuna gara di club giocata o aggiunta in quella settimana, si torna
      alla Home e la stagione si chiude davvero (torneo chiuso, nessun errore di pagina).
   Q  prima qualificazione, giocata nella sosta W.9: tabellone = registro (qualMatchIdx 1, punti 3/1/0 coerenti), la gara di club della
      W.9 non esiste (sosta), si torna alla Home.
   CPM_RED=1 → __CPM_NO_G723 (calendario di prima: girone alla W.24 col club in corsa e niente qualWeeks): G e Q devono cadere. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const RED = process.env.CPM_RED === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const PAGINA = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const errori = [];
async function apri(ctx, fn, arg) { const page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  if (fn) await page.addInitScript(fn, arg);
  await page.goto(PAGINA, { waitUntil: 'load', timeout: 60000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 60000 }); await sleep(1200); return page; }
const ctx0 = await browser.newContext({ viewport: { width: 384, height: 853 } }); const p0 = await apri(ctx0, () => { window.__CPM_GLB = false; });
const SAVE = await p0.evaluate(() => {
  const lg = CLUBS.filter(c => c.lg === 'Premier Division' && !c.isU18).slice(0, 18); const me = lg[0]; const season = 4, week = 8;
  const cal = generateSeasonCalendar(me, lg, 4242 + season).map(m => m.week < week ? { ...m, played: true, result: { homeScore: 2, awayScore: 1, won: true, drew: false } } : m);
  const p = { name: 'Test Estate', nation: 'Italia', avatarId: 0, proStatus: 'pro', season, week, weekLived: true, age: 27, ovr: 92, tutorialDone: true, hasAgent: true, bankBalance: 50000, popularity: 60, coachTrust: 80, position: 'Attaccante',
    nationalCaps: 12, stats: { 'velocità': 92, tecnica: 92, fisico: 92, 'mentalità': 92, tiro: 92, passaggio: 92, dribbling: 92, posizionamento: 92 }, club: me, calendar: cal, matchHistory: [], worldMemory: [], contract: { duration: 3, wage: 150000, expiresAtSeason: season + 3 }, log: [], leagueOverrides: {},
    cup: { active: false, eliminated: true, results: [], season }, euroMondiale: null, nationsCupQueue: null };
  /* [giro 1254] il girone di qualificazione e' un girone all'italiana vero: chi passa dipende anche dalle gare delle altre. Perche' il
     braccio G arrivi al girone dell'estate, l'andata (stagione 3) e' gia' giocata e vinta 3-0 dalla tua Nazionale; il ritorno si gioca. */
  if (typeof creaCammino440 === 'function') { let c = creaCammino440('Italia', 'Mondiale', 4); for (let r = 1; r <= 4; r++) c = registra440(c, r, 3, 0, true); p.cammino440 = c; }
  p.standings = rebuildStandingsFromCalendar(p); return { phase: 'career', player: p }; });
await ctx0.close();
const snap = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const em = p.euroMondiale;
  return { w: p.week, s: p.season, scr: window.__CPM_CAREER.screen(), club: (p.calendar || []).filter(m => m && m.type !== 'national' && m.played).length, clubW: (p.calendar || []).filter(m => m && m.type !== 'national' && m.week === p.week).length,
    em: em ? { a: !!em.active, d: !!em.done, ph: em.phase, qi: em.qualMatchIdx || 0, qp: em.qualPts || 0, gi: em.groupMatchIdx || 0, gm: em.groupMatches || [], go: em.groupOpponents || [], qo: em.qualOpponents || [], qw: em.qualWeeks || null } : null }; });

const ROSSO = process.env.CPM_ROSSO_SIMNAZ === '1'; const OUTD = 'out/conferma-simula-naz'; (await import('node:fs')).mkdirSync(OUTD,{recursive:true});
async function prova(lang){
  const ctx = await browser.newContext({ viewport: { width: 384, height: 853 }, deviceScaleFactor: 2 });
  const page = await apri(ctx, ([s, l, r]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_SIMCONF_SALTA = 0; window.__CPM_APP_TWA = true; if (r) { window.__CPM_NO_GSIMCONF2 = 1; let _d; Object.defineProperty(window, '__CPM_EN', { configurable: true, get: () => _d, set: v => { _d = v; for (const k of ['Simulare questa partita?', 'Il risultato lo decide la simulazione. Non potrai tornare indietro a giocarla.', 'contro {a}', '{a} · qualificazione', '{a} · girone', 'Campionato · {n}ª giornata']) delete _d[k]; } }); } /* rosso: niente avversario/fase e niente voci zz-simconf del dizionario */ if (l) localStorage.setItem('cpm-lingua', l); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, lang, ROSSO]);
  try { await page.getByText(/Continua|Continue/, { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 20000 }).catch(() => {}); await sleep(1500);
  const R = { lang };
  for (let i = 0; i < 80; i++) { const st = await snap(page); if (st.em && st.em.a && !st.em.d && st.em.ph === 'qualificazioni' && st.w >= 9) { R.prima = st.em.qi; R.avv = (st.em.qo || [])[st.em.qi]; break; }
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.step(); C.dismiss && C.dismiss(); }); await sleep(600); }
  await page.evaluate(() => { window.__CPM_SIM_NAT = 0; window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab && window.__CPM_CAREER.goTab('dashboard'); }); await sleep(1500);
  await page.screenshot({ path: `${OUTD}/home-${lang||'it'}.png` });
  const tasti = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent && /simul/i.test(b.innerText)).map(b => b.innerText.replace(/\s+/g,' ').slice(0,60)));
  R.tasti = tasti;
  R.clic = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent && /simul/i.test(b.innerText)).pop(); if (!b) return false; b.scrollIntoView({block:'center'}); b.click(); return b.innerText.replace(/\s+/g,' ').slice(0,60); });
  await sleep(900);
  R.conf = await page.evaluate(() => { const m = document.querySelector('[data-cpm="simconf"]'); return m ? m.innerText.replace(/\s+/g,' ').slice(0,300) : null; });
  /* in inglese il DOM restituisce l'italiano di partenza (motore della lingua): il testo a schermo e' __LINGUA.tr di ogni foglia */
  if (lang === 'en') R.schermo = await page.evaluate(() => { const m = document.querySelector('[data-cpm="simconf"]'); const L = window.__LINGUA; if (!m || !L) return null; const out = []; let resti = 0;
    for (const e of m.querySelectorAll('*')) { if (e.children.length) continue; const t = (e.textContent || '').trim(); if (!t) continue; const v = L.tr(t); out.push(v); resti += L.resti(v); } return { testo: out.join(' | '), resti }; });
  await page.screenshot({ path: `${OUTD}/conferma-${lang||'it'}${ROSSO?'-rosso':''}.png` });
  if (R.conf) { await page.evaluate(() => window.__CPM_BACK_APP && window.__CPM_BACK_APP()); await sleep(700); R.dopoIndietro = await page.evaluate(() => !!document.querySelector('[data-cpm="simconf"]')); R.qiDopoIndietro = (await snap(page)).em?.qi;
    await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent && /simul/i.test(b.innerText)).pop(); b && b.click(); }); await sleep(900);
    await page.locator('[data-cpm="simconf"] button').filter({ hasText: /Simula|Simulate/ }).last().click({ timeout: 5000 }).catch(e => R.errSi = e.message.slice(0,100)); await sleep(3000);
    for (let i = 0; i < 8; i++) { const b = page.getByRole('button', { name: /avanti|continua|chiudi|torna|continue|close|back/i }).last(); try { await b.click({ timeout: 1500 }); } catch (e) {} await sleep(600); }
    const d = await snap(page); R.dopo = { qi: d.em?.qi, qp: d.em?.qp, w: d.w, scr: d.scr }; await page.screenshot({ path: `${OUTD}/dopo-${lang||'it'}.png` }); }
  await ctx.close(); return R;
}
const esiti = []; for (const l of ['', 'en']) { const R = await prova(l); console.log('NAT-SIM', JSON.stringify(R)); esiti.push(R); }
await browser.close(); srv.close();
const ko = [];
for (const R of esiti) { const t = R.lang || 'it', c = R.conf || '';
  if (R.prima == null) ko.push(`${t}: qualificazione della sosta non raggiunta (non giudicato)`);
  if (!c) ko.push(`${t}: nessuna finestra di conferma al tocco su Simula`);
  if (c && R.avv && !c.includes(R.avv)) ko.push(`${t}: la finestra non dice l'avversario (${R.avv})`);
  if (c && !/qualificazione/i.test(c)) ko.push(`${t}: la finestra non dice la fase`);
  if (R.lang === 'en' && (!R.schermo || !/Simulate this match/.test(R.schermo.testo) || R.schermo.resti > 0)) ko.push(`en: la finestra e' in italiano (${R.schermo ? R.schermo.testo.slice(0, 160) : 'motore della lingua assente'})`);
  if (R.dopoIndietro || R.qiDopoIndietro !== R.prima) ko.push(`${t}: Indietro non annulla`);
  if (!R.dopo || R.dopo.qi !== (R.prima || 0) + 1) ko.push(`${t}: dopo «Simula» la gara non risulta giocata`); }
if (errori.length) ko.push('errori di pagina: ' + errori.slice(0, 3).join(' | '));
console.log(ROSSO ? 'BRACCIO ROSSO' : 'BRACCIO VERDE', ko.length ? '✗ ' + ko.join(' · ') : '✓');
if (ROSSO) { const visto = ko.some(k => /avversario|italiano|fase/.test(k)); console.log(visto ? '✅ rosso visto: senza la correzione la finestra della Nazionale torna senza avversario e in italiano' : '❌ il rosso non si vede'); process.exit(visto ? 0 : 1); }
console.log(ko.length ? '❌ conferma-simula-naz rosso' : '✅ conferma-simula-naz verde: Simula della Nazionale chiede conferma con avversario e fase, in italiano e in inglese; Indietro annulla, «Simula» gioca la gara');
process.exit(ko.length ? 1 : 0);
