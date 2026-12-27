#!/usr/bin/env node
/* [giro 3232 · PO-3459] GUARDIANO «in coppa la card Prossima non parla del campionato». Telefono 412x915, quattro Home:
   KO europeo (type euro) e Coppa Nazionale (type cup): nessuna posizione, nessun record, nessun quadratino di forma;
   girone europeo (euro_group, una giornata giocata): «Nª nel girone» e «V P S» del girone per tutte e due, nessun quadratino;
   campionato: com'era (due posizioni, due record).
   PRE-PARTITA (settimana 35, le due in vetta): in Coppa Nazionale niente «Scontro diretto in classifica» / «Partita decisiva per il titolo»; in campionato resta.
   ROSSO: CPM_ROSSO=1 arma window.__CPM_NO_G3232 (card di prima) e pretende che il KO cada.
   FOTO: CPM_FOTO=<dir> salva <dir>/3232-<caso>.png.  Uso: CPM_CHROME=/opt/pw-browsers/chromium node coppa-3232.mjs */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { contaSalvataggi543, attendiSalvataggio543, attendiEvento543 } from './lib/attese-543.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO === '1';
const FOTO = process.env.CPM_FOTO || '';
const W = 412, H = 915;

function MISURA() {
  const pr = document.querySelector('[data-cpm="prossima-v2"]'); if (!pr) return { err: 'card «Prossima» non trovata' };
  const pos = [...pr.querySelectorAll('span.cpm-num')].map(e => e.textContent.trim()).filter(t => /ª (in classifica|nel girone)$/.test(t));
  const rec = [...pr.querySelectorAll('[data-cpm="record1009"]')].map(e => e.textContent.trim());
  const forma = pr.querySelectorAll('[data-cpm="forma-v2"]').length;
  return { err: null, pos, rec, forma, testo: pr.innerText.replace(/\s+/g, ' ').slice(0, 200), overflowX: document.documentElement.scrollWidth > window.innerWidth + 1 };
}

const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errs = [];
async function home(rossi, caso, pre) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(INIT, { seme: 4242, tema: 'chiaro', rossi, save: SAVE });
  await page.addInitScript(() => { try { const v = sessionStorage.getItem('h834'); if (v) localStorage.setItem('cpm-v3', v); } catch (e) {} });
  await page.addInitScript(() => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.addEventListener('DOMContentLoaded', () => document.head.appendChild(s)); });
  const pronta = () => page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await pronta(); await attendiEvento543(page, () => { try { return !!JSON.parse(localStorage.getItem('cpm-v3')).player; } catch (e) { return false; } }, { motivo: 'forma-avv-834: salvataggio di prova presente' });
  await page.evaluate(({ caso, pre }) => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player;
    const pool = CLUBS; const c = pool.find(x => x.id === 'liv'); p.club = { ...c }; const lc = pool.filter(x => x.lg === c.lg);
    p.calendar = generateSeasonCalendar(p.club, lc, p.season * 777 + hashStr(p.club.id)); const m = p.calendar.find(x => x.week > p.week && x.opponentId); if (pre) { m.week = 35; p.week = 35; p.coach = null; p.isCaptain = false; p.history = []; p.rival = { name: 'Rivale Lontano', club: { id: 'zzz', n: 'FC Zzz' }, ovr: 60, goals: 0, assists: 0 }; p.presentato = p.club.id; p.weekLived = true; p.injured = false; p.fatigue = 10; p.coachTrust = 90; }
    else p.week = m.week;
    p.calendar.forEach(x => { if (x.week < m.week) { x.played = true; x.result = x.result || { homeScore: 1, awayScore: 0, won: true, drew: false }; } });
    const g = Math.max(6, m.matchday - 1);
    p.standings = lc.map((t, i) => ({ id: t.id, n: t.n, a: t.a, p: t.p, lg: c.lg, played: g, wins: 4, draws: 1, losses: g - 5, gf: 10, ga: 10, gd: 0, pts: (lc.length - i) * 3, f239: 'WWDLW' }));
    p.matchHistory = p.matchHistory.map(x => ({ ...x, opponent: lc[(x.week) % lc.length].n }));
    if (caso !== 'lega') {
      const est = pool.filter(x => x.lg !== c.lg && x.p >= 75).slice(0, 3); const o = caso === 'coppa' ? lc.find(x => x.id === m.opponentId) : est[0];
      p.cup = null; p.calendar = p.calendar.filter(x => !(x.week === m.week && !x.played));
      const base = { week: m.week, opponentId: o.id, opponentName: o.n, opponentData: o, isHome: false, played: false, result: null };
      if (caso === 'ko') { p.euro = { active: true, phase: 'qf', competition: 'UCL', groupOpponents: est, groupResults: [], pts: 0 }; p.calendar.push({ ...base, matchday: 997, type: 'euro', competition: 'UCL', euroPhase: 'qf', cupRoundName: 'Quarti di Finale' }); }
      if (caso === 'coppa') { p.euro = null; p.calendar.push({ ...base, matchday: 991, type: 'cup', competition: 'Coppa Nazionale', cupRound: 1, cupRoundName: 'Quarti di Finale' }); }
      if (caso === 'girone') { p.euro = { active: true, phase: 'group', competition: 'UCL', groupOpponents: est, groupResults: [{ opp: est[1].n, home: true, won: true, drew: false, hs: 2, as: 0 }], pts: 3 }; p.calendar.push({ ...base, matchday: 901, type: 'euro_group', competition: 'UCL' }); }
    }
    if (pre) p.standings.forEach(r => { r.pts = r.id === p.club.id ? 90 : r.id === lc.find(x => x.id !== p.club.id).id ? 88 : Math.min(r.pts, 60); r.played = 30; });
    sessionStorage.setItem('h834', JSON.stringify(s)); }, { caso, pre });
  await page.reload({ waitUntil: 'load' }); await pronta(); await sleep(1000);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  const vivo = await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }).then(() => true).catch(() => false);
  if (!vivo) { errs.push('carriera non raggiunta'); await ctx.close(); return null; }
  await sleep(900); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} await sleep(300);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900);
  const m = await page.evaluate(MISURA);
  if (FOTO && !m.err) { fs.mkdirSync(FOTO, { recursive: true });
    await page.evaluate(() => { const pr = document.querySelector('[data-cpm="prossima-v2"]'); if (pr) pr.scrollIntoView({ block: 'center' }); }); await sleep(300);
    await page.screenshot({ path: path.join(FOTO, `3232-${caso}${rossi.length ? '-prima' : ''}.png`) }); }
  if (pre) {
    /* la finestra «Gioca la partita» si apre col gancio di collaudo (avversario di lega, tipo della gara) */
    const ap = await page.evaluate((t) => window.__CPM_CAREER.apriPartita('starter', t), caso === 'coppa' ? 'cup' : 'league'); await sleep(1500);
    for (let i = 0; i < 90; i++) {
      if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) { await sleep(1500); break; }
      await page.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /Gioca la partita/i.test(x.textContent)); if (b) b.click(); });
      /* conferenza stampa o discorso del mister fra il tasto e la pre-partita: si risponde e si va avanti */
      await page.evaluate(() => { const b = document.querySelector('[data-cpm="risposta24"]') || [...document.querySelectorAll('button')].find(x => x.offsetParent && /^(Continua|Avanti|Chiudi|In campo|Andiamo|Ho capito|OK)/i.test(x.textContent.trim().replace(/^[^A-Za-z]+/, ''))); if (b && !document.querySelector('[data-cpm="partita23"]')) b.click(); });
      await sleep(1000);
    }
    m.pre = await page.evaluate(() => { const pp = document.querySelector('[data-cpm="prepartita23"]'); return pp ? pp.innerText.replace(/\s+/g, ' ') : null; });
    if (FOTO && m.pre) await page.screenshot({ path: path.join(FOTO, `3232-pre-${caso}${rossi.length ? '-prima' : ''}.png`) });
  }
  await ctx.close(); return m;
}

