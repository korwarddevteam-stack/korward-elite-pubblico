#!/usr/bin/env node
/* [giro 2383 · PO-2610] GUARDIANO prestito-2383 — «Fammi giocare di più»: chi e' riserva chiede al procuratore un prestito da titolare.
   A. Regola pura: chi puo' chiederlo, i club proposti (piu' deboli, dove calcCoachDecision ti schiera davvero), 60 offerte tutte da titolare.
   B. A schermo: tasto → club → contatto → firma: prestito vero, ruolo titolare, rientro e contratto del club madre ricordati.
   C. A mercato chiuso resta la pista e nessuna offerta; il titolare non vede il tasto; chi e' in rotazione ha una risposta chiara.
   Rosso: __CPM_NO_G2383 (niente tasto, il generatore ignora la richiesta) DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node prestito-2383.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 74, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
const AP = { campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4 };
const salva = (over = {}) => { const s = 67; return { name: 'Guardiano Riserva', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 2, weekLived: true, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 66, morale: 60, fatigue: 10, coachTrust: 45, popularity: 30, value: 4, squadRole: 'riserva', contract: { duration: 3, wage: 6000, expiresAtSeason: 6 }, contractExpired: false,
  matchHistory: [], bankBalance: 90000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 4, w: 1 } },
  agentCheckin: { due: false, s: 4, w: 1 }, cuoreClub: 'roma', history: [], worldMemory: [], rival: null, totalMatches: 40, totalGoals: 8, matches: 0, log: [], ...AP, ...over }; };
fs.mkdirSync('out', { recursive: true });
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
async function apri(player, flag) {
  const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 });
  await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [player, flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 });
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 });
  await sleep(900);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} });
  await sleep(600);
  await page.evaluate((r) => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch({ ...r, momentsFired: CAREER_MOMENTS.map(m => m.id) });/* [giro 2564] i momenti di carriera sorteggiati (Math.random) coprivano il tasto in 5 giri su 13: qui risultano gia' visti */ C.goTab('agente'); }, { squadRole: player.squadRole, windowOfferUsed: false, week: player.week });
  await sleep(1200);
  return { page, errors };
}
const clic = async (page, sel) => { const h = await page.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(600); return true; };
const foto = (page, n) => page.screenshot({ path: `out/prestito-2383-${n}.png` }).catch(() => {});
const snap = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club.id, p: p.club.p, ruolo: p.squadRole, loan: p.loan ? { tipo: p.loan.type, madre: p.loan.parentClubId, contratto: !!p.loan.parentContract } : null, pista: p.pistaAgente || null, usata: !!p.windowOfferUsed }; });

