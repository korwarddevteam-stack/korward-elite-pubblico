/* [giro 2810 · PO-3037/3038] «ATTRIBUTI» E «STORIA E TROFEI» DEL FILO. Quattro salvataggi (primo giorno, Primavera, inizio stagione 6, stagione 12 con 18
   trofei e 35 anni) a 384x758, 412x915 e 384x758 col testo grande.
   VERDE: (A) le due pagine stanno in una schermata senza scorrere (col testo grande si ammette di scorrere al massimo un quarto di schermo) e la prossima
   mossa non le copre; (B) Attributi mostra gli otto valori del salvataggio; (C) la bacheca viene prima delle porte e conta i trofei veri; (D) ogni porta
   della Storia apre una pagina piena, col suo titolo, e «‹ Storia» torna indietro; (E) nessun pezzo del Profilo si perde: quello che nessuna pagina
   nomina e' un elenco vuoto; (F) tasti da 44 px, niente scorrimento di lato, niente errori. ROSSO CPM_ROSSO=1 (filo spento): il Profilo e' la colonna di
   prima, senza un pezzo di queste pagine. CPM_FOTO=<cartella>: foto di ogni pagina; CPM_SOLO=<n>: una sola combinazione. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO;
const leggi = (n, f) => { const j = JSON.parse(fs.readFileSync(new URL(`./fixtures/${n}.json`, import.meta.url))), s = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; s.player.coachPactSeason = s.player.season; s.player.tutorialDone = true; if (f) f(s.player); return s; };
const CASI = [['primo-giorno', leggi('primo-giorno-1644')], ['primavera', leggi('save-c177-s1w15')], ['stagione-6', leggi('save-1543-inizio-st6')], ['stagione-12', leggi('save-190-s12-ovr93', p => { p.age = 35; })]];
const VISTE = [[384, 758, ''], [412, 915, ''], [384, 758, '30']], cad = {}, righe = [];
const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
let lavori = VISTE.flatMap(v => CASI.map(c => [v, c])); if (process.env.CPM_SOLO) lavori = [lavori[+process.env.CPM_SOLO]]; let i = 0, porte = 0;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const guarda = page => page.evaluate(() => { const q = s => document.querySelector(s), sc = q('.cpm-scroll'), R = e => e && e.getBoundingClientRect(), corpo = q('[data-cpm="attributi2810"],[data-cpm="storia2810"],[data-cpm="vista2810"]'), g = R(q('[data-cpm="barra2794"]')), rc = R(corpo);
  return { titolo: ((q('[data-cpm="testa2794"] span span') || {}).textContent || '').trim(), dietro: ((q('[data-cpm="dietro2794"]') || {}).textContent || '').trim(), vista: corpo && (corpo.dataset.vista || corpo.dataset.cpm), sotto: rc && g ? Math.round(rc.bottom - g.top) : null, testo: corpo ? corpo.innerText.trim().length : 0, cima: sc ? sc.scrollTop : 0,
    attr: Object.fromEntries([...document.querySelectorAll('[data-attr2810]')].map(e => [e.dataset.attr2810, +e.querySelector('.cpm-num').textContent])), cresce: document.querySelectorAll('[data-cresce="1"]').length,
    bacheca: R(q('[data-cpm="bacheca2810"]')) && R(q('[data-cpm="bacheca2810"]')).top, trofei: (q('[data-cpm="bacheca2810"] .cpm-num') || {}).textContent, griglia: R(q('[data-cpm="storia2810"] [data-cpm="porte2794"]')) && R(q('[data-cpm="storia2810"] [data-cpm="porte2794"]')).top,
    porte: corpo ? [...corpo.querySelectorAll('[data-porta]')].map(e => e.dataset.porta) : [], bassi: corpo ? [...corpo.querySelectorAll('button')].filter(e => R(e).height > 2 && R(e).height < 43.5).map(e => e.textContent.trim().slice(0, 24) + ' ' + Math.round(R(e).height)) : [],
    lato: document.documentElement.scrollWidth - innerWidth, tagliati: corpo ? [...corpo.querySelectorAll('[data-porta] span,[data-attr2810] span')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0).map(e => e.textContent.trim().slice(0, 24)) : [], pezzi: window.__CPM_V2810 }; });
const tocca = async (page, s) => { await page.evaluate(s => document.querySelector(s).click(), s); await sleep(450); };
const scheda = (page, k) => page.evaluate(k => { const e = document.querySelectorAll('.cpm-nav-tabs button')[k]; if (e) e.click(); }, k);
const op = async () => { while (i < lavori.length) { const [[W, H, T], [nome, save]] = lavori[i++], id = `${nome} ${W}x${H}${T ? ' grande' : ''}`, p = save.player;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('F', id + ': errore ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_V2810 = {}; if (!r) window.__CPM_G2794 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); } catch (e) {} }, [save, ROSSO, T]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button'); }, null, { timeout: 60000, polling: 300 });
  await sleep(2500); const foto = async n => { if (FOTO) await page.screenshot({ path: `${FOTO}/${nome}-${W}${T ? 'g' : ''}-${n}.png` }); };
  if (ROSSO) { await page.evaluate(() => { const e = [...document.querySelectorAll('.cpm-nav-tabs button')].find(x => /Carriera|Profilo/i.test(x.textContent)); if (e) e.click(); }); await sleep(900);
    const n = await page.evaluate(() => [document.querySelectorAll('[data-cpm*="2810"],[data-porta]').length, document.querySelectorAll('[data-gruppo235]').length]); if (n[0]) cade('spento', `${id}: ${n[0]} pezzi nuovi`); if (n[1] < 4) cade('spento', `${id}: colonna di prima con ${n[1]} gruppi`); righe.push(`  ${id}: ${n[1]} gruppi`); await page.close(); continue; }
  const giudica = async (dove, unica) => { const m = await guarda(page), qui = id + ' · ' + dove; if (m.lato > 1) cade('F', `${qui}: scorre di lato ${m.lato}`); if (unica && m.bassi.length) cade('F', `${qui}: bassi ${m.bassi}`); if (m.tagliati.length) cade('F', `${qui}: tagliati ${m.tagliati}`);
    if (m.cima > 2) cade('D', `${qui}: si apre gia' scorsa di ${m.cima}`); if (unica && !(m.sotto != null && m.sotto <= (T ? H / 4 : 0))) cade('A', `${qui}: ${m.sotto} px sotto la prossima mossa`); await foto(dove.replace(/\W+/g, '-')); return m; };
  await scheda(page, 1); await sleep(500); await tocca(page, '[data-porta="attributi"]'); let m = await giudica('attributi', 1); const sA = m.sotto;
  if (m.titolo !== 'Attributi' || !/Tu/.test(m.dietro)) cade('D', `${id}: attributi «${m.titolo}» «${m.dietro}»`); for (const k in p.stats) if (m.attr[k] !== Math.round(p.stats[k])) cade('B', `${id}: ${k} ${m.attr[k]} invece di ${p.stats[k]}`);
  if (Object.keys(m.attr).length !== 8 || m.cresce < 2) cade('B', `${id}: ${Object.keys(m.attr).length} valori, ${m.cresce} in crescita`);
  if (m.pezzi.resto && m.pezzi.resto.length) cade('E', `${id}: senza pagina ${m.pezzi.resto}`);
  if (m.porte.includes('ruolo')) { await tocca(page, '[data-porta="ruolo"]'); m = await giudica('posto'); if (m.testo < 20 || !/Attributi/.test(m.dietro)) cade('D', `${id}: posto ${m.testo} «${m.dietro}»`); await tocca(page, '[data-cpm="dietro2794"]'); } else cade('D', id + ': manca il posto in squadra');
  await tocca(page, '[data-cpm="dietro2794"]'); await tocca(page, '[data-porta="profilo"]'); m = await giudica('storia', 1); const sS = m.sotto, nT = (p.trophies || []).length;
  if (!(m.bacheca < m.griglia) || (nT && +m.trofei !== nT)) cade('C', `${id}: bacheca ${m.bacheca} porte ${m.griglia} trofei ${m.trofei}/${nT}`);
  if (nT && !m.porte.includes('trofei')) cade('C', id + ': la bacheca non si apre'); if ((p.proStatus === 'pro' && p.age >= 32) !== m.porte.includes('ritiro')) cade('E', id + ': fine carriera'); const P = m.porte;
  for (const k of P) { await tocca(page, `[data-porta="${k}"]`); const d = await giudica('storia ' + k); porte++; if (d.vista !== k || d.testo < 20 /* senza emoji (giro 2797) la pagina Tifosi ne ha 23 */ || !d.titolo || !/Storia/.test(d.dietro)) cade('D', `${id}: ${k} → ${d.vista}, ${d.testo} caratteri, «${d.titolo}», «${d.dietro}»`); await tocca(page, '[data-cpm="dietro2794"]'); }
  righe.push(`  ${id}: attributi ${sA}, storia ${sS} px rispetto alla prossima mossa · porte ${P.join(' ')}`); await page.close(); } };
await op1(); async function op1() { if (process.env.CPM_SOLO) return op(); await Promise.all([op(), sleep(20000).then(op)]); }
await b.close(); srv.close(); righe.sort().forEach(x => console.log(x)); for (const k in cad) [...new Set(cad[k])].slice(0, 14).forEach(t => console.log(`  ✗ ${k} ${t}`));
const ok = !Object.keys(cad).length && righe.length === lavori.length && (ROSSO || porte > 5);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] profilo-2810: ${ok ? (ROSSO ? 'spento = il Profilo di prima' : `VERDE · ${porte} porte`) : 'NO'}`); process.exit(ok ? 0 : 1);
