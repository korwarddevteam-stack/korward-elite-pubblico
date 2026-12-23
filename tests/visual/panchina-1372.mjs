#!/usr/bin/env node
/* [giro 1372 · PO-1599] GUARDIANO «i cartelli di panchina e di uscita non coprono altro».
   Misura 1372 (partita di carriera, telefono 360x740 col testo +30%):
   A · quando l'eroe entra dalla panchina il cartello «Sostituzione · Entri in campo» e la riga della telecronaca stavano nello stesso
       punto (bottom 9% e 11%) e si scrivevano una sopra l'altra;
   B · da sostituito (o espulso) la pillola «Sostituito al NN'» stava a 78 px, dentro la striscia delle statistiche (alta 220 px col testo
       grande): copriva tiri, xG e le linguette.
   Gioca la partita di carriera vera (salvataggio S12, playMatch + pilota automatico) a 360x740 +30% e 412x915 +30%: braccio panchina
   (__CPM_FORCE_BENCH + __CPM_BENCH_MIN) e braccio sostituito (__CPM_FORCE_SUBOFF al 25'). Pretende: durante l'ingresso nessuna riga di
   cronaca sopra il cartello; la pillola d'uscita non tocca ne' la striscia ne' le linguette, e il coro (acceso con __CPM_HUD_FORCE,
   giro 1374b: dal 1372 scendeva sopra la pillola) non la copre. Rosso (--rosso, __CPM_NO_G1372): deve cadere.
   CPM_FOTO=1 scrive le foto in out/panchina-1372/. Uso: node panchina-1372.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), ROSSO_CORO = process.argv.includes('--rosso-coro');/* --rosso-coro: solo __CPM_NO_G1374B, il coro torna sopra la pillola d'uscita; devono cadere i casi «sub» */
const OUT = 'out/panchina-1372'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const CASI = [['bench', '360g', 360, 740], ['sub', '360g', 360, 740], ['bench', '412g', 412, 915], ['sub', '412g', 412, 915]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const misura = () => {
  const inter = (a, c) => a && c && !(a.right <= c.left || c.right <= a.left || a.bottom <= c.top || c.bottom <= a.top);
  const r = e => e ? e.getBoundingClientRect() : null;
  const com = document.querySelector('[data-cpm="com661"]');
  const card = [...document.querySelectorAll('div')].find(d => /^⚡ Sostituzione ·/.test((d.textContent || '').trim()) && d.children.length === 0);
  const cardBox = card ? card.parentElement : null;
  const pill = document.querySelector('[data-cpm="uscito1372"]') || [...document.querySelectorAll('span')].find(s => /^(Sostituito|Espulso) al /.test(s.textContent || ''))?.closest('div[style*="absolute"]');
  const pillIn = pill ? (pill.firstElementChild || pill) : null;
  const li = document.querySelector('[data-cpm="linguette918"]');
  let striscia = li ? li.previousElementSibling : null; while (striscia && !(r(striscia).height > 30)) striscia = striscia.previousElementSibling;
  const coro = document.querySelector('[data-cpm="coro-pill"]');
  return { ingresso: !!cardBox, comSopra: !!(cardBox && com && inter(r(cardBox), r(com))), uscita: !!pillIn, coprLing: !!(pillIn && inter(r(pillIn), r(li))), coprStr: !!(pillIn && striscia && inter(r(pillIn), r(striscia))), coro: !!coro, coroSopra: !!(coro && pillIn && inter(r(coro), r(pillIn))) };
};
async function caso([scen, nome, w, h]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r === 1) window.__CPM_NO_G1372 = 1; if (r === 2) window.__CPM_NO_G1374B = 1; localStorage.setItem('cpm-match-speed', '2'); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', '30'); }, [save, ROSSO ? 1 : ROSSO_CORO ? 2 : 0]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2000);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  for (let i = 0; i < 16; i++) { if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing')) break;
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui|Avanti|Salta e gioca|Salta formazioni e ingresso/i.test(b.textContent || '') && !/Chiudi la stagione|Vivi la Settimana/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(900); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 40000 }).catch(() => {});
  if (scen === 'bench') await page.evaluate(() => { window.__CPM_BENCH_MIN = ((window.__CPM_STATE && window.__CPM_STATE().clock) | 0) + 6; window.__CPM_FORCE_BENCH(true); });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 2311, policy: 'seeded', tickMs: 150 }));
  let viste = 0, cori = 0, difetti = 0, fatto = false, foto = false; const t0 = Date.now();
  while (Date.now() - t0 < 150000 && viste < 12) {
    const st = await page.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), cl: (window.__CPM_STATE && window.__CPM_STATE().clock) | 0 })).catch(() => ({}));
    if (st.ph === 'ended' || st.ph === 'ceremony') break;
    if (scen === 'sub' && !fatto && st.ph === 'playing' && st.cl >= 25) { fatto = true; await page.evaluate(() => window.__CPM_FORCE_SUBOFF()); await sleep(700); }
    if (scen === 'sub' && fatto && st.ph === 'playing' && viste % 3 === 1) await page.evaluate(() => window.__CPM_HUD_FORCE && window.__CPM_HUD_FORCE({ chant: '¡Árbitro, árbitro!', type: 'support' })).catch(() => {});
    if (st.ph === 'playing') { const m = await page.evaluate(`(${misura.toString()})()`).catch(() => null);
      if (m && (scen === 'bench' ? m.ingresso : m.uscita)) { viste++; if (m.coro) cori++; const bad = scen === 'bench' ? m.comSopra : (m.coprLing || m.coprStr || m.coroSopra); if (bad) difetti++;
        if (process.env.CPM_FOTO && (!foto || bad)) { foto = true; await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${scen}-${nome}-${viste}.png` }); } } }
    await sleep(scen === 'bench' ? 250 : 600);
  }
  await ctx.close();
  console.log(`${scen} ${nome}: ${viste} campioni col cartello${scen === 'sub' ? ' (col coro in scena ' + cori + ')' : ''} · sovrapposizioni ${difetti}${err.length ? ' · errori ' + err[0].slice(0, 100) : ''}`);
  return { ok: viste >= 3 && (scen !== 'sub' || cori >= 2) && !difetti && !err.length, cade: difetti > 0 };
}
const esiti = await Promise.all(CASI.map(caso));
await b.close(); srv.close();
if (ROSSO_CORO) { const c = esiti.filter((e, i) => CASI[i][0] === 'sub').every(e => e.cade); console.log(c ? 'ROSSO CORO: CADE (come deve)' : 'ROSSO CORO: PASSA — il guardiano non vede il coro sopra la pillola'); process.exit(c ? 0 : 1); }
if (ROSSO) { const cb = esiti.filter((e, i) => CASI[i][0] === 'bench').some(e => e.cade), cs = esiti.filter((e, i) => CASI[i][0] === 'sub').some(e => e.cade);
  console.log(cb && cs ? 'ROSSO: CADE su entrambi i cartelli (come deve)' : `ROSSO: PASSA — panchina ${cb ? 'cade' : 'passa'}, uscita ${cs ? 'cade' : 'passa'}`); process.exit(cb && cs ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CASI.length ? `VERDE: PASSA (${n}/${CASI.length})` : `VERDE: CADE (${n}/${CASI.length})`); process.exit(n === CASI.length ? 0 : 1);
