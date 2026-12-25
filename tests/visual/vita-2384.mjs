#!/usr/bin/env node
/* [giro 2384 · PO-2611] GUARDIANO vita-2384 — «Voglio restare qui a vita»: il rinnovo lungo chiesto da te al procuratore.
   A. Regola pura: chi vede il tasto (PO-433: 28 anni o quinta stagione), i no motivati, gli anni secondo l'eta', la cifra = trattativa.
   B. A schermo: tasto → termini → firma: durata, scadenza e stipendio scritti sono quelli mostrati; bonus una volta sola per club;
      il conto alla rovescia del contratto scala come gli altri dopo il cambio di stagione (rollover vero coperto da rinnovo-270).
   Rosso: __CPM_NO_G2384 (niente tasto) DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node vita-2384.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 74, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
const AP = { campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4 };
const salva = (over = {}) => { const s = 77; return { name: 'Guardiano Vita', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 2, weekLived: true, age: 29, ovr: s, tutorialDone: true, position: 'ATT',
  club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 66, morale: 60, fatigue: 10, coachTrust: 70, popularity: 30, value: 4, squadRole: 'titolare', fanLegend: [{ clubId: 'tor', seasons: 3 }], contract: { duration: 2, wage: 9000, expiresAtSeason: 5 }, contractExpired: false,
  matchHistory: [], bankBalance: 90000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 4, w: 1 } },
  agentCheckin: { due: false, s: 4, w: 1 }, history: [], worldMemory: [], rival: null, totalMatches: 40, totalGoals: 8, matches: 0, log: [], ...AP, ...over }; };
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
  await page.evaluate((r) => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch(r); C.goTab('agente'); }, { squadRole: player.squadRole, week: player.week, fanLegend: player.fanLegend, contract: player.contract });
  await sleep(1200);
  return { page, errors };
}
const clic = async (page, sel) => { const h = await page.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(600); return true; };
const foto = (page, n) => page.screenshot({ path: `out/vita-2384-${n}.png` }).catch(() => {});
const snap = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club.id, dur: p.contract.duration, scade: p.contract.expiresAtSeason, wage: p.contract.wage, trust: p.coachTrust, pop: Math.round(p.popularity), vita: p.vita2384 || null, rin: p.renewalSeason || null, dich: p.dich769 ? p.dich769.v : null, mem: (p.worldMemory || []).filter(m => /a vita/.test(m.label || '')).length, stag: p.season }; });

async function braccio(flag) {
  const rosso = !!flag, R = {};
  const { page, errors } = await apri(salva(), flag);
  R.A = await page.evaluate(() => {
    const p = { ...window.__CPM_CAREER.snapshot(), renewalSeason: null, week: 10 }; const t = (o) => vitaAperta2384({ ...p, ...o }), v = (o) => { const x = valutaVita2384({ ...p, ...o }); return x.esito === 'si' ? 'si' + x.anni : 'no'; };
    const L = (n) => ({ fanLegend: [{ clubId: p.club.id, seasons: n }] }), D = (d) => ({ contract: { ...p.contract, duration: d } });
    return { vede: { base: t({}), giovaneBandiera: t({ age: 23, ...L(5) }), giovane: t({ age: 23, ...L(3) }), arrivato: t(L(1)), prestito: t({ loan: { x: 1 } }), u18: t({ proStatus: 'u18' }), svincolato: t({ contractExpired: true }), senzaAgente: t({ hasAgent: false }) },
      esiti: { base: v({}), a32: v({ age: 32 }), a34: v({ age: 34 }), lungo: v(D(3)), giaFirmato: v({ renewalSeason: 4 }), ritiro: v({ retireAnnounced: 4 }), sfiducia: v({ coachTrust: 35 }) },
      cifra: { w: valutaVita2384(p).wage, nego: propostaRinnovo2384(p).baseWage } };
  });
  const vedi = () => page.evaluate(() => !!document.querySelector('[data-cpm="agente-chiedi-vita"]'));
  R.tasto = await vedi();
  if (R.tasto) {
    await (await page.$('[data-cpm="agente-chiedi-vita"]')).scrollIntoViewIfNeeded(); await foto(page, 'tasto');
    R.prima = await snap(page); R.att = await page.evaluate(() => { const x = valutaVita2384(window.__CPM_CAREER.snapshot()); return { netto: x.netto, totale: x.totale }; });
    await clic(page, '[data-cpm="agente-chiedi-vita"]'); await foto(page, 'termini');
    R.termini = await page.evaluate(() => { const e = document.querySelector('[data-cpm="vita-termini"]'); return e && { t: e.innerText.replace(/\s+/g, ' '), fuori: e.scrollWidth > e.clientWidth + 1 }; });
    await clic(page, '[data-cpm="vita-firma"]'); await sleep(900); await foto(page, 'firma'); R.dopo = await snap(page);
    /* seconda firma, tre stagioni dopo, stesso club: contratto di nuovo lungo, nessun bonus in piu' */
    await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); try { C.dismiss(); } catch (e) {} C.patch({ season: 7, week: 2, coachTrust: 70, contract: { ...p.contract, duration: 2 } }); C.goTab('dashboard'); }); await sleep(900);
    R.seconda = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), x = valutaVita2384(p), f = firmaVita2384(p); return { esito: x.esito, prima: x.prima, bonus: 'popularity' in f }; });
  }
  R.errori = errors; await page.close(); return R;
}
async function no() {
  const { page, errors } = await apri(salva({ contract: { duration: 4, wage: 9000, expiresAtSeason: 7 } }), null);
  await clic(page, '[data-cpm="agente-chiedi-vita"]'); await foto(page, 'no');
  const R = await page.evaluate(() => { const e = document.querySelector('[data-cpm="agente-esito"]'); return { t: e && e.innerText, firma: !!document.querySelector('[data-cpm="vita-firma"]') }; }); R.errori = errors; await page.close(); return R;
}
try {
  const [V, X, N] = await Promise.all([braccio(null), braccio('__CPM_NO_G2384'), no()]);
  console.log('VERDE ' + JSON.stringify(V)); console.log('NO ' + JSON.stringify(N)); console.log('ROSSO ' + JSON.stringify(X));
  const a = V.A.vede, e = V.A.esiti;
  ok(a.base && a.giovaneBandiera && !a.giovane && !a.arrivato && !a.prestito && !a.u18 && !a.svincolato && !a.senzaAgente, "A1: il tasto c'e' dai 28 anni (con 2 stagioni nel club) o dalla quinta stagione, e solo li'");
  ok(e.base === 'si3' && e.a32 === 'si2' && e.a34 === 'si1' && ['lungo', 'giaFirmato', 'ritiro', 'sfiducia'].every(k => e[k] === 'no'), 'A2: +3 anni, +2 dai 32, +1 dai 34; no motivati negli altri casi');
  ok(V.A.cifra.w > 0 && V.A.cifra.w === V.A.cifra.nego, 'A3: la cifra e\' quella della trattativa di rinnovo');
  const p = V.prima || {}, d = V.dopo || {}, t = V.termini || {};
  ok(V.tasto && t.t && !t.fuori && t.t.includes(V.att.totale + ' stagioni'), 'B1: termini leggibili a schermo');
  ok(d.dur === V.att.totale && d.dur === p.dur + 3 && d.scade === d.stag + d.dur - 1 && Math.abs(d.wage - V.att.netto) <= 1 && d.rin === d.stag, 'B2: firma = durata, scadenza e stipendio mostrati');
  ok(d.pop > p.pop && d.vita && d.vita.id === 'tor' && d.dich === 'restare' && d.mem === 1, 'B3: popolarita\', memoria e volonta\' di restare');
  ok(V.seconda && V.seconda.esito === 'si' && V.seconda.prima === false && V.seconda.bonus === false, 'B4: si puo\' rifare quando scade, senza bonus ripetuto');
  ok(!N.firma && /4 stagioni/.test(N.t || ''), 'B5: contratto ancora lungo = risposta chiara, niente firma');
  ok(!V.errori.length && !N.errori.length && !X.errori.length, 'errori di pagina 0');
  ok(!X.tasto && !X.A.vede.base, 'rosso bocciato (niente tasto)');
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ vita-2384: ${fails.length} rossi` : '\n✓ vita-2384 verde');
process.exit(fails.length ? 1 : 0);
