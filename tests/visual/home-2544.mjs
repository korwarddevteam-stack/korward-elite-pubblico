/* [giri 2544-2548 · PO-2771…2775, Antonio 25/12 «facilità di manovra, fruibilità, usabilità… molto semplice e guidata»] HOME GUIDATA.
   Cinque salvataggi veri (Primavera sett. 15 da vivere e vissuta, pro partita chiave, pro sett. 35 senza partita, primo giorno) a 384x758 col testo
   normale e a 360x640 col testo 30.
   VERDE: (A) il tasto principale sta sopra il salto; (B) la guida a passi c'e', un solo passo «adesso», quello giusto; (C) nel riquadro della partita
   e in quello del salto nessun tasto spento in vista, e finche' «Simula» non serve il principale prende la larghezza; (D) il principale (o la sua
   barra fissa) e' tutto in vista appena aperta la Home, a 384x758 quello vero; (E) niente «W.35 → W.36» ne' «SETTIMANA n DI 38»; (F) «Calendario»
   alto almeno 44 px; nessun errore di pagina, nessuno scorrimento di lato. ROSSO CPM_ROSSO=1 (__CPM_NO_G2544): almeno A, B, C ed E cadono. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.argv.includes('--rosso');
const leggi = n => { const j = JSON.parse(fs.readFileSync(new URL(`./fixtures/${n}.json`, import.meta.url))); return j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; };
const con = (n, f) => { const s = leggi(n); s.player.coachPactSeason = s.player.season; if (f) f(s.player); return s; };
const CASI = [
  ['primo giorno', con('primo-giorno-1644'), 'Apertura', true],
  ['Primavera da vivere', con('save-c177-s1w15'), 'Settimana', true],
  ['Primavera vissuta', con('save-c177-s1w15', p => { p.weekLived = true; }), 'Partita', true],
  ['partita chiave', con('save-1540-partita-chiave'), 'Partita', true],
  ['settimana senza partita', con('save-1541-sett35'), 'Settimana 36', false],
];
const VISTE = [[384, 758, ''], [360, 640, '30']];
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); const cad = {}, righe = [];
const cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const lavori = VISTE.flatMap(v => CASI.map(c => [v, c])); let i = 0;
const op = async () => { while (i < lavori.length) { const [[W, H, T], [nome, save, passo, gara]] = lavori[i++]; const id = `${nome} ${W}x${H}${T ? ' testo ' + T : ''}`;
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => cade('errori', id + ': ' + String(e.message).slice(0, 120)));
  await page.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2544 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-hl-tips', '9'); } catch (e) {} }, [save, ROSSO, T]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-scroll [data-cpm="avanza23"]'); }, null, { timeout: 90000, polling: 500 }).catch(() => {});
  await sleep(3000);
  const m = await page.evaluate(() => { const q = s => document.querySelector(s), vis = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? r : null; };
    const nav = q('.cpm-nav-bar'), st = nav && (nav.querySelector('.cpm-nav-strisce') || nav), fondo = st ? st.getBoundingClientRect().top : innerHeight;
    const a = vis(q('.cpm-scroll [data-cpm="avanza23"]')), sal = vis(q('[data-cpm="salta163"]')), card = vis(q('[data-cpm="prossima-v2"]')), bar = vis(q('[data-cpm="gioca1939"]')), sim = vis(q('[data-cpm="simula-v2"]'));
    const li = [...document.querySelectorAll('[data-cpm="passi2545"] li')], ora = li.filter(x => x.dataset.st === 'ora');
    const cal = card && [...q('[data-cpm="prossima-v2"]').querySelectorAll('button')].find(x => /^Calendario/.test(x.innerText || ''));
    const sc = q('.cpm-scroll');
    return { a: a && [a.top, a.bottom, a.width], sal: sal && sal.top, card: card && card.width, bar: bar && [bar.top, bar.bottom], sim: !!sim, fondo, passi: li.length, ora: ora.map(x => (x.children[1].innerText || '').trim()), passiVisti: !!vis(li[0]),
      spenti: [...document.querySelectorAll('[data-cpm="prossima-v2"] button, [data-cpm="corsa163"] button')].filter(x => x.disabled && vis(x)).map(x => (x.innerText || '').replace(/\s+/g, ' ').slice(0, 40)),
      cal: cal ? cal.getBoundingClientRect().height : null, crit: ((sc && sc.innerText) || '').match(/W\.\d+ → W\.\d+|settimana \d+ di 38/i), lato: document.documentElement.scrollWidth - innerWidth }; });
  if (!m.a) { cade('D', id + ': tasto principale assente'); await page.close(); continue; }
  if (m.sal != null && !(m.a[0] < m.sal)) cade('A', id + ': il salto sta sopra il tasto principale');
  if (!(m.passi >= 2 && m.passiVisti && m.ora.length === 1 && m.ora[0] === passo)) cade('B', `${id}: passi ${m.passi}, adesso ${JSON.stringify(m.ora)} (atteso «${passo}»)`);
  if (m.spenti.length) cade('C', id + ': spenti in vista ' + JSON.stringify(m.spenti));
  if (gara && !m.sim && !(m.a[2] >= m.card * 0.8)) cade('C', id + ': principale stretto');
  const intero = r => r && r[0] >= 0 && r[1] <= m.fondo + 1;
  if (!(H >= 758 ? intero(m.a) : intero(m.a) || intero(m.bar))) cade('D', `${id}: principale ${JSON.stringify(m.a.map(Math.round))}, fondo utile ${Math.round(m.fondo)}`);
  if (m.crit) cade('E', id + ': «' + m.crit[0] + '»');
  if (gara && !(m.cal >= 44)) cade('F', `${id}: Calendario ${m.cal}`);
  if (m.lato > 1) cade('lato', id + ': ' + m.lato);
  righe.push(`  ${id}: principale ${Math.round(m.a[0])}-${Math.round(m.a[1])} / ${Math.round(m.fondo)}${m.bar ? ' (barra)' : ''} · adesso «${m.ora.join()}» · Simula ${m.sim ? 'in vista' : 'no'}`);
  await page.close(); } };
await Promise.all([op(), op(), op()]); await b.close(); srv.close();
righe.sort().forEach(x => console.log(x)); for (const k in cad) cad[k].forEach(t => console.log(`  ✗ ${k} ${t}`));
const ok = ROSSO ? ['A', 'B', 'C', 'E'].every(k => cad[k]) && !cad.errori : !Object.keys(cad).length && righe.length === lavori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] home-2544: ${ok ? (ROSSO ? 'cade dove deve' : 'VERDE') : 'NO'}`); process.exit(ok ? 0 : 1);
