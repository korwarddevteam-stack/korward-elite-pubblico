#!/usr/bin/env node
/* [giro 1120 · PO-1350 provv.] GUARDIANO prepartita-naz-1120 — `npm run prepartita-naz-1120`. Gioca, non legge il sorgente.
   Antonio 21/12 («Colore pulsante gioca partita sbagliato e la schermata pre partita e' leggermente diversa da quella con il club»):
   la pre-partita della Nazionale dipinge «Gioca la partita» nel colore del CLUB del giocatore (rosso), mentre la squadra che
   rappresenta e' l'Italia (blu): il tasto principale sta nel colore della squadra per cui si gioca, come nel club.
   VERDE: carriera (club di campionato diverso dall'Italia), Mondiale (girone): foto 412 px della pre-partita Nazionale e di quella del club; il tasto
          «gioca-336» della Nazionale NON ha il colore del club (ha quello dell'Italia = homeTeam.c); quello del club resta nel colore del club.
   ROSSO window.__CPM_NO_G1120=true: il tasto della Nazionale prende il colore del club → deve BOCCIARE. «Non giudicato» = rosso.
   Foto in docs/sviluppo/giro1120/. Uso: node prepartita-naz-1120.mjs (CPM_PARTE=verde|rosso|tutto) */
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const PARTE = process.env.CPM_PARTE || 'tutto';
const FOTO = path.join(ROOT, 'docs', 'sviluppo', 'giro1120'); fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const PAGINA = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function apri(ctx, fn, arg) { const page = await ctx.newPage(); await installCdnRoutes(page);
  if (fn) await page.addInitScript(fn, arg);
  await page.goto(PAGINA, { waitUntil: 'load', timeout: 60000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200); return page; }
const ctx0 = await browser.newContext({ viewport: { width: 412, height: 915 } }); const p0 = await apri(ctx0, () => { window.__CPM_GLB = false; });
const SAVE = await p0.evaluate(() => {
  const lg = CLUBS.filter(c => c.lg === 'Premier Division' && !c.isU18).slice(0, 18); const me = { ...lg[0], c: '#c81e1e', c2: '#f5f5f4' }; const season = 4, week = 8;
  const cal = generateSeasonCalendar(me, lg, 4242 + season).map(m => m.week < week ? { ...m, played: true, result: { homeScore: 2, awayScore: 1, won: true, drew: false } } : m);
  const p = { name: 'Test Naz', nation: 'Italia', avatarId: 0, proStatus: 'pro', season, week, weekLived: true, age: 27, ovr: 92, tutorialDone: true, hasAgent: true, bankBalance: 50000, popularity: 60, coachTrust: 80, position: 'Attaccante',
    nationalCaps: 12, stats: { 'velocità': 92, tecnica: 92, fisico: 92, 'mentalità': 92, tiro: 92, passaggio: 92, dribbling: 92, posizionamento: 92 }, club: me, calendar: cal, matchHistory: [], worldMemory: [], contract: { duration: 3, wage: 8000, expiresAtSeason: 12 },
    cup: { active: false, eliminated: true, results: [], season }, euroMondiale: null, nationsCupQueue: null };
  /* [giro 2686] come in nazionale-giocata-768 dal giro 1254: le qualificazioni sono un girone vero e la fase finale si gioca in estate solo se passi; l'andata e'
     gia' vinta, cosi' il girone del Mondiale si apre. Senza, la pre-partita della Nazionale non si apriva mai («non giudicato»). */
  if (typeof creaCammino440 === 'function') { let c = creaCammino440('Italia', 'Mondiale', 4); for (let r = 1; r <= 4; r++) c = registra440(c, r, 3, 0, true); p.cammino440 = c; }
  p.standings = rebuildStandingsFromCalendar(p); return { phase: 'career', player: p }; });
await ctx0.close();
const snap = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const em = p.euroMondiale; return { w: p.week, em: em ? { a: !!em.active, d: !!em.done, ph: em.phase } : null }; });
const leggi = page => page.evaluate(() => { const b = document.querySelector('[data-cpm="gioca-336"]'); if (!b) return null; const cs = getComputedStyle(b);
  return { bg: cs.backgroundColor, ph: typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null }; });
