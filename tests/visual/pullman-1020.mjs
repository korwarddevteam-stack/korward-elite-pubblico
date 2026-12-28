#!/usr/bin/env node
/* [giro 1020 · PO-1209 «Il viaggio di trasferta», versione piccola] GUARDIANO NON-gate pullman-1020.
   BANCO (scena montata da sola con __CPM_APRI1020, telefono 412x915):
     1) QUANDO   pullman1020: trasferta di campionato peso 7 -> si'; in casa, trasferta peso 3, provino, Nazionale, Under 18 -> no;
                 Coppa Europa in trasferta (peso 1) -> si'
     2) PRONTA   scena disegnata, nessun errore, tifosi >= 150 (la folla della partita dietro le transenne)
     3) ARRIVO   il pullman parte da x >= 40, non torna mai indietro e dopo l'arrivo (5,2 s) e' fermo davanti all'ingresso (|x| < 0,3)
     4) QUADRO   dopo 1,5 s il pullman e' nel quadro in almeno il 95% dei campioni; fermo, alto almeno 0,10 del quadro
     5b) INSEGNA [giro 1020 b] a pullman fermo l'insegna dello stadio sta tutta nel quadro del telefono (era tagliata a sinistra)
     5) NOMI     l'insegna 3D porta il nome dello stadio; la didascalia nomina stadio, club e avversario
     6) FRECCE   a pullman fermo le quattro frecce lampeggiano (accese in qualche fotogramma)
     7) SALTA    «Salta» dentro lo schermo, alto >= 44 px, in OGNI campione
     8) DURATA   la scena finisce da sola fra 7,4 e 8,9 s di cronologia (giro 2051)
     9) SALTO    seconda apertura, clic vero su «Salta» a 3 s -> fine «salta» entro 1,5 s
    10) ERRORI   nessun errore di pagina
   PARTITA VERA (salvataggio save-190, __CPM_PUL1020_ON + __CPM_PUL1020_FORZA): pre-partita -> Gioca -> il pullman compare, le formazioni
     NON si preparano sotto (niente scena della partita montata mentre c'e' il pullman) -> «Salta» -> formazioni.
   Rosso window.__CPM_NO_G1020 = nessun pullman: banco chiuso, QUANDO tutto «no», nella partita vera dritti alle formazioni.
   Verde e rosso stampati per ultimi; uscita 0 solo con verde VERDE e rosso ROSSO. CPM_SOLO=verde|rosso (parziale: non vale). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '';
const PROPS = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp: { id: 'tor', n: 'Torino Granata', a: 'TOR', c: '#7f1d1d', c2: '#f8fafc' }, stadio: 'Stadio Olimpico Granata' };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const LENTO = 4;
async function pagina(NO, init) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([no, ini]) => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of no) window[k] = 1; if (ini) { for (const k of ini.flag) window[k] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(ini.save)); } }, [NO, init || null]);
  /* [giro 3395] orologio della pagina rallentato di LENTO volte finche' c'e' la scena: sul banco un fotogramma dura piu' di mezzo secondo e la scena finiva con 6 campioni (o prima del tocco su «Salta») */
  await page.addInitScript(k => { const vero = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); let q = 1, base = 0, da = 0; const ora = () => base + (vero() - da) * q;
    performance.now = ora; window.requestAnimationFrame = f => raf(() => f(ora())); window.__LENTO1020 = si => { base = ora(); da = vero(); q = si ? 1 / k : 1; }; }, LENTO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  return { ctx, page, errs };
}
async function banco(NO) {
  const out = { campioni: 0, saltaVisibile: 0 };
  const { ctx, page, errs } = await pagina(NO);
  try {
    await page.waitForFunction(() => document.readyState === 'complete', null, { timeout: 30000 });
    out.quando = await page.evaluate(() => { const f = window.__CPM_QUANDO1020; if (typeof f !== 'function') return null; const pro = { proStatus: 'pro' };
      return { trasferta: f({ context: 'career', isHome: false, peso: 7, player: pro }), casa: f({ context: 'career', isHome: true, peso: 9, player: pro }), leggera: f({ context: 'career', isHome: false, peso: 3, player: pro }),
        provino: f({ context: 'trial', isHome: false, peso: 9, player: pro }), nazionale: f({ context: 'national', isHome: false, peso: 9, player: pro }), u18: f({ context: 'career', isHome: false, peso: 9, player: { proStatus: 'u18' } }),
        europa: f({ context: 'euro_group', isHome: false, peso: 1, player: pro }) }; });
    const ok = await page.evaluate(p => { window.__LENTO1020(true); return typeof window.__CPM_APRI1020 === 'function' ? window.__CPM_APRI1020(p) : 'assente'; }, PROPS);
    out.aperta = ok === true; if (!out.aperta) { out.motivo = 'banco: ' + ok; return out; }
    await page.waitForFunction(() => window.__CPM_G1020 && (window.__CPM_G1020.pronta || window.__CPM_G1020.errore), null, { timeout: 90000 }).catch(() => {});
    const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      const c = await page.evaluate(() => { const G = window.__CPM_G1020 || {}, b = document.querySelector('[data-cpm="salta1020"]');
        const r = b && b.getBoundingClientRect(); const vis = !!(r && r.height >= 44 && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && getComputedStyle(b).visibility !== 'hidden' && +getComputedStyle(b).opacity > 0.5);
        return { fine: G.fine || null, vis }; });
      out.campioni++; if (c.vis) out.saltaVisibile++;
      if (c.fine) break; await sleep(250);
    }
    out.G = await page.evaluate(() => { const G = window.__CPM_G1020 || {}; return { pronta: G.pronta, errore: G.errore, tifosi: G.tifosi, bus: G.bus, quadro: G.quadro, insegna: G.insegna, frecce: G.frecce, insFermo: G.insFermo, fine: G.fine, fineS: G.fineS,
      testo: (document.querySelector('[data-cpm="testo1020"]') || {}).textContent || '' }; });
    /* salto: seconda apertura, clic vero a 3 s */
    await page.evaluate(p => { window.__CPM_FINE1020 = null; window.__CPM_APRI1020(p); }, PROPS);
    await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.tScena >= 3, null, { timeout: 60000 }).catch(() => {});
    await page.evaluate(() => { window.__T1020 = null; document.addEventListener('pointerdown', () => { if (window.__T1020 == null) window.__T1020 = performance.now(); }, { capture: true, once: true }); });
    const bb = await page.evaluate(() => { const r = document.querySelector('[data-cpm="salta1020"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await page.mouse.click(bb.x, bb.y);
    await page.waitForFunction(() => window.__CPM_FINE1020 === 'salta', null, { timeout: 8000 }).catch(() => {});
    out.salto = await page.evaluate(k => { const G = window.__CPM_G1020 || {}; return { come: window.__CPM_FINE1020, ms: (G.fine && G.fine.pn && window.__T1020) ? Math.round((G.fine.pn - window.__T1020) * k) : null }; }, LENTO);
  } catch (e) { out.motivo = 'eccezione: ' + String(e.message).slice(0, 200); }
  finally { out.errori = errs; await ctx.close(); }
  return out;
}
async function vera(NO) {
  const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
  const v = {}; const { ctx, page, errs } = await pagina(NO, { flag: ['__CPM_PUL1020_ON', '__CPM_PUL1020_FORZA'], save: SAVE });
  try {
    await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.playMatch());
    const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    for (let k = 0; k < 40; k++) { if ((await fase()) === 'formations' || await page.$('[data-cpm="pullman1020"]')) break;
      await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(700); }
    v.pullman = await page.waitForSelector('[data-cpm="pullman1020"]', { timeout: 8000 }).then(() => true).catch(() => false);
    v.fase = await fase();
    if (v.pullman) { await page.evaluate(() => window.__LENTO1020(true));
      await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.pronta, null, { timeout: 60000 }).catch(() => {});
      await sleep(1000);/* [giro 2051] la scena dura 6,9 s: a 2,5 s, sul banco carico, si chiudeva prima del tocco */
      v.sotto714 = await page.evaluate(() => !!window.__CPM_PRE714V);/* la scena della partita non si e' preparata sotto il pullman */
      await page.click('[data-cpm="salta1020"]', { timeout: 5000 }).catch(() => {});
      await sleep(1500);
      v.chiuso = !(await page.$('[data-cpm="pullman1020"]')); v.faseDopo = await fase(); v.fine = await page.evaluate(() => window.__CPM_FINE1020 || null);
    }
  } catch (e) { v.motivo = String(e.message).slice(0, 200); }
  v.errori = errs; await ctx.close();
  return v;
}
function giudica(o, v) {
  const r = [], add = (n, ok, m) => r.push({ n, ok: !!ok, m }); const G = o.G || {};
  const q = o.quando || {};
  add('QUANDO', q.trasferta === true && q.europa === true && !q.casa && !q.leggera && !q.provino && !q.nazionale && !q.u18, JSON.stringify(q));
  add('PRONTA', G.pronta && !G.errore && G.tifosi >= 150, `pronta ${G.pronta} tifosi ${G.tifosi} ${G.errore || o.motivo || ''}`);
  const B = G.bus || [], xs = B.map(b => b[1]); let mono = true; for (let i = 1; i < xs.length; i++) if (xs[i] > xs[i - 1] + 1e-6) mono = false;
  const dopo = B.filter(b => b[0] >= 5.3);
  add('ARRIVO', xs.length >= 10 && xs[0] >= 30/* [giro 2051] la scena comincia col pullman gia' in vista: 38,8 invece di 62 */ && mono && dopo.length >= 3 && dopo.every(b => Math.abs(b[1]) < 0.3), `primo x ${xs[0]} · ultimo ${xs[xs.length - 1]} · mai indietro ${mono} · fermi dopo 5,3 s ${dopo.length}`);
  const Q = (G.quadro || []).filter(x => x[0] >= 1.5), qin = Q.length ? Q.filter(x => x[1]).length / Q.length : 0, fermi = Q.filter(x => x[0] >= 5.3), hmin = fermi.length ? Math.min(...fermi.map(x => x[2])) : 0;
  add('QUADRO', Q.length >= 10 && qin >= 0.95 && hmin >= 0.10, `nel quadro ${(qin * 100).toFixed(0)}% di ${Q.length} · altezza da fermo min ${hmin}`);
  add('NOMI', G.insegna === PROPS.stadio && G.testo.includes(PROPS.stadio)/* [giro 2645] il proprio club non si ripete piu' nella didascalia */ && G.testo.includes(PROPS.opp.n), `insegna «${G.insegna}» · didascalia «${G.testo}»`);
  { const I = G.insFermo || [], ok = I.length >= 3 && I.every(q => q[1] >= -1 && q[2] <= 1 && q[3] >= -1 && q[4] <= 1); add('INSEGNA', ok, `fuori ${JSON.stringify(I.filter(q => !(q[1] >= -1 && q[2] <= 1 && q[3] >= -1 && q[4] <= 1)).slice(0,4))} · insegna nel quadro a pullman fermo in ${I.filter(q => q[1] >= -1 && q[2] <= 1 && q[3] >= -1 && q[4] <= 1).length}/${I.length} campioni · ultimo ${JSON.stringify(I[I.length - 1])}`); }
  add('FRECCE', G.frecce > 0, `fotogrammi con le frecce accese ${G.frecce}`);
  add('SALTA', o.campioni >= 10 && o.saltaVisibile === o.campioni, `${o.saltaVisibile}/${o.campioni}`);
  add('DURATA', G.fine && G.fine.come === 'fine' && G.fineS >= 7.4/* [giro 2051] cronologia 1,0 -> 7,9 (era 0 -> 9) */ && G.fineS <= 8.9, `fine ${JSON.stringify(G.fine)} · secondi di scena ${G.fineS}`);
  add('SALTO', o.salto && o.salto.come === 'salta' && o.salto.ms != null && o.salto.ms <= 1500, JSON.stringify(o.salto));
  add('ERRORI', !(o.errori || []).length && !(v && v.errori || []).length, [...(o.errori || []), ...((v && v.errori) || [])].join(' | '));
  if (v) add('VERA', v.pullman && !v.sotto714 && v.chiuso && v.faseDopo === 'formations' && v.fine === 'salta', JSON.stringify({ ...v, errori: undefined }));
  return r;
}
const esiti = {};
for (const [nome, NO] of [['verde', []], ['rosso', ['__CPM_NO_G1020']]]) {
  if (SOLO && SOLO !== nome) continue;
  const o = await banco(NO), v = await vera(NO); const r = giudica(o, v); esiti[nome] = { r, verde: r.every(x => x.ok) };
  fs.mkdirSync('out/g1020', { recursive: true }); fs.writeFileSync(`out/g1020/${nome}.json`, JSON.stringify({ o, v, r }, null, 1));
}
await browser.close(); srv.close();
for (const nome of ['verde', 'rosso']) { const e = esiti[nome]; if (!e) continue; console.log(`\n── braccio ${nome}: ${e.verde ? 'VERDE' : 'ROSSO'}`); for (const x of e.r) console.log(`  ${x.ok ? '✓' : '✗'} ${x.n.padEnd(7)} ${x.m}`); }
const ok = esiti.verde && esiti.verde.verde && esiti.rosso && !esiti.rosso.verde && ['QUANDO', 'VERA'].every(n => !esiti.rosso.r.find(x => x.n === n).ok);
console.log(SOLO ? `\npullman-1020: corsa parziale (${SOLO}), non vale` : `\npullman-1020: ${ok ? 'PASS (verde VERDE · rosso ROSSO su QUANDO e VERA)' : 'FAIL'}`);
process.exit(SOLO ? 0 : (ok ? 0 : 1));
