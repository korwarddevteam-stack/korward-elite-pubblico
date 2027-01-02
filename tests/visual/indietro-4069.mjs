#!/usr/bin/env node
/* [giro 4069 · Antonio 31/12 «Deve essere sempre possibile tornare indietro con il tasto freccia indietro del cellulare, altrimenti il player viene bloccato e
   costretto a fare entra in campo. Questo accorgimento è necessario in tutte le schermate.»]
   GUARDIANO: la freccia vera (page.goBack) ha SEMPRE un effetto. 384x758, nel browser e nell'app Play (cpm-app-twa).
   PARTITA  analisi → pre-partita · formazioni → pre-partita → Home della carriera · ingresso: domanda · in gioco: pausa, poi domanda, poi si riprende ·
            «Esci» porta al menu e «Continua» riporta in campo allo stesso minuto e punteggio · dettagli e fine partita tornano alla carriera
   SCELTA   una finestra con due risposte non si chiude e non sceglie da sola: domanda, «Resta» la lascia aperta
   PROVINI  pre-partita del provino: domanda, «Esci» → Home con «Riprendi i provini» → di nuovo nel provino · OFFERTE uguale, con lo stesso salvataggio libero
   APP      gli stessi passi con la pagina in modalita' app (rientro in partita, pausa, domanda, uscita; provini)
   ROSSO (CPM_ROSSO=1, __CPM_NO_G4069): dalle offerte dei club cinque Indietro non hanno effetto. Uso: node indietro-4069.mjs · CPM_FOTO=<cartella> · CPM_PARTI=partita,rigori,provini,offerte,app
   RIGORI   (giro 4070) quarto di coppa pareggiato: domanda, i tiri aspettano, «Resta» li fa ripartire, «Esci» registra la gara col suo risultato. Rosso: CPM_ROSSO=1 CPM_PARTI=rigori (__CPM_NO_G4070) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO, PARTI = (process.env.CPM_PARTI || 'partita,rigori,provini,offerte,app').split(',');
const F = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s1w15.json', import.meta.url))), SAVE = F['cpm-v3'] ? JSON.parse(F['cpm-v3']) : F.player ? F : { phase: 'career', player: F };
SAVE.player.coachPactSeason = SAVE.player.season; SAVE.player.tutorialDone = true;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), cad = [], err = []; let fatte = 0;
const dice = (ok, t) => { fatte++; console.log(`  ${ok ? '✓' : '✗'} ${t}`); if (!ok) cad.push(t); };
const apri = async (memoria, app) => { const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage(); await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await p.addInitScript(([m, r, a]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_RESUME_TEST = 1; if (r === 2) window.__CPM_NO_G4070 = 1; else if (r) window.__CPM_NO_G4069 = 1;
    try { if (a) sessionStorage.setItem('cpm-app-twa', '1'); if (!sessionStorage.getItem('g')) { for (const k in m) localStorage.setItem(k, m[k]); sessionStorage.setItem('g', '1'); } } catch (_e) {} }, [memoria, ROSSO ? (process.env.CPM_PARTI === 'rigori' ? 2 : 1) : 0, app]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${app ? '' : '?cpmtest=1'}`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.querySelectorAll('button').length > 1, null, { timeout: 90000 }); await sleep(900); return p; };
const st = p => p.evaluate(() => { const V = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }, M = window.__CPM_BACK_MATCH, z = document.querySelector('[data-cpm="pausa475"]');
  return { fase: M ? M.fase : null, domanda: (document.querySelector('[data-cpm="esci4069-pannello"]') || {}).innerText || '', analisi: !!document.querySelector('[data-cpm="analisi217"]'), nav: !!document.querySelector('.cpm-nav-tabs'), pausa: z && V(z) ? z.getAttribute('aria-pressed') : null, testo: document.body.innerText.replace(/\s+/g, ' ') }; }).catch(() => null);
const indietro = async (p, t = 700) => { await p.goBack({ timeout: 4000 }).catch(() => null); await sleep(t); return st(p); };
const tocca = (p, re, sel = 'button') => p.evaluate(([r, s]) => { const x = [...document.querySelectorAll(s)].filter(e => e.getBoundingClientRect().width > 0 && !e.disabled).find(e => new RegExp(r, 'i').test((e.innerText || '').trim()) || new RegExp(r, 'i').test(e.getAttribute('data-cpm') || '')); if (x) { document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));/* il dito vero riarma la guardia dell'Indietro */ x.click(); } return !!x; }, [re, sel]);
const finche = async (p, f, n = 60) => { for (let i = 0; i < n; i++) { const s = await st(p); if (s && f(s)) return s; await sleep(500); } return st(p); };
const foto = async (p, n) => { if (FOTO) await p.screenshot({ path: `${FOTO}/${n}.png` }).catch(() => null); };
const alPre = async p => { await p.evaluate(() => { window.__CPM_CAREER.dismiss(); return window.__CPM_CAREER.playMatch(); }); const s = await finche(p, s => s.fase === 'matchday'); await sleep(2500); return s; };
let memoriaPartita = null;
if (ROSSO && !PARTI.includes('rigori') || ROSSO && PARTI.length > 1) { const p = await apri({ 'cpm-trial-prog': JSON.stringify({ ph: 'offers', p: { ...SAVE.player, proStatus: 'u18', season: 1, week: 1, matchHistory: [], calendar: [], club: null }, res: [1, 2, 3].map(() => ({ goals: 1, assists: 1, rating: 7, gf: 2, gs: 1 })), slot: 1 }) }, true);
  await sleep(2500); let s = await st(p); const t0 = s.testo; for (let i = 0; i < 5; i++) s = await indietro(p); const cade = !s.domanda && /offert|club/i.test(t0) && !/Nuova carriera/.test(s.testo);
  console.log(cade ? '✅ indietro-4069 rosso: dalle offerte cinque Indietro non portano da nessuna parte' : '❌ indietro-4069 rosso: non cade (' + s.testo.slice(0, 160) + ')'); await b.close(); srv.close(); process.exit(cade ? 0 : 1); }
