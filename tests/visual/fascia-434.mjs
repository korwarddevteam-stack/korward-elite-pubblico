#!/usr/bin/env node
/* [PO-434 «capitano per merito», Antonio 21/12 09:09 «Sì, falla»] GUARDIANO NON-gate fascia-434, corpi accesi (GLB), telefono 412x915.
   Il conto del merito lo giudica test/logic/fascia-434.test.mjs; qui il gioco vero, su un salvataggio da professionista in Lega A.
   VERDE:
     1) SCALA      scheda Club, Rosa: il riquadro «Fascia» con capitano, vice, «Sei N°…» e i numeri dell'eroe (anni, presenze, voti,
                   spogliatoio), dentro 412 px; da giovane al terzo anno nel club NON e' capitano e la fase e' «la strada e' lunga» o simile
     2) FASCIA     con anni, presenze, voti e spogliatoio da bandiera, al cambio di settimana la fascia passa all'eroe: isCaptain, captainSince,
                   fascia434 {ex = il capitano mostrato prima}, il vecchio capitano dello spogliatoio diventa ex capitano; la scheda dice «Tu»
     3) RIQUADRO   Home: «NUOVO CAPITANO» col nome del capitano uscente e il tasto «Vai nello spogliatoio»
     4) SCENA      spogliatoio (data-fascia434): momenti 0..4 in ordine, fine da sola; il capitano uscente parla (braccia 884) con la fascia
                   al SUO braccio sinistro; tu ti alzi (bacino +0,25 m); allo stacco la fascia e' al TUO braccio sinistro
                   (centro a <= 2 cm dall'osso spalla-gomito) e il capitano uscente ti applaude accanto; regola delle spalle, suole a terra
     5) EFFETTI    fascia434.vista, morale +4, voce del diario «Capitano del …», riquadro sparito, nessun errore di pagina
   ROSSO window.__CPM_NO_G434: nessun riquadro «Fascia», nessuna fascia per merito al cambio di settimana, nessun riquadro in Home.
   Uso: node fascia-434.mjs · CPM_SOLO=verde|rosso (parziale: non vale) · CPM_FOTO=1 foto a 412 px in docs/sviluppo/po434/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '', FOTO = !!process.env.CPM_FOTO;
const DIR = new URL('../../docs/sviluppo/po434/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(DIR, { recursive: true });
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 78, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const stagioni = (n, da) => Array.from({ length: n }, (_, k) => ({ season: da + k, club: CLUB.n, clubId: CLUB.id, matches: 31, goals: 9, assists: 4 }));
const voti = (v) => Array.from({ length: 8 }, (_, k) => ({ season: 9, week: 10 + k, opponent: 'X', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: v }));
const BASE = { name: 'Giro Fascia', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 9, week: 12, age: 22, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista',
  coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: stagioni(2, 7), matches: 10, matchHistory: voti(6.6), teamChemistry: 55, isCaptain: false,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 },
  form: 70, morale: 70, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 11 }, bankBalance: 300000, diary: [] };
const BANDIERA = { age: 33, history: stagioni(7, 2), matches: 11, matchHistory: voti(7.6), teamChemistry: 88, coachTrust: 88 };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

const leggiScala = (page) => page.evaluate(() => { const b = document.querySelector('[data-cpm="fascia434"]'); if (!b) return null; const r = b.getBoundingClientRect(); const t = k => { const e = b.querySelector(`[data-cpm="${k}"]`); return e ? e.textContent : null; };
  return { pos: +b.getAttribute('data-pos'), fase: b.getAttribute('data-fase'), cap: t('fascia434-cap'), vice: t('fascia434-vice'), testo: t('fascia434-eroe'), anni: t('fascia434-anni'), pres: t('fascia434-pres'), voti: t('fascia434-voti'),
    dentro: r.left >= 0 && r.right <= innerWidth + 0.5, sw: document.scrollingElement.scrollWidth, iw: innerWidth }; });

async function giro(rosso) {
  const o = { braccio: rosso ? 'rosso' : 'verde', err: [] };
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage();
  await installCdnRoutes(page); page.on('pageerror', e => o.err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = true; window.__CPM_FASCIA434 = 1; window.__CPM_FIS_APERTE = 1; if (rosso) window.__CPM_NO_G434 = 1;
    localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  /* 1 SCALA da giovane */
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('club')); } catch (e) {} await sleep(1300);
  { const el = await page.$('[data-cpm="fascia434"]'); if (el) { await el.scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -120)); await sleep(400); } }
  o.prima = await leggiScala(page); o.capPrima = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); return P.isCaptain === true; });
  if (FOTO && !rosso) await page.screenshot({ path: DIR + '434-1-scala-giovane.jpg', type: 'jpeg', quality: 82 });
  /* 2 FASCIA: anni e numeri da bandiera, poi una settimana */
  o.capAtteso = await page.evaluate((B) => { const C = window.__CPM_CAREER; C.patch(B); const P = C.snapshot(); const R = window.__CPM_434 ? window.__CPM_434.rosa(P) : null; const S = R ? window.__CPM_434.scala(P, R) : null; return S ? { cap: S.cap, capM: S.capM, io: S.io.tot } : null; }, BANDIERA);
  await sleep(600);
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(); C.patch({ week: (P.week || 12) + 1 }); });
  await sleep(1800);
  o.dopo = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); const ex = (P.teammates || []).filter(t => t && t.archetype === 'ex_capitano').length, cap = (P.teammates || []).filter(t => t && t.archetype === 'capitano').length;
    return { isCaptain: P.isCaptain === true, since: P.captainSince, fa: P.fascia434 || null, ex, capT: cap }; });
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('club')); } catch (e) {} await sleep(1200);
  { const el = await page.$('[data-cpm="fascia434"]'); if (el) { await el.scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, -120)); await sleep(400); } }
  o.scalaDopo = await leggiScala(page);
  /* 3 RIQUADRO */
  try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); } catch (e) {} await sleep(1000);
  o.riq = await page.evaluate(() => { const c = document.querySelector('[data-cpm="fascia434-card"]'); return c ? c.textContent : ''; });
  const btn = page.locator('[data-cpm="fascia434-card"]').getByRole('button', { name: /Vai nello spogliatoio/ }).first();
  o.tasto = await btn.count() > 0;
  if (!o.tasto) { o.motivo = 'riquadro «NUOVO CAPITANO» assente'; await ctx.close(); return o; }
  for (let k = 0; k < 4 && await page.$('[role=dialog]'); k++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500); }/* [giro 3537] un evento della settimana puo' coprire il riquadro: si chiude prima del tocco */
  await btn.scrollIntoViewIfNeeded().catch(() => {}); await sleep(300);
  if (FOTO && !rosso) await page.screenshot({ path: DIR + '434-2-home-nuovo-capitano.jpg', type: 'jpeg', quality: 82 });
  const P0 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  await btn.click();
  o.scena = await page.waitForSelector('[data-fascia434="1"]', { timeout: 8000 }).then(() => true).catch(() => false);
  if (o.scena) {
    await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
    o.righe = {}; const foto = {}; const t0 = Date.now(); o.parlaW = 0;
    while (Date.now() - t0 < 100000) {
      const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}, f = document.querySelector('[data-cpm="frase434"]');
        return { b: G.beat, s: G.tScena, fine: G.fine || null, fineS: G.fineS || null, riga: f && getComputedStyle(f).opacity > 0.5 ? f.textContent : '', scena: G.scena, corpi: G.corpi, err: G.errore,
          spalle: G.spalle, piedi: G.piedi, beats: G.beats || null, fa: G.fa434 || null, parla: G.parla884 || null, eroe: G.eroe || [], capDeriva: G.capDeriva, viva: !!document.querySelector('[data-fascia434="1"]') }; });
      if (c.beats) o.beats = c.beats; Object.assign(o, { scenaTipo: c.scena, corpi: c.corpi, spalle: c.spalle, piedi: c.piedi, fa: c.fa, eroeY: c.eroe, gErr: c.err });
      if (c.parla && c.parla.w > o.parlaW) o.parlaW = c.parla.w;
      if (c.fine || !c.viva) { o.fine = c.fine; o.fineS = c.fineS; break; }
      if (c.b != null && c.riga && !o.righe[c.b]) o.righe[c.b] = c.riga;
      if (FOTO && !rosso) for (const [k, ok] of [['3-stanza', c.b === 0 && c.s > 1.2], ['4-capitano-parla', c.b === 1 && c.s > 4.2], ['5-ti-alzi', c.b === 2 && c.s > 7.4], ['6-fascia', c.b === 3 && c.s > 8.6], ['7-fascia-largo', c.b === 3 && c.s > 10.6]])
        if (ok && !foto[k]) { foto[k] = 1; await page.screenshot({ path: DIR + `434-${k}.jpg`, type: 'jpeg', quality: 82 }); }
      await sleep(120);
    }
    await page.waitForSelector('[data-fascia434="1"]', { state: 'detached', timeout: 15000 }).catch(() => {});
  }
  await sleep(900);
  const P1 = await page.evaluate(() => window.__CPM_CAREER.snapshot());
  const voce = (P1.diary || []).slice().reverse().find(e => e && /Capitano del/.test(String(e.headline || '')));
  o.effetti = { vista: !!(P1.fascia434 && P1.fascia434.vista), morale: (P1.morale | 0) - (P0.morale | 0), voce: !!voce };
  o.riqDopo = await page.locator('[data-cpm="fascia434-card"]').count();
  await ctx.close(); return o;
}

