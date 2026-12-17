#!/usr/bin/env node
/* [giro 1048 PO-1250 «Migliora esteticamente il tunnel»] SONDA FOTOGRAFICA: percorso vero (salvataggio -> partita -> ingresso in campo),
   corpi accesi, telefono 412x915, ora congelata. A t di scena (CPM_T, default 2,0) fotografa il quadro e legge il testimone __CPM_T1048
   (pezzi del tunnel costruiti: quanti, quali, materiali). CPM_SCENARI (default comunale,moderno_it,sudamericano,borgo,arena) · CPM_TOD
   (night|day, default entrambi) · CPM_TAG · CPM_FOTO_DIR. Esporta misura() per il guardiano tunnel-1048.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node misura-1048.mjs */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const TPL = { sudamericano: 40000, catino: 25000, comunale: 15000, moderno_it: 45000, borgo: 3000, arena: 60000, storico_it: 30000, mattoni: 30000, provincia: 8000, inglese: 35000, tedesco: 60000, spagnolo: 50000, francese: 40000, olandese: 30000 };
const DIR = process.env.CPM_FOTO_DIR || path.join(ROOT, 'tests', 'visual', 'out', 'giro1048'); fs.mkdirSync(DIR, { recursive: true });
export async function misura(b, port, nome, tod, init = {}, tag = 'verde', foto = true) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_TOD = o.tod; window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_TIPO206 = 'normale';
    window.__CPM_STADIUM_TPL_FORCE = o.tpl; window.__CPM_STADIUM_CAP_FORCE = o.cap; for (const k of Object.keys(o.init)) window[k] = o.init[k]; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); },
  { s: SAVE, tpl: nome, cap: TPL[nome] || 30000, init, tod });
  const out = { nome, tod };
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 180000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2000);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.playMatch());
    const ph = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    for (let k = 0; k < 70; k++) { if ((await ph()) === 'walkout') break;
      await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }).catch(() => {}); await sleep(700); }
    out.walk = (await ph()) === 'walkout';
    if (out.walk) { const T = +(process.env.CPM_T || 2.0);
      const t0 = Date.now(); while (Date.now() - t0 < 300000) { const s = await page.evaluate(() => window.__CPM_T411 && window.__CPM_T411()).catch(() => null); if (s && s.t >= T) { out.t = s.t; out.tun = s.tun; break; } if ((await ph()) !== 'walkout') break; await sleep(80); }
      out.t1048 = await page.evaluate(() => window.__CPM_T1048 || null).catch(() => null);
      out.t1055 = await page.evaluate(() => window.__CPM_T1055 || null).catch(() => null);/* [giro 1055] portale nella parete */
      if (foto) fs.writeFileSync(path.join(DIR, `${tag}-${nome}-${tod}.jpg`), await page.screenshot({ type: 'jpeg', quality: 82 })); }
  } catch (e) { out.errore = String(e.message).slice(0, 200); }
  out.errori = errs.slice(0, 3); await ctx.close(); return out; }
if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(process.env.CPM_ROOT || ROOT); const port = srv.address().port; const b = await launchBrowser();
  const init = process.env.CPM_PROVA_ROSSO ? { __CPM_NO_G1048: true } : {}; const tag = process.env.CPM_TAG || (process.env.CPM_PROVA_ROSSO ? 'rosso' : 'verde');
  for (const tod of (process.env.CPM_TOD || 'night,day').split(',')) for (const n of (process.env.CPM_SCENARI || 'comunale,moderno_it,sudamericano,borgo,arena').split(',')) {
    const o = await misura(b, port, n, tod, init, tag); console.log(`${n} ${tod}: walk ${o.walk} t ${o.t} stile ${o.tun && o.tun.stile} T1048 ${JSON.stringify(o.t1048)} ${o.errore || ''} ${(o.errori || []).join(' | ')}`); }
  await b.close(); srv.close(); process.exit(0); }