if (PARTI.includes('partita') || PARTI.includes('app')) { const p = await apri({ 'cpm-v3': JSON.stringify(SAVE) });
  await tocca(p, '^Continua'); await p.waitForFunction(() => !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await alPre(p); await tocca(p, "^Studia l.avversario"); let s = await finche(p, s => s.analisi, 20); await foto(p, 'analisi');
  if (!s.analisi) dice(false, 'NON GIUDICATO: analisi non aperta (' + s.testo.slice(0, 120) + ')');
  s = await indietro(p);
  dice(!s.analisi && s.fase === 'matchday', 'analisi → pre-partita'); 
  await tocca(p, 'gioca-336'); s = await finche(p, s => s.fase === 'formations'); await sleep(1500); dice(s.fase === 'formations', 'si arriva alle formazioni');
  for (let i = 0; i < 4 && s && s.fase === 'formations'; i++) s = await indietro(p); dice(s && s.fase === 'matchday', 'formazioni → pre-partita (e non in campo)');
  s = await indietro(p, 1200); dice(s.nav && !s.fase, 'pre-partita → Home della carriera');
  /* ingresso */
  await alPre(p); await tocca(p, 'gioca-336'); await finche(p, s => s.fase === 'formations'); await sleep(1500);
  for (let i = 0; i < 20; i++) { s = await st(p); if (s.fase !== 'formations') break; await tocca(p, "^(Ingresso in campo|Entra in campo|In campo|Avanti|Continua|Chiudi)"); await sleep(700); }
  if (s.fase === 'walkout') { s = await indietro(p); await foto(p, 'ingresso'); dice(/uscire dalla partita/i.test(s.domanda), 'ingresso in campo: domanda'); s = await indietro(p); dice(!s.domanda, 'un altro Indietro chiude la domanda'); } else dice(false, 'NON GIUDICATO: ingresso mai visto, fase ' + s.fase);
  await tocca(p, '^Salta'); s = await finche(p, s => s.fase === 'playing', 120); await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5, policy: 'seeded', tickMs: 300 }));
  for (let i = 0; i < 400; i++) { await sleep(300); if (await p.evaluate(() => window.__CPM_CLOCK() >= 9 && window.__CPM_PHASE() === 'playing')) break; } await p.evaluate(() => window.__CPM_AUTOPLAY(false));
  s = await indietro(p); dice(s.pausa === 'true' && !s.domanda, 'in gioco: il primo Indietro mette in pausa'); 
  s = await indietro(p); await foto(p, 'partita'); dice(/riprendi con «Continua»/.test(s.domanda), 'in pausa: domanda «' + s.domanda.replace(/\s+/g, ' ').slice(0, 90) + '»');
  s = await indietro(p); dice(!s.domanda && s.pausa !== 'true', 'un altro Indietro: si riprende a giocare');
  s = await finche(p, s => s.pausa === 'false', 20); await indietro(p); s = await st(p); if (!s.domanda) s = await indietro(p);
  const prima = await p.evaluate(() => ({ ck: window.__CPM_CLOCK(), sc: JSON.stringify(window.__CPM_SCORE && window.__CPM_SCORE()) })); await tocca(p, 'esci4069-si'); await sleep(1500);
  memoriaPartita = await p.evaluate(() => ({ 'cpm-v3': localStorage.getItem('cpm-v3'), 'cpm-match-resume': localStorage.getItem('cpm-match-resume') })); s = await st(p); await foto(p, 'menu');
  dice(!s.fase && /Nuova carriera/.test(s.testo) && /Continua/.test(s.testo) && !!memoriaPartita['cpm-match-resume'], '«Esci» porta al menu e la partita resta sul telefono');
  await tocca(p, '^Continua'); s = await finche(p, s => !!s.fase && s.fase !== 'matchday', 60); const dopo = await p.evaluate(() => ({ ck: window.__CPM_CLOCK && window.__CPM_CLOCK(), sc: JSON.stringify(window.__CPM_SCORE && window.__CPM_SCORE()) })); dice(dopo.ck >= prima.ck && dopo.ck <= prima.ck + 3 && dopo.sc === prima.sc, `«Continua» riporta in campo: ${prima.ck}' ${prima.sc} → ${dopo.ck}' ${dopo.sc}`);
  /* fino al fischio */
  await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5, policy: 'seeded', tickMs: 60 })); for (let i = 0; i < 700; i++) { await sleep(500); if ((await p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'ended') break; } await p.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(2500);
  s = await st(p); if (s.fase !== 'ended') dice(false, 'NON GIUDICATO: fischio finale mai visto, fase ' + s.fase); else { const g = await p.evaluate(() => (window.__CPM_CAREER.snapshot().matchHistory || []).length); if (await tocca(p, 'dettagli')) { await sleep(700); s = await indietro(p); dice(s.fase === 'ended', 'tutti i dettagli → fine partita'); }
    for (let i = 0; i < 8 && s && s.fase; i++) s = await indietro(p, 1500); await sleep(1500); const g2 = await p.evaluate(() => window.__CPM_CAREER && (window.__CPM_CAREER.snapshot().matchHistory || []).length); dice(s && !s.fase && g2 === g + 1, `fine partita → carriera, risultato salvato (${g} → ${g2})`); }
  /* scelta obbligata */
  for (let i = 0; i < 12; i++) { s = await st(p); if (s.nav && !(await p.evaluate(() => [...document.querySelectorAll('[role=dialog]')].some(d => d.getBoundingClientRect().width > 0)))) break; await p.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600); }
  await p.evaluate(() => { const d = document.createElement('div'); d.setAttribute('role', 'dialog'); d.id = 'scelta'; d.style.cssText = 'position:fixed;left:10px;top:180px;width:364px;height:380px;background:#222;z-index:9999'; d.innerHTML = '<p>Offerta</p><button>Accetta</button><button>Rifiuta</button>'; window.__sc = 0; d.querySelectorAll('button').forEach(x => x.onclick = () => window.__sc++); document.body.appendChild(d); });
  s = await indietro(p); await foto(p, 'scelta'); dice(/serve una risposta/.test(s.domanda), 'scelta obbligata: domanda'); s = await indietro(p); dice(!s.domanda && await p.evaluate(() => !!document.getElementById('scelta') && window.__sc === 0), '«Resta»: la scelta e\' ancora li\', nessuna risposta data');
  await p.context().close(); }
