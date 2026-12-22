#!/usr/bin/env node
/* [PO-387 «"Festeggia con la squadra" mostra davvero una festa»] GUARDIANO NON-gate festa-387, corpi accesi (GLB), telefono 412x915.
   Percorso vero: salvataggio da professionista col titolo gia' matematico (2 giornate su 2 giocate, 6 punti contro 0) -> Home -> riquadro
   «CAMPIONI DI …» -> tasto «Festeggia con la squadra».
   VERDE (window.__CPM_FESTA387, sotto ?cpmtest=1 la scena e' spenta senza):
     1) SCENA     il tasto apre la festa nello spogliatoio (data-festa882), testata «Festa · Campioni di …» SENZA punteggio
     2) CERCHIO   scena «cerchio»: >= 7 corpi, salto del gruppo >= 0,06 m, nessuno piu' vicino di 0,5 m a un altro, deriva < 0,05 m
     3) RIGHE     momento 0 «Campioni di …! Musica…», momento 1 «Tutti in cerchio intorno a te», momento 2 «… ride»
     4) MOMENTI   0..4 in ordine (testimone della scena), fine da sola («fine») fra 7 e 12 s di scena; «Salta» visibile in ogni campione
     5) TERRA     la regola delle spalle (146) gira, nessuna correzione della suola oltre 1,5 m/s (testimoni del giro 854)
     6) MUSICA    la scena chiede la musica della festa (AudioMgr.festa882)
     7) EFFETTI   dopo la scena: titleCelebSeason = stagione, morale +5, popolarita' +3, la voce del diario «Campioni di …» porta la foto
                  (data:image/jpeg), il riquadro del titolo sparisce dalla Home, nessun errore di pagina
   ROSSO window.__CPM_NO_G387 (com'era prima): il tasto applica subito gli effetti, nessuna scena, voce del diario senza foto.
   Il guardiano esce 0 solo se il verde passa TUTTO e il rosso cade sui punti 1 e 7 (foto).
   Uso: node festa-387.mjs · CPM_SOLO=verde|rosso (parziale: non vale) · CPM_FOTO=1 foto prima/dopo a 412 px in docs/sviluppo/giro387/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '', FOTO = !!process.env.CPM_FOTO;
const DIR = new URL('../../docs/sviluppo/giro387/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(DIR, { recursive: true });
/* un club vero della Lega A: la migrazione della carriera ricostruisce lega, calendario e classifica di un club che non esiste. Il titolo
   matematico si scrive DOPO il caricamento (__CPM_CAREER.patch): tutte le giornate di campionato giocate, 3 punti a partita contro 0 */
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 82, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const BASE = { name: 'Giro Festa', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 3, age: 24, ovr: 74, tutorialDone: true, club: CLUB, jerseyNum: 9,
  coach: { name: 'Carlo Bruni', style: 'Offensivo' },
  stats: { 'velocità': 74, tecnica: 74, fisico: 74, 'mentalità': 74, tiro: 75, passaggio: 74, dribbling: 74, posizionamento: 74 },
  form: 70, morale: 70, fatigue: 10, popularity: 40, coachTrust: 60, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, bankBalance: 300000, diary: [] };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

