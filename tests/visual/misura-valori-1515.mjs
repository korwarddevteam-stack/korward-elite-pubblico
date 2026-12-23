/* [giro 1515: anche fatica, intesa, staff, presidente, OVR, posizione] [giro 1396 · misura del morale, coordinatore 23/12] Sonda: una stagione vera coi gestori veri (__CPM_CAREER.step), il morale
   prima e dopo ogni passo, il tipo di passo (settimana vissuta / gara simulata / avanzamento / apertura), la prima riga di diario
   nuova e l'ultima gara. Env: CLUB (JSON), OVR, TRUST, MOR0 (morale iniziale), STAG, OUT (JSONL). Nessuna scelta: i pop-up si chiudono. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const OVR = +(process.env.OVR || 70), TRUST = +(process.env.TRUST || 60), MOR0 = +(process.env.MOR0 || 72), STAG = +(process.env.STAG || 1);
const CLUB = process.env.CLUB || JSON.stringify({ id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' });
const OUT = process.env.OUT || '/tmp/m1396.jsonl';
const srv = await startServer(process.env.MROOT || undefined);/* MROOT: pagina con le scritture del morale annotate (__MLOG) */ const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([REC, REV, CAP]) => { if (CAP !== '') window.__RECCAP = +CAP; if (REC !== '') window.__REC = +REC; if (REV !== '') window.__REV = +REV; }, [process.env.REC || '', process.env.REV || '', process.env.RECCAP || '']);/* taratura simulata (solo con MROOT) */
await page.addInitScript(([F, G]) => { if (F) window.__X_FIT = F; if (G) window.__X_FORM = G; }, [process.env.XFIT || '', process.env.XFORM || '']);/* tarature simulate solo su una copia locale del gioco */
if (process.env.NO1504) await page.addInitScript(() => { window.__CPM_NO_G1504 = 1; });/* [giro 1504] braccio di prima: recupero +6 sempre */
await page.addInitScript(([CLUB, OVR, TRUST, MOR0]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = OVR);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Morale Vero', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 21, ovr: OVR, position: 'Attaccante', tutorialDone: true, popularity: 30,
    club: JSON.parse(CLUB), stats: st, form: 70, morale: MOR0, coachTrust: TRUST, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); }, [CLUB, OVR, TRUST, MOR0]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
const out = fs.createWriteStream(OUT); let stag = 0;
const snap = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const m = (p.matchHistory || []).slice(-1)[0] || null;
  return { s: p.season, w: p.week, mor: p.morale, form: p.form, trust: p.coachTrust, fat: p.fatigue, chem: p.teamChemistry, aRel: p.assistantCoachRel, fRel: p.fitnessCoachRel, pres: (typeof rapporto1008 === 'function' ? rapporto1008(p) : null), ovr: p.ovr, pos: (() => { try { const st = p.standings || []; const i = [...st].sort((a, b) => (b.pts - a.pts) || ((b.gf - b.ga) - (a.gf - a.ga))).findIndex(r => r.id === (p.club && p.club.id)); return i + 1; } catch (e) { return 0; } })(), role: p.squadRole, log0: (p.log || [])[0] || '', nmh: (p.matchHistory || []).length,
    m: m && { won: m.won, drew: m.drew, g: m.goals, r: m.rating, sq: !!m.squalificato, inj: !!m.injured }, scr: window.__CPM_CAREER.screen() }; });
for (let i = 0; i < 90 * STAG && stag < STAG; i++) {
  const a = await snap();
  const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(220);
  const b = await snap();
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(60);
  const c = await snap();
  const ml = await page.evaluate(() => { const x = (window.__MLOG || []).slice(); if (window.__MLOG) window.__MLOG.length = 0; return x; });
  out.write(JSON.stringify({ r, a, b, c, ml }) + '\n');
  if (r === 'seasonEnd') { stag++; if (stag >= STAG) break; await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  if (String(r).startsWith('error')) { console.log('ERR', r); break; }
}
out.end(); console.log('errori', errors.length ? errors.join('|') : 0); await browser.close(); srv.close();
