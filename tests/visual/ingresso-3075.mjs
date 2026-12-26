#!/usr/bin/env node
/* [giro 3075 · PO-3302] GUARDIANO: I TEMPI DELL'ULTIMO INGRESSO IN CAMPO RESTANO SUL TELEFONO E SI LEGGONO IN OPZIONI.
   Parte A (percorso vero, corpi accesi, senza ?cpmtest=1): titolo → Nuova carriera → creazione → «Gioca la partita» → «Ingresso in campo»;
          quando l'attesa «Si entra in campo» si toglie, localStorage 'cpm-ingresso3075' ha i secondi dell'attesa, i pezzi per fase (corpi,
          prova del disegno, ...) e il nome della scheda grafica; la somma dei pezzi non supera l'attesa.
   Parte B (carriera di prova, banco): con un ingresso salvato, in fondo a Opzioni sotto la versione c'e' la riga
          «Ultimo ingresso in campo: 3,0 s (corpi 0,8 · ...) · scheda grafica ...».
   rosso (CPM_PROVA_ROSSO=1 → window.__CPM_NO_G3075): niente registro e niente riga, il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node ingresso-3075.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apri, opzioni } from './misura-234.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
/* ── A: percorso vero ── */
let A = null, errA = [];
{ const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }); const p = await ctx.newPage(); await installCdnRoutes(p);
  p.on('pageerror', e => errA.push(String(e.message).slice(0, 160)));
  await p.addInitScript((R) => { if (!sessionStorage.getItem('g3075')) { sessionStorage.setItem('g3075', '1'); localStorage.setItem('cpm-intro-seen', '1'); } if (R) window.__CPM_NO_G3075 = 1; }, ROSSO);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?filo=1`, { waitUntil: 'load', timeout: 180000 });
  const tap = async (s, t = 90000) => { await p.waitForSelector(s, { timeout: t }); await sleep(700); await p.tap(s); };
  try {
    await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /nuova carriera/i.test(e.innerText)).pop(); if (x) x.click(); return !!document.querySelector('#cpm-nome401,[data-cpm="benvenuto3018"]'); }, null, { timeout: 120000, polling: 500 });
    if (await p.$('[data-cpm="salta3018"]')) { await sleep(700); await p.tap('[data-cpm="salta3018"]'); }
    await p.waitForSelector('#cpm-nome401', { timeout: 60000 }); await p.fill('#cpm-nome401', 'Leo Prova');
    /* un tocco che cade mentre la schermata si sta ancora montando va perso: si ritocca finche' non compare la schermata dopo */
    const passa = async (s, dopo, t = 120000) => { await p.waitForSelector(s, { timeout: t }); for (let k = 0; k < 6; k++) { await sleep(900); if (await p.$(dopo)) return; try { await p.tap(s, { timeout: 5000 }); } catch (e) {} try { await p.waitForSelector(dopo, { timeout: 15000 }); return; } catch (e) {} } throw new Error('non passa da ' + s); };
    await passa('[data-cpm="crea-avanti-v2"]', '[data-cpm="crea-inizia3000"]'); await passa('[data-cpm="crea-inizia3000"]', '[data-cpm="gioca-336"]'); await tap('[data-cpm="gioca-336"]', 60000);
    const t0 = Date.now(); let visto = false;
    while (Date.now() - t0 < 240000) { await sleep(500);
      const att = !!(await p.$('[data-cpm="attesa703"]')); if (att) visto = true;
      const tolta = await p.evaluate(() => { const v = window.__CPM_ATT703V; return !!(v && v.tolta != null); });
      if (tolta) break;
      await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => e.offsetParent && /Ingresso in campo|Calcio d.inizio/i.test(e.innerText || '')); if (x) x.click(); }); }
    await sleep(800);
    A = await p.evaluate(() => { let o = null; try { o = JSON.parse(localStorage.getItem('cpm-ingresso3075') || 'null'); } catch (e) {} const v = window.__CPM_ATT703V; return { o, attesa: v && v.tolta != null ? +((v.tolta - v.clic) / 1000).toFixed(1) : null }; });
    A.visto = visto;
  } catch (e) { errA.push('percorso: ' + String(e.message).slice(0, 120)); try { await p.screenshot({ path: 'out/ingresso-3075-errore.png' }); errA.push('schermo: ' + (await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 200)))); } catch (e2) {} }
  await ctx.close(); }
const somma = A && A.o && A.o.f ? Object.values(A.o.f).reduce((a, x) => a + x, 0) : 0;
const okA = !!(A && A.o && A.o.s > 0 && A.attesa != null && Math.abs(A.o.s - A.attesa) <= 0.2 && A.o.f && (A.o.f['corpi'] > 0 || A.o.f['prova del disegno'] > 0) && typeof A.o.gpu === 'string' && A.o.gpu.length > 2 && somma <= A.o.s + 0.3);
console.log(`A percorso vero · attesa ${A && A.attesa} s · registro ${JSON.stringify(A && A.o)} · somma pezzi ${somma.toFixed(1)}${errA.length ? ' · ERR ' + errA.join(' | ') : ''}`);
/* ── B: la riga in Opzioni ── */
const REC = JSON.stringify({ v: '7.999.0', s: 3.0, f: { corpi: 0.8, 'prova del disegno': 1.5, panchina: 0.3, resto: 0.4 }, gpu: 'Scheda di prova 3075', ts: 1 });
const { page, cdp, errs } = await apri(b, port, 412, { h: 915, flags: ROSSO ? ['__CPM_NO_G3075'] : [], ls: { 'cpm-ingresso3075': REC } });
const op = await opzioni(page, cdp); await sleep(600);
const riga = await page.evaluate(() => { const e = document.querySelector('[data-cpm="ingresso3075"]'); if (!e) return ''; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? e.textContent : '(nascosta)'; });
const okB = op.aperta && riga === 'Ultimo ingresso in campo: 3 s (prova del disegno 1,5 · corpi 0,8 · resto 0,4 · panchina 0,3) · scheda grafica Scheda di prova 3075 · v 7.999.0' && !errs.length;
console.log(`B Opzioni ${op.aperta} · riga «${riga}»${errs.length ? ' · ERR ' + errs.join(' | ') : ''}`);
await b.close(); srv.close();
const ok = okA && okB && !errA.length;
if (ROSSO) { if (!okA && !okB) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza il giro 3075 niente registro e niente riga'); process.exit(0); } console.log(`braccio ROSSO · PROVA DEL ROSSO FALLITA (A ${okA} · B ${okB})`); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'} (A ${okA} · B ${okB})`); process.exit(ok ? 0 : 1);
