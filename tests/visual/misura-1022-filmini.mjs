#!/usr/bin/env node
/* [giro 1022 PO-1211 «migliora tutti gli highlights, rendili sempre piu' realistici possibile»] SONDA (non guardiano): partite vere dal
   salvataggio S12, pilota automatico, corpi accesi, schermo 412x915, teatro acceso (__CPM_PRESENT). Durante le fasi hl_* fotografa lo
   schermo (JPEG) e annota per fotogramma fase, tipo d'azione, esito e posizioni chiave, per costruire l'elenco dei difetti per tipo.
   Con CPM_VAGANTE=1 niente foto: per ogni campione dell'esito misura il giocatore di campo piu' vicino al pallone (testimone __CPM_COL618 acceso).
   Uso: node misura-1022-filmini.mjs  (CPM_SEMI=1,2 · CPM_POLITICA=assist|shot|... · CPM_OUT=out/filmini-1022 · CPM_FLAG=interruttori). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '1234,99').split(',').map(Number);
const OUT = process.env.CPM_OUT || 'out/filmini-1022'; fs.mkdirSync(OUT, { recursive: true });
const PAR = +(process.env.CPM_PAR || 2);
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, f]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_REALWAIT = 1; window.__CPM_COL618 = {};
    (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); localStorage.setItem('cpm-match-speed', '2');
    if (!sessionStorage.getItem('__p1022')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1022', '1'); } }, [sv, process.env.CPM_FLAG || '']);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(([s, p]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: p, tickMs: 150 }), [sd, process.env.CPM_POLITICA || 'assist']);
  const t0 = Date.now(); let ph = '', hl = 0, prev = '', n = 0; const idx = [];
  while (Date.now() - t0 < +(process.env.CPM_TETTO || 360000)) {
    try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_')) {
      if (prev === '' || !prev.startsWith('hl_')) hl++;
      let a = null; try { a = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null;
        const gk = s.players.filter(p => p.gk && p.team === 'away')[0];
        let near = null, nd = 1e9; s.players.concat([s.hero]).forEach(p => { if (p.gk || p.team === 'ref' || p.team == null && p.role !== 'hero') return; const d = Math.hypot(p.x - s.ball.x, (p.y - s.ball.y) * 0.68); if (d < nd) { nd = d; near = p.team + (p.role ? ':' + p.role : ''); } });
        return { act: s.act, clock: s.clock, ball: { x: s.ball.x, y: s.ball.y, h: s.ball.worldY, on: s.ball.onScreen }, hero: { x: s.hero.x, y: s.hero.y, on: s.hero.onScreen }, gk: gk ? { x: gk.x, y: gk.y, on: gk.onScreen } : null,
          near, nd: +nd.toFixed(2), hd: (() => { let m = 1e9; s.players.forEach(p => { if (p.gk || p.team !== 'away') return; m = Math.min(m, Math.hypot(p.x - s.hero.x, (p.y - s.hero.y) * 0.68)); }); return +m.toFixed(2); })(), col: window.__CPM_COL618 ? JSON.parse(JSON.stringify(window.__CPM_COL618)) : null, txt: (document.querySelector('[data-cpm="sit-text"]') || {}).textContent || null }; }); } catch (e) {}
      const nm = `s${sd}-h${String(hl).padStart(2, '0')}-${String(++n).padStart(4, '0')}.jpg`;
      if (!process.env.CPM_VAGANTE) try { await page.screenshot({ path: OUT + '/' + nm, type: 'jpeg', quality: 55, timeout: 15000 }); } catch (e) {}
      idx.push({ f: nm, sd, hl, ph, t: Date.now() - t0, a });
      prev = ph; await sleep(+(process.env.CPM_PASSO || 120)); continue;
    }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, ph, idx };
}
const out = []; const q = [...SEMI];
await Promise.all([...Array(PAR)].map(async () => { while (q.length) { const sd = q.shift(); try { const r = await gioca(sd); out.push(r); console.log('seme ' + sd + ' fine ' + r.ph + ' fotogrammi ' + r.idx.length + ' highlight ' + (r.idx.length ? r.idx[r.idx.length - 1].hl : 0)); } catch (e) { console.log('seme ' + sd + ' errore ' + String(e).slice(0, 160)); } } }));
await b.close(); srv.close();
fs.writeFileSync(OUT + '/indice.json', JSON.stringify(out));
