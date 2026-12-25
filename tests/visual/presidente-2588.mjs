#!/usr/bin/env node
/* [giro 2588 · PO-2815/2817/2818, Antonio 25/12 «Il dirigente o il presidente che in momenti particolari della stagione oppure nel
   periodo natalizio parla con la squadra»] GUARDIANO presidente-2588, gioco vero a 384x758, corpi accesi.
   A) REGOLE   (funzioni vere del gioco) Natale solo nelle settimane 18-19, conforto solo nel momento nero, grazie solo a obiettivo
               raggiunto e senza titolo; una volta sola a stagione; 12 Natali di fila: nessuna frase d'apertura e nessun saluto ripetuto,
               nessun «undefined/NaN/null» nei testi; in Primavera nessun accenno a figli; effetti esatti e applicati una volta sola
   B) NATALE   Home alla settimana 18: riquadro, scena, scelta «Brinda ai compagni», tutti i bicchieri presi, intesa +2, morale +2, diario, riquadro sparito
   C) CONFORTO quattro sconfitte: riquadro, spogliatoio col presidente che parla (due frasi), morale +4
   D) GRAZIE   campionato finito a obiettivo raggiunto: riquadro, cena, «Salta» subito: morale +3
   E) NON ORA  il riquadro sparisce, nessun effetto; salvataggio vecchio (senza pres2588) aperto senza errori
   ROSSO window.__CPM_NO_G2588: nessun riquadro in B, C e D.
   Uso: node presidente-2588.mjs · CPM_SOLO=A,B,... (parziale, non vale) · CPM_FOTO=1 foto in out/presidente-2588/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean), FOTO = !!process.env.CPM_FOTO, fa = k => !SOLO.length || SOLO.includes(k);
const OUT = new URL('./out/presidente-2588/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const BASE = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista',
  coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 },
  form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
const esiti = [], add = (b, k, ok, d) => { esiti.push({ b, k, ok }); console.log(`  [${ok ? 'OK ' : 'NO '}] ${b} ${k} — ${d}`); };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

async function apri(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, hasTouch: true }), page = await ctx.newPage(), err = [];
  await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = true; window.__CPM_G2588_ON = 1; window.__CPM_FIS_APERTE = 1; window.__CPM_NO_G912 = 1; if (rosso) window.__CPM_NO_G2588 = 1;
    localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  /* stato della carriera scritto a mano sul calendario vero: es = esiti delle ultime gare (V/N/P), pos = posto in classifica */
  await page.evaluate(() => { window.__stato2588 = ({ week, es, pos, ob, tutte }) => { const C = window.__CPM_CAREER, P = C.snapshot();
    let i = 0; const cal = (P.calendar || []).map(m => ({ ...m })), lega = cal.filter(m => !m.type || m.type === 'league').sort((a, b) => a.week - b.week);
    const gioc = lega.filter(m => tutte || m.week < week); for (const m of lega) { m.played = false; m.result = null; }
    for (const m of gioc) { const e = es[Math.max(0, es.length - (gioc.length - i))] || 'N', k = i < gioc.length - es.length ? 'VNP'[i % 3] : e; i++; m.played = true; m.result = { won: k === 'V', drew: k === 'N', homeScore: k === 'P' ? 0 : 1, awayScore: k === 'V' ? 0 : 1 }; }
    const n = (P.standings || []).length, id = P.club.id, altri = P.standings.filter(r => r.id !== id), io = P.standings.find(r => r.id === id), g = gioc.length;
    const pt = k => Math.max(1, Math.round(g * 2.1) - k * Math.max(1, Math.round(g / 14))); altri.splice(pos - 1, 0, io);
    const st = altri.map((r, k) => ({ ...r, played: g, pts: pt(k), wins: Math.floor(pt(k) / 3), draws: pt(k) % 3, losses: Math.max(0, g - Math.floor(pt(k) / 3) - pt(k) % 3), gf: 40 - k, ga: 20 + k, gd: 20 - 2 * k }));
    C.patch({ week, calendar: cal, standings: st, morale: 60, teamChemistry: 55, ...(ob ? { seasonObjectives: [{ type: 'standing', target: ob, label: 'x', bonus: {} }] } : {}) });
    return { n, g, lega: lega.length }; }; });
  return { page, err, ctx };
}
const home = async page => { await page.evaluate(() => { const C = window.__CPM_CAREER; for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }); await sleep(900); await sgombra(page); };
const riq = page => page.evaluate(() => { const c = document.querySelector('[data-cpm="pres2588-card"]'); if (!c) return null; const r = c.getBoundingClientRect(); return { tipo: c.dataset.tipo, t: c.textContent, dentro: r.left >= 0 && r.right <= innerWidth + 0.5 && document.scrollingElement.scrollWidth <= innerWidth }; });
const foto = (page, n) => FOTO ? page.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 86 }) : null;
const snap = page => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); return { mo: P.morale, tc: P.teamChemistry, pr: P.pres2588 || null, di: (P.diary || []).slice(-1)[0] || null, ra: P.pres870 || null }; });
const clicca = async (page, k) => { const b = page.locator(`[data-cpm="${k}"]`).first(); await b.scrollIntoViewIfNeeded().catch(() => {}); await sleep(250); await b.click({ timeout: 8000 }); };