if (PARTI.includes('rigori')) { const S = JSON.parse(JSON.stringify(SAVE)), P = S.player, w = P.week; P.weekLived = true;
  P.cup = { active: true, round: 2, eliminated: false, champion: false, results: [] }; const av = (P.calendar || []).find(m => m.opponentId && !m.played);
  P.calendar = (P.calendar || []).filter(m => m.week !== w).concat({ matchday: 992, week: w, opponentId: av.opponentId, opponentName: av.opponentName, isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 2, cupRoundName: 'Ottavi' });
  const p = await apri({ 'cpm-v3': JSON.stringify(S) }); await tocca(p, '^Continua'); await p.waitForFunction(() => !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  let s = await alPre(p); await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5, policy: 'seeded', tickMs: 300 })); s = await finche(p, s => s.fase === 'playing', 120); await p.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__CPM_SO_FORCE(); });
  s = await finche(p, s => s.fase === 'shootout', 30); const passo = () => p.evaluate(() => window.__CPM_SO3980 && window.__CPM_SO3980().step); for (let i = 0; i < 80 && !((await passo()) >= 1); i++) await sleep(400);
  if (s.fase !== 'shootout') dice(false, 'NON GIUDICATO: rigori mai partiti, fase ' + s.fase); else {
    s = await indietro(p); await foto(p, 'rigori'); if (!ROSSO) dice(/dai rigori/.test(s.domanda) && /non si rigioca/.test(s.domanda), 'rigori finali: domanda «' + s.domanda.replace(/\s+/g, ' ').slice(0, 60) + '»');
    const k0 = await passo(); await sleep(6000); const k1 = await passo(); if (!ROSSO) dice(k0 === k1, `i tiri aspettano la risposta (${k0} → ${k1})`);
    if (!ROSSO) { await indietro(p); for (let i = 0; i < 40 && (await passo()) === k1; i++) await sleep(400); dice((await passo()) > k1, '«Resta»: la serie riparte'); }
    s = await st(p); if (!s.domanda) s = await indietro(p); await tocca(p, 'esci4069-si'); await sleep(3500);
    const g = await p.evaluate(() => { const q = window.__CPM_CAREER.snapshot(), m = (q.calendar || []).find(x => x.matchday === 992); return { giocata: !!(m && m.played), storia: (q.matchHistory || []).length, res: m && m.result }; }); s = await st(p); await foto(p, 'rigori-dopo');
    if (ROSSO) { console.log(!g.giocata ? '✅ indietro-4069 rosso rigori: la gara resta da rigiocare' : '❌ indietro-4069 rosso rigori: non cade'); await b.close(); srv.close(); process.exit(!g.giocata ? 0 : 1); }
    dice(!s.fase && g.giocata, '«Esci» dai rigori: gara registrata, non si rigioca (' + JSON.stringify(g.res) + ')');
    const g1 = g.storia; await p.reload(); await sleep(3000); await tocca(p, '^Continua'); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }).catch(() => {}); await sleep(3500); const g2 = await p.evaluate(() => window.__CPM_CAREER ? (window.__CPM_CAREER.snapshot().matchHistory || []).length : -1); dice(g2 === g1, `riaperta l'app il risultato c'e' una volta sola (${g1} → ${g2})`); }
  await p.context().close(); }
