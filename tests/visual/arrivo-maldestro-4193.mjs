#!/usr/bin/env node
/* [giro 4193 · PO-4420] GUARDIANO arrivo-maldestro-4193 (collaudo sulla 869): arrivo in pullman, in aereo e sigla delle formazioni, con Indietro, app nascosta pochi secondi, app nascosta oltre un
   minuto (anche col processo grafico chiuso) e triplo tocco. In ogni caso la partita deve arrivare a «playing» col minuto che avanza.
   CASI=pullman:back,aereo:bg5,... SECONDI=70 · CPM_OUT=<cartella foto>. Con l'app nascosta la sonda ferma anche requestAnimationFrame, come il telefono. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT = process.env.CPM_OUT || 'out/arrivo-maldestro'; fs.mkdirSync(OUT, { recursive: true });
const LUNGO = +(process.env.SECONDI || 70), srv = await startServer(), port = srv.address().port;
async function caso(nome, rosso = !!process.env.ROSSO) {
  const [scena, prova] = nome.split(':'), aereo = scena === 'aereo', T = Date.now(), righe = [], errs = [];
  const log = (...a) => righe.push(((Date.now() - T) / 1000).toFixed(1) + ' ' + a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '));
  const b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'no-preference' }), p = await ctx.newPage();
  const foto = n => p.screenshot({ path: `${OUT}/${scena}-${prova}-${n}.jpg`, type: 'jpeg', quality: 70, timeout: 20000 }).catch(e => log('foto no', n));
  const leggi = () => p.evaluate(() => { const q = s => document.querySelector(s), r = q('[data-regia3838]'), e = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return { fase: window.__CPM_PHASE ? window.__CPM_PHASE() : null, arrivo: !!(e && e.closest('[data-cpm="pullman1020"],[data-cpm="aereo1348"]')), form: !!q('[data-cpm="formazioni23"]'), passo: r ? r.dataset.regia3838 : null, centro: e ? (e.closest('[data-cpm]') || e).getAttribute('data-cpm') || e.tagName : null, min: (q('[data-cpm="minuto"]') || {}).textContent, dom: q('[data-cpm="esci4069-pannello"]') ? 1 : 0, carriera: !!q('.cpm-nav-tabs') }; });
  const centro = re => p.evaluate(s => { const r = new RegExp(s, 'i'), x = [...document.querySelectorAll('button')].find(b => { const c = b.getBoundingClientRect(); return c.width > 0 && !b.disabled && (r.test(b.textContent || '') || r.test(b.dataset.cpm || '')); }); if (!x) return null; const c = x.getBoundingClientRect(); return { x: c.x + c.width / 2, y: c.y + c.height / 2, t: (x.textContent || '').slice(0, 30) }; }, re.source);
  const tocca = async (re, n = 1) => { const c = await centro(re); if (!c) return null; for (let i = 0; i < n; i++) { await p.touchscreen.tap(c.x, c.y); if (n > 1) await sleep(70); } return c.t; };
  const esito = {};
  try {
    await installCdnRoutes(ctx); p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    await p.addInitScript(([flag, save]) => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of flag) window[k] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(save));
      let H = false; const raf = window.requestAnimationFrame.bind(window), coda = [];
      window.requestAnimationFrame = f => H ? (coda.push(f), 1e9 + coda.length) : raf(t => { if (H) coda.push(f); else f(t); });
      window.__NASC = v => { H = v; document.dispatchEvent(new Event('visibilitychange')); if (!v) for (const f of coda.splice(0)) raf(f); };
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => H }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => H ? 'hidden' : 'visible' }); },
      [[...(rosso ? ['__CPM_NO_G4193'] : []), '__CPM_GLB', '__CPM_G2794', '__CPM_REGIA3838', ...(scena === 'sigla' ? [] : ['__CPM_PUL1020_ON', '__CPM_PUL1020_FORZA']), ...(aereo ? ['__CPM_AEREO1348_FORZA'] : [])], SAVE]);
    await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 }); await sleep(1500);
    await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
    await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
    await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
    await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 60000 }); await sleep(2500);
    const GIOCA = /Vedi le formazioni|Gioca la partita/, tripla = prova === 'triploGioca';
    let c = await leggi();
    for (let k = 0; k < 60 && !c.arrivo && c.fase === 'matchday'; k++) { const t = await tocca(GIOCA, tripla ? 3 : 1) || await tocca(/Diplomatico|Siamo pronti|Continua/); if (t) log('tocco', t); await sleep(400); c = await leggi(); }
    log('dopo il tocco', c);
    if (scena !== 'sigla' && !tripla && !c.arrivo) throw new Error('arrivo non visto');
    if (scena === 'sigla') for (let k = 0; k < 40 && !c.passo; k++) { await sleep(200); c = await leggi(); }
    if (!tripla) await sleep(2500);
    await foto('1-prima'); const pr = await leggi(); log('prima', pr);
    if (prova === 'back' || prova === 'back3') for (let i = 0; i < (prova === 'back3' ? 3 : 1); i++) { await p.goBack({ timeout: 4000 }).catch(() => {}); await sleep(prova === 'back3' ? 120 : 600); log('indietro', i + 1, await leggi()); }
    if (prova === 'triploSalta') { log('salta x3', await tocca(/^\W*Salta|^salta/, 3)); await sleep(500); const d = await leggi(); log('dopo', d); esito.g = d.passo === 'sfida'; }
    if (/^bg/.test(prova)) { const s = prova === 'bg5' ? 5 : prova === 'bgLungo' ? 32 : LUNGO; const cdp = await ctx.newCDPSession(p);
      await p.evaluate(() => window.__NASC(true)); await sleep(1000);
      if (prova === 'bgGpu') { const bc = await b.newBrowserCDPSession(); await bc.send('Browser.crashGpuProcess').catch(() => {}); }
      if (s > 5) await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }).catch(() => {});
      await sleep(s * 1000); log('nascosta da', s, 's', await leggi().catch(() => 'pagina ferma'));
      await cdp.send('Page.setWebLifecycleState', { state: 'active' }).catch(() => {}); await p.evaluate(() => window.__NASC(false));
      for (const ms of [300, 1500, 3000]) { await sleep(ms); const d = await leggi(); log('tornata', d); if (ms === 300) esito.g = scena === 'sigla' ? !!d.passo : d.arrivo; } }
    await foto('2-dopo');
    /* da qui un giocatore normale: aspetta che la scena finisca, poi entra in campo */
    const visti = []; let t0 = Date.now(), fine = false, formFoto = false, mezzo = false; let primoGioca = 0;
    while (Date.now() - t0 < 300000) { c = await leggi(); const k = [c.fase, c.arrivo ? 'arrivo' : '', c.passo || '', c.form ? 'form' : '', c.carriera ? 'carriera' : ''].join('/'); if (visti.at(-1) !== k) { visti.push(k); log('→', k, c.centro); }
      if (c.fase === 'formations' && c.form && !c.passo && !c.arrivo) { if (!formFoto) { formFoto = true; await foto('3-formazioni'); } const t = await tocca(/Entra in campo|Ingresso in campo|In campo|Scendi/); if (t) log('tocco', t); }
      else if (c.fase === 'matchday' && !c.arrivo && !c.dom) { const t = await tocca(GIOCA) || await tocca(/Diplomatico|Siamo pronti|Continua/); if (t) { log('tocco', t); primoGioca = primoGioca || Date.now(); await sleep(600); if ((await leggi()).fase === 'formations') { const ms = Date.now() - primoGioca; log('formazioni dopo ms', ms); if (esito.g === undefined) { esito.g = ms < 3000; esito.ms = ms; } } } }
      else if (c.fase === 'walkout') { if (!mezzo) { mezzo = true; await foto('4-ingresso'); } const t = await tocca(/Salta/); if (t) log('tocco', t); }
      else if (c.fase && /playing|hl_/.test(c.fase)) { fine = true; break; }
      await sleep(400); }
    if (fine) { const m = () => p.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); return { f: window.__CPM_PHASE(), m: window.__CPM_CLOCK ? window.__CPM_CLOCK() : (document.body.innerText.match(/(\d{1,2})'/) || [])[1] }; }); const a = await m(), tm = Date.now(); let z = a; while (Date.now() - tm < 90000 && !(+z.m >= +a.m + 2 || /hl_/.test(z.f))) { await sleep(1000); z = await m(); } z.s = Math.round((Date.now() - tm) / 1000); if (!(+z.m >= +a.m + 2 || /hl_/.test(z.f))) { fine = false; esito.motivo = 'minuto fermo'; } log('minuto', a, z); esito.minuti = [a, z]; }
    await foto('5-partita'); esito.fine = fine;
  } catch (e) { esito.motivo = String(e.message).slice(0, 200); await foto('x').catch(() => {}); }
  await b.close().catch(() => {});
  const gioca = esito.fine && !errs.length, ok = gioca && (rosso ? esito.g === false : esito.g !== false);
  console.log(`${ok ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${nome} ${JSON.stringify(esito)} errori ${JSON.stringify(errs)}${process.env.DIARIO || !ok ? '\n   ' + righe.join('\n   ') : ''}`);
  return ok;
}
/* senza CASI = guardiano: i tre ritocchi del giro 4193 · PO-4420 verdi, e rossi con __CPM_NO_G4193 (la partita resta giocabile in entrambi) */
const Q = ['pullman:triploSalta', 'aereo:bg5', 'sigla:bgLungo', 'pullman:back3'], casi = process.env.CASI ? process.env.CASI.split(',').map(n => [n]) : [...Q.map(n => [n, false]), ...Q.map(n => [n, true])]; let male = 0;
await Promise.all(Array.from({ length: +(process.env.INSIEME || 2) }, async () => { for (let n; (n = casi.shift());) if (!await caso(...n)) male++; }));
srv.close(); console.log(male ? `❌ arrivo-maldestro-4193: ${male} casi non giusti` : '✅ arrivo-maldestro-4193: PASS'); process.exit(male ? 1 : 0);
