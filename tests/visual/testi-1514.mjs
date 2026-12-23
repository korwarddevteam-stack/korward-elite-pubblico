#!/usr/bin/env node
/* [giro 1514] GUARDIANO testi-1514 — testi contro fatti nell'ultima parte di carriera (dai 30 anni al ritiro).
   A exCap1514: «L'Ex Capitano» e' chi ti ha ceduto la fascia (pr.ex); se aveva un altro ruolo, il compagno «capitano» prende il suo.
   B corpoSfide1514: l'annuncio delle sfide da grande non elenca come impresa futura una sfida gia' compiuta (fascia gia' al braccio).
   C addio1514: stagione d'addio annunciata = il club non chiama per il rinnovo (nel gioco vero: settimana 34, contratto all'ultimo anno).
   D ptQual1514: la card del torneo dice i punti del girone di qualificazione vero (cammino440), non i soli punti del ritorno.
   E saluto437: un «mentore» piu' giovane dell'eroe non saluta da maestro. F galà della stagione d'addio: niente «la prossima puoi prenderteli tu».
   G stagione d'addio: niente «un grande club ti segue», osservatori, offerte respinte, rinnovo del ds (WEEKLY_EVENTS) ne' riquadro del mercato invernale.
   Rosso window.__CPM_NO_G1514: tutto come prima (il braccio rosso deve ritrovare i quattro difetti). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'roma', n: 'FC Capitale', a: 'CAP', p: 84, c: '#b91c1c', c2: '#f59e0b', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Veterano', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 3, week: 33, age: 35, ovr: 84,
  tutorialDone: true, club: CLUB, coachTrust: 85, stats: { 'velocità': 76, tecnica: 86, fisico: 74, 'mentalità': 88, tiro: 86, passaggio: 82, dribbling: 80, posizionamento: 86 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 1, wage: 30000, expiresAtSeason: 3 }, matches: 25, totalMatches: 320, goals: 12, totalGoals: 160, assists: 4,
  matchHistory: [], bankBalance: 500000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 80, value: 12, history: [], retireAnnounced: 3, retireAskedSeason: 3 } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1514 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof exCap1514 === 'function' && typeof corpoSfide1514 === 'function', null, { timeout: 90000 });
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.patch({ week: 34, richiamo198: null, renewWarn94: 0, renewalSeason: 0 }); } catch (e) {} }); await sleep(2000);
  const r = await page.evaluate(() => {
    const tms = [{ name: 'Valerio Carbone', archetype: 'capitano', icon: '🤝' }, { name: 'Ibrahim Fontana', archetype: 'mentore', icon: '🧠' }, { name: 'Luca Pinna', archetype: 'amico', icon: '😄' }];
    const A = exCap1514(tms, 'Ibrahim Fontana'); const ruolo = n => (A.find(t => t.name === n) || {}).archetype;
    const at = [{ id: 'estero', fatta: false }, { id: 'capitano', fatta: true }, { id: 'coppa_piccolo', fatta: false }, { id: 'caps100', fatta: false }];
    const B = corpoSfide1514(at);
    const c = { nation: 'Italia', tipo: 'Europeo', sT: 2, turni: [] };
    let D = null; try { const row = { n: 'Italia', pt: 15 }; const orig = window.classifica440; window.classifica440 = () => [row]; D = ptQual1514({ cammino440: c }, { type: 'Europeo', qualPts: 7 }); window.classifica440 = orig; } catch (e) { D = 'err ' + e.message; }
    const E = saluto437({ arch: 'mentore', tipo: 'ritiro', eta: 31, te: 34 }), E2 = saluto437({ arch: 'mentore', tipo: 'ritiro', eta: 36, te: 30 });
    const pA = { proStatus: 'pro', season: 3, retireAnnounced: 3, ovr: 85, value: 20, coachTrust: 80 };
    const EV = WEEKLY_EVENTS.filter(e => /Notizia bomba: un grande club|vuole rinnovarti prima|Osservatori stranieri in tribuna|proposta da 15M/.test(e.txt || '')).concat(INTERVIEW_QS.filter(q => /il mercato estivo si scalda/.test(q.q || '')));
    const G = { n: EV.length, ok: EV.filter(e => e.cond && e.cond(pA)).length, prima: EV.filter(e => !e.cond || e.cond({ ...pA, retireAnnounced: null })).length };
    const H = [archDi1514('mentore', { age: 35 }, 'x', 31)?.name, archDi1514('mentore', { age: 35 }, 'x', 36)?.name, archDi1514('amico', { age: 35 }, 'x', 20)?.name];
    const snap = window.__CPM_CAREER.snapshot() || {}; const log = (snap.log || []).join(' | ');
    return { H, G, E, E2, fontana: ruolo('Ibrahim Fontana'), carbone: ruolo('Valerio Carbone'), B, D, richiama: /Il presidente ti richiama|scade a fine stagione/.test(log), addio: addio1514(snap), w: snap.week };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const ok = x => x.r;
const vA = V.r.fontana === 'ex_capitano' && V.r.carbone === 'mentore', rA = R.r.carbone === 'ex_capitano' && R.r.fontana === 'mentore';
const vB = !/aspettano quattro/.test(V.r.B) && /la fascia/.test(V.r.B) && /gi(a'|à) fatta/.test(V.r.B)/* [giro 1665] «già» con l'accento */, rB = /aspettano quattro imprese/.test(R.r.B);
const vC = V.r.addio === true && V.r.richiama === false, rC = R.r.richiama === true;
const vD = V.r.D === 15, rD = R.r.D === 7;
const vG = V.r.G.n === 5 && V.r.G.ok === 0 && V.r.G.prima === 5, rG = R.r.G.ok === 5;
const vH = V.r.H.join('|') === 'Il Fedelissimo|Il Mentore|L\'Amico', rH = R.r.H[0] === 'Il Mentore';
const vE = !/ti ho insegnato/.test(V.r.E) && /ti ho insegnato/.test(V.r.E2), rE = /ti ho insegnato/.test(R.r.E);
const SRC16 = fs.readFileSync(new URL('../../src/16-scene-3d-cerimonie.jsx', import.meta.url), 'utf8');
const vF = /retireAnnounced===\(player\.season\|\|season\)[^?]*\?"Questa stagione i premi sono andati ad altri\. Era l'ultima/.test(SRC16);
console.log('VERDE', JSON.stringify(V.r), V.err.length ? 'errori ' + V.err.join('|') : '');
console.log('ROSSO', JSON.stringify(R.r), R.err.length ? 'errori ' + R.err.join('|') : '');
console.log(`A ex capitano ${vA ? 'ok' : 'NO'}/${rA ? 'ok' : 'NO'} · B sfide ${vB ? 'ok' : 'NO'}/${rB ? 'ok' : 'NO'} · C rinnovo ${vC ? 'ok' : 'NO'}/${rC ? 'ok' : 'NO (non giudicato)'} · D punti ${vD ? 'ok' : 'NO'}/${rD ? 'ok' : 'NO'} · E saluto del mentore ${vE ? 'ok' : 'NO'}/${rE ? 'ok' : 'NO'} · F galà d'addio (statico) ${vF ? 'ok' : 'NO'} · G voci di mercato nell'addio ${vG ? 'ok' : 'NO'}/${rG ? 'ok' : 'NO'} · H mentore piu' giovane ${vH ? 'ok' : 'NO'}/${rH ? 'ok' : 'NO'}`);
const tutto = vA && rA && vB && rB && vC && rC && vD && rD && vE && rE && vF && vG && rG && vH && rH && !V.err.length;
console.log(tutto ? 'VERDE testi-1514' : 'ROSSO testi-1514'); process.exit(tutto ? 0 : 1);