const EROE = { ...SAVE.player, proStatus: 'u18', season: 1, week: 1, matchHistory: [], calendar: [], club: null };
const ris = [{ goals: 1, assists: 0, rating: 7, gf: 2, gs: 1 }, { goals: 2, assists: 1, rating: 8, gf: 3, gs: 1 }, { goals: 1, assists: 1, rating: 7.5, gf: 2, gs: 0 }];
const provini = async (app, offerte) => { const nome = (offerte ? 'offerte' : 'provini') + (app ? ' [app]' : ''), chiave = offerte ? 'Torna alle offerte' : 'Riprendi i provini', p = await apri({ 'cpm-trial-prog': JSON.stringify(offerte ? { ph: 'offers', p: EROE, res: ris, slot: 1 } : { ph: 'trial', p: EROE, tn: 1, res: ris.slice(0, 1), slot: 1 }) }, app);
  let s = await st(p); if (!app) { dice(new RegExp(chiave).test(s.testo), nome + ': il tasto c\'e\' nella Home'); s = await indietro(p); dice(s && !s.domanda && /Premi di nuovo Indietro/.test(s.testo), nome + ': dalla Home l\'avviso prima di uscire'); await tocca(p, chiave); await sleep(2500); } s = await st(p);
  for (let i = 0; i < 6 && !s.domanda; i++) s = await indietro(p, 900); await foto(p, nome.replace(/\W+/g, '-')); dice(/Vuoi uscire/.test(s.domanda), `${nome}: domanda «${s.domanda.replace(/\s+/g, ' ').slice(0, 80)}»`);
  s = await indietro(p); dice(!s.domanda, nome + ': «Resta»'); s = await indietro(p); if (!s.domanda) s = await indietro(p); await tocca(p, 'esci4069-si'); await sleep(1500); s = await st(p); await foto(p, nome.replace(/\W+/g, '-') + '-home');
  dice(new RegExp(chiave).test(s.testo), `${nome}: «Esci» porta alla Home con «${chiave}»`); await tocca(p, chiave); await sleep(3000); s = await st(p); const m = await p.evaluate(() => JSON.parse(localStorage.getItem('cpm-trial-prog') || 'null'));
  dice(!new RegExp(chiave).test(s.testo) && m && m.slot === 1 && m.res.length === (offerte ? 3 : 1), nome + ': si riprende da dov\'era, stesso salvataggio'); await p.context().close(); };
