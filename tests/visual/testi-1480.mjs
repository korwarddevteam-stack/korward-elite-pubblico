#!/usr/bin/env node
/* [giro 1480 · PO-1707/1708/1709] GUARDIANO testi-1480 — racconti di quattro stagioni contro i fatti (sonda misura-racconti-1480).
   Tre famiglie, una misura ciascuna, nella pagina vera:
   A · turno di coppa con la preposizione (turnoCoppa1480): «eliminati agli ottavi di finale», «in semifinale», «giochi i quarti di
       finale» — prima «eliminati ai Semifinale», «giochi i Ottavi di Finale».
   B · obiettivo personale di fine stagione (persGoals VERI, __CPM_CAREER.persGoals646): con la riga della stagione appena chiusa gia'
       nella storia, il record da battere e' la stagione PRIMA — prima «Batti il tuo record: 16+ gol (S.2: 15)», sempre mancato, e
       alla prima stagione «13+ gol (S.1: 12)» invece di «La prima stagione da pro». Il record e' la stagione MIGLIORE gia' chiusa.
   C · cammino di coppa lasciato al club vecchio (corpoCammino1480): con 0 gare niente «0 gare … Fanno parte della tua stagione».
   D · (statico) nessun importo scritto a mano «19.584€»: gli euro passano da fmtEuro23 («19.584 €»).
   [giro 1785] B accetta anche le frasi intere del giro 1388 («la stagione scorsa: 12», «nella stagione 1: 20»): stesso record, altre parole.
   Verde: tutte le frasi giuste. Rosso window.__CPM_NO_G1480 (com'era): le tre famiglie devono tornare sbagliate. Esce 0 solo se
   il verde e' giusto E il rosso vede. Uso: node testi-1480.mjs (npm run testi-1480). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const OBJ = [{ type: 'goals', target: 14, label: 'Segna 14 gol', bonus: { popularity: 10, value: 0.2 } }];
const save = { phase: 'career', player: { name: 'Collaudo Racconti', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 2, week: 38, age: 22, ovr: 76,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 74, tecnica: 74, fisico: 72, 'mentalità': 74, tiro: 78, passaggio: 72, dribbling: 75, posizionamento: 76 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 33, totalMatches: 66, goals: 15, totalGoals: 27, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12,
  history: [{ season: 1, club: CLUB.n, clubId: CLUB.id, goals: 12, assists: 8, matches: 33 }], seasonObjectives: OBJ } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1480 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof window.turnoCoppa1480 === 'function', null, { timeout: 60000 }); await sleep(500);
  const r = await page.evaluate(({ club }) => {
    const C = window.__CPM_CAREER; const base = C.snapshot();
    const gol = q => { const g = C.persGoals646({ ...base, ...q }); return Array.isArray(g) ? g.find(x => x.k === 'gol') : g; };
    /* fine della stagione 2: la storia ha gia' la riga S.2 */
    const s2 = gol({ season: 2, goals: 15, persBase646: null, seasonCarry: null, seasonObjectives: [{ type: 'goals', target: 14 }],
      history: [{ season: 1, club: club.n, clubId: club.id, goals: 12 }, { season: 2, club: club.n, clubId: club.id, goals: 15 }] });
    /* fine della prima stagione da pro: la storia ha solo la riga S.1 */
    const s1 = gol({ season: 1, goals: 12, persBase646: null, seasonCarry: null, seasonObjectives: [{ type: 'goals', target: 14 }],
      history: [{ season: 1, club: club.n, clubId: club.id, goals: 12 }] });
    /* il record e' la stagione migliore, non l'ultima: 20 gol in S.1, 10 in S.2, a fine S.3 */
    const s3 = gol({ season: 3, goals: 18, persBase646: null, seasonCarry: null, seasonObjectives: [{ type: 'goals', target: 14 }],
      history: [{ season: 1, club: club.n, clubId: club.id, goals: 20 }, { season: 2, club: club.n, clubId: club.id, goals: 10 }, { season: 3, club: club.n, clubId: club.id, goals: 18 }] });
    const turni = [1, 2, 3, 4].map(n => 'eliminati ' + window.turnoCoppa1480(n, 'a')).concat([1, 2, 3].map(n => 'giochi ' + window.turnoCoppa1480(n, '')));
    const cam0 = window.corpoCammino1480({ tipo: 'cup', gare: 0, club: 'FC Felsineo' }, 'FC Werkstadt', null);
    const cam1 = window.corpoCammino1480({ tipo: 'cup', gare: 1, club: 'FC Felsineo' }, 'FC Werkstadt', null);
    return { s2, s1, s3, turni, cam0, cam1 };
  }, { club: CLUB });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const ATT = ['eliminati agli ottavi di finale', 'eliminati ai quarti di finale', 'eliminati in semifinale', 'eliminati in finale', 'giochi gli ottavi di finale', 'giochi i quarti di finale', 'giochi la semifinale'];
const fam = x => {
  const A = JSON.stringify(x.turni) === JSON.stringify(ATT);
  const B = !!(x.s2 && /\((S\.1|la stagione scorsa): 12\)/.test(x.s2.label) && x.s2.target === 13 && x.s2.done && x.s1 && /prima stagione da pro/i.test(x.s1.label) && x.s3 && /\((S\.1|nella stagione 1): 20\)/.test(x.s3.label) && x.s3.target === 21 && !x.s3.done);
  const C = /non avevi ancora giocato/.test(x.cam0) && !/0 gare/.test(x.cam0) && /1 gara /.test(x.cam1) && /Fa parte/.test(x.cam1);
  return { A, B, C };
};
const fv = fam(V.r), fr = fam(R.r);
console.log('  verde:', JSON.stringify(fv), '· errori', V.err.length);
console.log('    turni', V.r.turni.join(' | '));
console.log('    S.2', V.r.s2 && V.r.s2.label, '· fatto', V.r.s2 && V.r.s2.done, '· S.1', V.r.s1 && V.r.s1.label, '· S.3', V.r.s3 && V.r.s3.label);
console.log('    cammino', V.r.cam0, '·', V.r.cam1);
console.log('  rosso __CPM_NO_G1480:', JSON.stringify(fr));
console.log('    turni', R.r.turni.join(' | '), '· S.2', R.r.s2 && R.r.s2.label, '· cammino', R.r.cam0);
/* D · euro scritti a mano (statico, senza braccio rosso): «bonus da 19.584€» accanto a «10.000 €» di fmtEuro23. Nessun numero
   formattato a mano seguito da € nei sorgenti del gioco. */
const _src = fs.readdirSync(new URL('../../src/', import.meta.url)).filter(f => f.endsWith('.jsx')).map(f => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8')).join('\n');
const eurMano = (_src.match(/toLocaleString\((?:"|')it-IT(?:"|')\)\}€/g) || []).length;
console.log('  euro scritti a mano nei sorgenti:', eurMano, eurMano ? '(NO)' : '(0)');
const ok = fv.A && fv.B && fv.C && !V.err.length && !fr.A && !fr.B && !fr.C && eurMano === 0;
console.log(ok ? '✅ testi-1480 VERDE (e il rosso vede le tre famiglie)' : '❌ testi-1480 ROSSO'); process.exit(ok ? 0 : 1);