const esiti = [];
const add = (b, k, ok, d) => { esiti.push({ b, k, ok }); console.log(`  [${ok ? 'OK ' : 'NO '}] ${b} ${k} — ${d}`); };
function giudica(o) {
  const b = o.braccio, P = o.prima || {}, A = o.capAtteso || {}, Dd = o.dopo || {}, S2 = o.scalaDopo || {}, fa = o.fa || {};
  add(b, '1 SCALA', !!o.prima && P.pos >= 3 && !o.capPrima && /Sei \d+° nella gerarchia/.test(P.testo || '') && /Anni/.test(P.anni || '') && /Voti/.test(P.voti || '') && P.dentro && P.sw <= P.iw,
    `pos ${P.pos} · fase «${P.fase}» · cap ${P.cap} · vice ${P.vice} · «${P.testo}» · ${P.anni} ${P.pres} ${P.voti} · dentro ${P.dentro} · sw ${P.sw}/${P.iw}`);
  add(b, '2 FASCIA', Dd.isCaptain && Dd.since === 9 && Dd.fa && Dd.fa.ex && A.cap && Dd.fa.ex === A.cap && !Dd.fa.vista && Dd.capT === 0 && S2.cap === 'Tu' && S2.pos === 1,
    `atteso ${JSON.stringify(A)} · dopo ${JSON.stringify(Dd)} · scheda cap ${S2.cap} pos ${S2.pos}`);
  add(b, '3 RIQUADRO', !!o.tasto && /NUOVO CAPITANO/.test(o.riq || '') && !!(Dd.fa && o.riq.indexOf(Dd.fa.ex) >= 0), `«${(o.riq || '').slice(0, 170)}»${o.motivo ? ' · ' + o.motivo : ''}`);
  const ys = (o.eroeY || []).map(x => x[1]), alza = ys.length ? Math.max(...ys) - Math.min(...ys) : 0;
  add(b, '4 SCENA', !!o.scena && o.scenaTipo === 'fascia' && o.corpi >= 7 && JSON.stringify(o.beats) === '[0,1,2,3,4]' && o.fine && o.fine.come === 'fine'
    && o.parlaW >= 0.9 && fa.cap && fa.cap.n > 0 && fa.vista && fa.eroe && fa.eroe.n > 0 && fa.asseMax <= 0.02 && fa.capClap != null && alza >= 0.25 && o.spalle > 0 && !!o.piedi && o.piedi.n === 0
    && /Il capitano/.test((o.righe || {})[1] || '') && /nuovo capitano/.test((o.righe || {})[3] || ''),
    `scena ${o.scenaTipo} · corpi ${o.corpi} · momenti ${JSON.stringify(o.beats)} · fine ${o.fine && o.fine.come} a ${o.fineS} s · parla ${o.parlaW} · fascia ${JSON.stringify(fa)} · alza ${alza.toFixed(2)} · spalle ${o.spalle} · piedi ${JSON.stringify(o.piedi)} · errore ${o.gErr} · righe ${(JSON.stringify(o.righe) || "").slice(0, 240)}`);
  const e = o.effetti || {};
  add(b, '5 EFFETTI', e.vista && e.morale === 4 && e.voce && o.riqDopo === 0 && !(o.err || []).length, `${JSON.stringify(e)} · riquadro dopo ${o.riqDopo} · errori ${JSON.stringify(o.err)}`);
}
for (const r of (SOLO === 'verde' ? [false] : SOLO === 'rosso' ? [true] : [false, true])) { const o = await giro(r); console.log(`── braccio ${o.braccio}`); giudica(o); }
await browser.close(); srv.close();
const V = esiti.filter(x => x.b === 'verde'), Rr = esiti.filter(x => x.b === 'rosso'), K = k => Rr.find(x => x.k === k);
const verde = V.length > 0 && V.every(x => x.ok), rossoCade = Rr.length > 0 && ['1 SCALA', '2 FASCIA', '3 RIQUADRO'].every(k => !K(k).ok);
const ok = SOLO ? false : (verde && rossoCade);
console.log(`\nfascia-434: ${SOLO ? 'PARZIALE (non vale)' : ok ? 'VERDE' : 'ROSSO'} — verde ${verde ? 'passa' : 'NON passa'} · rosso ${Rr.length ? (rossoCade ? 'cade su scala, fascia e riquadro' : 'NON cade') : 'non girato'}`);
process.exit(ok ? 0 : 1);
