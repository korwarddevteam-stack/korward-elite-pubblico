#!/usr/bin/env node
/* [giro 4036 · PO-4263, Antonio 31/12 «I tifosi non sono le sagome come nella partita, già te l'avevo segnalato»] GUARDIANO: alla serata di presentazione, aperta come la apre chi gioca,
   ci sono i tifosi della partita e gli spalti sono pieni. tifosi-3907 monta la schermata da sola e non vedeva il difetto: nella carriera la serata si prepara di nascosto nella Home, e li' la prova
   della folla leggeva una tela non disegnata e metteva i dipinti. PERCORSO VERO: Home -> «Vivi la settimana» -> passi d'apertura -> scena pronta -> «Vai allo stadio».
     folla   sagome o corpi 3D della partita, almeno 15.000, spalti occupati almeno al 90%, la prova ha visto punti (>0) ed e' gia' fatta PRIMA del tocco
     tempo   dal tocco alla serata scoperta al massimo TETTO secondi (la prova non pesa su chi apre)
   CPM_MISURE=360x800,412x915 CPM_FOTO=cartella CPM_DPR=2 CPM_CLUB=piccolo (il club del salvataggio: solo foto e dati). CPM_ROSSO=1 (__CPM_NO_G4036) deve dare i dipinti. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const E = process.env, ROSSO = E.CPM_ROSSO === '1', MISURE = (E.CPM_MISURE || '412x915').split(',').map(x => x.split('x').map(Number)), FOTO = E.CPM_FOTO || '', LEGGE = +(E.CPM_LEGGE || 8), TETTO = +(E.CPM_TETTO || 2.5), ko = [];
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const S = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1531-inizio-stagione.json', import.meta.url))), P0 = S.player || S;
Object.assign(P0, { campDone: true, estateSeason955: P0.season, tutorialDone: true, presidentModalSeason: P0.season, presentSeason: P0.season - 1 });
const FL = '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}', GRANDE = { id: 'mun', n: 'Manchester Rovers', a: 'MCR', p: 88, c: '#dc2626', c2: '#f5f5f5', nat: FL, lg: 'Premier Division', isU18: false };
if (E.CPM_CLUB !== 'piccolo') P0.club = { ...P0.club, ...GRANDE };/* uno stadio grande e pieno, come nella foto di Antonio */
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const srv = await startServer(), b = await launchBrowser();
async function giro([w, h]) {
  const T = w + 'x' + h, ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: +(E.CPM_DPR || 1), isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, f]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_PRES142: {} }, f ? { __CPM_G2794: 1 } : {}, r ? { __CPM_NO_G4036: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(S), ROSSO, E.CPM_FILO !== '0']);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
  for (let i = 0; i < 4; i++) { const q = page.locator('button').filter({ hasText: /^Benvenuto$/ }).last(); if (await q.isVisible().catch(() => false)) await q.click({ timeout: 8000 }).catch(() => {}); await sleep(600); }/* un ex compagno in rosa (cambia col club) */
  await page.locator('button:not([disabled])').filter({ hasText: /Vivi la settimana|Avvia stagione/i }).first().click({ timeout: 30000 });
  const passi = [/^Tieni #/, /un passo alla volta/, /Benvenuti ai nuovi|Avanti tutta/, /Non ancora/], stadio = page.locator('button').filter({ hasText: /Vai allo stadio/ }).first();
  for (let i = 0; i < 14 && !(await stadio.isVisible().catch(() => false)); i++) { await sleep(LEGGE * 1000); for (const re of passi) { const q = page.locator('button').filter({ hasText: re }).last(); if (await q.isVisible().catch(() => false)) { await q.click({ timeout: 15000 }).catch(() => {}); break; } } await sleep(700); }
  await page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.presentazione; return W && W.pronta; }, null, { timeout: 100000, polling: 200 }).catch(() => {});
  const prima = await page.evaluate(() => ({ W: window.__CPM_W3441 && window.__CPM_W3441.presentazione, G: window.__CPM_PRES225 || null }));
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), v = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].some(e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .5 && !e.closest('[data-pronta3441="attesa"]'); }); if (cv.length && !v && cv.some(c => !/brightness\(0\)/.test(c.style.filter || ''))) window.__V41 = performance.now(); else requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await stadio.click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 }); await sleep(2500);
  const R = await page.evaluate(() => ({ s: +((window.__V41 - window.__C41) / 1000).toFixed(2), G: window.__CPM_PRES225 || null, F: (({ n, slots, occ, ratio, forma }) => ({ n, slots, occ, ratio, forma }))(window.__CPM_FOLLA129 || {}) }));
  console.log('  ' + T, JSON.stringify({ pronta: !!(prima.W && prima.W.pronta), provaPrima: prima.G && prima.G.provaPx, s: R.s, tifo: R.G && R.G.tifo, forma: R.G && R.G.forma, n: R.G && R.G.sagome, px: R.G && R.G.provaPx, via: R.G && R.G.via3907, F: R.F }));
  const nome = `${FOTO}/${T}-${ROSSO ? 'rosso' : E.CPM_NOME || 'verde'}`; if (FOTO) await page.screenshot({ path: nome + '-1.jpg', type: 'jpeg', quality: 88 });
  if (FOTO) { await page.locator('button').filter({ hasText: /^Avanti/ }).last().click({ timeout: 20000 }); await sleep(3500); await page.screenshot({ path: nome + '-2.jpg', type: 'jpeg', quality: 88 }); }
  if (ROSSO) ok(T + ' folla', !(R.G && R.G.tifo === 'dipinti'), 'dipinti = la foto di Antonio'); else if (E.CPM_CLUB !== 'piccolo') { ok(T + ' folla', !!R.G && R.G.tifo === 'sagome' && R.G.sagome >= 15000 && R.F.ratio >= 0.9 && R.G.provaPx > 0, 'tifosi della partita, spalti pieni'); ok(T + ' prova', !!(prima.G && prima.G.provaPx > 0), 'gia\' fatta prima del tocco'); ok(T + ' tempo', R.s <= TETTO, `dal tocco ${R.s} s (tetto ${TETTO})`); }
  ok(T + ' errori', !err.length, err.slice(0, 3).join(' | ') || 'nessuno'); await ctx.close();
}
let ec = 1; try { for (const m of MISURE) await giro(m); ec = ROSSO ? (ko.length === MISURE.length && ko.every(x => / folla$/.test(x)) ? 0 : 1) : ko.length ? 1 : 0; } catch (e) { console.log('errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
console.log((ec ? 'FAIL' : 'PASS') + (ROSSO ? ' [rosso] ' : ' [verde] ') + ko.join()); await b.close(); srv.close(); process.exit(ec);