if (PARTI.includes('provini')) await provini(false, false);
if (PARTI.includes('offerte')) await provini(false, true);
if (PARTI.includes('app')) { await provini(true, false); await provini(true, true);
  if (!memoriaPartita || !memoriaPartita['cpm-match-resume']) dice(false, 'NON GIUDICATO: nessuna partita da riaprire nell\'app'); else { const p = await apri(memoriaPartita, true); await tocca(p, '^Continua'); let s = await finche(p, s => s.pausa === 'false', 80); dice(s.pausa === 'false', 'app: rientro in partita');
    s = await indietro(p); dice(s.pausa === 'true', 'app: pausa'); s = await indietro(p); dice(/uscire dalla partita/i.test(s.domanda), 'app: domanda'); await tocca(p, 'esci4069-si'); await sleep(1500); s = await st(p); dice(/Continua/.test(s.testo) && !s.fase, 'app: menu'); s = await indietro(p); dice(s && /Premi di nuovo Indietro/.test(s.testo), 'app: dal menu avvisa prima di uscire'); await p.context().close(); } }
await b.close(); srv.close(); err.forEach(e => cad.push('errore di pagina: ' + e)); cad.forEach(x => console.log('  ✗ ' + x));
console.log(cad.length || !fatte ? `❌ indietro-4069 verde: ${cad.length} no su ${fatte}` : `✅ indietro-4069 verde: ${fatte} prove`); process.exit(cad.length || !fatte ? 1 : 0);
