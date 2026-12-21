#!/usr/bin/env node
/* [giro highlights credibili, numero dal treno] SONDA (non guardiano): censimento dei difetti degli highlight 3D per TIPO d'azione,
   su partite vere (salvataggio S12, pilota automatico, corpi accesi, teatro acceso, costruzione accesa), schermo 412x915 a ORA
   CONGELATA (CPM_TOD=day|dusk|night). Fotografa le fasi hl_* (JPEG) e annota per fotogramma fase, azione, esito e testo della scena.
   CPM_ESITO=success|fail forza l'esito delle scelte (success = gol ed esultanze da guardare da vicino).
   CPM_NAZ=1: la giornata di lega diventa un'amichevole della Nazionale (Francia), partita giocata da playMatch.
   Uso: CPM_TOD=night CPM_ESITO=success node misura-credibili.mjs  (CPM_SEMI=1,2 · CPM_POLITICA=shot|assist · CPM_OUT · CPM_DSF=2) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '1234').split(',').map(Number);
const TOD = process.env.CPM_TOD || 'night', ESITO = process.env.CPM_ESITO || '';
const OUT = process.env.CPM_OUT || `out/credibili-${TOD}-${ESITO || 'libero'}`; fs.mkdirSync(OUT, { recursive: true });
const PAR = +(process.env.CPM_PAR || 1);
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: +(process.env.CPM_DSF || 1) });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, tod, es]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = tod;
    if (es) window.__CPM_FORCE_OUTCOME = es; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__pcred')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__pcred', '1'); } }, [sv, TOD, ESITO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  if (process.env.CPM_NAZ) { /* [hl2112] partita della NAZIONALE: la giornata di lega della settimana diventa un'amichevole con la Francia (come festa-848) */
    await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const o = (p.calendar || []).find(m => !m.played && !m.type); if (!o) return;
      const md = { ...o, matchday: 996, played: false, result: null, type: 'national', opponentName: 'Francia', opponentId: 'nat_francia' };
      C.patch({ week: o.week, weekLived: false, nationsCupQueue: null, euroMondiale: null, nationalCaps: 3, convocazioni848: { prima: true, tornei: [] }, calendar: [...(p.calendar || []).filter(m => m.week !== o.week), md] }); });
    await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  }
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s, p]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: p, tickMs: 150 }), [sd, process.env.CPM_POLITICA || 'shot']);
  const t0 = Date.now(); let ph = '', hl = 0, prev = '', n = 0; const idx = [];
  const MAXHL = +(process.env.CPM_MAXHL || 99);
  while (Date.now() - t0 < +(process.env.CPM_TETTO || 420000)) {
    try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_')) {
      if (prev === '' || !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
      let a = null; try { a = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null;
        return { act: s.act, clock: s.clock, ball: { x: +s.ball.x.toFixed(1), y: +s.ball.y.toFixed(1), h: s.ball.worldY, on: s.ball.onScreen }, hero: { x: +s.hero.x.toFixed(1), y: +s.hero.y.toFixed(1), on: s.hero.onScreen },
          sc: window.__CPM_SCORE ? window.__CPM_SCORE() : null, txt: ((document.querySelector('[data-cpm="sit-text"]') || {}).textContent || '').slice(0, 120) }; }); } catch (e) {}
      const nm = `s${sd}-h${String(hl).padStart(2, '0')}-${String(++n).padStart(4, '0')}-${ph}.jpg`;
      try { await page.screenshot({ path: OUT + '/' + nm, type: 'jpeg', quality: 70, timeout: 15000 }); } catch (e) {}
      idx.push({ f: nm, sd, hl, ph, t: Date.now() - t0, a });
      prev = ph; await sleep(+(process.env.CPM_PASSO || 150)); continue;
    }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, ph, idx, errori };
}
const out = []; const q = [...SEMI];
await Promise.all([...Array(PAR)].map(async () => { while (q.length) { const sd = q.shift(); try { const r = await gioca(sd); out.push(r); console.log('seme ' + sd + ' fine ' + r.ph + ' fotogrammi ' + r.idx.length + ' highlight ' + (r.idx.length ? r.idx[r.idx.length - 1].hl : 0) + ' errori ' + r.errori.length); } catch (e) { console.log('seme ' + sd + ' errore ' + String(e).slice(0, 160)); } } }));
await b.close(); srv.close();
fs.writeFileSync(OUT + '/indice.json', JSON.stringify(out));
