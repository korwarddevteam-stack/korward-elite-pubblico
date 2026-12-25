#!/usr/bin/env node
/* [giri 2408-2412 / PO-2635-2639 «le partite importanti devono sembrare importanti»] GUARDIANO — L'OCCASIONE SI VEDE NELLA GRAFICA TV.
   Partita vera dalla carriera di prova (save-1540, senza premiazione: dopo la premiazione dello scudetto «Salta premiazione» porta alla home), telefono 384x758, pilota automatico; tipo d'ingresso forzato dal banco (__CPM_TIPO206,
   TIPO=derby|finale|europea|big, predefinito derby). Si guarda: apertura [occ2408-apertura], barra sotto il minuto [comp1373 data-occ2409],
   fascia dell'intervallo [intervallo1986-titolo data-occ2411], fischio finale [occ2410-fine]. Ogni etichetta dentro lo schermo, testo >= 12 px,
   contrasto etichetta/fondo >= 4,5. Foto out/occasioni-2408-<tipo>-<braccio>-<momento>.png.
   verde: tutte e quattro con l'etichetta dell'occasione. rosso (FL=__CPM_NO_G2408): nessuna delle quattro. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = /__CPM_NO_G24(08|12)/.test(process.env.FL || ''); const TIPO = process.env.TIPO || 'derby';
/* [giro 2412] TIPO=mondiale-quarti|europeo-girone|mondiale-final...: fase finale di un torneo della Nazionale, forzata con __CPM_FASE2412 */
const FZ = /^(mondiale|europeo)-/.test(TIPO) ? { tipo: TIPO[0].toUpperCase() + TIPO.slice(1, TIPO.indexOf('-')), fase: TIPO.slice(TIPO.indexOf('-') + 1) } : null;
const FASI = { girone: 'GIRONE', r16: 'OTTAVI', quarti: 'QUARTI', semi: 'SEMIFINALE', final: 'FINALE' };
const ATTESO = { derby: 'DERBY', finale: 'FINALE', europea: 'NOTTE EUROPEA', big: 'BIG MATCH', normale: '—' }[TIPO] || (FZ && FASI[FZ.fase]);
const L = c => { const v = (c.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(x => +x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const rap = (a, b2) => { const x = L(a), y = L(b2); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) { window.__CPM_NO_G2408 = 1; window.__CPM_NO_G2412 = 1; } if (o.z) window.__CPM_FASE2412 = o.z; else window.__CPM_TIPO206 = o.t; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO, z: FZ, t: TIPO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'walkout') break;
    if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter'); await sleep(700); }
  await page.waitForSelector('[data-cpm="tv225"]', { timeout: 20000 }).catch(() => {}); await sleep(1500);
  const AP = await page.evaluate(() => { const e = document.querySelector('[data-cpm="occ2408-apertura"]'); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return { t: (e.innerText || '').trim().toUpperCase(), fs: parseFloat(cs.fontSize), ink: cs.color, bg: cs.backgroundColor, dentro: r.left >= -0.5 && r.right <= document.documentElement.clientWidth + 0.5 && r.bottom <= window.innerHeight + 0.5 }; });
  fs.writeFileSync(`out/occasioni-2408-${TIPO}-${ROSSO ? 'rosso' : 'verde'}-apertura.png`, await page.screenshot());
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  const SEL = { apertura: '[data-cpm="occ2408-apertura"]', barra: '[data-cpm="comp1373"][data-occ2409]', intervallo: '[data-cpm="intervallo1986-titolo"]', fine: '[data-cpm="occ2410-fine"]' };
  const visto = {}; if (AP) visto.apertura = AP; const t0 = Date.now(); let fine = false, chiuso = false;
  const leggi = () => page.evaluate((SEL) => { const W = document.documentElement.clientWidth, H = window.innerHeight; const out = {};
    for (const [k, s] of Object.entries(SEL)) { const e = document.querySelector(s); if (!e) continue; const r = e.getBoundingClientRect(); if (r.width < 10) continue; const cs = getComputedStyle(e);
      let bg = cs.backgroundColor, p = e; while (/rgba\(0, 0, 0, 0\)|transparent/.test(bg) && p.parentElement) { p = p.parentElement; bg = getComputedStyle(p).backgroundColor; }
      out[k] = { t: (e.innerText || '').trim().toUpperCase(), fs: parseFloat(cs.fontSize), ink: cs.color, bg, dentro: r.left >= -0.5 && r.right <= W + 0.5 && r.top >= -0.5 && r.bottom <= H + 0.5, piena: e.scrollWidth <= e.clientWidth + 1 }; }
    const f = document.querySelector('[data-cpm="fine2410"]'); return { out, ph: window.__CPM_PHASE && window.__CPM_PHASE(), post: !!document.querySelector('[data-cpm="post-v2"]'), f: f ? f.innerText.slice(0, 40) : null }; }, SEL).catch(() => null);
  let fuoriTempo = false;
  while (Date.now() - t0 < 540000) { const r = await leggi(); if (!r) { await sleep(400); continue; }
    for (const [k, v] of Object.entries(r.out)) if (!visto[k]) { visto[k] = v; if (k === 'intervallo') await sleep(900);/* la fascia entra in dissolvenza: la foto dopo l'ingresso */ fs.writeFileSync(`out/occasioni-2408-${TIPO}-${ROSSO ? 'rosso' : 'verde'}-${k}.png`, await page.screenshot()); }
    if (visto.intervallo && !fine && !chiuso && (await page.evaluate(() => (window.__CPM_CLOCK && window.__CPM_CLOCK()) || 0)) >= 47) { chiuso = true; await page.evaluate(() => { const sc = window.__CPM_SCORE && window.__CPM_SCORE(); window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false); window.__CPM_FINE868 && window.__CPM_FINE868(sc ? sc.home : 0, sc ? sc.away : 0); });/* pilota spento: da solo scorrerebbe il dopo partita senza fermarsi sul risultato */ }/* il secondo tempo non serve: si chiude col fischio vero (stesso _goEndOrCeremony) */
    if (r.ph === 'ended' || r.ph === 'ceremony') { if (!fine) { fine = true; for (let i = 0; i < 12 && await page.evaluate(() => window.__CPM_PHASE() !== 'ended' && !document.querySelector('[data-cpm="post-v2"]')); i++) { try { await page.getByText('Salta', { exact: false }).first().click({ timeout: 1500 }); } catch (e) {} await sleep(1200); }/* mai «Salta» sul dopo partita: salterebbe il risultato */ }
      if (!visto.fine && !r.post) await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 10 && r.height > 10 && r.bottom > 0 && r.top < window.innerHeight; };
        const B = [...document.querySelectorAll('button,[role=button]')].filter(vis); for (const re of [/DIPLOMATICO/i, /^\s*Continua/i, /^\s*Chiudi/i]) { const b = B.find(x => re.test((x.innerText || '').trim())); if (b) { b.click(); return; } } }).catch(() => {});/* la conferenza stampa (85% sui big match) viene prima del risultato */
      if (visto.fine || Date.now() - t0 > 530000) break; }
    await sleep(350); }
  if (!visto.fine) { fs.writeFileSync(`out/occasioni-2408-${TIPO}-${ROSSO ? 'rosso' : 'verde'}-senzafine.png`, await page.screenshot()); console.log('fase finale', await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()), 'fischio', chiuso, fine); }
  console.log(`[${ROSSO ? 'rosso' : 'verde'} ${TIPO}] ${JSON.stringify(visto)} · errori ${errs.length}`);
  const conOcc = k => visto[k] && visto[k].t.includes(FZ && FZ.fase === 'girone' && (k === 'apertura' || k === 'fine') ? 'FASE FINALE' : ATTESO) && (!FZ || k === 'apertura' || k === 'fine' || visto[k].t.includes(FZ.tipo.toUpperCase()));
  const leggibile = k => visto[k].fs >= 12 && visto[k].dentro && (k === 'barra' || rap(visto[k].ink, visto[k].bg) >= 4.5);
  if (TIPO === 'normale') { const v = !visto.apertura && !visto.barra && !visto.fine && visto.intervallo && !/·/.test(visto.intervallo.t) && errs.length === 0; console.log(v ? 'VERDE: partita normale senza etichetta, come prima' : 'ROSSO: etichetta su una partita normale'); esito = v ? 0 : 1; }
  else if (ROSSO) { const v = !visto.apertura && !visto.barra && !visto.fine && !(visto.intervallo && visto.intervallo.t.includes(ATTESO)); console.log(v ? 'rosso visto: nessuna grafica dice l\'occasione' : 'ROSSO NON VISTO'); esito = v ? 0 : 1; }
  else { const K = ['apertura', 'barra', 'intervallo', 'fine']; const manca = K.filter(k => !conOcc(k)); const male = K.filter(k => conOcc(k) && !leggibile(k));
    const ok = !manca.length && !male.length && errs.length === 0; console.log(ok ? `VERDE: «${ATTESO}» in apertura, barra, intervallo e fischio finale, leggibile a 384 px` : `ROSSO: mancano ${manca.join(',') || '-'} · illeggibili ${male.join(',') || '-'}`); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