async function giro(rosso) {
  const o = { braccio: rosso ? 'rosso' : 'verde', err: [] };
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage();
  await installCdnRoutes(page); page.on('pageerror', e => o.err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = true; window.__CPM_FESTA387 = 1; window.__CPM_PASSO854 = 0.05; /* [giro 1310] orologio di scena a passo fisso: sul runner lento un fotogramma di 1-2 s saltava un momento intero (misurato: [0,1,3,4] e [0,1,2,4] in due prove di fila) */ if (rosso) window.__CPM_NO_G387 = 1;
    localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  o.club = await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(); const lega = (m) => m && (!m.type || m.type === 'league');
    const cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    const st = (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 });
    C.patch({ calendar: cal, standings: st }); return { id: P.club.id, lg: P.club.lg, n, squadre: st.length }; });
  await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); } catch (e) {} await sleep(800);
  const btn = page.getByRole('button', { name: /Festeggia con la squadra/ }).first();
  o.tasto = await btn.count() > 0;
  if (!o.tasto) { o.motivo = 'tasto «Festeggia con la squadra» assente'; await ctx.close(); return o; }
  await btn.scrollIntoViewIfNeeded().catch(() => {}); await sleep(300);
  if (FOTO && !rosso) await page.screenshot({ path: DIR + '387-prima-home.jpg', type: 'jpeg', quality: 82 });
  const P0 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  await btn.click();
  const sa = await page.waitForSelector('[data-festa882="1"]', { timeout: 8000 }).then(() => true).catch(() => false);
  o.scena = sa;
  if (sa) {
    await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
    o.testata = await page.evaluate(() => { const d = document.querySelector('[data-festa882="1"]'); const t = d && d.querySelector('div[style*="uppercase"]'); return t ? t.textContent : ''; });
    o.beat = []; o.righe = {}; o.seq = []; o.campioni = 0; o.salta = 0; const foto = {}; const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}, f = document.querySelector('[data-cpm="frase882"]'), b = document.querySelector('[data-cpm="salta854"]');
        let sv = false; if (b) { const r = b.getBoundingClientRect(); sv = r.height >= 44 && r.top >= 0 && r.bottom <= innerHeight; }
        return { b: G.beat, s: G.tScena, fine: G.fine || null, fineS: G.fineS || null, riga: f && getComputedStyle(f).opacity > 0.5 ? f.textContent : '', salta: sv, scena: G.scena, corpi: G.corpi, var: G.var || null,
          spalle: G.spalle, piedi: G.piedi, beats: G.beats || null, foto: G.foto || null, polG: !!G.polaroid, a: window.__CPM_FES882A ? window.__CPM_FES882A.chieste : 0, viva: !!document.querySelector('[data-festa882="1"]') }; });
      if (c.beats) o.beats = c.beats; Object.assign(o, { scenaTipo: c.scena, corpi: c.corpi, var: c.var, spalle: c.spalle, piedi: c.piedi, fotoG: c.foto, musica: c.a, polaroid: o.polaroid || c.polG });
      if (c.fine || !c.viva) { o.fine = c.fine; o.fineS = c.fineS; break; }
      o.campioni++; if (c.salta) o.salta++;
      if (c.b != null && o.beat[o.beat.length - 1] !== c.b) o.beat.push(c.b); if (c.riga && o.seq[o.seq.length - 1] !== c.riga) o.seq.push(c.riga); /* [giro 1310] la riga la disegna React dopo il momento: si legge l'ORDINE delle righe, non l'accoppiata col contatore */
      if (FOTO && !rosso) for (const [k, ok] of [['1-musica', c.b === 0 && c.s > 1.0], ['2-cerchio-salto', c.b === 1 && c.s > 4.4], ['3-mister', c.b === 2 && c.s > 6.7], ['4-foto', c.b === 3 && c.polG && c.s > 8.25]])
        if (ok && !foto[k]) { foto[k] = 1; await page.screenshot({ path: DIR + `387-dopo-${k}.jpg`, type: 'jpeg', quality: 82 }); }
      await sleep(120);
    }
    await page.waitForSelector('[data-festa882="1"]', { state: 'detached', timeout: 15000 }).catch(() => {});
  }
  await sleep(900);
  const P1 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  const voce = (P1.diary || []).slice().reverse().find(e => e && /Campioni di/.test(String(e.headline || '')));
  o.effetti = { cel: P1.titleCelebSeason === P1.season, morale: (P1.morale | 0) - (P0.morale | 0), pop: (P1.popularity | 0) - (P0.popularity | 0), voce: !!voce,
    foto: !!(voce && typeof voce.foto === 'string' && voce.foto.indexOf('data:image/jpeg') === 0), fotoKB: voce && voce.foto ? Math.round(voce.foto.length * 0.75 / 1024) : 0 };
  o.riquadro = await page.getByRole('button', { name: /Festeggia con la squadra/ }).count();
  if (FOTO && !rosso) { try { await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(900); } catch (e) {} }
  await ctx.close(); return o;
}

