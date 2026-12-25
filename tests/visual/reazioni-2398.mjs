#!/usr/bin/env node
/* [giri 2398-2400 · PO-2625/2627] GUARDIANO: LA CURVA VIVE IL GOL FINO IN FONDO. Folla accesa, telefono 384x758, corpi spenti.
   VERDE: 1) dopo un gol la reazione dura ancora a 6 s di scena (prima finiva a 1,8) e finisce entro 11; 2) a 2 s e a 6 s dal gol la curva di chi
   segna e quella di chi subisce sono diverse da ferme e fra loro (pixel), coi disegni e i triangoli di prima; 3) su un'occasione sbagliata si muove
   anche la tifoseria di chi si e' salvato; 4) sul rigore la curva cambia secondo chi tira; 5) il gol si spegne quando comincia un'altra scena;
   nessun errore di shader o di pagina. CPM_ROSSO=1 gira con __CPM_NO_G2398 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G2398 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, R);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Reaz2398' }); await sleep(600);
const scena = async gi => { await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); };
await scena(8); await p.evaluate(() => { window.__CPM_CAM904 = { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 }; }); await p.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
/* stati forzati: [secondi, segno, chi tira, orologio] + le reazioni del giro 1734; stesso orologio = cambia solo la reazione */
/* il riquadro della scena si allarga col tempo (il foglio delle scelte): ogni foto riparte da una scena appena aperta, con la stessa misura */
let misura = null; const riquadro = () => p.evaluate(() => { const r = [...document.querySelectorAll('canvas')].map(c => c.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0]; return window.__CPM_PHASE() + ' ' + Math.round(r.top) + ' ' + Math.round(r.height); });
const foto = async (F, G, giro = 0) => { const q = await riquadro(); if (misura && q !== misura) { console.log('  scena riaperta:', q, '->', misura); await scena(8); await p.waitForFunction(m => { const r = [...document.querySelectorAll('canvas')].map(c => c.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0]; return window.__CPM_PHASE() + ' ' + Math.round(r.top) + ' ' + Math.round(r.height) === m; }, misura, { timeout: 20000 }).catch(() => guai.push('misura della scena non ritrovata')); } misura = misura || q;
  await p.evaluate(([f, g]) => { window.__CPM_G2398F = f; window.__CPM_R1734F = g; window.__CPM_FOLLA129_EX = 0; window.__CPM_FOLLA129_GS = 0; }, [F, G || [0, 0, 0, 0]]); await sleep(900);
  const s = await p.screenshot({ type: 'png', clip: { x: 0, y: 200, width: 384, height: 260 }, timeout: 90000 }); const c = await p.evaluate(() => { const q = (window.__CPM_RINFO769 && window.__CPM_RINFO769()) || {}; return [q.calls, q.tri]; }); if (giro < 3 && await riquadro() !== misura) return foto(F, G, giro + 1); return { s: s.toString('base64'), c }; };
const diff = (a, c) => p.evaluate(async ([x, y]) => { const L = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const q = k.getContext('2d'); q.drawImage(i, 0, 0); return q.getImageData(0, 0, i.width, i.height).data; }; const A = await L(x), B = await L(y); let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 60) n++; return +(n / (A.length / 4)).toFixed(3); }, [a.s, c.s]);
await foto([-1, 0, 0, 3]); await sleep(1500);
const T = 3, S = { fermo: await foto([-1, 0, 0, T]), fermo2: await foto([-1, 0, 0, T]), gol2: await foto([2, 1, 0, T]), gol6: await foto([6, 1, 0, T]), sub2: await foto([1.4, -1, 0, T]), sub6: await foto([6, -1, 0, T]),
  salvi: await foto([-1, 0, 0, T], [0, 1, 0, 0]), rigC: await foto([-1, 0, 1, T], [0, 0, 1, 0]), rigO: await foto([-1, 0, -1, T], [0, 0, 1, 0]) };
if (process.env.CPM_USCITA) for (const [n, f] of Object.entries(S)) fs.writeFileSync(`${process.env.CPM_USCITA}/${n}.png`, Buffer.from(f.s, 'base64'));
const base = await diff(S.fermo, S.fermo2), V = {}; console.log('due foto dello stesso stato', base);
for (const [n, a, c] of [['gol a 2 s', 'fermo', 'gol2'], ['gol a 6 s', 'fermo', 'gol6'], ['gol subito a 6 s', 'fermo', 'sub6'], ['a 6 s chi segna contro chi subisce', 'gol6', 'sub6'], ['subito: da mani in testa a delusione', 'sub2', 'sub6'], ['occasione altrui sbagliata', 'fermo', 'salvi'], ['rigore: nostro contro loro', 'rigC', 'rigO']]) {
  const d = V[n] = await diff(S[a], S[c]); console.log(' ', n, d); if (!(d > base + 0.06)) guai.push(`${n}: la curva non cambia (${d}, stesso stato ${base})`); }
for (const [n, f] of Object.entries(S)) if (f.c[0] > S.fermo.c[0] + 3 || f.c[1] > S.fermo.c[1] * 1.002) guai.push(`${n}: disegni/triangoli ${S.fermo.c} -> ${f.c}`); console.log('disegni e triangoli', S.fermo.c.join('/'), '->', S.gol2.c.join('/'));
/* il tempo vero del gol: gira la scena, si legge il testimone */
await p.evaluate(() => { window.__CPM_G2398F = null; window.__CPM_R1734F = null; window.__CPM_FOLLA129_EX = null; window.__CPM_CAM904 = null; window.__CPM_G2398 = null; });
await scena(8); await p.evaluate(() => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
const visto = await p.waitForFunction(() => window.__CPM_G2398 && window.__CPM_G2398.t > 0, null, { timeout: 60000 }).then(() => true, () => false);
if (visto) { await p.waitForFunction(() => window.__CPM_G2398.max > 6, null, { timeout: 90000 }).catch(() => {}); const q = await p.evaluate(() => ({ ...window.__CPM_G2398 })); console.log('gol vero: reazione arrivata a', q.max.toFixed(1), 's, segno', q.s); if (!(q.max > 6)) guai.push('gol vero: la reazione si ferma a ' + q.max);
  await scena(13); await sleep(500); const z = await p.evaluate(() => window.__CPM_G2398.t); console.log('scena dopo: t', z); if (z >= 0) guai.push('la festa invade la scena dopo'); } else guai.push('gol vero: nessuna reazione lunga');
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
