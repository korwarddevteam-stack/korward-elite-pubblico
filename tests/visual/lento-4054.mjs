#!/usr/bin/env node
/* [giri 4054-4056 · PO-4281/4282/4283] GUARDIANO: GLI SCATTI DEGLI HIGHLIGHTS SU UN TELEFONO LENTO.
   Partita vera a momenti salienti (CPU x4), due highlight. Conta, non cronometra:
   A) lo sfondo del campo dall'alto non si rifa' quando parte la scena 3D e quando si torna (rosso __CPM_NO_G4054: si rifa' ogni volta);
      e il punto in piu' in fondo alla tela e' dipinto (mai una riga vuota);
   B) la difesa delle teste fa al massimo 4 domande bloccanti alla scheda grafica in un fotogramma e continua a leggere le trame
      (rosso __CPM_NO_G4055: 24 e piu');
   C) mentre la scena si prepara sotto, il campo dall'alto salta dei disegni (rosso __CPM_NO_G4056: nessuno).
   Uso: cd tests/visual && npm run lento-4054 (verde e rosso insieme). Solo un braccio: --verde / --rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(), errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 140))); await installCdnRoutes(page);
  await page.addInitScript(o => { if (!sessionStorage.getItem('l4054')) { sessionStorage.setItem('l4054', '1'); localStorage.setItem('cpm-v3', o.s); }
    Object.assign(window, { __CPM_PRESENT: 1, __CPM_CINE: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_T196ON: 1, __CPM_REALWAIT: 1, __CPM_W4054: {} }, o.r ? { __CPM_NO_G4054: 1, __CPM_NO_G4055: 1, __CPM_NO_G4056: 1 } : {});
    const C = window.__C4054 = { on: false, ts: 0, n: 0, max: 0, vuota: 0, viste: 0, misure: {} };
    const RAF = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => RAF(ts => { if (ts !== C.ts) { C.ts = ts; C.n = 0; } return cb(ts); });
    const P = WebGL2RenderingContext.prototype;
    for (const m of ['isTexture', 'isFramebuffer', 'checkFramebufferStatus', 'getBufferSubData']) { const f = P[m]; P[m] = function () { if (C.on && /^hl_/.test((window.__CPM_PHASE && window.__CPM_PHASE()) || '')) { C.n++; if (C.n > C.max) C.max = C.n; } return f.apply(this, arguments); }; }
    /* la scheda grafica finta: le chiamate restano, il disegno no (il banco non ha una scheda e coprirebbe tutto) */
    const dE = P.drawElements, dI = P.drawElementsInstanced; P.drawElements = function (m, c, t, x) { return dE.call(this, m, C.on ? 0 : c, t, x); }; P.drawElementsInstanced = function (m, c, t, x, n) { return dI.call(this, m, C.on ? 0 : c, t, x, n); };
  }, { s: SAVE, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /continua/i.test(b.textContent || '')), null, { timeout: 90000 });
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 });
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  const cdp = await ctx.newCDPSession(page); let via = false, n = 0, ult = null, tCh = 0, base = 0; const t0 = Date.now();
  while (Date.now() - t0 < 420000) {
    const ph = await page.evaluate(() => { const C = window.__C4054, cv = window.__CPM_CAMPO2D_CV && window.__CPM_CAMPO2D_CV();
      if (C.on && cv && cv.width > 50) { C.misure[cv.width + 'x' + cv.height] = 1; const d = cv.getContext('2d').getImageData(0, cv.height - 1, cv.width, 1).data; let v = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 200) v++; C.viste++; if (v > cv.width * 0.1) C.vuota++; }
      return window.__CPM_PHASE && window.__CPM_PHASE(); }).catch(() => null);
    if (ph !== ult) { if (/^hl_/.test(ult || '') && !/^hl_/.test(ph || '')) { n++; if (n >= 2) { await sleep(2500); break; } } ult = ph; tCh = Date.now(); }
    if (ph === 'matchday') { await page.locator('[data-cpm="solo-243"]').first().tap({ timeout: 3000 }).catch(() => {}); await sleep(800); }
    else if (ph === 'formations') await page.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).find(b => /Ingresso in campo|Siamo pronti|Diplomatico|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }).catch(() => {});
    else if (ph === 'playing' && !via) { via = true; await sleep(1500); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); base = await page.evaluate(() => { window.__C4054.on = true; return window.__CPM_W4054.rifatti | 0; }); }
    else if (ph === 'playing') await page.evaluate(() => { window.__CPM_QUEUE_REACTIVE && window.__CPM_QUEUE_REACTIVE(); }).catch(() => {});
    else if (ph === 'hl_choose' && Date.now() - tCh > 4000) await page.evaluate(() => window.__CPM_RESOLVE && window.__CPM_RESOLVE(0)).catch(() => {});
    await sleep(300);
  }
  const r = await page.evaluate(() => ({ w: window.__CPM_W4054, c: window.__C4054, letti: (window.__CPM_DIF520 || {}).letti1035 | 0, perse: (window.__CPM_DIF520 || {}).perse | 0 }));
  await ctx.close(); return { n, rifatti: (r.w.rifatti | 0) - base, primi: base, saltati: r.w.saltati | 0, domande: r.c.max, letti: r.letti, perse: r.perse, vuota: r.c.vuota, viste: r.c.viste, misure: Object.keys(r.c.misure), errori };
}
const solo = process.argv.includes('--verde') ? [false] : process.argv.includes('--rosso') ? [true] : [false, true]; let ko = 0;
for (const rosso of solo) {
  const r = await braccio(rosso), nome = rosso ? 'ROSSO' : 'VERDE'; console.log(`${nome} ${JSON.stringify(r)}`);
  if (r.n < 2 || !r.primi || !r.viste) { console.log(`❌ ${nome} NON GIUDICATO: highlight ${r.n}, sfondi iniziali ${r.primi}, campo visto ${r.viste} volte`); ko++; continue; }
  const P = rosso ? [['A lo sfondo si rifa\' a ogni passaggio (>= 3)', r.rifatti >= 3], ['B piu\' di 12 domande bloccanti insieme', r.domande > 12], ['C il campo non salta disegni', r.saltati === 0]]
    : [['A lo sfondo non si rifa\' (al massimo 2 in due highlight, col cambio di tempo)', r.rifatti <= 2], ['A l\'ultima riga della tela e\' dipinta', r.vuota === 0], ['B al massimo 4 domande bloccanti in un fotogramma', r.domande <= 4], ['B le trame si leggono ancora (>= 20)', r.letti >= 20], ['B nessuna testa data per persa', r.perse === 0], ['C il campo salta dei disegni mentre la scena si prepara', r.saltati >= 2], ['nessun errore di pagina', !r.errori.length]];
  for (const [t, ok] of P) { console.log(`${ok ? '✅' : '❌'} ${nome} ${t}`); if (!ok) ko++; }
}
await browser.close(); srv.close(); console.log(ko ? `❌ lento-4054: ${ko} controlli falliti` : '✅ lento-4054'); process.exit(ko ? 1 : 0);