const rossi = ROSSO ? ['__CPM_NO_G3232'] : [];
const male = [];
for (const caso of (ROSSO ? ['ko'] : ['ko', 'coppa', 'girone', 'lega'])) {
  const m = await home(rossi, caso); console.log(caso, JSON.stringify(m));
  if (!m || m.err) { male.push(caso + ': non giudicato'); continue; }
  if (m.overflowX) male.push(caso + ': scroll orizzontale');
  if (caso === 'ko' || caso === 'coppa') { if (m.pos.length || m.rec.length || m.forma) male.push(`${caso}: restano pos=${m.pos.length} record=${m.rec.length} forma=${m.forma}`); }
  if (caso === 'girone' && !(m.pos.length === 2 && m.pos.every(t => /nel girone$/.test(t)) && m.rec.length === 2 && m.rec.every(t => !/Stagione/.test(t)) && !m.forma)) male.push('girone: ' + JSON.stringify([m.pos, m.rec, m.forma]));
  if (caso === 'lega' && !(m.pos.length === 2 && m.pos.every(t => /in classifica$/.test(t)) && m.rec.length === 2 && m.forma === 2)) male.push('lega: ' + JSON.stringify([m.pos, m.rec, m.forma]));
}
/* la pre-partita di coppa (settimana 35, le due squadre in vetta) non parla della classifica; in campionato si' */
const CLAS = /Scontro diretto in classifica|Partita decisiva per il titolo/i;
for (const caso of (ROSSO ? ['coppa'] : ['coppa', 'lega'])) {
  const m = await home(rossi, caso, true); const t = m && m.pre; console.log('pre ' + caso, JSON.stringify(t && t.slice(0, 260)), t ? (t.match(CLAS) || [''])[0] : '');
  if (!t) { male.push('pre ' + caso + ': non giudicato'); continue; }
  if (caso === 'coppa' && CLAS.test(t)) male.push('pre coppa: scritta di classifica');
  if (caso === 'lega' && !CLAS.test(t)) male.push('pre lega: la scritta di classifica manca');
}
await b.close(); srv.close();
if (errs.length) male.push('errori pagina: ' + errs.join(' | '));
const ok = ROSSO ? male.some(x => x.startsWith('ko: restano')) && male.includes('pre coppa: scritta di classifica') : !male.length;
console.log(male.join('\n'));
console.log((ok ? 'VERDE' : 'ROSSO') + (ROSSO ? ' coppa-3232 (braccio rosso: il difetto si vede)' : ' coppa-3232'));
process.exit(ok ? 0 : 1);
