#!/usr/bin/env node
/* [giro 1609 · PO-1836] SONDA: chi vince i premi del galà. Sul salvataggio c177-s5w20 (pro, FC Frankfurt) si fanno variare gol e
   assist di lega, età, OVR, titolo e lega (massima divisione / seconda serie). Su ogni combinazione si chiama generateSeasonAwards
   e si controlla che ogni premio vinto dall'eroe sia vero rispetto ai numeri che il galà mostra accanto a lui.
   Uso: node misura-premi-1609.mjs  (scrive out/premi-1609.json) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(S => { window.__CPM_GLB = false; for (const k of Object.keys(S)) { try { localStorage.setItem(k, typeof S[k] === 'string' ? S[k] : JSON.stringify(S[k])); } catch (e) {} } }, save);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
const r = await page.evaluate(() => {
  const p0 = window.__CPM_CAREER.snapshot(); const out = []; const dif = [];
  const leghe = [p0.club.lg, 'Lega B'];
  for (const lg of leghe) for (const G of [0, 4, 9, 15, 21, 29, 38]) for (const A of [0, 7, 15]) for (const age of [19, 23, 24, 31]) for (const ovr of [66, 76, 88]) for (const champ of [false, true]) {
    const club = { ...p0.club, lg };
    const mh = []; for (let i = 0; i < 30; i++) mh.push({ goals: Math.floor(G / 30) + (i < G % 30 ? 1 : 0), assists: i < A ? 1 : 0, rating: 6.8, result: 'W' });
    const pl = { ...p0, club, age, ovr, goals: G, assists: A, matches: 30, matchHistory: mh, seasonClubs: undefined, cup: null, euro: null, leagueOverrides: {} };
    const st = (p0.standings || []).map(t => ({ ...t })).sort((a, b) => b.pts - a.pts);
    if (champ) { const i = st.findIndex(t => t.id === club.id || t.n === club.n); if (i > 0) { const [t] = st.splice(i, 1); st.unshift(t); } }
    else if (st[0] && (st[0].id === club.id || st[0].n === club.n)) { const [t] = st.splice(0, 1); st.splice(2, 0, t); }
    let aw; try { aw = generateSeasonAwards(pl, st); } catch (e) { dif.push(`errore ${lg} G${G}: ${e.message}`); continue; }
    const k = `${lg} G${G} A${A} età${age} ovr${ovr}${champ ? ' campione' : ''}`;
    const vinti = Object.entries(aw).filter(([n, v]) => v && v.playerWins).map(([n]) => n); if (aw.leagueTeamOfYear === true) vinti.push('leagueTeamOfYear');
    out.push({ k, vinti, lgG: aw.playerLeagueGoals, sc: aw.scarpaOro && { pos: aw.scarpaOro.playerPos, g: aw.scarpaOro.playerGoals, top: (aw.scarpaOro.top3 || []).map(c => c.goals) } });
    const so = aw.scarpaOro; if (so && !so.playerWins && lg !== 'Lega B' && G >= 28 && so.top3 && so.top3[0] && !so.top3[0].isPlayer && so.top3[0].goals < G) dif.push(`${k}: niente Re dei Bomber con ${G} gol, primo d'Europa ${so.top3[0].goals}`);
    if (so && so.playerWins && so.top3 && so.top3.some(c => !c.isPlayer && c.goals > G)) dif.push(`${k}: Re dei Bomber con ${G} ma un altro ne ha di piu'`);
    if (aw.playerLeagueGoals != null && aw.playerLeagueGoals !== G) dif.push(`${k}: gol di lega letti ${aw.playerLeagueGoals}`);
    const ts = aw.leagueTopScorer; if (ts && ts.playerWins && ts.top3 && ts.top3.some(c => !c.isPlayer && c.goals > G)) dif.push(`${k}: capocannoniere con ${G} gol ma ${ts.top3.find(c => !c.isPlayer && c.goals > G).goals} di un altro`);
    if (ts && !ts.playerWins && ts.top3 && ts.top3[0] && ts.top3[0].goals < G) dif.push(`${k}: non capocannoniere ma il primo ha ${ts.top3[0].goals} < ${G}`);
    if (aw.leagueYoung && aw.leagueYoung.playerWins && age > 23) dif.push(`${k}: giovane dell'anno a ${age} anni`);
    if (aw.leagueMvp && aw.leagueMvp.playerWins && G + A < 12) dif.push(`${k}: MVP con ${G}+${A}`);
    if (aw.scarpaOro && aw.scarpaOro.playerWins && (lg === 'Lega B' || G < 28)) dif.push(`${k}: Re dei Bomber con ${G} gol in ${lg}`);
    if (aw.palloneOro && aw.palloneOro.playerWins && (lg === 'Lega B' || !champ)) dif.push(`${k}: Trofeo d'Oro in ${lg}${champ ? '' : ' senza titolo'}`);
    if (aw.leagueTeamOfYear === true && G + A === 0) dif.push(`${k}: squadra dell'anno a 0+0`);
    for (const [n, v] of Object.entries(aw)) if (v && v.playerWins && G === 0 && A === 0 && n !== 'rival') dif.push(`${k}: «${n}» vinto a 0 gol e 0 assist`);
  }
  return { n: out.length, chiavi: Object.keys(generateSeasonAwards(p0, p0.standings || [])), dif, out };
});
fs.mkdirSync(new URL('./out/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL('./out/premi-1609.json', import.meta.url), JSON.stringify(r, null, 1));
const cnt = {}; for (const o of r.out) for (const v of o.vinti) cnt[v] = (cnt[v] || 0) + 1;
console.log(`combinazioni ${r.n} · premi: ${r.chiavi.join(', ')}\nvinti dall'eroe: ${JSON.stringify(cnt)}\nerrori pagina ${pe.length}`);
const u = [...new Set(r.dif.map(d => d.replace(/ G\d+ A\d+ età\d+ ovr\d+( campione)?/, '')))];
console.log(`difetti ${r.dif.length} (${u.length} tipi)`); for (const d of r.dif.slice(0, 25)) console.log('  ✗ ' + d);
await b.close(); srv.close(); process.exit(0);
