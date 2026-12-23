#!/usr/bin/env node
/* [giro 1511 · PO-1733] GUARDIANO testi-1511 — popolarita' piu' lenta in alto (scelta di Antonio 23/12 «Più lenta in alto»).
   frenoPop1511 sul giocatore: sotto 72 come prima; sopra 72 meta' del rialzo; oltre il tetto del merito (tettoPop1511: 72, +6/+12 per la
   stagione da 15/22 gol, +4 a trofeo fino a +16) non sale; salvataggio gia' oltre il tetto: -1 ogni due settimane, mai di colpo.
   Statico: CareerApp lo applica a ogni cambio di settimana; nel gioco vero: settimana 31 con popolarita' 80 (era 72) → 72. Rosso window.__CPM_NO_G1511: nessun freno.
   [giro 1512] il freno gira prima dei seguaci (niente «sale» e poi «cala») e l'avviso dell'impulso (deltaPop155) dice il rialzo frenato: 0 a tetto. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SRC = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const ordine1512 = SRC.indexOf('setPlayer(p=>frenoPop1511(p))') > 0 && SRC.indexOf('setPlayer(p=>frenoPop1511(p))') < SRC.indexOf('setPlayer(p=>allinea853(p))'); /* [giro 1512] il freno prima dei seguaci */
const statico = ordine1512 && /useEffect\(\(\)=>\{setPlayer\(p=>frenoPop1511\(p\)\);\},\[player\.week,player\.season,player\.popularity\]\)/.test(SRC);
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Popolarita', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 30, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 25, totalMatches: 25, goals: 12, totalGoals: 12, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12, history: [] } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1511 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(800);
  await page.waitForFunction(() => typeof frenoPop1511 === 'function', null, { timeout: 60000 });
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.patch({ week: 31, popularity: 80, popRif1511: 72 }); } catch (e) {} }); await sleep(1500);
  const r = await page.evaluate(() => {
    const b = { proStatus: 'pro', week: 10, goals: 6, history: [{ goals: 8 }], trophies: [] };
    const forte = { ...b, history: [{ goals: 23 }], trophies: [{}, {}] };
    const f = (p) => frenoPop1511(p).popularity;
    const avviso = deltaPop155({ ...b, season: 3, totalMatches: 200, popularity: 72, popRif1511: 72 }, 10);
    return { avviso, sotto: f({ ...b, popRif1511: 60, popularity: 70 }), modesto: f({ ...b, popRif1511: 72, popularity: 80 }), forte: f({ ...forte, popRif1511: 80, popularity: 90 }),
      tettoForte: tettoPop1511(forte), vecchioPari: f({ ...b, popularity: 90, week: 12 }), vecchioDispari: f({ ...b, popularity: 90, week: 13 }),
      gioco: (window.__CPM_CAREER.snapshot() || {}).popularity, cala: JSON.stringify(((window.__CPM_CAREER.snapshot() || {}).social || {}).ult || []).includes('cala'), dbg: (({week,popularity,proStatus,season})=>({week,popularity,proStatus,season}))(window.__CPM_CAREER.snapshot()||{}) };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const v = V.r;
const fv = statico && v.sotto === 70 && v.modesto === 72 && v.tettoForte === 92 && v.forte === 85 && v.vecchioPari === 89 && v.vecchioDispari === 90 && v.gioco === 72 && v.cala === false && v.avviso === 0 && !V.err.length;
const fr = R.r.avviso > 0 && R.r.gioco === 80 && R.r.modesto === 80 && R.r.forte === 90 && R.r.vecchioPari === 90;
console.log('  statico:', statico);
console.log('  verde:', fv, JSON.stringify(V.r), V.err.join(' | '));
console.log('  rosso __CPM_NO_G1511:', fr, JSON.stringify(R.r));
const ok = fv && fr;
console.log(ok ? '✅ testi-1511 VERDE (e il rosso vede)' : '❌ testi-1511 ROSSO'); process.exit(ok ? 0 : 1);
