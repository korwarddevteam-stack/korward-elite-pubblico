#!/usr/bin/env node
/* [giro coreografie 01/01] SONDA, non giudica: copia di film-3807 con CPM_COREO (id del catalogo) e montaggio a velocita' vera. Video dell'ingresso a passo fisso (__CPM_DT60) col tempo di scena per ricampionarlo a velocita' vera.
   CPM_TIPO, CPM_TOD, CPM_NO come film-ingresso-2471 · CPM_OUT cartella · CPM_W/CPM_H vista · CPM_MAXS secondi di scena. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = sv.player, tipo = E.CPM_TIPO || 'big', OUT = E.CPM_OUT || '/tmp/film3807'; fs.mkdirSync(OUT, { recursive: true });
if (E.CPM_NOME) pl.name = E.CPM_NOME; const w = pl.week | 0, fin = tipo === 'finale', W = +(E.CPM_W || 384), H = +(E.CPM_H || 758), MAXS = +(E.CPM_MAXS || 40);
pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: fin ? 4 : 2 });
pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: fin || E.CPM_CASA !== '0', played: false, type: 'cup', cupRound: fin ? 4 : 2, cupRoundName: fin ? 'Finale' : 'Quarti di Finale' }].concat(pl.calendar);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +(E.CPM_DSF || 1), isMobile: W < 700, hasTouch: W < 700, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => console.log('errore', String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) console.log(m.text().slice(0, 600)); });
await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = true; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_TOD = o.tod; if (o.tipo !== 'finale') window.__CPM_TIPO206 = o.tipo; for (const f of o.no) window[f] = 1; if (o.co) window.__CPM_FORZA244 = o.co; if (o.ex) Object.assign(window, o.ex); localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, tipo, tod: E.CPM_TOD || 'night', no: (E.CPM_NO || '').split(',').filter(Boolean), co: E.CPM_COREO || '', ex: JSON.parse(E.CPM_EX || '{}') });
const T0 = Date.now();
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; });
await p.evaluate(() => window.__CPM_CAREER.playMatch()); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
for (let k = 0; k < 70 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(400); }
await p.evaluate(() => { window.__CPM_DT60 = 1; });
fs.mkdirSync(`${OUT}/fr`, { recursive: true }); const cdp = await ctx.newCDPSession(p); let nf = 0; const ft = [];
cdp.on('Page.screencastFrame', async ev => { const i = nf++; ft.push([i, Date.now() / 1000]); fs.writeFileSync(`${OUT}/fr/${String(i).padStart(5, '0')}.jpg`, Buffer.from(ev.data, 'base64')); try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch (e) {} });
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, everyNthFrame: 1 });
const marks = []; const t1 = Date.now();
while ((await ph()) === 'walkout' && Date.now() - t1 < 900000) { const s = await p.evaluate(() => { const K = window.__CPM_WALK245 || []; return K.length ? K[K.length - 1].s : null; }); if (s != null) marks.push([Date.now() / 1000, s]); if (s != null && s > MAXS) break; if (E.CPM_SHOTFW) { const nf2 = await p.evaluate(() => (window.__CPM_G3807 || {}).fuochi || 0); if (nf2 > (globalThis._lf || 0)) { globalThis._lf = nf2; await p.screenshot({ path: `${OUT}/fw-${nf2}.png` }); } } await sleep(250); }
try { await cdp.send('Page.stopScreencast'); } catch (e) {}
const g = await p.evaluate(() => ({ c: window.__CPM_COREO244 || null, e: window.__CPM_T1732ERR || window.__CPM_ING206ERR || null, x: window.__CPM_G4125 || null }));
await ctx.close(); await b.close(); srv.close();
fs.writeFileSync(`${OUT}/tempi.json`, JSON.stringify({ marks, ft, g }));
console.log(JSON.stringify(g), 'campioni', marks.length, 'scena', marks.length ? marks[marks.length - 1][1] : null, 'parete', ((Date.now() - t1) / 1000).toFixed(0)); process.exit(0);
