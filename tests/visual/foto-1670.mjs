#!/usr/bin/env node
/* [giri 1670-1679] STRUMENTO (non guardiano): foto degli stadi come li vede un highlight, sotto ogni ora/meteo, e costo del fotogramma.
   CPM_CASI=tpl:cap,... · CPM_LUCI=day,night,night+rain · CPM_VISTE=gioco,porta,angolo,curva,vicino · CPM_FORMA=sagome|3d · CPM_NO=__CPM_NO_X,... (bracci rossi)
   CPM_DSF=2 · CPM_VP=384x758 · CPM_GLB=1 corpi accesi · CPM_USCITA=cartella ·
   CPM_SQUADRE=id casa,id ospiti (club o nome italiano di una nazionale, giro 2945) ·
   CPM_TIFI=casa,casa2,ospiti,ospiti2 (colori delle tifoserie, giro 2704) · CPM_R2675=casa,ospiti,barra,accento,sx,dx,mani,salto (giro 2675) · CPM_REAZ=eccitazione,chi ha segnato (1|-1|0),occasione casa,occasione ospiti,attesa rigore,finale (giro 1734)[,fumo casa,fumo ospiti,torce (giro 1733)]. CPM_G2398=secondi dal gol,chi ha segnato (1|-1|0),chi tira il rigore,orologio della folla (giro 2398). Stampa disegni e triangoli per vista. */
import fs from 'node:fs'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, __dirname } = await import('./lib/harness.mjs');
const E = process.env, L = (k, d) => (E[k] || d).split(',').filter(Boolean);
const OUT = E.CPM_USCITA || path.join(__dirname, '..', 'out', 'foto-1670'); fs.mkdirSync(OUT, { recursive: true });
const VISTE = { gioco: null, porta: { x: 12, y: 5, z: 6, lx: 60, ly: 5, lz: -4 }, angolo: { x: 20, y: 5, z: 10, lx: 75, ly: 9, lz: 58 }, curva: { x: 5, y: 6, z: -20, lx: 60, ly: 4, lz: 20 },
  vicino: { x: 38, y: 3.2, z: 12, lx: 64, ly: 7.5, lz: 6 }, spicchio: { x: -26, y: 7, z: 16, lx: -39, ly: 8, lz: 50 }, ospiti: { x: -28, y: 5, z: 6, lx: -60, ly: 5, lz: -2 }, casa: { x: 28, y: 6, z: 0, lx: 60, ly: 6, lz: 0 }, trasferta: { x: -28, y: 6, z: 0, lx: -60, ly: 6, lz: 0 }, tribuna: { x: 0, y: 4, z: 5, lx: 6, ly: 9, lz: 60 }, tv: { x: 0, y: 16, z: 34, lx: 0, ly: 4, lz: -30 }, gradinata: { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 }, tamburi: { x: 46.6, y: 5.6, z: 6.6, lx: 53, ly: 4.7, lz: 9.3 }, tamburi3: { x: 49.8, y: 5.9, z: 8.1, lx: 53, ly: 5.0, lz: 9.5 }, tamburi2: { x: 38, y: 4, z: 3, lx: 53, ly: 4, lz: 10 }, prato: { x: 6, y: 2.4, z: 12, lx: 0, ly: 0, lz: -6 } };
