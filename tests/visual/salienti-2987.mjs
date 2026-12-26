/* [giro 2987 · PO-3214, Antonio 26/12 «La partita 2d non si vede più tra un azione ed un altra»] DAI MOMENTI SALIENTI SI TORNA AL CAMPO SENZA CERCARE.
   Partita vera di campionato avviata con «Gioca solo i momenti salienti», col dito, a 384x758, 384x853 e 360x640 col testo grande.
   [giro 2989 · PO-3216, Antonio 26/12 14:39 «Il campo 2D nello sfondo non si vedeva proprio»] VERDE: (A) scritta e «Torna al campo» stanno in una fascia
   sotto il campo: tasto alto almeno 48 px, intero, non coperto, non sopra la scritta; il campo finisce dove comincia la fascia e il suo centro e' a piena
   luce (nessun velo sopra); (B) toccato col dito il tasto toglie la fascia e il campo resta; (C) la partita dopo, avviata con «Gioca la partita», non e'
   a soli salienti: la scelta non resta; (D) i minuti non corrono mentre lo stacco nero e' chiuso (opacita' > 0,5), al piu' 1 per tratto: prima un tratto
   corto passava tutto sotto il nero e il campo non compariva mai. ROSSO --rosso (__CPM_NO_G2989 e __CPM_NO_G2987): A e D cadono. Uso: npm run salienti-2987 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO;
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
const cad = {}, righe = []; const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const prova = async ([W, H, T]) => { const id = `${W}x${H}${T ? ' testo grande' : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) { window.__CPM_NO_G2987 = true; window.__CPM_NO_G2989 = true; }
    { let m0 = null, buio = 0; window.__BUIO = []; const giro = () => { requestAnimationFrame(giro); const v = document.querySelector('[data-cpm="solo-166-velo"]'); if (!v) { if (m0 != null) window.__BUIO.push(buio); m0 = null; buio = 0; return; } const m = window.__CPM_CLOCK(), n = document.querySelector('[data-cut758]'); if (m0 != null && m > m0 && n && +getComputedStyle(n).opacity > .5) buio += m - m0; m0 = m; }; requestAnimationFrame(giro); }
    try { localStorage.setItem('cpm-v3', JSON.stringify(s)); if (t) localStorage.setItem('cpm-testo-grande', t); } catch (_e) {} }, [base, ROSSO, T]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    for (let k = 0; k < 60; k++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) { await sleep(1000); return true; } await premi('^Continua') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(800); } return false; };
  const passo = async () => { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); await premi(f === 'hl_choose' ? 'rischi|sicura' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); };
  const stato = () => page.evaluate(() => { const v = document.querySelector('[data-cpm="solo-166-velo"]'), t = document.querySelector('[data-cpm="salienti476"]'), f = window.__CPM_PHASE && window.__CPM_PHASE(); const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
    let su = false, r = null; if (t) { r = R(t); const q = document.elementFromPoint((r[0] + r[2]) / 2, (r[1] + r[3]) / 2); su = !!(q && t.contains(q)); }
    return { f, velo: v ? [...v.children].map(R) : null, r, su, testo: t ? t.innerText.trim() : null, campo: !!document.querySelector('[data-cpm="vista2d"] canvas'), fascia: v ? R(v) : null, tela: (c => c ? R(c) : null)(document.querySelector('[data-cpm="campo2d"]')), buio: window.__BUIO }; });
  if (!(await apri())) { cade('non giudicato', id + ': la pre-partita non si apre'); return page.close(); }
  if (FOTO) await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${W}x${H}-scelta.png` });
  await premi('^Gioca solo i momenti salienti'); let s = null; const t0 = Date.now();
  while (Date.now() - t0 < 150000) { s = await stato(); if (s.f === 'playing' && s.velo && s.r) break; s = null; await passo(); await sleep(60); }
  if (!s) { cade('non giudicato', id + ': velo mai visto'); return page.close(); }
  if (FOTO) await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${W}x${H}-velo.png` });
  const [x0, y0, x1, y1] = s.r, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sopra = s.velo.some(q => q[0] < x1 && q[2] > x0 && q[1] < y1 && q[3] > y0);
  righe.push(`${id}: «${s.testo}» in ${s.r.join(',')}, coperto ${!s.su}, sopra la scritta ${sopra}`);
  if (!/Torna al campo/.test(s.testo) || !s.tela || s.fascia[1] < H * .65 || s.tela[3] > s.fascia[1] + 2 || s.tela[3] - s.tela[1] < H * .5 || y1 - y0 < 48 || x0 < 0 || x1 > W || !s.su || sopra) cade('A', `${id}: campo coperto o tasto non chiaro («${s.testo}» ${s.r.join(',')} · fascia ${s.fascia.join(',')} · campo ${(s.tela || []).join(',')})`);
  { const t9 = Date.now(); let q = s; while (Date.now() - t9 < 100000 && q.buio.length < 3) { await passo(); await sleep(60); q = await stato(); if (q.f === 'ended') break; }
    righe.push(`${id}: minuti passati sotto il nero, tratto per tratto: ${q.buio.join(' ')}`); if (q.buio.length < 2) cade('non giudicato', id + ': meno di due tratti'); else if (Math.max(...q.buio) > 1) cade('D', `${id}: ${Math.max(...q.buio)} minuti passati sotto il nero`);
    while (Date.now() - t9 < 160000) { q = await stato(); if (q.f === 'playing' && q.velo && q.r) break; await passo(); await sleep(60); } if (!q.r) { cade('non giudicato', id + ': fascia non ritrovata'); return page.close(); } s = q; }
  await page.touchscreen.tap((s.r[0] + s.r[2]) / 2, (s.r[1] + s.r[3]) / 2); let ok = false; const t1 = Date.now(); while (Date.now() - t1 < 90000) { const q = await stato(); if (q.f === 'playing') { if (!q.velo && q.campo) { ok = true; break; } if (q.velo && q.r && Date.now() - t1 > 3000) { await page.touchscreen.tap((q.r[0] + q.r[2]) / 2, (q.r[1] + q.r[3]) / 2); } } else await passo(); await sleep(150); }
  if (!ok) cade('B', id + ': il tocco non ha riportato il campo'); else if (FOTO) { await sleep(500); await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${W}x${H}-campo.png` }); }
  if (!ROSSO) { await apri(); await premi('^Gioca la partita'); const t2 = Date.now(); let q = null; while (Date.now() - t2 < 90000) { q = await stato(); if (q.f === 'playing') break; await passo(); await sleep(100); } await sleep(400); q = await stato(); if (q.f !== 'playing') cade('non giudicato', id + ': la seconda partita non arriva in campo'); else if (q.velo || !q.campo) cade('C', id + ': la partita dopo parte senza campo'); }
  await page.close(); };
await Promise.all([[384, 758, ''], [384, 853, ''], [360, 640, '30']].map(v => prova(v).catch(e => cade('errori', v.join('x') + ': ' + String(e.message).slice(0, 160)))));
await b.close(); srv.close(); righe.forEach(r => console.log('  ' + r)); for (const k in cad) console.log(`  ${k}: ${cad[k].join(' · ')}`);
const N = cad['non giudicato'] || cad.errori, ok = ROSSO ? !N && cad.A && cad.A.length === 3 && cad.D && !cad.B : !Object.keys(cad).length;
console.log(ok ? `✅ PASS salienti-2987 ${ROSSO ? 'ROSSO: A e D cadono come devono' : 'VERDE: nei salienti il campo si vede e si torna con un tasto chiaro'}` : `❌ FAIL salienti-2987 ${ROSSO ? 'ROSSO' : 'VERDE'}`); process.exit(ok ? 0 : 1);
