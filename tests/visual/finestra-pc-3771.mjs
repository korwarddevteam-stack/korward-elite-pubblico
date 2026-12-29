#!/usr/bin/env node
/* [giro 3771 · PO-3998, Antonio 29/12 «la schermata è tagliata»] SU PC LA PARTITA STA TUTTA NELLA FINESTRA, ANCHE NEI PROVINI.
   Le misure sono finestre vere: 1913x1102 e' quella di Antonio; 1536x784 e 1280x640 sono un 1920x1080 con Windows al 125 e 150 per cento, tolte
   barra delle applicazioni e barra del titolo; 1920x1000 al 100; 1093x534 un portatile 1366x768 al 125. In ingresso, 2D, salienti e scelta:
   A) la scheda finisce sul bordo del suo contenitore e nessun tasto o riquadro (fuori dalle zone che scorrono) esce dalla finestra;
   B) nell'attesa dell'azione (campo 2D ancora a schermo) le statistiche sono una volta sola: prima una copia traspariva dietro la fascia;
   C) la cronaca e' in ordine di minuto anche con una riga arrivata tardi (i minuti della foto: 34, 32, 33, 32, 31);
   D) TELEFONO 384x758 e 844x390: stessi riquadri con e senza l'interruttore.
   ROSSO: CPM_ROSSO=1 (__CPM_NO_G3771) deve bocciare A, B e C. CPM_FORMATI=1913x1102,... sceglie le misure; CPM_FOTO=<prefisso> le foto.
   Non giudicato = rosso. Il banco e' Chromium headless, non la finestra installata di Windows. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, openMatch, installCdnRoutes, matchPhase, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '';
const F = (process.env.CPM_FORMATI || (ROSSO ? '1536x784' : '1913x1102,1280x640,1093x534,tel')).split(',');
const srv = await startServer(), b = await launchBrowser(), esiti = [];
const v = (l, nome, ok, det) => { esiti.push({ l, ok }); console.log(`${ok ? '  ok  ' : ' ROSSO'} ${l} ${nome} · ${det}`); };
async function apri(w, h, spento, tel) {
  const page = await b.newPage({ viewport: { width: w, height: h }, ...(tel ? { isMobile: true, hasTouch: true } : {}) });
  page.on('pageerror', e => v('X', 'errore di pagina', false, e.message.slice(0, 160)));
  await installCdnRoutes(page);
  /* l'interfaccia vera («il filo») si accende quando nasce la partita: prima le schermate del banco sono quelle che openMatch sa attraversare */
  await page.addInitScript(f => { window.__CPM_PRESENT = 1; window.__CPM_NO_G2655 = 1; if (f) window.__CPM_NO_G3771 = 1;
    const T = setInterval(() => { if (typeof window.__CPM_PHASE === 'function') { window.__CPM_G2794 = 1; clearInterval(T); } }, 30);
    window.__P3771 = { n: 0, max: 0 }; setInterval(() => { try { if (window.__CPM_PHASE() === 'hl_intro' && document.querySelector('[data-cpm="vista2d"]')) { window.__P3771.n++; window.__P3771.max = Math.max(window.__P3771.max, [...document.querySelectorAll('[data-cpm="pannello918"]')].filter(e => e.offsetHeight).length); } } catch (e) {} }, 40); }, spento);
  await openMatch(page, srv.address().port, { skipLoadAll: true });
  return page;
}
const misura = page => page.evaluate(() => {
  const W = innerWidth, H = innerHeight, barra = document.querySelector('[data-cpm="barra"]'), sch = barra && barra.parentElement, wr = document.querySelector('.cpm-match-wrap'); if (!sch || !wr) return null;
  const q = sch.getBoundingClientRect(), z = wr.getBoundingClientRect(), fuori = [];
  for (const e of sch.querySelectorAll('button,[data-cpm]')) { const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1 || getComputedStyle(e).visibility === 'hidden') continue;
    let sc = false; for (let a = e.parentElement; a && a !== sch; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) { sc = true; break; }
    if (!sc && (r.bottom > H + 1 || r.right > W + 1)) fuori.push((e.dataset.cpm || (e.innerText || '').slice(0, 20)) + ' ' + Math.round(r.bottom)); }
  return { W, H, sopra: Math.round(z.top), fondo: Math.round(q.bottom * 10) / 10, destra: Math.round(q.right), sco: document.documentElement.scrollWidth - W, fuori, pan: [...document.querySelectorAll('[data-cpm="pannello918"]')].filter(e => e.offsetHeight).length };
});
const modo = page => page.evaluate(() => { const e = document.querySelector('[data-cpm="salienti476"]'); return e && e.dataset.modo; }).catch(() => null);
const premi = page => page.evaluate(() => { const e = document.querySelector('[data-cpm="salienti476"]'); if (e) e.click(); });
async function giro(page, vuole, f, ms = 100000) { /* si aspetta la vista, mai un tempo fisso */
  const visti = new Set(), t = Date.now();
  while (Date.now() - t < ms && visti.size < vuole.length) { const ph = await matchPhase(page).catch(() => null), k = ph === 'playing' ? await modo(page) : ph;
    if (vuole.includes(k) && !visti.has(k)) { await sleep(600); if ((await matchPhase(page).catch(() => null)) === ph || k === 'hl_choose') { visti.add(k); await f(k); } }
    if (ph === 'playing' && !(k === 'hl_choose') && vuole.some(x => /2d|salienti/.test(x) && !visti.has(x) && x !== k)) await premi(page);
    if (ph === 'hl_move') await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /Pronto/.test(e.innerText || '')); if (x) x.click(); }).catch(() => {});
    await sleep(200); }
  return vuole.filter(x => !visti.has(x));
}
for (const s of F.filter(x => /^\d/.test(x))) {
  const [w, h] = s.split('x').map(Number), page = await apri(w, h, ROSSO);
  const giudica = async k => { const m = await misura(page); if (FOTO) await page.screenshot({ path: `${FOTO}-${s}-${k}.png` });
    if (!m || m.sopra < 20) return v('A', `${s} ${k}`, false, 'non giudicato: scheda o striscia del provino assenti');
    v('A', `${s} ${k}`, m.fondo <= h + 0.6 && m.destra <= w + 1 && m.sco <= 0 && !m.fuori.length, `sopra ${m.sopra} px · fondo ${m.fondo} su ${h} · fuori: ${m.fuori.slice(0, 4).join(', ') || 'niente'}`);
  };
  const manca = await giro(page, ['2d', 'salienti', 'hl_choose'], giudica);
  if (manca.length) v('A', s, false, 'non visti: ' + manca.join(', '));
  if (w >= 1100 && h >= 600) { const P = await page.evaluate(() => window.__P3771); v('B', `${s} statistiche`, P.n > 0 && P.max === 1, P.n ? `al massimo ${P.max} pannelli in ${P.n} letture dell'attesa dell'azione` : 'non giudicato: attesa mai vista'); }
  if (s === F[0]) { const o = await page.evaluate(() => { const d = document.createElement('div'); document.body.appendChild(d); ReactDOM.render(React.createElement(Cronaca3048, { coms: [[34, 'respinge'], [32, 'seconda voce'], [33, 'fallo'], [32, 'intercetta'], [31, 'arbitro']].map(([t, text]) => ({ t, text })) }), d);
      const r = [...d.querySelectorAll('[data-riga3048]')].map(e => e.innerText.replace(/\s+/g, ' ')); ReactDOM.unmountComponentAtNode(d); d.remove(); return r; }).catch(e => [String(e.message).slice(0, 80)]);
    v('C', 'ordine della cronaca', o.map(x => parseInt(x)).join() === '34,33,32,32,31' && /seconda/.test(o[2]), o.join(' | ')); }
  await page.evaluate(() => window.__CPM_FORCE_WALKOUT && window.__CPM_FORCE_WALKOUT()); await page.waitForFunction(() => window.__CPM_PHASE() === 'walkout', null, { timeout: 15000 }).then(async () => { await sleep(1500); await giudica('ingresso'); }).catch(() => v('A', `${s} ingresso`, false, 'non raggiunto'));
  await page.close();
}
if (!ROSSO && F.includes('tel')) for (const [w, h] of [[384, 758], [844, 390]]) {
  const imp = []; for (const sp of [false, true]) { const page = await apri(w, h, sp, true), r = {};
    const manca = await giro(page, ['2d', 'salienti', 'hl_choose'], async k => { if (FOTO) await page.screenshot({ path: `${FOTO}-tel${w}-${sp ? 'prima' : 'dopo'}-${k}.png` });
      r[k] = await page.evaluate(() => ['.cpm-scroll', '.cpm-match-wrap', '[data-cpm="barra"]', '[data-cpm="vista3d-box"]', '[data-cpm="vista2d"]', '[data-cpm="campo2d"]', '[data-cpm="salienti476"]', '[data-cpm="solo-166-velo"]', '[data-cpm="scelte"]'].map(s => { const e = document.querySelector(s), q = e && e.getBoundingClientRect(); return s + (q ? [q.left, q.top, q.width, q.height].map(Math.round).join(',') : '-'); }).join(' ')); });
    imp.push(manca.length ? null : r); await page.close(); }
  for (const k of ['2d', 'salienti', 'hl_choose']) v('D', `telefono ${w}x${h} ${k}`, !!imp[0] && !!imp[1] && imp[0][k] === imp[1][k], imp[0] && imp[1] ? (imp[0][k] === imp[1][k] ? 'identico' : imp[0][k] + '\n   ' + imp[1][k]) : 'non giudicato');
}
await b.close(); srv.close();
const rossi = esiti.filter(e => !e.ok);
if (ROSSO) { const manca = ['A', 'B', 'C'].filter(l => !rossi.some(e => e.l === l)); console.log(manca.length ? `✖ BRACCIO ROSSO: non cadono ${manca.join(', ')}` : '✔ BRACCIO ROSSO: la partita di prima cade su A, B e C'); process.exit(manca.length ? 1 : 0); }
console.log(rossi.length ? `✖ BRACCIO VERDE: ${rossi.length} rossi su ${esiti.length}` : `✔ BRACCIO VERDE: ${esiti.length} su ${esiti.length}`); process.exit(rossi.length ? 1 : 0);