async function braccio(flag) {
  const rosso = !!flag, R = { rosso };
  const { page, errors } = await apri(salva(), flag);
  R.A = await page.evaluate(() => {
    const p = { ...window.__CPM_CAREER.snapshot(), season: 4, week: 2, squadRole: 'riserva', windowOfferUsed: false };
    if (typeof valutaPrestitoAg2383 !== 'function') return null;
    const pr = propostePrestitoAg2383(p, 3); const id = pr[0] && pr[0].club.id;
    const oggi = (() => { let n = 0; for (let w = 1; w <= 38; w++) if (calcCoachDecision({ ...p, week: w, calendar: [], fatigue: 25, form: 70 }, 5, () => 0.5).status === 'starter') n++; return n / 38; })();
    const e = (o) => { const x = valutaPrestitoAg2383({ ...p, ...o }, id || 'cag'); return x.esito + (x.ora === false ? '-dopo' : ''); };
    const casi = id ? { base: e({}), titolare: e({ squadRole: 'titolare' }), rotazione: e({ squadRole: 'rotazione' }), prestito: e({ loan: { x: 1 } }), u18: e({ proStatus: 'u18' }), svincolato: e({ contractExpired: true }),
      infortunio: e({ injury: { weeksRemaining: 3 } }), scadenza: e({ contract: { duration: 1, wage: 6000, expiresAtSeason: 4 } }), ritiro: e({ retireAnnounced: 4 }), chiuso: e({ week: 12 }), usata: e({ windowOfferUsed: true }) } : {};
    /* quante giovani riserve trovano almeno un club: OVR 58-76 in club da 60 a 92 */
    let trovati = 0, tot = 0; const vuoti = [];
    for (const c of CLUBS.filter(c => !c.isU18 && c.p >= 60).filter((_, i) => i % 9 === 0)) for (const ovr of [58, 64, 70, 76]) { if (ovr > c.p + 4) continue; tot++; if (propostePrestitoAg2383({ ...p, club: c, ovr }, 3).length) trovati++; else vuoti.push(c.p + '/' + ovr); }
    const off = []; for (let i = 0; i < 60 && id; i++) off.push(contattoClubAgente({ ...p, pistaAgente: { tipo: 'prestito' } }, pr[i % pr.length].club.id));
    return { pr: pr.map(x => ({ id: x.club.id, p: x.club.p, nat: x.club.nat, q: +x.quota.toFixed(2) })), oggi: +oggi.toFixed(2), casi, trovati, tot, vuoti: vuoti.slice(0, 8),
      off: { n: off.filter(Boolean).length, tipi: [...new Set(off.filter(Boolean).map(o => o.type))], minMin: Math.min(...off.filter(Boolean).map(o => o.minutaggio)), dur: [...new Set(off.filter(Boolean).map(o => o.duration))] } };
  });
  R.tasto = await page.evaluate(() => !!document.querySelector('[data-cpm="agente-chiedi-prestito"]'));
  if (R.tasto) {
    if (!rosso) { await (await page.$('[data-cpm="agente-chiedi"]')).scrollIntoViewIfNeeded(); await foto(page, 'tasto'); }
    await clic(page, '[data-cpm="agente-chiedi-prestito"]'); await foto(page, 'proposte');
    R.righe = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="prestito-club"]')].map(b => ({ id: b.dataset.id, h: Math.round(b.getBoundingClientRect().height), fuori: b.scrollWidth > b.clientWidth + 1 })));
    await clic(page, '[data-cpm="prestito-club"]'); await foto(page, 'esito');
    await clic(page, '[data-cpm="agente-contatta"]'); await sleep(900); await foto(page, 'offerta');
    R.offerta = await page.evaluate(() => { const t = document.body.innerText; return { prestito: /Offerta: prestito/.test(t), titolare: /Titolare/.test(t) }; });
    R.prima = await snap(page);
    await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /accetta/i.test(x.innerText) && !/contro/i.test(x.innerText)); if (b) b.click(); }); await sleep(1800);
    R.dopo = await snap(page);
  }
  R.errori = errors; await page.close(); return R;
}
async function chiuso() {
  const { page, errors } = await apri(salva({ week: 12 }), null); const R = {};
  await clic(page, '[data-cpm="agente-chiedi-prestito"]'); await clic(page, '[data-cpm="prestito-club"]');
  R.contatta = !!(await page.$('[data-cpm="agente-contatta"]')); await clic(page, '[data-cpm="agente-pista"]'); R.s = await snap(page);
  await foto(page, 'pista'); await page.evaluate(() => window.__CPM_CAREER.patch({ week: 20, windowOfferUsed: false, momentsFired: CAREER_MOMENTS.map(m => m.id) })); await sleep(700);
  R.riapre = await clic(page, '[data-cpm="agente-pista-contatta"]'); await sleep(500); R.off = await page.evaluate(() => /Offerta: prestito/.test(document.body.innerText));
  R.errori = errors; await page.close();
  const r2 = await apri(salva({ squadRole: 'rotazione' }), null); await clic(r2.page, '[data-cpm="agente-chiedi-prestito"]');
  R.rot = await r2.page.evaluate(() => { const e = document.querySelector('[data-cpm="agente-esito"]'); return { t: e && e.innerText, club: document.querySelectorAll('[data-cpm="prestito-club"]').length }; }); await foto(r2.page, 'rotazione');
  await r2.page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /Ho capito/.test(x.innerText)); if (b) b.click(); window.__CPM_CAREER.patch({ squadRole: 'titolare' }); }); await sleep(700);
  R.tit = await r2.page.evaluate(() => ({ prestito: !!document.querySelector('[data-cpm="agente-chiedi-prestito"]'), cuore: !!document.querySelector('[data-cpm="agente-chiedi-cuore"]') })); await r2.page.close();
  return R;
}
try {
  const [V, X, C] = await Promise.all([braccio(null), braccio('__CPM_NO_G2383'), chiuso()]);
  console.log('VERDE ' + JSON.stringify(V, null, 0)); console.log('CHIUSO ' + JSON.stringify(C)); console.log('ROSSO ' + JSON.stringify(X));
  const a = V.A || { pr: [], casi: {}, off: { tipi: [] } }, c = a.casi;
  ok(a.pr.length === 3 && a.pr.every(x => x.p <= 71 && x.q >= 0.6 && x.q > a.oggi), `A1: tre club piu' deboli dove parti titolare (oggi ${a.oggi}, li' ${a.pr.map(x => x.q).join('/')})`);
  ok(c.base === 'si' && c.chiuso === 'si-dopo' && c.usata === 'si-dopo' && ['titolare', 'rotazione', 'prestito', 'u18', 'svincolato', 'infortunio', 'scadenza', 'ritiro'].every(k => c[k] === 'no'), 'A2: solo le riserve sotto contratto; a finestra chiusa o gia\' usata si aspetta');
  ok(a.off.n === 60 && a.off.tipi.join() === 'prestito' && a.off.minMin >= 70 && a.off.dur.join() === '1', `A3: 60 offerte su 60 in prestito secco da titolare (minuti minimi ${a.off.minMin}%)`);
  ok(a.trovati / a.tot >= 0.8, `A4: trova un club in ${a.trovati} casi su ${a.tot}`);
  ok(V.tasto && V.righe.length === 3 && V.righe.every(r => r.h >= 44 && !r.fuori) && V.offerta.prestito && V.offerta.titolare && V.prima.usata, 'B1: tasto, tre club leggibili, offerta di prestito da titolare, una ricerca usata');
  ok(V.dopo && V.dopo.loan && V.dopo.loan.tipo === 'prestito' && V.dopo.loan.madre === 'tor' && V.dopo.loan.contratto && V.dopo.ruolo === 'titolare' && V.dopo.club === V.righe[0].id, 'B2: firma → in prestito, titolare, club madre e contratto ricordati');
  ok(!C.contatta && C.s.pista && C.s.pista.tipo === 'prestito' && !C.s.usata && C.riapre && C.off, 'C1: a mercato chiuso resta la pista, a gennaio parte il contatto');
  ok(C.rot.club === 0 && /rotazione/.test(C.rot.t || '') && !C.tit.prestito && C.tit.cuore, 'C2: rotazione = risposta chiara senza club, titolare = niente tasto');
  ok(!V.errori.length && !C.errori.length && !X.errori.length, 'errori di pagina 0');
  ok(!X.tasto && X.A && X.A.pr.length === 0 && X.A.off.n === 0, 'rosso bocciato (niente tasto, niente club, niente prestito mirato)');
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ prestito-2383: ${fails.length} rossi` : '\n✓ prestito-2383 verde');
process.exit(fails.length ? 1 : 0);
