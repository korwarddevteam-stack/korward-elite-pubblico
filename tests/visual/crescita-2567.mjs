#!/usr/bin/env node
/* [giri 2567-2568 · PO-2794/2795, seguito di Antonio 25/12 «un club piccolo che diventa più prestigioso»] GUARDIANO crescita-2567:
   la crescita del club si vede. Tre salvataggi VERI della stessa carriera a FC Salernum (misura-scalata-2564, seme 2): piccolo (stagione 2, 56), medio
   (stagione 3, 60), grande (stagione 7, 83, stadio ampliato). Gioco vero, 384x758, corpi accesi.
   A) REGOLE    lo stadio chiesto senza dire l'ampliamento e' quello della partita; il passaggio di livello si segna una volta per club (giu' e di nuovo su:
                niente; salto dal piccolo al grande: una sola festa); lo stadio nel diario solo se cresce davvero, coi posti veri; senza carriera aperta niente resta
   B) AMBIENTI  sala stampa, zona mista, spogliatoio, ufficio, firma e presentazione al livello giusto nei tre salvataggi; presentazione nello stadio ampliato
   C) FESTA     Home alla settimana 3 del medio e del grande: riquadro, scena nella sala nuova, scelta, effetti esatti, diario; poi non torna piu'
   D) VECCHI    i salvataggi veri di versioni vecchie (fixtures/vecchi-1516, professionisti): aperti tengono livello e prestigio, nessuna festa in tutta la stagione
   ROSSO window.__CPM_NO_G2567 (presentazione nel vecchio stadio) e __CPM_NO_G2568 (nessun riquadro).
   Uso: node crescita-2567.mjs · CPM_SOLO=A,B,C,D (parziale, non vale) · CPM_FOTO=1 foto doppie in out/crescita-2567/ */
import fs from 'node:fs';
import { PNG } from 'pngjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean), FOTO = !!process.env.CPM_FOTO, fa = k => !SOLO.length || SOLO.includes(k);
const OUT = new URL('./out/crescita-2567/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const leggi = f => JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8'));
const CASI = [['piccolo', 0], ['medio', 1], ['grande', 2]].map(([n, l]) => ({ n, l, s: leggi(`crescita-2567/${n}.json`) }));
const ko = [], no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

