/* [giro 2985 · PO-3212, Antonio 26/12 «La partita 2d non si vede più tra un azione ed un altra»] IL DOPPIO TOCCO SU «GIOCA» NON SCEGLIE I MOMENTI SALIENTI.
   Col filo il tasto «Gioca» della Home sta dove subito dopo compare «Gioca solo i momenti salienti»: il secondo tocco sceglieva quel modo e il campo 2D
   restava coperto per tutta la partita. Schermi 384x758 e 360x640 col testo grande, partita vera di campionato.
   VERDE: (A) il secondo tocco, dato appena la pre-partita compare, nel punto del tasto dei salienti, non sceglie niente: la pre-partita resta;
   (B) un tocco normale su «Gioca la partita» la fa partire intera; (C) dopo ognuna delle prime due azioni il campo 2D e' in vista, senza velo, e si muove;
   (D) il secondo tocco su «Campo 2D/Salienti» appena finita l'azione non cambia modo, uno normale si'; (E) la scelta voluta dei salienti funziona ancora.
   ROSSO --rosso (__CPM_NO_G2985): A e D devono cadere. Uso: npm run tocco-doppio-2985 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
const VISTE = [[384, 758, ''], [360, 640, '30']]; const cad = {}, righe = []; const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const Q = k => `[data-cpm="${k}"]`;
const centro = (page, s) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.x + r.width / 2, r.y + r.height / 2] : null; }, s);
const tocca = async (page, s) => { const c = await centro(page, s); if (!c) return false; await page.mouse.click(c[0], c[1]); return true; };
const fino = async (page, f, ms, arg) => { try { await page.waitForFunction(f, arg, { timeout: ms, polling: 'raf' }); return true; } catch (_e) { return false; } };
/* il tocco si da' DENTRO la pagina nel fotogramma in cui la condizione si avvera (evento del mouse vero: detail 1), non a tempo: sul banco i tempi cambiano */
const arma = (page, sel, seFase) => page.evaluate(([sel, seFase]) => { window.__TD = null; const f = () => { const e = document.querySelector(sel);
  if (e && (!seFase || (window.__CPM_PHASE && window.__CPM_PHASE() === seFase))) { setTimeout(() => { const x = document.querySelector(sel) || e; const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, detail: 1, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
    const t = document.elementFromPoint(o.clientX, o.clientY); window.__TD = { su: !!(t && x.contains(t)) }; (t || x).dispatchEvent(new MouseEvent('click', o)); setTimeout(() => { const m = document.querySelector('[data-cpm="salienti476"]'); window.__TD.modo = m ? m.dataset.modo : null; window.__TD.fatto = true; }, 300); }, 120); return; } requestAnimationFrame(f); }; f(); }, [sel, seFase]);
