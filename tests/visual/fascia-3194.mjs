#!/usr/bin/env node
/* [giro 3194 · PO-3421, Antonio 28/12 «Il box momenti salienti deve altezza fissa, con i testi più lunghi fa effetto scalino»] GUARDIANO.
   Partita vera a soli momenti salienti, 360x640, 384x758, 412x915 e 375x812 col testo del telefono al 200%, piu' 360x640 col testo grande del gioco.
   A ogni fotogramma si leggono fascia, campo e tasto «Torna al campo»; intanto il banco fa passare le frasi piu' lunghe (titolo di scena, panchina, corta).
   VERDE: nessuno dei tre si sposta o cambia misura di piu' di 1 px, e nessuna frase esce dalla fascia. ROSSO --rosso (__CPM_NO_G3194): la fascia cambia altezza.
   Uso: npm run fascia-3194 [CPM_FOTO=<cartella>] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO;
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
const FRASI = ['Si va al prossimo momento', 'Sei in panchina: la partita scorre veloce fino al tuo ingresso', 'Sotto di quattro gol all\'88\' · 11 contro 10: Wojciechowski-Sant\'Anna cerca il tiro da fuori area', 'Eccolo: tocca a te'];
const guai = [], nong = [];
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
for (const [W, H, T, TSA] of [[360, 640], [384, 758], [412, 915], [360, 640, '30'], [375, 812, null, 200]]) { const id = `${W}x${H}${T ? ' testo grande' : ''}${TSA ? ' testo ' + TSA + '%' : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(page);
  page.on('pageerror', e => guai.push(id + ' errore: ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, t, tsa]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G3194 = true;
    if (tsa) addEventListener('DOMContentLoaded', () => { const e = document.createElement('style'); e.textContent = `html,body{-webkit-text-size-adjust:${tsa}%!important;text-size-adjust:${tsa}%!important}`; document.head.appendChild(e); });
    try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', t); } catch (_e) {} }, [base, ROSSO, T, TSA]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  for (let k = 0; k < 80; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) { await sleep(1000); break; } await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="passo2794"],[data-cpm="cta2794"]'); if (x) { x.click(); return true; } try { window.__CPM_CAREER.playMatch(); } catch (e) {} }); await sleep(500); }
  await premi('^Gioca solo i momenti salienti');
  await page.evaluate(F => { const S = window.__F3194 = { n: 0, R: {}, fuori: {}, viste: {} }; let i = 0, t0 = 0;
    const giro = () => { requestAnimationFrame(giro); const v = document.querySelector('[data-cpm="solo-166-velo"]'); if (!v || (window.__CPM_PHASE && window.__CPM_PHASE() !== 'playing')) return; const ora = performance.now(); if (ora - t0 > 320) { t0 = ora; window.__CPM_FASCIA3194 = F[i++ % F.length]; }
      S.n++; const q = v.getBoundingClientRect(), t = v.innerText; const f = F.find(x => t.includes(x)); if (f) S.viste[f] = (S.viste[f] || 0) + 1;
      if (v.scrollHeight > v.clientHeight + 1 || [...v.querySelectorAll('div,span')].some(e => { const r = e.getBoundingClientRect(); return r.bottom > q.bottom + 1 || r.top < q.top - 1; })) S.fuori[f || 'gol'] = (S.fuori[f || 'gol'] || 0) + 1;
      for (const [k, e] of [['fascia', v], ['campo', document.querySelector('[data-cpm="campo2d"]')], ['tasto', document.querySelector('[data-cpm="salienti476"]')]]) { if (!e) continue; const r = e.getBoundingClientRect(); const z = S.R[k] = S.R[k] || { a: [1e9, 1e9], b: [-1e9, -1e9] }; [r.top, r.bottom].forEach((x, i) => { z.a[i] = Math.min(z.a[i], x); z.b[i] = Math.max(z.b[i], x); }); } };
    requestAnimationFrame(giro); }, FRASI);
  const t0 = Date.now(); let S = null, foto = 0;
  while (Date.now() - t0 < 110000) { S = await page.evaluate(() => window.__F3194); if (S.n > 60 && FRASI.every(f => (S.viste[f] || 0) >= 3)) break;
    if (FOTO && foto < 1 && await page.evaluate(F => { const v = document.querySelector('[data-cpm="solo-166-velo"]'); return !!v && v.innerText.includes(F); }, FRASI[2])) { foto++; await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${id.replace(/\W+/g, '-')}.png` }); }
    const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); await premi(f === 'hl_choose' ? 'rischi|sicura' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(60); if (f === 'ended') break; }
  const viste = FRASI.filter(f => (S.viste[f] || 0) >= 2).length; if (S.n < 30 || viste < FRASI.length || !S.R.fascia || !S.R.campo || !S.R.tasto) nong.push(`${id}: fotogrammi ${S.n}, frasi viste ${viste}/${FRASI.length}`);
  const mossa = Object.entries(S.R).map(([k, z]) => [k, Math.max(z.b[0] - z.a[0], z.b[1] - z.a[1])]);
  console.log(`  ${id}: ${S.n} fotogrammi · frasi ${viste}/${FRASI.length} · alta ${S.R.fascia ? Math.round(S.R.fascia.b[1] - S.R.fascia.a[0]) : '-'} · spostamenti ${mossa.map(([k, d]) => k + ' ' + d.toFixed(1)).join(', ')} · testo fuori ${JSON.stringify(S.fuori)}`);
  for (const [k, d] of mossa) if (d > 1) guai.push(`${id}: ${k} si sposta di ${d.toFixed(1)} px`); if (Object.keys(S.fuori).length) guai.push(`${id}: testo fuori dalla fascia`);
  await page.close(); }
await b.close(); srv.close(); guai.forEach(g => console.log('  ' + g)); nong.forEach(g => console.log('  non giudicato: ' + g));
const ok = !nong.length && (ROSSO ? guai.some(g => /fascia si sposta/.test(g)) : !guai.length);
console.log(`${ok ? '✅ PASS' : '❌ FAIL'} fascia-3194 ${ROSSO ? 'ROSSO' + (ok ? ': la fascia cambia altezza come prima' : ' non cade') : 'VERDE' + (ok ? ': la fascia dei momenti salienti sta ferma' : '')}`); process.exit(ok ? 0 : 1);