const srv = await startServer(); const b = await launchBrowser();
for (const caso of L('CPM_CASI', 'moderno_it:50000,inglese:30000,comunale:14000,vela:45000')) for (const luce of L('CPM_LUCI', 'day,night')) {
  const [tpl, cap] = caso.split(':'), [tod, wfx] = luce.split('+');
  const ctx = await b.newContext({ viewport: { width: +(E.CPM_VP || '412x915').split('x')[0], height: +(E.CPM_VP || '412x915').split('x')[1] }, deviceScaleFactor: +(E.CPM_DSF || 1.5), isMobile: true, hasTouch: true });
  const page = await ctx.newPage(); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { if (o.forma) window.__CPM_FOLLA499 = o.forma; window.__CPM_GLB = o.glb; window.__CPM_TOD = o.tod; if (o.wfx) window.__CPM_WFX458 = o.wfx; window.__CPM_STADIUM_TPL_FORCE = o.tpl; window.__CPM_STADIUM_CAP_FORCE = o.cap;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: o.fill, awayFill: 0.8, intensity: 0.8, capacity: o.cap, attendance: Math.round(o.cap * o.fill), seed: 7, meteo23: o.wfx || '' }; for (const f of o.no) window[f] = 1; if (o.sq) { const t = setInterval(() => { try { const q = o.sq.map(i => CLUBS.find(c => c.id === i) || Object.entries(NAT_CLUB_DATA).map(([n, d]) => ({ ...d, n })).find(d => d.n === i)); if (q[0] && q[1]) { window.__CPM_SQ2945F = q; clearInterval(t); } } catch (e) {} }, 30); } if (o.tifi) window.__CPM_TIFI2704F = o.tifi; if (o.r75) window.__CPM_R2675F = o.r75; if (o.tipo) window.__CPM_TIPO206 = o.tipo; if (o.copri) window.__CPM_F1736F = [1, 1]; if (o.g98) { window.__CPM_FOLLA129_ANIM = 1; window.__CPM_G2398F = o.g98; } if (o.r) { window.__CPM_FOLLA129_ANIM = 1; const [x, gs, ...f] = o.r; if (f.length > 4) window.__CPM_F1733F = f.slice(4); window.__CPM_FOLLA129_EX = x; window.__CPM_FOLLA129_GS = gs; window.__CPM_R1734F = f; } },
    { sq: E.CPM_SQUADRE ? E.CPM_SQUADRE.split(',') : null, forma: E.CPM_FORMA || '', glb: E.CPM_GLB === '1', tod, wfx, tpl, cap: +cap, tifi: E.CPM_TIFI ? E.CPM_TIFI.split(',') : null, fill: +(E.CPM_FOLLA || 0.88), no: L('CPM_NO', ''), tipo: E.CPM_TIPO || '', copri: E.CPM_COPRI === '1', r75: E.CPM_R2675 ? E.CPM_R2675.split(',').map(Number) : null, g98: E.CPM_G2398 ? E.CPM_G2398.split(',').map(Number) : null, r: E.CPM_REAZ ? E.CPM_REAZ.split(',').map(Number) : null });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Foto1670' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(E.CPM_GLB === '1' ? 5000 : 1200); if (E.CPM_COPRI === '1') await page.waitForFunction(() => !window.__CPM_F1736 || window.__CPM_F1736.ora[0] > 0.98, null, { timeout: 40000 }).catch(() => {});
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  for (const v of L('CPM_VISTE', 'gioco,porta,angolo,vicino')) {
    /* [giro 2538] bandiera-p0, bandiera-m3, bandiera-g1: la N-esima bandiera della taglia, vista da 3,4 u verso il campo */
    const bd = /^bandiera-([pmg])(\d+)$/.exec(v); let cam = VISTE[v];
    if (bd) cam = await page.evaluate(([t, i]) => { const P = (window.__CPM_B1730 && window.__CPM_B1730.piedi || []).filter(p => p[4] === t && /sud|nord/.test(p[5])), p = P[i % Math.max(1, P.length)]; if (!p) return null;
      const l = Math.hypot(p[0], p[2]), d = t === 'g' ? 6.5 : t === 'm' ? 4.2 : 3.2; return { x: p[0] - p[0] / l * d, y: p[1] + (t === 'm' ? 1.4 : 0.5) + (p[3] ? 0 : 1.1), z: p[2] - p[2] / l * d, lx: p[0], ly: p[1] + (t === 'g' ? 1.6 : t === 'm' ? 1.2 : 0.2) + (p[3] ? 0 : 1.1), lz: p[2] }; }, [bd[1], +bd[2]]);
    await page.evaluate(c => { window.__CPM_CAM904 = c; }, cam); await sleep(1800);
    const f = path.join(OUT, `${tpl}-${tod}${wfx ? '-' + wfx : ''}-${v}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 88, timeout: 90000 });
    const r = await page.evaluate(() => window.__CPM_RINFO769 && window.__CPM_RINFO769()); console.log(tpl, luce, v, r ? `disegni ${r.calls} tri ${r.tri} programmi ${r.programs} texture ${r.tex}` : '');
  }
  if (errs.length) console.log('ERRORI', errs.join(' | ')); await ctx.close();
}
await b.close(); srv.close();
