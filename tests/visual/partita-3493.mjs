#!/usr/bin/env node
/* [giri 3493-3496] SONDA (non guardiano): una partita vera col pilota seedato, si registra l'uscita audio dal tunnel in poi.
   node partita-3493.mjs <fuori.mp3> [prima] [meteo] [secondi] — «prima» = interruttori 3493-3496, «prima3515» = 3513-3515. Stampa regia e lati dei colpi ogni 200 ms. */
import { apriCarriera166, apriPrompt166, gioca166, sleep } from './lib/partita-166.mjs';
import { HOOK, aMp3 } from './lib/audio-172.mjs';
const [fuori, br = 'dopo', wx = 'heavy_rain', sec = '60'] = process.argv.slice(2), prima = br === 'prima', init = { __CPM_AUDIO402: true, __CPM_G2794: 1 };
if (prima) ['3', '4', '5', '6'].forEach(k => { init['__CPM_NO_G349' + k] = true; });
if (br === 'prima3515') init.__CPM_NO_G3513 = init.__CPM_NO_G3514 = init.__CPM_NO_G3515 = true;
const { page, ctx, b, srv, errs } = await apriCarriera166({ init, vel: '1', nome: 'Aldo Rossi' });
await sleep(1500); await ctx.addInitScript(HOOK); await page.goto(page.url().replace(/[?].*/, '') + '?cpmtest=1&cpmwx=' + wx, { waitUntil: 'load' });/* si ricarica col gancio di registrazione: il salvataggio e' gia' alla settimana giusta */
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 30000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800); await page.mouse.click(4, 4);
await page.waitForFunction(() => { const s = window.__CPM_AUDIO172 && __CPM_AUDIO172(); return s && s.ready; }, null, { timeout: 30000 });
const haCtx = await page.evaluate(() => !!window.__REC_CTX);
await apriPrompt166(page); const g = gioca166(page, 'intera', { seme: 7300, tetto: +sec * 1000 + 60000 }).catch(() => null);
await page.waitForFunction(() => /walkout|playing/.test(String(window.__CPM_PHASE && __CPM_PHASE())), null, { timeout: 60000 });
const r = await page.evaluate(async ({ sec }) => { const c = window.__REC_CTX; if (!c) return { b64: null }; const rec = new MediaRecorder(c.__rec.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 }), P = [], pan = [];
  rec.ondataavailable = e => P.push(e.data); const fine = new Promise(k => { rec.onstop = k; }); rec.start(); const t0 = performance.now();
  while (performance.now() - t0 < sec * 1000) { await new Promise(k => setTimeout(k, 200)); const s = __CPM_REGIA3493(); pan.push([__CPM_PHASE(), s.pan, s.hz, s.crowd, s.amb.vivi.join()].join(' ')); }
  rec.stop(); await fine; const u = new Uint8Array(await new Blob(P).arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return { b64: btoa(s), pan: pan.filter((x, i) => x !== pan[i - 1]), campo: __CPM_CAMPO2695().log.slice(0, 200), premio: __CPM_PREMIO3521(), tl: __CPM_TIMELINE().filter(e => /Action|Coher/.test(e.type)).map(e => [e.type.slice(0, 6), e.ok, e.key || e.outKind, Math.round(e.t)]), eco: __CPM_REGIA3493().eco }; }, { sec: +sec });
console.log(JSON.stringify({ haCtx, errs, eco: r.eco, campo: r.campo, premio: r.premio, tl: r.tl, pan: r.pan })); if (r.b64) aMp3(Buffer.from(r.b64, 'base64'), fuori);
await b.close(); srv.close(); process.exit(0);