async function nuova(rosso) { const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
  const page = await apri(ctx, ([s, r]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G1120 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, rosso]);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500); return { ctx, page }; }
async function braccio(rosso) {
  const { ctx, page } = await nuova(rosso); const R = { rosso };
  /* NAZIONALE: si avanza finche' il girone del Mondiale e' aperto, poi si apre la gara */
  for (let i = 0; i < 260; i++) { const st = await snap(page);
    if (st.em && st.em.a && !st.em.d && (st.em.ph === 'group' || st.em.ph === 'gironi') && st.w >= 39/* estate (giro 723) */) { R.trovata = true; break; }
    const r = await page.evaluate(() => { try { const C = window.__CPM_CAREER; const x = C.step(); C.dismiss && C.dismiss(); return x; } catch (e) { return 'errore:' + e.message; } });
    await sleep(500); if (r === 'seasonEnd' || /^errore/.test(r)) break; }
  if (R.trovata) {
    await page.evaluate(() => { window.__CPM_SIM_NAT = 0; const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); C.step(); }); await sleep(800);
    await page.evaluate(() => String(window.__CPM_CAREER.apriNaz55())); await sleep(1500);
    for (let i = 0; i < 40; i++) { const l = await leggi(page); if (l) { R.naz = l; break; } try { await page.locator('[data-cpm="festa942"]').click({ timeout: 800 }); } catch (e) {} await sleep(500); }
    await sleep(800); if (R.naz) await page.screenshot({ path: path.join(FOTO, 'naz-' + (rosso ? 'rosso' : 'dopo') + '.png') });
    /* formazioni: «Ingresso in campo» */
    if (R.naz) { await page.evaluate(() => document.querySelector('[data-cpm="gioca-336"]').click());
      for (let i = 0; i < 40; i++) { const b = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^Ingresso in campo/.test((b.textContent || '').trim())); return x ? getComputedStyle(x).backgroundColor : null; }); if (b) { R.nazIng = b; break; } await sleep(400); }
      await sleep(600); if (R.nazIng) await page.screenshot({ path: path.join(FOTO, 'formazioni-naz-' + (rosso ? 'rosso' : 'dopo') + '.png') }); }
  }
  await ctx.close();
  /* CLUB: pagina nuova, prima gara di campionato dalla Home */
  const c2 = await nuova(rosso); const pg = c2.page;
  await pg.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(800);
  await pg.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /^⚽ Gioca/.test((b.textContent || '').trim())); if (x) x.click(); });
  for (let i = 0; i < 60; i++) { const l = await leggi(pg); if (l && l.ph === 'matchday') { R.club = l; break; } await sleep(500); }
  await sleep(800); if (R.club) await pg.screenshot({ path: path.join(FOTO, 'club-' + (rosso ? 'rosso' : 'dopo') + '.png') });
  await c2.ctx.close(); return R; }
const rgb = s => (String(s).match(/\d+/g) || []).slice(0, 3).map(Number);
const vicino = (a, b) => { const x = rgb(a), y = rgb(b); return x.length === 3 && y.length === 3 && x.every((v, i) => Math.abs(v - y[i]) < 6); };
const giudica = R => { if (!R.naz || !R.club) return { ok: false, perche: 'non giudicato (naz ' + !!R.naz + ', club ' + !!R.club + ')' };
  const uguale = vicino(R.club.bg, R.naz.bg); const ugIng = !R.nazIng || vicino(R.club.bg, R.nazIng);
  return { ok: !uguale && !ugIng, perche: `club ${R.club.bg} · nazionale ${R.naz.bg} (uguale al club: ${uguale}) · ingresso in campo ${R.nazIng} (uguale al club o assente: ${ugIng})` }; };
let ko = 0;
if (PARTE !== 'rosso') { const v = giudica(await braccio(false)); console.log('VERDE:', v.ok ? 'OK' : 'KO', v.perche); if (!v.ok) ko++; }
if (PARTE !== 'verde') { const r = giudica(await braccio(true)); console.log('ROSSO (deve bocciare):', r.ok ? 'NON BOCCIA' : 'boccia', r.perche); if (r.ok) ko++; }
await browser.close(); srv.close(); process.exit(ko ? 1 : 0);
