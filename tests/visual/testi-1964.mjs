#!/usr/bin/env node
/* [giro 1964 · PO-2191] GUARDIANO testi-1964 — gol e presenze «con questa maglia» dopo un trasferimento a stagione in corso.
   Carriera vera (fixtures/italia-s5-1868.json): sett. 22, 10 gol e 16 presenze, offerta firmata col tasto ACCETTA. Poi la stagione
   arriva a 30 presenze e 18 gol: col club nuovo sono 14 e 8.
   (A) colClub1964 (tributo, «La bandiera», curva) conta 14 presenze e 8 gol, non 30 e 18.
   (B) a 52 presenze stagionali (36 col club) il capitolo «50 volte questa maglia» non parte.
   (C) chiusa la stagione, lo storico porta la parte col club (gClub1964 8 · mClub1964 14) e la stagione dopo la conta resta giusta.
   Rosso window.__CPM_NO_G1964. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); IT = IT.player || IT;
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function caso(rosso) {
  const P = { ...IT, week: 22, weekLived: false, goals: 10, matches: 16, injured: false, loan: null, arcSeen: {} };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1964 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const c = CLUBS.filter(x => x.lg === p.club.lg && x.id !== p.club.id).sort((a, b) => b.p - a.p)[1];
    C.setOffer({ club: c, type: 'trasferimento definitivo', minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1, wage: 40000, duration: 3 }); });
  await sleep(1500);
  await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) b.click(); });
  await sleep(2500); for (let k = 0; k < 4; k++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); }
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const cid = p.club.id;
    const a = colClub1964({ ...p, goals: 18, matches: 30 }, cid);
    const ch = C.storyChapter({ ...p, goals: 20, matches: 52, week: 30, arcSeen: {} }); return { club: p.club.n, cid, a, tributo: !!(ch && /^trib50_/.test(ch.key || '')), ch: ch && ch.key }; });
  await page.evaluate(() => window.__CPM_CAREER.patch({ goals: 18, matches: 30, week: 39, seasonClosedAt: 0, lastAwards: null })); await sleep(1200);
  await page.evaluate(() => window.__CPM_CAREER.avanza912()); await sleep(3500);
  for (let k = 0; k < 4; k++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); }
  const c = await page.evaluate((cid) => { const p = window.__CPM_CAREER.snapshot(); const h = (p.history || []).filter(x => x && x.clubId === cid).pop();
    return { stagione: p.season, h: h && { goals: h.goals, matches: h.matches, gClub1964: h.gClub1964, mClub1964: h.mClub1964 }, dopo: colClub1964({ ...p, goals: 0, matches: 0 }, cid) }; }, r.cid);
  await page.close(); return { ...r, ...c, err };
}
const V = await caso(false), R = await caso(true); const dif = [];
console.log('verde', JSON.stringify(V), '\nrosso', JSON.stringify(R));
if (!(V.a.g === 8 && V.a.m === 14)) dif.push(`A: col club ${V.a.g} gol e ${V.a.m} presenze, attesi 8 e 14`);
if (V.tributo) dif.push('B: «50 volte questa maglia» con 36 presenze col club');
if (!(V.h && V.h.gClub1964 === 8 && V.h.mClub1964 === 14)) dif.push('C: lo storico non porta la parte col club ' + JSON.stringify(V.h));
if (!(V.dopo.g === 8 && V.dopo.m === 14)) dif.push(`C: stagione dopo ${V.dopo.g} gol e ${V.dopo.m} presenze col club`);
if (R.a.m !== 30) dif.push('rosso: il guardiano non vede');
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1964:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1964 (gol e presenze col club dopo un trasferimento a stagione in corso)'); process.exit(0);
