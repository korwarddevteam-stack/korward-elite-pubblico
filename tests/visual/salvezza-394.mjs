#!/usr/bin/env node
/* [PO-394 «la lotta per non retrocedere come storia», Antonio 21/12 09:05 «Sì, falla»] GUARDIANO NON-gate salvezza-394,
   corpi accesi (GLB), telefono 412x915. Percorso vero su un salvataggio da professionista in Lega A.
   FASE 1 (penultimo passo: un punto sopra la zona, ultima giornata da giocare):
     1) CALENDARIO  l'ultima partita porta l'etichetta «🆘 Dentro o fuori» (data-cpm dof394)
     2) TIFOSI      la prima notizia della lega e' della piazza (in ansia / fiato sospeso), coi punti veri
     3) CONFERENZA  in piena lotta la conferenza ha il fatto «f_salvezza» e almeno 6 domande della lotta
     4) MEMORIA     il salvataggio segna salv394 {s: stagione} (la lotta era aperta all'ultima giornata)
   FASE 2 (ultima giornata giocata, salvi):
     5) RIQUADRO    la Home mostra «SALVI!» con il posto vero e il tasto «Festeggia con la squadra»
     6) SCENA       il tasto apre la festa nello spogliatoio: testata «Festa · Salvi all'ultima giornata», scena «cerchio», >= 7 corpi,
                    momenti 0..4 in ordine, riga «Salvezza! Abbracci», il mister parla, fine da sola, regola delle spalle, suole a terra
     7) EFFETTI     morale +6, popolarita' +2, voce del diario «Salvi all'ultima giornata!» con la foto, riquadro sparito, nessun errore
   ROSSO window.__CPM_NO_G394: nessuna etichetta, nessuna notizia della piazza, nessun riquadro (cade su 1, 2, 4, 5).
   Uso: node salvezza-394.mjs · CPM_SOLO=verde|rosso (parziale: non vale) · CPM_FOTO=1 foto a 412 px in docs/sviluppo/po394/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '', FOTO = !!process.env.CPM_FOTO;
const DIR = new URL('../../docs/sviluppo/po394/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(DIR, { recursive: true });
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 70, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const BASE = { name: 'Giro Salvezza', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 3, age: 26, ovr: 74, tutorialDone: true, club: CLUB, jerseyNum: 9,
  coach: { name: 'Carlo Bruni', style: 'Difensivo' },
  stats: { 'velocità': 74, tecnica: 74, fisico: 74, 'mentalità': 74, tiro: 75, passaggio: 74, dribbling: 74, posizionamento: 74 },
  form: 70, morale: 70, fatigue: 10, popularity: 40, coachTrust: 60, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, bankBalance: 300000, diary: [] };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

/* classifica sintetica: l'eroe al terzultimo posto salvo (n-3) con `my` punti, sotto di lui `fondo`, sopra tutti con piu' punti */
const PREP = ({ fase }) => {
  const C = window.__CPM_CAREER, P = C.snapshot(); const lega = m => m && (!m.type || m.type === 'league');
  const lg = (P.calendar || []).filter(lega).sort((a, b) => (a.week || 0) - (b.week || 0)), ultima = lg[lg.length - 1];
  const giocate = fase === 1 ? lg.length - 1 : lg.length;
  const cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: m !== ultima || fase === 2, result: (m !== ultima || fase === 2) ? '1-1' : undefined } : m);
  const n = (P.standings || []).length, my = fase === 1 ? 30 : 33, fondo = [29, 28, 27];
  const altri = (P.standings || []).filter(c => c.id !== P.club.id);
  const st = [];
  altri.forEach((c, i) => { const pos = i < n - 4 ? i : i + 1; /* i primi n-4 sopra, gli ultimi 3 sotto */
    const pts = pos < n - 4 ? 60 - pos : fondo[pos - (n - 3)]; st.push({ ...c, played: giocate, pts, gd: 0, gf: 30, ga: 30 }); });
  st.splice(n - 4, 0, { ...(P.standings.find(c => c.id === P.club.id)), played: giocate, pts: my, gd: 0, gf: 30, ga: 30 });
  C.patch({ calendar: cal, standings: st, week: ultima.week });
  return { n, giocate, ultimaW: ultima.week, opp: ultima.opponentName };
};

