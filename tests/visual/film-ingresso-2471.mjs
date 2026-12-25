#!/usr/bin/env node
/* [giro 2471] SONDA, non giudica: l'ingresso in campo come lo vede il giocatore, una foto ogni CPM_PASSO secondi di scena.
   CPM_TOD=day|dusk|night · CPM_TIPO=big|derby|finale|europea|nazionale · CPM_COREO=id del catalogo · CPM_CASA=0 in trasferta · CPM_NO=interruttori · CPM_OUT=cartella · CPM_DA=primo secondo · CPM_PNG=1 · CPM_GLB=0 corpi spenti. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = sv.player, tipo = E.CPM_TIPO || 'big', OUT = E.CPM_OUT || '/tmp/ingresso'; fs.mkdirSync(OUT, { recursive: true });
const w = pl.week | 0, fin = tipo === 'finale';
pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: fin ? 4 : 2 });
pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: fin || E.CPM_CASA !== '0', played: false, type: 'cup', cupRound: fin ? 4 : 2, cupRoundName: fin ? 'Finale' : 'Quarti di Finale' }].concat(pl.calendar);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) console.log(m.text().slice(0, 500)); });
p.on('pageerror', e => console.log('errore', String(e.message).slice(0, 160)));
await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = o.glb; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_TOD = o.tod; if (o.tipo !== 'finale') window.__CPM_TIPO206 = o.tipo; if (o.co) window.__CPM_FORZA244 = o.co; for (const f of o.no) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, glb: E.CPM_GLB !== '0', tipo, tod: E.CPM_TOD || 'night', co: E.CPM_COREO || null, no: (E.CPM_NO || '').split(',').filter(Boolean) });
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; });
await p.evaluate(() => window.__CPM_CAREER.playMatch()); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
for (let k = 0; k < 70 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); }
const PNG = E.CPM_PNG === '1', DA = +(E.CPM_DA || -1); const PASSO = +(E.CPM_PASSO || 1.5); let u = -9, n = 0; const t0 = Date.now();
while (Date.now() - t0 < 240000 && (await ph()) === 'walkout') { const s = await p.evaluate(() => { const K = window.__CPM_WALK245 || []; return K.length ? K[K.length - 1].s : null; }); if (s != null && s >= DA && s - u >= PASSO) { u = s; await p.screenshot({ path: `${OUT}/${String(n++).padStart(2, '0')}-${s.toFixed(1)}.${PNG ? 'png' : 'jpg'}`, ...(PNG ? {} : { type: 'jpeg', quality: 85 }) }); } else await sleep(60); }
console.log('foto', n, 'fino a', u.toFixed(1), 's', JSON.stringify(await p.evaluate(() => window.__CPM_COREO244 || null))); await b.close(); srv.close(); process.exit(0);
