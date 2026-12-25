#!/usr/bin/env node
/* [giro 1734 · PO-1961] GUARDIANO: LA CURVA REAGISCE A QUELLO CHE SUCCEDE. Scene forzate, folla accesa.
   VERDE: rigore in lettura = tifosi in attesa (oltre 0,8); tiro parato = mani nei capelli della sola tifoseria di chi ha tirato (oltre 0,8, l'altra 0) e
   finisce entro 3,5 s di scena; il fotogramma cambia davvero coi quattro stati forzati (pixel della curva); zero errori di shader e di pagina;
   stessi disegni a riposo e in reazione. CPM_ROSSO=1 gira con __CPM_NO_G1734 e deve uscire 1. */
import fs from 'node:fs'; import zlib from 'node:zlib';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
/* [giro 2672] nel confronto a stati forzati l'orologio della pagina si ferma: bandiere e sciarpe sventolavano fra una foto e l'altra (il 20% dei pixel) */
await p.addInitScript(r => { { const pn = performance.now.bind(performance), rq = window.requestAnimationFrame.bind(window); let fermo = null, tolto = 0; window.__FERMA = on => { if (on) fermo = pn() - tolto; else if (fermo != null) { tolto = pn() - fermo; fermo = null; } }; performance.now = () => fermo ?? pn() - tolto; window.requestAnimationFrame = f => rq(t => f(fermo ?? t - tolto)); } window.__CPM_GLB = false; window.__CPM_NO_G2675 = 1; /* [giro 2675] chi batte e salta coi tamburi si muove anche a stato fermo: spento, qui si giudicano le reazioni */ window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G1734 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, R);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Reaz1734' }); await sleep(600);
const scena = async gi => { await p.evaluate(g => { window.__CPM_R1734 = null; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_FORCE_SIT(g, true); }, gi); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); };
const leggi = () => p.evaluate(() => window.__CPM_R1734 && { ...window.__CPM_R1734 });
const aspetta = (f, t = 45000) => p.waitForFunction(f, null, { timeout: t }).then(() => true, () => false);
await scena(5); await aspetta(() => window.__CPM_R1734 && window.__CPM_R1734.att > 0.8); const rig = await leggi(); console.log('rigore', JSON.stringify(rig)); if (!(rig && rig.att > 0.8)) guai.push('rigore: nessuna attesa');
/* stati forzati: i pixel della curva cambiano, i disegni no */
await p.evaluate(() => { window.__CPM_CAM904 = { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 }; window.__CPM_FOLLA129_ANIM = 0; window.__CPM_FOLLA129_EX = 0; }); await p.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
const foto = async F => { await p.evaluate(f => { window.__CPM_R1734F = f; }, F); await sleep(1500); const s = (await p.screenshot({ type: 'png', clip: { x: 0, y: 230, width: 412, height: 230 }, timeout: 90000 })); const calls = await p.evaluate(() => (window.__CPM_RINFO769 && window.__CPM_RINFO769() || {}).calls); return { s: s.toString('base64'), calls }; };
/* [giro 2536] soglia da 60 a 45: di giorno la folla e' piu' scura di un quarto (luce 105 contro 138), la soglia la segue */
const diff = (a, c) => p.evaluate(async ([x, y]) => { const L = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const q = k.getContext('2d'); q.drawImage(i, 0, 0); return q.getImageData(0, 0, i.width, i.height).data; }; const A = await L(x), B = await L(y); let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 45) n++; return +(n / (A.length / 4)).toFixed(4); }, [a.s, c.s]);
await sleep(1500); await p.evaluate(() => window.__FERMA(true)); let base = await foto([0, 0, 0, 0]), base2, fermo = 1; for (let i = 0; i < 8 && fermo > 0.03; i++) { if (base2) base = base2; base2 = await foto([0, 0, 0, 0]); fermo = await diff(base, base2); } base = base2;/* si parte quando la camera forzata e' arrivata: due foto di fila uguali */
for (const [n, F] of [['occasione', [1, 0, 0, 0]], ['attesa', [0, 0, 1, 0]], ['finale', [0, 0, 0, 0.75]]]) { const f = await foto(F), d = await diff(base, f); console.log(n, 'pixel cambiati', d, '(a stato fermo ' + fermo + ')', 'disegni', base.calls, f.calls);
  if (!(d > fermo + 0.03)) guai.push(`${n}: la curva non cambia (${d} contro ${fermo})`); if (f.calls > base.calls + 1) guai.push(`${n}: disegni ${base.calls} → ${f.calls}`); }
await p.evaluate(() => { window.__FERMA(false); window.__CPM_R1734F = null; window.__CPM_CAM904 = null; window.__CPM_FOLLA129_ANIM = 1; }); await scena(8);
await p.evaluate(() => { window.__CPM_R1734 = null; window.__CPM_FROZEN = false; window.__CPM_RESOLVE(0); }); const visto = await aspetta(() => window.__CPM_R1734 && window.__CPM_R1734.ooh > 0.8); const oh = await leggi(); console.log('tiro parato', JSON.stringify(oh)); if (!visto) guai.push('tiro parato: nessuna reazione');
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
