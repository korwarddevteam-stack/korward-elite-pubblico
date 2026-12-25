#!/usr/bin/env node
/* [giro 2564 · PO-2791] SONDA (non guardiano): quanto cresce il club dell'eroe in N stagioni simulate con gli handler veri.
   Una riga per stagione: lega, piazzamento, prestigio di base (club.p), spostamento, effettivo, evoluzione, coppe; alla fine
   i club della lega e il confronto coi grandi. L'eroe resta sempre nel club (contratto rinfrescato, offerte chiuse).
   Env: CLUB=sal STAG=15 SEED=1 OVR0=72 OVR1=88 ANNI=8 (l'eroe passa da OVR0 a OVR1 in ANNI stagioni) FLAG=__CPM_NO_G2564 OUT=file.json SALVA=cartella (un salvataggio a stagione) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, CLUB = E.CLUB || 'sal', STAG = +(E.STAG || 15), SEED = +(E.SEED || 1), O0 = +(E.OVR0 || 72), O1 = +(E.OVR1 || 88), ANNI = +(E.ANNI || 8);
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 384, height: 758 } });
await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 200)));
const ovrDi = s => Math.round(O0 + (O1 - O0) * Math.min(1, (s - 1) / Math.max(1, ANNI)));
await page.addInitScript(({ CLUB, SEED, FLAG, o }) => {
  window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (FLAG) window[FLAG] = 1;
  let a = (SEED * 2654435761) >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = o);
  if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sogno ' + SEED, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 18, ovr: o, tutorialDone: true, club: { id: CLUB, n: CLUB, a: 'XXX', p: 45, lg: 'Lega B', nat: '🇮🇹' }, stats: st, form: 72, morale: 75, fatigue: 10, contract: { duration: 5, wage: 3000, expiresAtSeason: 6 } } }));
}, { CLUB, SEED, FLAG: E.FLAG || '', o: O0 });
/* il club di partenza si legge dall'albo del gioco, non dal banco */
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof CLUBS !== 'undefined' && document.getElementById('root').children.length > 0, null, { timeout: 60000 });
await page.evaluate(id => { const s = JSON.parse(localStorage.getItem('cpm-v3')), c = CLUBS.find(x => x.id === id); s.player.club = { ...c }; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, CLUB);
await page.reload({ waitUntil: 'load' });
await sleep(1500);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 20000 });
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 });
await sleep(1000);
const righe = []; let fatte = 0, vuoti = 0, ultimo = '';
const prepara = s => page.evaluate(([o, s]) => { const C = window.__CPM_CAREER, st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = o); C.patch({ stats: st, ovr: o, coachTrust: 85, age: 17 + s, retireEligible: false, contract: { ...(C.snapshot().contract || {}), duration: 4, expiresAtSeason: s + 4 }, contractExpired: false, loan: null }); }, [ovrDi(s), s]);
await prepara(1);
while (fatte < STAG) {
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER; if (!C) return { res: 'manca' }; const res = C.step(); C.dismiss(); try { C.chiudi163(); } catch (e) {} const g = C.get(); return { res, s: g.season, w: g.week, l: g.lived }; });
  if (r.res === 'seasonEnd') {
    const pre = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const o = (p.standings || []).slice().sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf), i = o.findIndex(t => t.id === p.club.id); return { pos: i + 1, n: o.length, pt: (o[i] || {}).pts, lg: p.club.lg, id: p.club.id, gol: p.goals, pres: p.matches, coppa: p.cup ? (p.cup.champion ? 'V' : p.cup.round) : null, eu: p.euro ? p.euro.competition + ':' + (p.euro.champion ? 'VINTA' : p.euro.phase) : null }; });
    await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(700);
    const post = await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); const p = C.snapshot(), id = p.club.id, sh = (p.clubPrestigeShifts || {})[id] || 0, ev = p.clubEvo || {}; return { s: p.season, base: p.club.p, sh, eff: Math.round((p.club.p + sh) * 10) / 10, lgN: p.club.lg, fan: ev.fanbase, std: ev.stadiumTier, bud: Math.round((ev.budget || 0) / 1e6), wage: (p.contract || {}).wage, id, diario: (p.diary || []).filter(d => d && d.season >= p.season - 1 && (d.k2564 || d.e === '🏟️')).map(d => d.headline + (d.e === '🏟️' ? ' (' + d.body.split(':')[0] + ')' : '')), casa: p.casa2567 || null }; });
    const riga = { stag: post.s - 1, ovr: ovrDi(post.s - 1), ...pre, ...post }; righe.push(riga); fatte++;
    console.log(`S${riga.stag} ovr${riga.ovr} ${pre.lg} ${pre.pos}° ${pre.pt}pt gol${pre.gol}/${pre.pres} coppa ${pre.coppa} eu ${pre.eu || '-'} → base ${post.base} sh ${post.sh} EFF ${post.eff} fan ${post.fan} stadio ${post.std} cassa ${post.bud}M ${pre.id !== post.id ? 'CAMBIO CLUB' : ''} ${post.casa && post.casa.a ? 'FESTA livello ' + post.casa.a.l : ''} ${post.diario.join(' | ')}`);
    if (E.SALVA) fs.writeFileSync(`${E.SALVA}/s${post.s}.json`, JSON.stringify({ phase: 'career', player: await page.evaluate(() => window.__CPM_CAREER.snapshot()) }));/* [giro 2567] il salvataggio vero all'inizio di ogni stagione */
    await prepara(post.s); await sleep(250); continue;
  }
  if (String(r.res).startsWith('blocked:')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments());
  if (String(r.res).startsWith('error:') || r.res === 'manca') { errori.push(r.res); if (errori.length > 5) break; }
  const k = r.s + '/' + r.w + '/' + r.l; if (k === ultimo && !String(r.res).startsWith('nat:')) { if (++vuoti > 40) { console.log('BLOCCO', JSON.stringify(r), await page.evaluate(() => window.__CPM_CAREER.screen())); break; } } else vuoti = 0; ultimo = k;
  await sleep(60);
}
const mondo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), sh = p.clubPrestigeShifts || {}; const l = CLUBS.filter(c => !c.isU18).map(c => ({ id: c.id, lg: (p.leagueOverrides || {})[c.id] || c.lg, e: Math.round(c.p + (sh[c.id] || 0)) })).sort((a, b) => b.e - a.e); return { top: l.slice(0, 25).map(x => x.id + ' ' + x.e), pos: l.findIndex(x => x.id === p.club.id) + 1, tot: l.length, media: Math.round(l.reduce((s, x) => s + x.e, 0) / l.length * 10) / 10, mossi: Object.entries(sh).filter(([, v]) => Math.abs(v) >= 1).map(([k, v]) => k + (v > 0 ? '+' : '') + v).join(' ') }; });
console.log('MONDO posto in Europa', mondo.pos, 'di', mondo.tot, '· media', mondo.media, '·', mondo.top.join(', '), '\nMOSSI', mondo.mossi, '\nERRORI', errori.length, errori.slice(0, 3).join(' | '));
if (E.OUT) fs.writeFileSync(E.OUT, JSON.stringify({ CLUB, SEED, O0, O1, FLAG: E.FLAG || '', righe, mondo, errori }));
await browser.close(); srv.close(); process.exit(fatte >= STAG && !errori.length ? 0 : 1);