const prova = async ([W, H, T]) => { const id = `${W}x${H}${T ? ' testo grande' : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G2985 = true; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '2'); if (t) localStorage.setItem('cpm-testo-grande', t); } catch (_e) {} }, [base, ROSSO, T]);
  const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    await fino(page, () => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('[data-cpm="gioca2794"]'); }, 60000); await sleep(1500); };
  const gioca = async () => { for (let k = 0; k < 12; k++) { if (await centro(page, Q('prepartita23'))) return true; await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /^(Chiudi|Annulla|Salta|Rimanda a dopo|Andiamo|Avanti)/i.test((q.innerText || '').trim()) && q.offsetParent); const g = document.querySelector('[data-cpm="gioca2794"]'); (x || g) && (x || g).click(); }); await fino(page, () => !!document.querySelector('[data-cpm="prepartita23"]'), 2500); } return !!(await centro(page, Q('prepartita23'))); };
  await apri(); const pg = await page.evaluate(() => { const r = document.querySelector('[data-cpm="gioca2794"]').getBoundingClientRect(); return [r.top, r.bottom].map(Math.round); });
  await arma(page, Q('solo-243')); if (!(await gioca())) { cade('non giudicato', id + ': la pre-partita non si apre'); return page.close(); }
  await fino(page, () => window.__TD, 5000); await sleep(1500);
  const td = await page.evaluate(() => window.__TD), resta = !!(await centro(page, Q('prepartita23'))); const lm = await page.evaluate(() => window.__CPM_LM166 || null);
  if (!td || !td.su) cade('non giudicato', id + ': il secondo tocco non e\' arrivato sul tasto dei salienti'); if (!resta || (lm && lm.attiva)) cade('A', `${id}: il secondo tocco ha scelto i salienti (pre-partita ${resta}, modo ${JSON.stringify(lm)})`);
  righe.push(`${id}: Gioca a y ${pg.join('-')}, pre-partita dopo il secondo tocco ${resta ? 'ancora aperta' : 'saltata'}`);
  if (ROSSO) { /* nel rosso si torna al modo intero per giudicare D */ await apri(); await gioca(); await sleep(1000); }
  await tocca(page, Q('gioca-336'));
  const st = () => page.evaluate(() => { const v = document.querySelector('[data-cpm="vista2d"] canvas'), s = document.querySelector('[data-cpm="salienti476"]'); let h = 0, verde = 0; if (v && v.width) { const d = v.getContext('2d').getImageData(v.width / 3 | 0, 0, v.width / 3 | 0, v.height)/* il terzo centrale: a 360 px col testo grande il campo e' stretto e ai lati c'e' il pubblico */.data; let n = 0; for (let i = 0; i < d.length; i += 4 * 61) { n++; if (d[i + 1] > d[i] + 15 && d[i + 1] > d[i + 2] + 5) verde++; h = (h * 31 + d[i] + 3 * d[i + 1]) | 0; } verde = Math.round(100 * verde / n); }
    return { f: window.__CPM_PHASE && window.__CPM_PHASE(), v: !!v, velo: !!document.querySelector('[data-cpm="solo-166-velo"]'), verde, h, modo: s && s.dataset.modo }; });
  /* avanza: salta l'ingresso, sceglie la prima giocata, chiude l'esito */
  const passo = () => page.evaluate(() => { const vis = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled); const f = window.__CPM_PHASE && window.__CPM_PHASE(), T = e => (e.innerText || '').trim(); let x = vis.find(e => /^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Continua|Avanti)/i.test(T(e))); if (!x && f === 'hl_choose') x = vis.find(e => /rischi|sicura/i.test(T(e))); if (x) x.click(); });
  let azioni = 0, viste = 0, ultima = 0, prima = '', t0 = Date.now(); let d = null;
  /* il riquadro del mister (una scelta a tempo) copre il campo per disegno: si risponde e si guarda dopo */
  const mister = () => page.evaluate(() => { const f = document.querySelector('[data-cpm="finestra230"]'); if (!f) return false; const x = f.querySelector('button'); if (x) x.click(); return true; });
  while (Date.now() - t0 < 150000 && viste < 2) { const s = await st(); if (await mister()) { await sleep(600); continue; }
    if (s.f === 'hl_intro' && prima !== 'hl_intro') { azioni++; if (azioni === 1 && !d) { d = 1; await arma(page, Q('salienti476'), 'playing'); } }
    if (d === 1) { const t = await page.evaluate(() => window.__TD); if (t && t.fatto) { d = 2; righe.push(`${id}: secondo tocco a fine azione, modo ${t.modo}`); if (!t.su) cade('non giudicato', id + ': il secondo tocco a fine azione non e\' arrivato sul tasto');
      if (t.modo === 'salienti') { cade('D', `${id}: il secondo tocco a fine azione ha messo i salienti`); await sleep(800); await page.evaluate(() => { const e = document.querySelector('[data-cpm="salienti476"]'); if (e) e.click(); }); await sleep(200); } } }
    if (s.f === 'playing' && azioni > ultima && d === 2) { await sleep(300);
      const h = new Set(); let ok = 0, n = 0; for (let k = 0; k < 6; k++) { const q = await st(); if (q.f !== 'playing' || await mister()) break; n++; if (q.v && !q.velo && q.verde > 20) ok++; h.add(q.h); await sleep(150); }
      if (n < 2) { prima = 'hl_'; continue; } ultima = azioni; if (ok < n || h.size < 2) cade('C', `${id}: dopo l'azione ${azioni} campo in vista ${ok}/${n}, disegni diversi ${h.size}`); viste++; righe.push(`${id}: dopo l'azione ${azioni} campo 2D in vista ${ok}/${n}, disegni diversi ${h.size}`); }
    prima = s.f; if (s.f === 'ended') break; await passo(); await sleep(250); }
  if (d !== 2) cade('non giudicato', id + ': secondo tocco a fine azione mai dato'); if (viste < 2) cade('non giudicato', `${id}: gioco fluido visto dopo ${viste} azioni su 2`);
  if (!ROSSO) { await apri(); await gioca(); await sleep(1000); await tocca(page, Q('solo-243')); await sleep(1500); const v = await page.evaluate(() => window.__CPM_LM166); if (!(v && v.attiva)) cade('E', `${id}: la scelta voluta dei salienti non vale ${JSON.stringify(v)}`); }
  await page.close(); };
await Promise.all(VISTE.map(v => prova(v).catch(e => cade('errori', v.join('x') + ': ' + String(e.message).slice(0, 160)))));
await b.close(); srv.close(); righe.forEach(r => console.log('  ' + r)); for (const k in cad) console.log(`  ${k}: ${cad[k].join(' · ')}`);
const N = cad['non giudicato'] || cad.errori, ok = ROSSO ? !N && !!cad.A && !!cad.D && !cad.C : !Object.keys(cad).length;
console.log(ok ? `✅ PASS tocco-doppio-2985 ${ROSSO ? 'ROSSO: A e D cadono come devono' : 'VERDE: il doppio tocco non copre il campo 2D'}` : `❌ FAIL tocco-doppio-2985 ${ROSSO ? 'ROSSO' : 'VERDE'}`); process.exit(ok ? 0 : 1);