async function giro(rosso) {
  const o = { braccio: rosso ? 'rosso' : 'verde', err: [] };
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage();
  if (+process.env.CPM_LENTO1489 > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPM_LENTO1489 }); } /* [giro 1489] macchina lenta come il runner di GitHub */
  await installCdnRoutes(page); page.on('pageerror', e => o.err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso, nog1489 }) => { window.__CPM_GLB = true; window.__CPM_FESTA387 = 1; window.__CPM_PASSO854 = 0.05; /* [giro 1375] orologio di scena a passo fisso, come festa-387 dal giro 1310: sul runner lento un fotogramma lungo salta un momento */ if (rosso) window.__CPM_NO_G394 = 1; if (nog1489) window.__CPM_NO_G1489 = 1;
    localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso, nog1489: !!process.env.CPM_NO_G1489 });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  /* FASE 1 */
  o.f1 = await page.evaluate(PREP, { fase: 1 }); await sleep(1200);
  o.lotta = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); const L = typeof lottaSalvezza394 === 'function' ? lottaSalvezza394(P) : null;
    let news = []; try { news = generateLeagueNews(P); } catch (e) {}
    let fatti = []; try { fatti = [...fatti183(P, { won: false, drew: true, context: 'career', goals: 0, assists: 0 }, '')]; } catch (e) {}
    let dom = 0; try { dom = IV_FATTI183.filter(q => (q.ctx || []).indexOf('f_salvezza') >= 0).length; } catch (e) { dom = -1; }
    return { L, news, fatti, dom, salv: P.salv394 || null }; });
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('calendar')); } catch (e) {} await sleep(900);
  o.dof = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="dof394"]')].map(e => e.textContent));
  if (FOTO && !rosso) { const el = await page.$('[data-cpm="dof394"]'); if (el) { await el.scrollIntoViewIfNeeded().catch(() => {}); await sleep(300); }
    await page.screenshot({ path: DIR + '394-1-calendario-dentro-o-fuori.jpg', type: 'jpeg', quality: 82 }); }
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); } catch (e) {} await sleep(900);
  if (FOTO && !rosso) { const el = await page.getByText(/Piazza in ansia|Fiato sospeso|Radio locali|Striscione|Contestazione|I tifosi del/).first(); try { await el.scrollIntoViewIfNeeded({ timeout: 3000 }); await sleep(300); } catch (e) {}
    await page.screenshot({ path: DIR + '394-2-notizie-tifosi.jpg', type: 'jpeg', quality: 82 }); }
  /* FASE 2 */
  o.f2 = await page.evaluate(PREP, { fase: 2 }); await sleep(1400);
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); } catch (e) {} await sleep(900);
  o.riq = await page.evaluate(() => { const c = document.querySelector('[data-cpm="salvi394"]'); return c ? c.textContent : ''; });
  const btn = page.locator('[data-cpm="salvi394"]').getByRole('button', { name: /Festeggia con la squadra/ }).first();
  o.tasto = await btn.count() > 0;
  if (!o.tasto) { o.motivo = 'riquadro «SALVI!» assente'; await ctx.close(); return o; }
  await btn.scrollIntoViewIfNeeded().catch(() => {}); await sleep(300);
  if (FOTO && !rosso) await page.screenshot({ path: DIR + '394-3-home-salvi.jpg', type: 'jpeg', quality: 82 });
  const P0 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  await btn.click();
  o.scena = await page.waitForSelector('[data-festa882="1"]', { timeout: 8000 }).then(() => true).catch(() => false);
  if (o.scena) {
    await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
    o.testata = await page.evaluate(() => { const d = document.querySelector('[data-festa882="1"]'); const t = d && d.querySelector('div[style*="uppercase"]'); return t ? t.textContent : ''; });
    o.beat = []; o.righe = {}; o.seq = []; const foto = {}; const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}, f = document.querySelector('[data-cpm="frase882"]');
        return { b: G.beat, s: G.tScena, fine: G.fine || null, fineS: G.fineS || null, riga: f && getComputedStyle(f).opacity > 0.5 ? f.textContent : '', scena: G.scena, corpi: G.corpi,
          spalle: G.spalle, piedi: G.piedi, beats: G.beats || null, polG: !!G.polaroid, viva: !!document.querySelector('[data-festa882="1"]') }; });
      if (c.beats) o.beats = c.beats; Object.assign(o, { scenaTipo: c.scena, corpi: c.corpi, spalle: c.spalle, piedi: c.piedi });
      if (c.fine || !c.viva) { o.fine = c.fine; o.fineS = c.fineS; break; }
      if (c.b != null && o.beat[o.beat.length - 1] !== c.b) o.beat.push(c.b); if (c.b != null && c.riga && !o.righe[c.b]) o.righe[c.b] = c.riga; if (c.riga && o.seq[o.seq.length - 1] !== c.riga) o.seq.push(c.riga);/* [giro 1375] React disegna la riga DOPO il contatore del momento: si giudica l'ORDINE delle righe (come festa-387, giro 1310) */
      if (FOTO && !rosso) for (const [k, ok] of [['4-musica', c.b === 0 && c.s > 1.0], ['5-abbracci', c.b === 1 && c.s > 4.4], ['6-mister', c.b === 2 && c.s > 6.7], ['7-foto', c.b === 3 && c.polG && c.s > 8.25]])
        if (ok && !foto[k]) { foto[k] = 1; await page.screenshot({ path: DIR + `394-${k}.jpg`, type: 'jpeg', quality: 82 }); }
      await sleep(120);
    }
    await page.waitForSelector('[data-festa882="1"]', { state: 'detached', timeout: 15000 }).catch(() => {});
  }
  await sleep(900);
  const P1 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  const voce = (P1.diary || []).slice().reverse().find(e => e && /Salvi all'ultima giornata/.test(String(e.headline || '')));
  o.effetti = { morale: (P1.morale | 0) - (P0.morale | 0), pop: (P1.popularity | 0) - (P0.popularity | 0), voce: !!voce, festa: !!(P1.salv394 && P1.salv394.festa),
    foto: !!(voce && typeof voce.foto === 'string' && voce.foto.indexOf('data:image/jpeg') === 0) };
  o.riquadroDopo = await page.locator('[data-cpm="salvi394"]').count();
  await ctx.close(); return o;
}