/* la carriera vera propone anche altre finestre (rivale, storie): si risponde come farebbe un giocatore, prima di misurare */
const sgombra = async page => { for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0 && !x.querySelector('[data-cpm="discorso2588"]')).pop(); if (!d) return 0; const b = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (b) b.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(600); } };
async function regoleA(page) {
  const ris = { momenti: {}, falli: [], ape: [], sal: [] };
  const caso = async (n, o) => { await page.evaluate(o => window.__stato2588(o), o); await sleep(250); ris.momenti[n] = await page.evaluate(() => { const m = window.__CPM_2588.momento(window.__CPM_CAREER.snapshot()); return m ? m.tipo : null; }); };
  await caso('w17', { week: 17, es: ['V'], pos: 5 }); await caso('w18', { week: 18, es: ['V'], pos: 5 }); await caso('w20', { week: 20, es: ['V'], pos: 5 });
  await caso('bene', { week: 13, es: ['V', 'V'], pos: 5 }); await caso('nero', { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }); await caso('zona', { week: 13, es: ['P', 'P', 'N'], pos: 19 });
  await caso('fine', { week: 38, es: ['V'], pos: 4, ob: 6, tutte: true }); await caso('fineTitolo', { week: 38, es: ['V'], pos: 1, ob: 6, tutte: true }); await caso('fineMale', { week: 38, es: ['V'], pos: 11, ob: 6, tutte: true });
  for (const [cat, o] of [['alto', { week: 18, es: ['V'], pos: 4 }], ['meta', { week: 18, es: ['V'], pos: 10 }], ['zona', { week: 18, es: ['V'], pos: 19 }]]) {
    await page.evaluate(o => window.__stato2588(o), o); await sleep(250);
    const r = await page.evaluate((cat) => { const A = window.__CPM_2588; let P = window.__CPM_CAREER.snapshot(); const out = { ape: [], sal: [], scel: [], falli: [], eff: null };
      const testi = D => [D.frase1, D.parole, D.brindisi, ...(D.scelte || []).map(x => x.dici)].filter(Boolean);
      for (let k = 0; k < 12; k++) { P = { ...P, season: 3 + k, week: 18, pres870: { ...(P.pres870 || {}) } }; const m = A.momento(P); if (!m) { out.falli.push(cat + ' stagione ' + k + ' senza momento'); break; }
        const D = A.dati(P, m), D2 = A.dati(P, m); if (JSON.stringify(D) !== JSON.stringify(D2)) out.falli.push('dati diversi alla seconda lettura');
        for (const t of testi(D)) if (/undefined|NaN|null|\[object/.test(t)) out.falli.push(t);
        out.ape.push(D.frase1); out.sal.push(D.parole); out.scel.push(D.scelte[0].dici);
        const Q = A.applica(P, D, 'fine', k % 2 ? 'presidente' : 'compagni'); if (k === 0) out.eff = [Q.morale - P.morale, Q.teamChemistry - P.teamChemistry]; if (k === 1) { out.rap = rapporto1008(Q) - rapporto1008(P); if (out.rap !== 3) out.falli.push('rapporto col presidente +' + out.rap); } if (A.momento(Q)) out.falli.push('due volte nella stessa stagione'); if (A.applica(Q, D, 'fine', 'compagni').morale !== Q.morale) out.falli.push('effetto doppio'); P = Q; }
      const U = { ...P, proStatus: 'u18', season: 20, week: 18 }; for (let k = 0; k < 14; k++) { const m = A.momento({ ...U, season: 20 + k }); if (!m) { out.falli.push('Primavera senza Natale'); break; } const D = A.dati({ ...U, season: 20 + k }, m); if (/figli/.test(testi(D).join(' '))) out.falli.push('Primavera: figli'); if (!/dirigente/i.test(D.chi)) out.falli.push('Primavera: ' + D.chi); }
      return out; }, cat);
    const u = a => new Set(a).size; r.apU = u(r.ape); r.saU = u(r.sal); ris[cat] = r; ris.falli.push(...r.falli);
  }
  return ris;
}
async function scena(page, tipo) {
  const o = {}; const t0 = Date.now(), G = tipo === 'conforto' ? '__CPM_G854' : '__CPM_G2588';
  o.pronta = await page.waitForFunction(g => window[g] && (window[g].pronta || window[g].errore), G, { timeout: 150000 }).then(() => true).catch(() => false);
  o.righe = []; let f = 0;
  while (Date.now() - t0 < 260000) {
    const c = await page.evaluate(({ g, tipo }) => { const x = window[g] || {}, q = k => document.querySelector(`[data-cpm="${k}"]`); return { b: x.beat, fine: window.__CPM_FINE2588 || null, err: x.errore || null, beats: x.beats, bic: x.bicchieri || x.presi, corpi: x.corpi, scelta: !!q('scelta2588') || !!q('scelta2588-compagni'), t: (q(tipo === 'conforto' ? 'parole2588' : 'frase2588') || {}).textContent || '' }; }, { g: G, tipo });
    Object.assign(o, { beats: c.beats, corpi: c.corpi, bic: c.bic, err: c.err }); if (c.t && !o.righe.includes(c.t)) o.righe.push(c.t);
    if (c.fine) { o.fine = c.fine; break; }
    if (tipo === 'natale' && c.scelta && !o.scelto) { await foto(page, 'natale-scelta'); const ok = await page.evaluate(() => { const b = document.querySelector('[data-cpm="scelta2588-compagni"]'); if (!b) return false; b.click(); return true; }); if (ok) o.scelto = 1; }
    if (FOTO && c.b !== f) { f = c.b; await sleep(700); await foto(page, `${tipo}-b${c.b}`); }
    await sleep(200);
  }
  await sleep(900); return o;
}
async function giro(rosso) {
  const b = rosso ? 'rosso' : 'verde', { page, err, ctx } = await apri(rosso); console.log(`── braccio ${b}`);
  if (!rosso && fa('A')) { const r = await regoleA(page), M = r.momenti;
    add(b, 'A REGOLE', M.w17 === null && M.w18 === 'natale' && M.w20 === null && M.bene === null && M.nero === 'conforto' && M.zona === 'conforto' && M.fine === 'grazie' && M.fineTitolo === null && M.fineMale === null
      && !r.falli.length && ['alto', 'meta', 'zona'].every(k => r[k].saU >= 12 && r[k].ape.every((x, i) => !i || x !== r[k].ape[i - 1])) && r.alto.eff[0] === 2 && r.alto.eff[1] === 2,
      `momenti ${JSON.stringify(M)} · aperture diverse su 12 Natali ${['alto', 'meta', 'zona'].map(k => r[k].apU)} · saluti ${['alto', 'meta', 'zona'].map(k => r[k].saU)} · effetti ${r.alto.eff} · falli ${JSON.stringify(r.falli.slice(0, 5))}`); }
  const casi = { B: ['natale', { week: 18, es: ['V', 'N', 'V'], pos: 5 }, 2], C: ['conforto', { week: 13, es: ['P', 'P', 'N', 'P'], pos: 12 }, 4], D: ['grazie', { week: 38, es: ['V', 'V'], pos: 4, ob: 6, tutte: true }, 3] };
  for (const k of ['B', 'C', 'D']) if (fa(k)) { const [tipo, st, mo] = casi[k], nome = k + ' ' + tipo.toUpperCase();
    await page.evaluate(o => { window.__CPM_FINE2588 = null; window.__CPM_CAREER.patch({ pres2588: undefined }); window.__stato2588(o); }, st); await home(page); const r = await riq(page);
    if (!r) { add(b, nome, false, 'riquadro assente'); continue; }
    if (FOTO && !rosso) { await page.locator('[data-cpm="pres2588-card"]').scrollIntoViewIfNeeded(); await sleep(300); await foto(page, 'home-' + tipo); }
    const p0 = await snap(page); await clicca(page, 'pres2588-vai'); let o;
    if (k === 'D' && !FOTO) { await page.waitForFunction(() => window.__CPM_G2588 && window.__CPM_G2588.pronta, null, { timeout: 150000 }).catch(() => {}); await page.getByText('Salta', { exact: false }).first().click({ timeout: 20000 }).catch(() => {}); await page.waitForFunction(() => window.__CPM_FINE2588, null, { timeout: 40000 }).catch(() => {}); o = { fine: await page.evaluate(() => window.__CPM_FINE2588), pronta: true, righe: ['-'] }; await sleep(900); }
    else o = await scena(page, tipo);
    const p1 = await snap(page), r1 = await riq(page);
    add(b, nome, r.tipo === tipo && r.dentro && o.pronta && !o.err && !!o.fine && p1.mo - p0.mo === mo && (k !== 'B' || (p1.tc - p0.tc === 2 && o.scelto && o.fine.k === 'compagni')) && (k !== 'C' || o.righe.length > 0) && p1.pr && p1.pr.v.length === 1 && p1.pr.v[0].t === tipo && !!p1.di && !r1 && !err.length,
      `riquadro «${r.t.slice(0, 120)}» dentro ${r.dentro} · scena ${JSON.stringify(o).slice(0, 420)} · morale +${p1.mo - p0.mo} · intesa +${p1.tc - p0.tc} · diario «${p1.di && p1.di.headline}: ${p1.di && p1.di.body}» · riquadro dopo ${!!r1} · errori ${JSON.stringify(err)}`); }
  if (!rosso && fa('E')) { await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ pres2588: undefined }); window.__stato2588({ week: 18, es: ['V'], pos: 8 }); }); await home(page);
    const p0 = await snap(page), r0 = await riq(page); if (r0) await clicca(page, 'pres2588-no'); await sleep(700); const p1 = await snap(page), r1 = await riq(page);
    add(b, 'E NON ORA', !!r0 && !r1 && p1.mo === p0.mo && p1.tc === p0.tc && p1.pr && p1.pr.v.length === 1 && !err.length, `riquadro ${!!r0} → ${!!r1} · morale +${p1.mo - p0.mo} · ${JSON.stringify(p1.pr)} · errori ${JSON.stringify(err)}`); }
  await ctx.close();
}
for (const r of (process.env.CPM_BRACCIO === 'verde' ? [false] : process.env.CPM_BRACCIO === 'rosso' ? [true] : [false, true])) await giro(r);
await browser.close(); srv.close();
const V = esiti.filter(x => x.b === 'verde'), R = esiti.filter(x => x.b === 'rosso'), parz = SOLO.length || process.env.CPM_BRACCIO;
const verde = V.length === 5 && V.every(x => x.ok), cade = R.length === 3 && R.every(x => !x.ok), ok = !parz && verde && cade;
console.log(`\npresidente-2588: ${parz ? 'PARZIALE (non vale)' : ok ? 'VERDE' : 'ROSSO'} — verde ${V.filter(x => x.ok).length}/${V.length} · rosso ${R.length ? (cade ? 'cade su Natale, conforto e grazie' : 'NON cade') : 'non girato'}`);
process.exit(ok ? 0 : 1);
