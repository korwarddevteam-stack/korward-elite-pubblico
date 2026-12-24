#!/usr/bin/env node
/* [giro 1309 · PO-1536] GUARDIANO «nell'intervista sul telefono le tre risposte si vedono senza scorrere».
   Misura 1309: il riquadro dell'intervista era alto al massimo 71vh e scorreva dentro; a 360 px col testo al 130%, dopo la partita, la
   terza risposta stava tutta sotto lo schermo («Umile» a 795-920 su 800). Apre l'intervista vera (__CPM_CAREER.forceInterview) dopo una
   vittoria, una sconfitta e in settimana, due volte ciascuna (le domande cambiano), a 360x800 col testo +30% e normale e a 412x915 +30%,
   e pretende: ogni risposta dentro lo schermo e il riquadro che non scorre. Rosso (--rosso, __CPM_NO_G1309): almeno una risposta fuori.
   CPM_FOTO=1 scrive le foto in out/intervista-1309/. Uso: node intervista-1309.mjs [--rosso] */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/intervista-1309'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 21, age: 21, ovr: 74, tutorialDone: true, hasAgent: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const CONF = [['360g', 360, 800, '30'], ['360n', 360, 800, '0'], ['412g', 412, 915, '30']];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = await Promise.all(CONF.map(async ([nome, w, h, t]) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1309 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  const righe = []; let fuori = 0, scorre = 0, viste = 0;
  for (const k of ['win', 'loss', 'week', 'win', 'loss', 'week']) {
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
    await page.evaluate(k => window.__CPM_CAREER.forceInterview(k), k);
    const ok = await page.waitForFunction(() => document.querySelectorAll('[data-cpm="intervista231"] button').length >= 3, null, { timeout: 8000 }).then(() => true).catch(() => false);
    if (!ok) { righe.push(k + ': non aperta'); continue; }
    await sleep(1200); viste++;
    const m = await page.evaluate(() => { const iv = document.querySelector('[data-cpm="intervista231"]'); const card = iv.querySelector('.cpm-pan150');
      const bs = [...iv.querySelectorAll('button')].filter(b => b.offsetParent && /DIPLOMATICO|AMBIZIOSO|UMILE|DIRETTO|SINCERO|EQUILIBRATO/i.test(b.innerText));
      return { fuori: bs.filter(b => b.getBoundingClientRect().bottom > innerHeight + 1).length, n: bs.length, maxBot: Math.round(Math.max(...bs.map(b => b.getBoundingClientRect().bottom))), H: innerHeight, scorre: !!card && card.scrollHeight > card.clientHeight + 2,
        /* [giro 1577 · Antonio 23/12 «Scena 3d coperta»] il foglio non copre piu' la sala: se le risposte non ci stanno si scorre DENTRO il foglio, che finisce nello schermo, con la prima risposta a vista */
        rag: !!card && card.scrollHeight > card.clientHeight + 2 && card.getBoundingClientRect().bottom <= innerHeight + 1 && bs.length > 0 && bs[0].getBoundingClientRect().bottom <= innerHeight + 1 }; });
    if (!ROSSO && m.rag) { m.fuori = 0; m.scorre = false; }
    fuori += m.fuori; scorre += m.scorre ? 1 : 0; righe.push(`${k}: ${m.n} risposte, fondo ${m.maxBot}/${m.H}${m.fuori ? ' FUORI ' + m.fuori : ''}${m.scorre ? ' scorre' : ''}`);
    if (process.env.CPM_FOTO && (m.fuori || righe.length === 1)) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${nome}-${righe.length}.png` });
  }
  await ctx.close();
  console.log(`${nome}: ${righe.join(' · ')}${err.length ? ' · errori ' + err[0].slice(0, 100) : ''}`);
  return { ok: viste >= 5 && !fuori && !scorre && !err.length, cade: fuori > 0 };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