const esiti = [];
const add = (b, k, ok, d) => { esiti.push({ b, k, ok }); console.log(`  [${ok ? 'OK ' : 'NO '}] ${b} ${k} — ${d}`); };
function giudica(o) {
  const b = o.braccio, v = o.var || {}, R = o.righe || {}, bt = (o.beat || []).join('');
  add(b, '1 SCENA', !!o.scena && /Campioni di/.test(o.testata || '') && !/\d-\d/.test(o.testata || ''), `tasto ${o.tasto} · scena ${o.scena} · testata «${o.testata || ''}»`);
  add(b, '2 CERCHIO', o.scenaTipo === 'cerchio' && o.corpi >= 7 && v.salto >= 0.06 && v.dMin >= 0.5 && v.deriva < 0.05, `scena ${o.scenaTipo} · corpi ${o.corpi} · salto ${v.salto} · dMin ${v.dMin} · deriva ${v.deriva}`);
  const Q = o.seq || []; const iM = Q.findIndex(x => /Campioni di .*Musica/.test(x)), iC = Q.findIndex(x => /in cerchio intorno a te/.test(x)), iR = Q.findIndex(x => /ride/.test(x));
  add(b, '3 RIGHE', iM >= 0 && iC > iM && iR > iC, JSON.stringify(Q).slice(0, 300));
  add(b, '4 MOMENTI', JSON.stringify(o.beats) === '[0,1,2,3,4]' && o.fine && o.fine.come === 'fine' && o.fineS >= 7 && o.fineS <= 12 && o.campioni > 0 && o.salta === o.campioni, `momenti ${JSON.stringify(o.beats)} (campionati ${bt}) · fine ${o.fine && o.fine.come} a ${o.fineS} s di scena · salta ${o.salta}/${o.campioni}`);
  add(b, '5 TERRA', o.spalle > 0 && !!o.piedi && o.piedi.n === 0, `spalle ${JSON.stringify(o.spalle)} · piedi ${JSON.stringify(o.piedi)}`);
  add(b, '6 MUSICA', (o.musica | 0) >= 1, `richieste ${o.musica}`);
  const e = o.effetti || {};
  add(b, '7 EFFETTI', e.cel && e.morale === 5 && e.pop === 3 && e.voce && e.foto && e.fotoKB >= 3 && o.riquadro === 0 && !o.err.length, `${JSON.stringify(e)} · riquadro ${o.riquadro} · errori ${JSON.stringify(o.err)}`);
}
const out = [];
for (const r of (SOLO === 'verde' ? [false] : SOLO === 'rosso' ? [true] : [false, true])) { const o = await giro(r); console.log(`── braccio ${o.braccio} ${JSON.stringify(o.club)}`); giudica(o); out.push(o); }
await browser.close(); srv.close();
const V = esiti.filter(x => x.b === 'verde'), Rr = esiti.filter(x => x.b === 'rosso');
const verde = V.length > 0 && V.every(x => x.ok), rossoCade = Rr.length > 0 && !Rr.find(x => x.k === '1 SCENA').ok && !Rr.find(x => x.k === '7 EFFETTI').ok;
const rossoEffetti = Rr.length ? out.find(x => x.braccio === 'rosso').effetti : null;
if (Rr.length) console.log(`  rosso: effetti applicati subito senza foto ${JSON.stringify(rossoEffetti)}`);
const ok = SOLO ? false : (verde && rossoCade);
console.log(`\nfesta-387: ${SOLO ? 'PARZIALE (non vale)' : ok ? 'VERDE' : 'ROSSO'} — verde ${verde ? 'passa' : 'NON passa'} · rosso ${Rr.length ? (rossoCade ? 'cade sulla scena e sulla foto' : 'NON cade') : 'non girato'}`);
process.exit(ok ? 0 : 1);
