#!/usr/bin/env node
/* [giro 2760 · PO-2987, Antonio 25/12 «Il vai al prossimo momento deve essere in testa sempre agli eventi, oppure con una freccettina a destra
   ... per far capire che vai avanti nel tempo, in sovrapposizione»] GUARDIANO freccia-2760.
   Salvataggi veri, a 384x758 e a 360x640 col testo grande (30). Per ogni momento della carriera:
   VISTA   in ogni scheda la freccia e' nella meta' destra e nella parte bassa, intera nello schermo, almeno 44x44, toccabile in cinque punti, a quattro altezze della
           pagina; non copre e non e' coperta da nessun tasto della barra; il tasto del salto non e' ripetuto nella pagina; la scritta ci sta.
   LIBERA  tocco = conferma con la settimana d'arrivo; Annulla la chiude; «Simula fino...» fa partire la corsa e la freccia lascia il posto a «Ferma».
   PAUSA   la freccia lo scrive («Prima gioca», «Prima avvia»...), il tocco dice il motivo per intero e non fa partire niente.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G2760): il tasto torna una card nella pagina. CPM_FOTO=1 foto in out/freccia-2760/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = !!process.env.CPM_FOTO, OUT = new URL('./out/freccia-2760/', import.meta.url).pathname;
if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const CASI = [
  ['libera', 'save-1530-prima-della-corsa.json', null, null],
  ['libera-pro', 'save-1541-sett35.json', null, null],
  ['chiave', 'save-1457-sett5-chiave.json', /prima gioca/i, /gioca/i],
  ['chiamata', 'save-1458-chiamata.json', /prima gioca/i, /prima squadra/i],
  ['inizio', 'save-1531-inizio-stagione.json', /prima avvia/i, /avvia/i],
  ['senza', 'save-1541-sett35.json', /prima firma/i, /squadra/i, { contractExpired: true, contract: { duration: 0, wage: 0 }, pausa913: null }],
].filter(c => !process.env.CPM_CASO || process.env.CPM_CASO.split(',').includes(c[0]));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), esiti = [], errori = [];
const add = (k, ok, d) => { esiti.push(ok); console.log(`  [${ok ? 'OK ' : 'NO '}] ${k} — ${d}`); };
const aspetta = async (p, f, a, ms = 9000) => { try { await p.waitForFunction(f, a, { timeout: ms }); return true; } catch (e) { return false; } };
const guarda = p => p.evaluate(() => { const f = document.querySelector('.cpm-freccia2760'); const doppi = [...document.querySelectorAll('[data-cpm="salta163-tasto"]')].filter(x => x !== f && x.offsetParent).length;
  if (!f) return { c: false, doppi }; const r = f.getBoundingClientRect(), W = innerWidth, H = innerHeight, mio = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && (e === f || f.contains(e)); };
  const punti = [[.5, .5], [.15, .2], [.85, .2], [.15, .8], [.85, .8]].map(([a, c]) => mio(r.left + r.width * a, r.top + r.height * c));
  const urta = [...document.querySelectorAll('.cpm-nav-bar button')].filter(x => x !== f && x.offsetParent).filter(x => { const q = x.getBoundingClientRect(); return Math.min(q.right, r.right) - Math.max(q.left, r.left) > 1 && Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 1; }).map(x => x.innerText.slice(0, 18));
  const t = f.querySelector('[data-cpm="freccia2760-testo"]'), g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect();
  return { c: true, doppi, stato: f.dataset.g2760, testo: t.innerText.replace(/\s+/g, ' '), nome: f.getAttribute('aria-label') || '', x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
    dentro: r.left > W / 2 && r.right <= W && r.top > H * .55 && r.bottom <= H, punti: punti.filter(Boolean).length, urta, ci: q.left >= r.left && q.right <= r.right && q.top >= r.top && q.bottom <= r.bottom }; });
for (const [w, h, testo] of [[384, 758, ''], [360, 640, '30']]) for (const [nome, fix, corto, lungo, patch] of CASI) {
  const T = `${w} ${nome}`, S = JSON.parse(fs.readFileSync(new URL('./fixtures/' + fix, import.meta.url))), P = S['cpm-v3'] || S, save = { ...(typeof P === 'string' ? JSON.parse(P) : P), ...(patch || {}) };
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(p); p.on('pageerror', e => errori.push(T + ': ' + String(e.message).slice(0, 140)));
  await p.addInitScript(([s, r, t]) => { window.__CPM_GLB = false; window.__CPM_G2760 = 1; if (r) window.__CPM_NO_G2760 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-hl-tips', '9'); } catch (e) {} }, [save, ROSSO, testo]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await aspetta(p, () => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, 90000); await sleep(800);
  await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await aspetta(p, () => !!document.querySelector('[data-cpm="salta163-tasto"]'), null, 40000); await sleep(3000);
  if (patch) { await p.evaluate(s => { try { window.__CPM_CAREER.patch(s); } catch (e) {} }, patch); await sleep(1200); }
  for (let i = 0; i < 4; i++) { const n = await p.evaluate(() => { const c = document.querySelector('[data-cpm="svincolato198-casa"],[data-cpm="svinc198-casa"]') || [...document.querySelectorAll('.cpm-velo150 button')].pop(); if (c) { c.click(); return 1; } return 0; }); if (!n) break; await sleep(900); }
  const viste = []; for (const q of [0, .33, .66, 1]) { await p.evaluate(q => { const e = document.querySelector('.cpm-scroll'); if (e) e.scrollTop = (e.scrollHeight - e.clientHeight) * q; }, q); await sleep(500); viste.push(await guarda(p)); }
  const v = viste[0], buona = x => x.c && x.dentro && x.w >= 44 && x.h >= 44 && x.punti === 5 && !x.urta.length && !x.doppi && x.ci, male = viste.findIndex(x => !buona(x));
  add(`${T} vista`, male < 0, male < 0 ? `«${v.testo}» ${v.w}x${v.h} a ${v.x},${v.y}, quattro altezze` : JSON.stringify(viste[male]));
  if (!v.c) { await p.close(); continue; }
  await p.evaluate(() => { const e = document.querySelector('.cpm-scroll'); if (e) e.scrollTop = 0; }); await sleep(500); if (FOTO) await p.screenshot({ path: `${OUT}${w}-${nome}.png` });
  const F = p.locator('.cpm-freccia2760');
  { const schede = []; for (const t of ['standings', 'club', 'carriera', 'agente', 'ufficio']) { await p.evaluate(t => window.__CPM_CAREER.goTab(t), t); await sleep(700); const x = await guarda(p); schede.push([t, buona(x) && x.testo === v.testo]); } const via = schede.filter(x => !x[1]).map(x => x[0]);
    add(`${T} ogni scheda`, !via.length, via.length ? 'manca o e\' coperta in: ' + via.join(', ') : 'uguale nelle altre cinque schede'); if (nome !== 'libera') { await p.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900); } }
  if (!corto) { add(`${T} libera`, v.stato === 'vai' && /vai al prossimo momento/i.test(v.nome), `«${v.testo}» · ${v.nome}`); if (v.stato !== 'vai') { await p.close(); continue; }
    await F.tap(); const su = await aspetta(p, () => { const x = document.querySelector('[data-cpm="foglio2760"] [data-cpm="salta163-vai"]'); return !!x && !x.disabled; }); await sleep(1300); if (FOTO) await p.screenshot({ path: `${OUT}${w}-${nome}-conferma.png` });
    const f1 = await p.evaluate(() => { const q = document.querySelector('[data-cpm="foglio2760"]'); if (!q) return null; const t = [...q.querySelectorAll('[data-cpm="salta163-vai"],[data-cpm="salta163-annulla"]')]; return { testo: q.innerText.replace(/\s+/g, ' ').slice(0, 70), vai: t[0] && t[0].innerText, tocco: t.length === 2 && t.every(x => { const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.bottom <= innerHeight && !!e && (e === x || x.contains(e)); }) }; });
    add(`${T} conferma`, su && !!f1 && f1.tocco && /simula fino/i.test(f1.vai || ''), f1 ? `«${f1.vai}», tasti ${f1.tocco ? 'toccabili' : 'NON toccabili'} · ${f1.testo}` : 'nessun foglio'); if (!f1) { await p.close(); continue; }
    await p.locator('[data-cpm="salta163-annulla"]').tap(); const giu = await aspetta(p, () => !document.querySelector('[data-cpm="foglio2760"]') && !!document.querySelector('.cpm-freccia2760')); add(`${T} annulla`, giu, giu ? 'chiusa, la freccia c\'e\' ancora' : 'non si chiude'); await sleep(1300);
    await F.tap(); await aspetta(p, () => !!document.querySelector('[data-cpm="foglio2760"] [data-cpm="salta163-vai"]')); await sleep(1300); await p.locator('[data-cpm="salta163-vai"]').tap();
    const corsa = await aspetta(p, () => !!document.querySelector('[data-cpm="salta163-ferma-tasto"]') || (window.__CPM_SALTA153 || []).length > 0); const via = await p.evaluate(() => !document.querySelector('[data-cpm="foglio2760"]') && !(document.querySelector('[data-cpm="salta163-ferma-tasto"]') && document.querySelector('.cpm-freccia2760')));
    add(`${T} corsa`, corsa && via, corsa ? (via ? 'partita, foglio chiuso' : 'foglio o freccia ancora su') : 'non parte');
    const fine = await aspetta(p, () => (window.__CPM_SALTA153 || []).length > 0, null, 90000); await sleep(1500); const d = await guarda(p); if (FOTO) await p.screenshot({ path: `${OUT}${w}-${nome}-dopo.png` });
    add(`${T} arrivo`, fine && !d.doppi, fine ? `${await p.evaluate(() => { const q = window.__CPM_SALTA153.slice(-1)[0]; return `sett. ${q.w}, ${q.motivo}`; })} · freccia ${d.c ? '«' + d.testo + '»' : 'assente (finestra o scena aperta)'}` : 'non si ferma mai');
  } else { add(`${T} in pausa`, v.stato === 'pausa' && corto.test(v.testo), `«${v.testo}»`); const w0 = await p.evaluate(() => window.__CPM_CAREER.snapshot().week); await F.tap(); await sleep(700); if (FOTO) await p.screenshot({ path: `${OUT}${w}-${nome}-tocco.png` });
    const m = await p.evaluate(() => { const e = [...document.querySelectorAll('div')].filter(x => /^⏸/.test((x.innerText || '').trim()) && x.offsetHeight).pop(); return e ? e.innerText.trim() : ''; }), w1 = await p.evaluate(() => [window.__CPM_CAREER.snapshot().week, !!document.querySelector('[data-cpm="salta163-ferma-tasto"]')]);
    add(`${T} dice perche'`, lungo.test(m) && w1[0] === w0 && !w1[1], `«${m}»`); }
  await p.close();
}
await b.close(); srv.close(); if (errori.length) add('errori di pagina', false, errori.slice(0, 3).join(' | '));
const no = esiti.filter(x => !x).length; console.log(`[${ROSSO ? 'rosso' : 'verde'}] freccia-2760: ${no ? 'ROSSO' : 'VERDE'} (${esiti.length - no}/${esiti.length})`); process.exit(no ? 1 : 0);
