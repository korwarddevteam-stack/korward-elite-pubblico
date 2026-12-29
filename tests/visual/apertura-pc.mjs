/* [Antonio 29/12 «brutta questa schermata da PC»] L'APERTURA DI STAGIONE SU PC: il luogo intero a sinistra, le domande a destra.
   Stagione 1, tre passi, percorsi coi tasti veri. A ogni passo su PC si giudica: il luogo c'e' ed e' disegnato una volta sola e riempie la sua meta' · chi parla (o la cosa) e'
   grande (almeno il 40% dell'altezza) e non esce dal riquadro · la colonna sta dentro lo schermo e non scorre · le risposte, «Veloce» e «Chiudi» ci sono.
   Sul telefono la disposizione da PC non deve entrare. Verde + rosso (CPM_NO_CINEMA=1: la finestra stretta di prima, deve cadere). CPM_FOTO=<prefisso> salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_CINEMA, FOTO = process.env.CPM_FOTO, v = 62, male = []; let visti = 0;
const save = { phase: 'career', player: { name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, weekLived: false, age: 17, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9,
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega B' }, stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v },
  form: 60, morale: 50, fatigue: 30, coachTrust: 55, teamChemistry: 50, popularity: 20, matchHistory: [], log: [], diary: [], contract: { duration: 3, wage: 2000, expiresAtSeason: 4 } } };
const CASI = [['pc', 1366, 625], ['pc-grande', 1920, 1080], ['pc-stretto', 1000, 700], ['telefono', 384, 758]];
const srv = await startServer(), b = await launchBrowser();
for (const [n, w, h] of CASI) {
  const pc = w >= 900, no = t => male.push(`${n} ${t}`), page = await b.newPage({ viewport: { width: w, height: h }, isMobile: !pc, hasTouch: !pc }); await installCdnRoutes(page); page.on('pageerror', e => no('errore ' + e.message.slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_CINEMA = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 8000 });
  const passi = new Set();
  for (let i = 0; i < 10; i++) {
    await sleep(900); const k = (await page.evaluate(() => window.__CPM_CAREER.openingPending()))[0] || 'fine'; passi.add(k); visti++;
    if (k === 'presidente') await page.waitForFunction(() => document.querySelector('[data-cpm="volto2797"][data-ok="1"]'), null, { timeout: 15000 }).catch(() => no(k + ': il volto non arriva'));
    const m = await page.evaluate(() => { const R = e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom }; }, c = document.querySelector('[data-cpm="cinema"]'), p = [...document.querySelectorAll('.cpm-pan150')].pop(), f = c && c.querySelector('[data-cpm="cinema-busto"],[data-cpm="cinema-cosa"]'), l = c && c.firstElementChild;
      return { c: c && R(c), l: l && R(l), rip: l && getComputedStyle(l).backgroundRepeat, f: f && R(f), p: p && R(p), sc: p ? p.scrollHeight - p.clientHeight : 0, t: p ? p.textContent : '', nb: document.querySelectorAll('.cpm-pan150 [data-pres3087]').length, W: innerWidth, H: innerHeight }; });
    if (FOTO) await page.screenshot({ path: `${FOTO}-${n}-${i}-${k}.png` });
    if (!pc) { if (m.c) no(`${k}: sul telefono e' entrata la disposizione da PC`); }
    else if (!m.c) no(`${k}: manca il luogo a tutta altezza`);
    else {
      if (m.c.w < m.W * .5 || m.c.h < m.H - 2) no(`${k}: luogo ${Math.round(m.c.w)}x${Math.round(m.c.h)}`); if (m.rip !== 'no-repeat') no(`${k}: luogo ripetuto`);
      if (m.l.x > 1 || m.l.y > 1 || m.l.r < m.c.r - 1 || m.l.b < m.c.b - 1) no(`${k}: il disegno non copre la sua meta'`);
      if (!m.f || m.f.h < m.H * .4) no(`${k}: protagonista piccolo (${m.f && Math.round(m.f.h)} px su ${m.H})`); else if (m.f.x < m.c.x || m.f.r > m.c.r + 1 || m.f.y < 0 || m.f.b > m.H + 1) no(`${k}: protagonista fuori dal riquadro`);
      if (m.p.x < m.c.r - 2 || m.p.r > m.W + 1 || m.p.b > m.H + 1 || m.sc > 2) no(`${k}: colonna fuori posto o da scorrere (${m.sc} px)`);
    }
    if (k !== 'fine' && !/Chiudi — riprendi/.test(m.t)) no(`${k}: manca «Chiudi»`); if (i === 0 && (!/Veloce: fai tutto tu/.test(m.t) || m.nb !== 3)) no(`${k}: «Veloce» o le tre risposte mancano (${m.nb})`);
    if (k === 'fine') break;
    if (k === 'presidente') await page.locator('[data-pres3087]').first().click(); else await page.locator('.cpm-pan150 button').filter({ hasText: k === 'maglia' ? /Tieni #/ : /^Salta$/ }).first().click();
  }
  for (const k of ['presidente', 'maglia', 'presentazione', 'fine']) if (!passi.has(k)) no(`passo «${k}» non visto`); await page.close();
}
/* LE ALTRE FINESTRE DELLA CARRIERA (Antonio 29/12 22:03 «Va bene»): stessa disposizione da sole, perche' la da' Modal. Aperte coi ganci del banco, da un salvataggio alla settimana 35 */
{ const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), sv = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; sv.player.coachPactSeason = sv.player.season; sv.player.tutorialDone = true;
  const F = [['impulso', 'apriSettimana', 'impulso', 1], ['spogliatoio', 'apriSettimana', 'spogliatoio', 1], ['offerta', 'forceOffer', 'marse'], ['partita', 'apriPartita', 'normale'], ['mister', 'misterCerca249', null, 1], ['verifica', 'apriVerifica421', null, 1], ['procuratore', 'apriIntro253', null]];
  await Promise.all([['pc', 1280, 800], ['telefono', 384, 758]].map(async ([n, w, h]) => { const pc = w >= 900, no = t => male.push(`${n} ${t}`), page = await b.newPage({ viewport: { width: w, height: h }, isMobile: !pc, hasTouch: !pc }); await installCdnRoutes(page); page.on('pageerror', e => no('errore ' + e.message.slice(0, 160)));
    await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 1; if (r) window.__CPM_NO_CINEMA = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [sv, ROSSO]);
    for (const [k, g, x, testa] of F) { await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER && !!document.querySelector('.cpm-nav-tabs button'); }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
      await page.evaluate(([g, x]) => window.__CPM_CAREER[g](x), [g, x]); if (!await page.waitForSelector('.cpm-velo150 .cpm-pan150', { timeout: 8000 }).catch(() => null)) { no(`${k}: la finestra non si apre`); continue; } await sleep(900); visti++;
      const m = await page.evaluate(() => { const q = s => { const e = document.querySelector('.cpm-velo150 ' + s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom }; }, p = document.querySelector('.cpm-velo150 .cpm-pan150'); return { c: q('[data-cpm="cinema"]'), f: q('[data-cpm="cinema-busto"],.cpm-velo150 [data-cpm="cinema-cosa"]'), t: q('[data-cpm="testa1266"]'), p: q('.cpm-pan150'), ox: p.scrollWidth - p.clientWidth, W: innerWidth, H: innerHeight }; });
      if (FOTO) await page.screenshot({ path: `${FOTO}-${n}-altre-${k}.png` });
      if (!pc) { if (m.c) no(`${k}: sul telefono e' entrata la disposizione da PC`); continue; }
      if (!m.c || m.c.w < m.W * .5 || m.c.h < m.H - 2) { no(`${k}: manca il luogo a tutta altezza`); continue; }
      if (!m.f || m.f.h < m.H * .4) no(`${k}: protagonista piccolo o assente`); if (m.p.x < m.c.r - 2 || m.p.r > m.W + 1 || m.p.h < m.H - 2 || m.ox > 1) no(`${k}: colonna fuori posto`);
      if (testa && (!m.t || m.t.y > 1 || m.t.w < m.p.w - 6)) no(`${k}: la fascia del titolo non sta in cima alla colonna`); }
    await page.close(); })); }
await b.close(); srv.close(); if (visti < 38) male.push(`copertura: ${visti} schermate`);
for (const m of male) console.log(' ✗ ' + m); console.log(`${ROSSO ? '[rosso] ' : ''}apertura-pc: ${male.length ? 'ROSSO' : 'VERDE'} · ${visti} schermate`); process.exit(male.length ? 1 : 0);
