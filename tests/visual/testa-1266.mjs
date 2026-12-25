#!/usr/bin/env node
/* [giro 1266 · PO-1493] GUARDIANO «le finestre di chi ti parla hanno la stessa testa».
   Censimento 1246: impulso della settimana, verifica trimestrale e «Il mister ti cerca» avevano tre teste diverse (occhiello sopra e
   casella a sinistra · centrata con l'emoji · volto a 52 col nome colorato). Apre le tre finestre vere (apriSettimana('impulso'),
   apriVerifica421, misterCerca249) a 360x740 col testo al 130% e a 412x915 al 100% e pretende per ognuna: la testa comune
   (data-cpm testa1266) come primo elemento della finestra, volto/icona 44 px, allineata a sinistra, titolo intero (non tagliato);
   e fra le tre finestre la stessa misura di occhiello e titolo. Verde: 6/6 a posto e misure uguali. Rosso (--rosso,
   __CPM_NO_G1266): le teste di prima, nessuna a posto. CPM_FOTO=1 scrive le foto in out/testa-1266/. Uso: node testa-1266.mjs [--rosso] */
import { chromium } from 'playwright';
import fs from 'fs';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 8, age: 21, ovr: 70, tutorialDone: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 70, tecnica: 70, fisico: 70, 'mentalità': 70, tiro: 70, passaggio: 70, dribbling: 70, posizionamento: 70 }, form: 62, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const OUT = 'out/testa-1266'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const APRI = { impulso: 'C.apriSettimana("impulso")', verifica: 'C.apriVerifica421()', mister: 'C.misterCerca249()' };
const esiti = []; const misure = {}; let errTot = 0;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) for (const fin of Object.keys(APRI)) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1266 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(600);
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(js => { const C = window.__CPM_CAREER; C.dismiss(); eval(js); }, APRI[fin]);
  const aperta = await page.waitForFunction(() => !!document.querySelector('[data-cpm="finestra-corpo"] , [data-cpm="ufficio862"]') && /[A-Za-z]/.test(document.body.innerText), null, { timeout: 10000 }).then(() => true).catch(() => false);
  await sleep(900);
  const m = await page.evaluate(() => {
    const t = document.querySelector('[data-cpm="testa1266"]'); if (!t) return { testa: false };
    const corpo = t.closest('[data-cpm="finestra-corpo"]') || t.closest('[data-cpm="ufficio862"]');
    const primo = corpo && (() => { let e = t; while (e.parentElement && e.parentElement !== corpo && !e.previousElementSibling) e = e.parentElement; return !e.previousElementSibling || e.parentElement === corpo && !e.previousElementSibling; })();
    const v = t.querySelector('[data-cpm="testa1266-vis"]'); const oc = t.querySelector('[data-cpm="testa1266-occhiello"]'); const ti = t.querySelector('[data-cpm="testa1266-titolo"]');
    const fs = e => e ? getComputedStyle(e).fontSize : null;
    return { testa: true, primo, vis: v ? [v.offsetWidth, v.offsetHeight] : null, sx: getComputedStyle(t).textAlign, occh: fs(oc), tit: fs(ti), taglio: ti ? ti.scrollWidth > ti.clientWidth + 1 : true,
      oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth, testo: (t.innerText || '').replace(/\s+/g, ' ').slice(0, 80) };
  });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${fin}-${w}.png` });
  const buona = aperta && m.testa && m.primo && m.vis && m.vis[0] === 44 && m.vis[1] === 44 && m.sx === 'left' && !m.taglio && m.oriz <= 0 && !err.length;
  esiti.push(buona); errTot += err.length; if (m.testa) (misure[w] = misure[w] || []).push([m.occh, m.tit]);
  console.log(`${fin} ${w}/${pc}%: ${aperta ? 'aperta' : 'NON aperta'} · testa comune ${m.testa ? 'si' : 'no'}${m.testa ? ` (prima ${m.primo ? 'si' : 'no'}, volto ${m.vis}, ${m.sx}, occhiello ${m.occh}, titolo ${m.tit}${m.taglio ? ', TAGLIATO' : ''}) «${m.testo}»` : ''}${err.length ? ' · errori ' + err.join(' | ') : ''} ${buona ? '✓' : '✗'}`);
  await ctx.close();
}
await b.close(); srv.close();
/* [giro 2642] l'impulso non ha piu' l'occhiello: si confrontano gli occhielli che ci sono (almeno due) e i tre titoli */
const uguali = Object.values(misure).every(a => { const oc = a.map(x => x[0]).filter(Boolean); return a.length === 3 && oc.length >= 2 && new Set(oc).size === 1 && new Set(a.map(x => x[1])).size === 1; });
const n = esiti.filter(Boolean).length;
console.log(`teste a posto ${n}/${esiti.length} · misure uguali fra le tre finestre: ${uguali ? 'si' : 'no'} ${JSON.stringify(misure)}`);
if (ROSSO) { const cade = n === 0; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = n === esiti.length && uguali; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
