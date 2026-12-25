#!/usr/bin/env node
/* [giro 2243 · PO-2470] GUARDIANO «il conto della settimana resta in Home».
   Prima: dopo una scelta restava solo un avviso di 3 secondi, la riga del mister si perdeva e la crescita non era scritta da nessuna parte.
   Sul banco di settimana-1265 a 360x740 testo 130 %, 384x758 (telefono di Antonio) e 412x915, con gli handler veri del gioco:
   A dopo una scelta il riquadro c'e', alto al massimo 44 px, con la scelta e l'effetto piu' importante; nessuna finestra aperta
   B «Vivi la settimana» resta sopra la piega, nessuno scorrimento orizzontale
   C aperto: che cosa era successo, «Hai scelto», gli effetti e il mister; l'effetto sul morale e' quello VERO (prima/dopo nel salvataggio)
   D quando la settimana cambia con un attributo cresciuto il riquadro lo dice, aperto fa vedere da quanto a quanto; con la × sparisce
   Verde: 3 taglie su 3. Rosso (--rosso, __CPM_NO_G2243): niente riquadro, il guardiano deve cadere su tutte.
   CPM_FOTO=1 scrive le foto in out/settimana-2243/. Uso: node settimana-2243.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.argv.includes('--rosso'); const TAGLIE = [[360, 740, 130], [384, 758, 100], [412, 915, 100]];
const OUT = 'out/settimana-2243'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errori = [], righe = []; let buone = 0;
const misura = (page) => page.evaluate(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.top), Math.round(q.bottom)]; }; const t = (s) => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ') : ''; };
  const fix = [...document.querySelectorAll('body *')].filter(e => { if (getComputedStyle(e).position !== 'fixed') return false; const q = e.getBoundingClientRect(); return q.width > innerWidth * 0.6 && q.top > innerHeight * 0.5 && q.height > 20 && q.height < innerHeight * 0.4; });
  return { piega: Math.round(Math.min(innerHeight, ...fix.map(e => e.getBoundingClientRect().top))), box: r('[data-cpm="settimana1265"]'), testo: t('[data-cpm="settimana1265"]'), eff: t('[data-cpm="settimana2243-effetti"]'), racc: t('[data-cpm="settimana2243-racconto"]'), cresc: t('[data-cpm="settimana2243-crescita"]'),
    cta: r('[data-cpm="avanza23"]'), vivi: [...document.querySelectorAll('button')].some(e => /vivi la settimana/i.test(e.innerText || '') && (q => q.height > 0 && q.top >= 0 && q.bottom <= innerHeight)(e.getBoundingClientRect())), fin: !!document.querySelector('[data-cpm="settimana23"]'), oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
for (const [w, h, pc] of TAGLIE) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2243 = 1; }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE }); page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(pc => { window.__CPM_CAREER.dismiss(); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); window.__CPM_CAREER.goTab('dashboard'); window.__CPM_CAREER.patch({ morale: 97 }); }, pc); await sleep(900);
  const foto = async (n) => { if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${n}.png` }); };
  const tag = `${w}/${pc}%`; const mor = () => page.evaluate(() => window.__CPM_CAREER.snapshot().morale);
  const m0 = await mor(); const im = await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_cena_squadra')); await sleep(900); await foto('0-scelta');
  const sc = await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(3800); const m1 = await misura(page); const dm = await mor() - m0; await foto('1-dopo');
  const A = !!m1.box && m1.box[1] - m1.box[0] <= 44 && !m1.fin && /[+−]\d/.test(m1.testo); const B = !!m1.cta && m1.cta[1] <= m1.piega && m1.oriz <= 0;
  let C = false, D = false, m2 = {}, m3 = {}, m4 = {}, m5 = {};
  if (m1.box) { await page.click('[data-cpm="settimana1265-apri"]'); await sleep(500); m2 = await misura(page); await foto('2-aperto');
    const v = /Morale ([+−]\d+)/.exec(m2.eff); C = /Hai scelto/.test(m2.testo) && m2.racc.length > 20 && /mister/i.test(m2.testo) && (dm ? !!v && +v[1].replace('−', '-') === dm : !v); }
  await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); window.__CPM_CAREER.patch({ week: p.week + 1, weekLived: false, stats: { ...p.stats, tecnica: p.stats.tecnica + 1, tiro: p.stats.tiro + 1 } }); }); await sleep(900); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); }); await sleep(500); m3 = await misura(page); await foto('3-crescita');
  if (m3.box) { await page.click('[data-cpm="settimana1265-apri"]'); await sleep(500); m4 = await misura(page); await foto('4-crescita-aperta'); await page.click('[data-cpm="settimana1265-chiudi"]'); await sleep(500); m5 = await misura(page);
    D = /Tecnica \+1/.test(m3.testo) && /Tiro \+1/.test(m3.testo) && m3.box[1] - m3.box[0] <= 44 && m3.vivi && /\d+ → \d+/.test(m4.cresc) && !m5.box; }
  righe.push(`${tag}: impulso ${im}/${sc} · A riquadro ${m1.box ? m1.box[1] - m1.box[0] + ' px «' + m1.testo + '»' : 'assente'} ${A ? '✓' : '✗'} · B «Vivi la settimana» ${m1.cta} piega ${m1.piega} oriz ${m1.oriz} ${B ? '✓' : '✗'} · C morale vero ${dm >= 0 ? '+' : ''}${dm}, scritto «${m2.eff || '-'}» ${C ? '✓' : '✗'} · D «${m3.testo || '-'}» → «${m4.cresc || '-'}» · «Vivi la settimana» ${m3.vivi ? 'a schermo' : 'fuori'} · dopo la × ${m5.box ? "resta «" + m5.testo + "»" : "sparito"} ${D ? '✓' : '✗'}`);
  if (A && B && C && D) buone++; await page.close();
}
await b.close(); srv.close(); righe.forEach(r => console.log(r)); if (errori.length) console.log('errori di pagina: ' + errori.join(' | '));
console.log(`${ROSSO ? 'ROSSO' : 'VERDE'}: ${buone}/${TAGLIE.length} taglie a posto`);
if (ROSSO) { console.log(buone === 0 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(buone === 0 ? 0 : 1); }
const ok = buone === TAGLIE.length && !errori.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