const esiti = [];
const add = (b, k, ok, d) => { esiti.push({ b, k, ok }); console.log(`  [${ok ? 'OK ' : 'NO '}] ${b} ${k} — ${d}`); };
function giudica(o) {
  const b = o.braccio, L = (o.lotta || {}).L, R = o.righe || {};
  add(b, '1 CALENDARIO', (o.dof || []).length >= 1 && /Dentro o fuori/.test(o.dof[0]), `etichette ${JSON.stringify(o.dof)} · lotta ${JSON.stringify(L)}`);
  const n0 = ((o.lotta || {}).news || [])[0];
  add(b, '2 TIFOSI', !!n0 && n0.k === 'tifosi394' && /un punto|pari punti/.test(n0.txt), `prima notizia ${JSON.stringify(n0)}`);
  add(b, '3 CONFERENZA', ((o.lotta || {}).fatti || []).indexOf('f_salvezza') >= 0 && (o.lotta || {}).dom >= 6, `fatti ${JSON.stringify((o.lotta || {}).fatti)} · domande ${(o.lotta || {}).dom}`);
  add(b, '4 MEMORIA', !!((o.lotta || {}).salv && (o.lotta || {}).salv.s === 3), `salv394 ${JSON.stringify((o.lotta || {}).salv)}`);
  add(b, '5 RIQUADRO', !!o.tasto && /SALVI!/.test(o.riq || '') && new RegExp((((o.f2||{}).n||18)-3)+"° posto").test(o.riq || ''), `«${(o.riq || '').slice(0, 160)}»${o.motivo ? ' · ' + o.motivo : ''}`);
  add(b, '6 SCENA', !!o.scena && /Salvi all'ultima giornata/.test(o.testata || '') && o.scenaTipo === 'cerchio' && o.corpi >= 7 && JSON.stringify(o.beats) === '[0,1,2,3,4]'
    && (() => { const Q = o.seq || [], iA = Q.findIndex(x => /Salvezza! Abbracci/.test(x)), iB = Q.findIndex(x => /Carlo Bruni/.test(x)); return iA >= 0 && iB > iA; })() && o.fine && o.fine.come === 'fine' && o.spalle > 0 && !!o.piedi && o.piedi.n === 0,
    `testata «${o.testata || ''}» · scena ${o.scenaTipo} · corpi ${o.corpi} · momenti ${JSON.stringify(o.beats)} · fine ${o.fine && o.fine.come} a ${o.fineS} s · spalle ${JSON.stringify(o.spalle)} · piedi ${JSON.stringify(o.piedi)} · righe ${JSON.stringify(o.seq || R).slice(0, 220)}`);
  const e = o.effetti || {};
  add(b, '7 EFFETTI', e.morale === 6 && e.pop === 2 && e.voce && e.foto && e.festa && o.riquadroDopo === 0 && !o.err.length, `${JSON.stringify(e)} · riquadro dopo ${o.riquadroDopo} · errori ${JSON.stringify(o.err)}`);
}
for (const r of (SOLO === 'verde' ? [false] : SOLO === 'rosso' ? [true] : [false, true])) { const o = await giro(r); console.log(`── braccio ${o.braccio} ${JSON.stringify(o.f1)}`); giudica(o); }
await browser.close(); srv.close();
const V = esiti.filter(x => x.b === 'verde'), Rr = esiti.filter(x => x.b === 'rosso'), K = k => Rr.find(x => x.k === k);
const verde = V.length > 0 && V.every(x => x.ok), rossoCade = Rr.length > 0 && ['1 CALENDARIO', '2 TIFOSI', '4 MEMORIA', '5 RIQUADRO'].every(k => !K(k).ok);
const ok = SOLO ? false : (verde && rossoCade);
console.log(`\nsalvezza-394: ${SOLO ? 'PARZIALE (non vale)' : ok ? 'VERDE' : 'ROSSO'} — verde ${verde ? 'passa' : 'NON passa'} · rosso ${Rr.length ? (rossoCade ? 'cade su calendario, tifosi, memoria e riquadro' : 'NON cade') : 'non girato'}`);
process.exit(ok ? 0 : 1);