async function apri(salv, rosso) {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = [];
  await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = true; window.__CPM_G2588_ON = 1; window.__CPM_FERMA854 = 1; window.__CPM_NO_G912 = 1; if (rosso) { window.__CPM_NO_G2567 = 1; window.__CPM_NO_G2568 = 1; }
    if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); } }, { s: salv, rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { const C = window.__CPM_CAREER; for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} });
  return { page, err, ctx };
}
const luce = buf => { const q = PNG.sync.read(buf); let l = 0, n = 0; for (let k = 0; k < q.data.length; k += 400) { l += q.data[k + 1]; n++; } return l / n; };
const foto = (page, n) => page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 88 });
const sgombra = async page => { for (let k = 0, liberi = 0; k < 20 && liberi < 4; k++) { const c = await page.evaluate(() => { const iv = document.querySelector('[data-cpm="intervista231"]'); if (iv) { const b = [...iv.querySelectorAll('button')].filter(x => !x.disabled).pop(); if (b) b.click(); return 1; } const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0 && !x.querySelector('[data-cpm="discorso2588"]')).pop(); if (!d) return 0; const b = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (b) b.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(c ? 700 : 250); } };

async function regole() {
  for (const { n, s } of CASI) { const { page, err, ctx } = await apri(s);
    const r = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(), c = P.club, t = P.clubEvo.stadiumTier, vero = stadiumConfigFor(c, { stadiumTier: t }), senza = stadiumConfigFor(c), esplicito = stadiumConfigFor(c, { stadiumTier: 0 }), altro = CLUBS.find(x => x.id !== c.id && x.lg === c.lg);
      const p0 = { ...P, club: { ...c, p: 50 }, casa2567: undefined, clubEvo: { ...P.clubEvo, stadiumTier: 0 } }, su = (p, q, tier = 0) => { const club = { ...c, p: q }, n = { ...p, club, season: p.season + 1, clubEvo: { ...P.clubEvo, stadiumTier: tier } }; return { o: casa2567(p, n, club), n }; };
      const passo = (p, q, tier) => { const { o, n } = su(p, q, tier); return { ...n, ...(o.memo ? { casa2567: o.memo } : {}) }; };
      const a = passo(p0, 60), b = passo(a, 55), d = passo(b, 61), e = passo(d, 80), f = passo(e, 70), g = passo(f, 81), salto = passo(p0, 80);
      const f0 = su(p0, 51).o.stadio || null, f1 = su({ ...p0, club: { ...c, p: 70 } }, 71, 1).o.stadio || null;
      return { t, vero: vero.capacity, senza: senza.capacity, esplicito: esplicito.capacity, altro: stadiumConfigFor(altro).capacity === stadiumConfigFor(altro, { stadiumTier: 0 }).capacity, u18: stadiumConfigFor({ ...c, isU18: true }).capacity === stadiumConfigFor({ ...c, isU18: true }, { stadiumTier: 0 }).capacity,
        feste: [a, b, d, e, f, g].map(x => x.casa2567 && x.casa2567.a ? x.casa2567.a.l : 0).join(''), salto: JSON.stringify(salto.casa2567), f0, f1: f1 && f1.headline + ' · ' + f1.body }; });
    no(r.senza === r.vero && (r.t ? r.vero > r.esplicito : r.vero === r.esplicito) && r.altro && r.u18, `A ${n}: stadio ${r.senza} posti, in partita ${r.vero}, senza ampliamento ${r.esplicito} (ampliamenti ${r.t}); altri club e Primavera come prima ${r.altro} ${r.u18}`);
    if (n === 'piccolo') { no(r.feste === '100200', `A feste salendo, scendendo e risalendo: ${r.feste} (attese 100200)`); const g = JSON.parse(r.salto); no(g.a.l === 2 && g.v.sal.join() === '1,2', `A salto dal piccolo al grande: ${r.salto}`); no(!r.f0 && /Da [\d.]+ a [\d.]+ posti/.test(r.f1 || ''), `A diario dello stadio: senza crescita ${r.f0}, con crescita «${r.f1}»`); }
    no(!err.length, `A ${n}: errori ${JSON.stringify(err)}`); await ctx.close(); }
}
const MONTA = { spogliatoio: ['Spogliatoio854', '__CPM_G854', 758], ufficio: ['UfficioStage862', '__CPM_UFF862', 318], firma: ['FirmaStage1019', '__CPM_F1019', 461], presentazione: ['PresentationStage3D', null, 758] };
async function ambienti(rosso) {
  for (const { n, l, s } of (rosso ? CASI.slice(2) : CASI.filter(c => !process.env.CPM_CASO || process.env.CPM_CASO === c.n))) { const { page, err, ctx } = await apri(s, rosso), R = {}, tag = rosso ? 'rosso' : n;
    if (!rosso) { await vaiHome(page, 5);
      await page.evaluate(() => window.__CPM_CAREER.forceInterview('win')); await page.waitForFunction(() => { const q = window.__CPM_SALA1187; return q && q.pronta && q.t >= 0.8; }, null, { timeout: 90000 });
      R.sala = await page.evaluate(() => (window.__CPM_SALA1187.g2413 || {}).liv); await foto(page, tag + '-sala');
      for (let i = 0; i < 8 && await page.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); i++) { await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="intervista231"] button')].pop(); x && x.click(); }); await sleep(1200); }
      await page.evaluate(() => window.__CPM_CAREER.forceInterview('weekly')); await page.waitForFunction(() => { const q = window.__CPM_ZM2048; return q && q.pronta && q.t > 0.4; }, null, { timeout: 90000 });
      R.zona = await page.evaluate(() => (window.__CPM_ZM2048.g2414 || {}).liv);
      for (let i = 0; i < 8 && await page.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); i++) { await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="intervista231"] button')].pop(); x && x.click(); }); await sleep(1200); }
    }
    for (const k of (rosso ? ['presentazione'] : Object.keys(MONTA))) { const [comp, w, h] = MONTA[k];
      await page.evaluate(({ comp, w, h }) => { const P = window.__CPM_CAREER.snapshot(), c = P.club; if (w) window[w] = null; window.__stad = null; if (!window.__orig2567) { window.__orig2567 = stadiumConfigFor; stadiumConfigFor = function (a, b) { const r = window.__orig2567(a, b); window.__stad = { cap: r.capacity, tpl: r.template }; return r; }; }
        document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco2567'; el.style.cssText = `position:fixed;left:0;top:0;width:384px;height:${h}px;background:#000;overflow:hidden;z-index:99999`; document.body.appendChild(el);
        const base = { club: c, trofei: P.trophies || [], avatarId: P.avatarId | 0, heroNum: P.jerseyNum || 9, heroName: P.name, nome: P.name }, pr = { Spogliatoio854: { tipo: 'derby', compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel', 'Pinto', 'Moretti', 'Villa', 'Greco'].map((x, i) => ({ name: 'P. ' + x, num: i + 2 })) }, UfficioStage862: { coachName: 'Mister Conti', tema: 'fiducia' }, FirmaStage1019: { tipo: 'rinnovo' }, PresentationStage3D: { beat: 0, total: 6, seed: 7, stagione: P.season } }[comp];
        (window.__rad = ReactDOM.createRoot(el)).render(React.createElement(eval(comp), { ...base, ...pr })); }, { comp, w, h });
      if (w) { await page.waitForFunction(([w, k]) => { const q = window[w]; return q && (k === 'spogliatoio' ? q.pronta && q.tScena >= 1 : q.corpi > 0 && q.t > (k === 'ufficio' ? 9 : 7.6)); }, [w, k], { timeout: 120000 }).catch(async e => { throw new Error(k + ' ' + n + ': ' + JSON.stringify(await page.evaluate(w => { const q = window[w] || {}; return { t: q.t, corpi: q.corpi, pronta: q.pronta, errore: q.errore, chiavi: Object.keys(q).slice(0, 12) }; }, w))); }); if (k === 'spogliatoio') { for (let i = 0; i < 40 && luce(await page.screenshot()) <= 30; i++) await sleep(1000); await sleep(1500); }/* il velo nero si alza quando i corpi sono pronti */
        R[k] = await page.evaluate(([w, k]) => (window[w][k === 'spogliatoio' ? 'g2415' : 'g2416'] || {}).liv, [w, k]); }
      else { await page.waitForFunction(() => window.__stad && window.__CPM_PRES_SCENE, null, { timeout: 60000 }); await sleep(FOTO ? 14000 : 3000); R.stadio = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); return { ...window.__stad, vero: window.__orig2567(P.club, { stadiumTier: P.clubEvo.stadiumTier }).capacity }; }); }
      if (h < 758) await page.screenshot({ path: `${OUT}${tag}-${k}.jpg`, type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 384, height: h } }); else await foto(page, `${tag}-${k}`);
      await page.evaluate(() => { try { window.__rad.unmount(); } catch (e) {} document.getElementById('banco2567').remove(); document.getElementById('root').style.display = ''; }); await sleep(500); }
    if (rosso) no(R.stadio.cap < R.stadio.vero, `B rosso: presentazione in uno stadio da ${R.stadio.cap}, la partita ne ha ${R.stadio.vero}`);
    else { const lv = ['sala', 'zona', 'spogliatoio', 'ufficio', 'firma'].map(k => R[k]); no(lv.every(x => x === l) && R.stadio.cap === R.stadio.vero, `B ${n}: livelli sala, zona mista, spogliatoio, ufficio, firma ${lv.join(' ')} (atteso ${l}); presentazione ${R.stadio.tpl} da ${R.stadio.cap}, in partita ${R.stadio.vero}`); }
    no(!err.length, `B ${tag}: errori ${JSON.stringify(err)}`); await ctx.close(); }
}
const riq = page => page.evaluate(() => { const c = document.querySelector('[data-cpm="pres2588-card"]'); if (!c) return null; const r = c.getBoundingClientRect(); return { tipo: c.dataset.tipo, t: c.textContent, dentro: r.left >= 0 && r.right <= innerWidth + 0.5 && document.scrollingElement.scrollWidth <= innerWidth }; });
const vaiHome = async (page, week) => { await page.evaluate(w => { const C = window.__CPM_CAREER, P = C.snapshot(); C.patch({ week: w, morale: 60, teamChemistry: 55, tutorialDone: true, campDone: true, presidentModalSeason: P.season, jerseyNumSeason: P.season, drawSeen: P.season, mercatoSeen: P.season, presentSeason: P.season, agentCheckin: P.season }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }, week); await sleep(1000); await sgombra(page); };
const snap = page => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); return { mo: P.morale, tc: P.teamChemistry, casa: P.casa2567 || null, di: (P.diary || []).filter(d => d && d.e === '🏛️').slice(-1)[0] || null, ra: rapporto1008(P) }; });
async function festa(rosso) {
  for (const [i, { n, l, s }] of CASI.entries()) { if (rosso && i !== 1 || process.env.CPM_CASO && process.env.CPM_CASO !== n) continue; const { page, err, ctx } = await apri(s, rosso); await vaiHome(page, 3); const r = await riq(page), tag = rosso ? 'rosso' : n;
    if (!l || rosso) { no(!r, `C ${tag}: nessun riquadro (${r && r.t})`); await ctx.close(); continue; }
    if (!r || r.tipo !== 'scalata') { no(false, `C ${n}: riquadro ${JSON.stringify(r)}`); await foto(page, n + '-festa-manca'); await ctx.close(); continue; }
    await page.locator('[data-cpm="pres2588-vai"]').evaluate(x => x.scrollIntoView({ block: 'center' })); await sleep(600); await foto(page, n + '-festa-home');
    const k = l === 1 ? 'compagni' : 'presidente', p0 = await snap(page); await page.locator('[data-cpm="pres2588-vai"]').first().click({ timeout: 8000 });
    await page.waitForFunction(() => window.__CPM_G2588 && (window.__CPM_G2588.pronta || window.__CPM_G2588.errore), null, { timeout: 150000 });
    const righe = []; let scelto = 0, bv = -1, fine = null, t0 = Date.now();
    while (Date.now() - t0 < 260000) { const c = await page.evaluate(k => { const q = document.querySelector(`[data-cpm="scelta2588-${k}"]`), f = document.querySelector('[data-cpm="frase2588"]'); return { b: window.__CPM_G2588.beat, fine: window.__CPM_FINE2588 || null, e: window.__CPM_G2588.errore || null, q: !!q, t: f ? f.textContent : '' }; }, k);
      if (c.t && !righe.includes(c.t)) righe.push(c.t); if (c.fine || c.e) { fine = c.fine || c; break; } if (c.b !== bv) { bv = c.b; if (FOTO) { await sleep(900); await foto(page, `${n}-festa-b${bv}`); } }
      if (c.q && !scelto) { if (FOTO) await foto(page, n + '-festa-scelta'); scelto = await page.evaluate(k => { document.querySelector(`[data-cpm="scelta2588-${k}"]`).click(); return 1; }, k); } await sleep(200); }
    await sleep(900); const p1 = await snap(page), dopo = [];
    for (const w of [3, 6, 14]) { await vaiHome(page, w); const x = await riq(page); dopo.push(x ? x.tipo : 0); }
    no(r.dentro && scelto && fine && fine.k === k && p1.mo - p0.mo === 3 && p1.tc - p0.tc === (l === 1 ? 2 : 0) && p1.ra - p0.ra === (l === 2 ? 3 : 0) && p1.casa && !p1.casa.a && !dopo.includes('scalata') && p1.di && p1.di.e === '🏛️' && !err.length && !/undefined|NaN|null/.test(righe.join() + r.t),
      `C ${n}: «${r.t}» · ${JSON.stringify(righe)} · scelta ${k} · fine ${JSON.stringify(fine)} · morale +${p1.mo - p0.mo}, intesa +${p1.tc - p0.tc}, rapporto +${p1.ra - p0.ra} · diario «${p1.di && p1.di.headline}: ${p1.di && p1.di.body}» · dopo ${dopo} · errori ${JSON.stringify(err)}`);
    await ctx.close(); }
}
async function vecchi() {
  const dir = new URL('./fixtures/vecchi-1516/', import.meta.url); let n = 0;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) { const s = leggi('vecchi-1516/' + f), salv = JSON.parse(s.localStorage['cpm-v3'] || '{}'), P = salv.player; if (!P || !P.club || P.retired || P.proStatus !== 'pro' || /svincolato|ritiro|figlio/.test(f)) continue;
    const { page, err, ctx } = await apri(salv); n++;
    const r = await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), feste = []; for (let w = 1; w <= 38; w++) { const m = window.__CPM_2588.momento({ ...P, week: w }); if (m && m.tipo === 'scalata') feste.push(w); } return { p: P.club.p, id: P.club.id || P.club.n, liv: livello2413(P.club), casa: P.casa2567 || null, feste, cap: stadiumConfigFor(P.club).capacity, vero: stadiumConfigFor(P.club, { stadiumTier: (P.clubEvo && P.clubEvo.clubId === (P.club.id || P.club.n) && P.clubEvo.stadiumTier) || 0 }).capacity }; });
    const l0 = P.club.p <= 57 ? 0 : P.club.p < 78 ? 1 : 2; no(r.liv === l0 && !r.casa && !r.feste.length && r.cap === r.vero && !err.length, `D ${f}: ${r.id}, prestigio ${P.club.p} → ${r.p}, livello ${l0} → ${r.liv}, feste ${r.feste.length}, stadio ${r.cap}/${r.vero}, errori ${JSON.stringify(err)}`); await ctx.close(); }
  no(n >= 4, `D salvataggi vecchi giudicati: ${n}`);
}
try { if (fa('A')) await regole(); if (fa('B')) { await ambienti(); await ambienti(true); } if (fa('C')) { await festa(); await festa(true); } if (fa('D')) await vecchi(); }
catch (e) { no(false, 'ERRORE ' + String(e.stack || e.message).slice(0, 400)); }
await browser.close(); srv.close();
console.log(`crescita-2567: ${SOLO.length ? 'PARZIALE (non vale) · ' : ''}${ko.length ? 'ROSSO · ' + ko.join(' · ').slice(0, 600) : 'VERDE'}`); process.exit(ko.length || SOLO.length ? 1 : 0);
