#!/usr/bin/env node
/* [giro 4182 · PO-4409, Antonio 2/1/2027 «Prima arrivo in aereo o pullman e poi annuncio formazioni»] GUARDIANO arrivo-prima-4182, percorso vero:
   pre-partita -> Gioca -> scena d'arrivo -> formazioni, con la sigla delle formazioni accesa (__CPM_REGIA3838) e l'interfaccia «Il filo».
   Casi: pullman chiuso con «Salta» · aereo che finisce da solo · pullman chiuso con Invio.
     A mentre c'e' l'arrivo, in ogni campione la sigla e le formazioni non ci sono e al centro dello schermo c'e' l'arrivo
     B finito l'arrivo, la fase e' «formations» e la sigla parte dal primo passo (la sfida)
     C tornando al pre-partita e rientrando, l'arrivo non si rivede e le formazioni ci sono
   Rosso __CPM_NO_G4182: la sigla parte insieme all'arrivo e lo copre. Uscita 0 solo con verde VERDE e rosso ROSSO su A. CPM_FOTO=<cartella> salva le foto. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), FOTO = process.env.CPM_FOTO || '';
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function giro(nome, { aereo, chiudi, rosso }) {
  const o = { nome, campioni: 0, coperti: 0, montate: 0, arrivo: false }, errs = [], scena = aereo ? 'aereo1348' : 'pullman1020', tasto = aereo ? 'salta1348' : 'salta1020';
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, reducedMotion: 'no-preference' }), page = await ctx.newPage();
  const scatta = async n => { if (FOTO) await page.screenshot({ path: `${FOTO}/${nome}-${rosso ? 'rosso' : 'verde'}-${n}.png` }).catch(() => {}); };
  try {
    await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([flag, save]) => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of flag) window[k] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(save)); },
      [['__CPM_G2794', '__CPM_REGIA3838', '__CPM_PUL1020_ON', '__CPM_PUL1020_FORZA', ...(aereo ? ['__CPM_AEREO1348_FORZA'] : []), ...(rosso ? ['__CPM_NO_G4182'] : [])], SAVE]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }).catch(() => {});
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
    const gioca = () => page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); });
    const leggi = () => page.evaluate(s => { const a = document.querySelector(`[data-cpm="${s}"]`), e = document.elementFromPoint(innerWidth / 2, innerHeight / 2), r = document.querySelector('[data-regia3838]');
      return { arrivo: !!a, sopra: !!(a && e && a.contains(e)), form: !!document.querySelector('[data-cpm="formazioni23"]'), passo: r && r.dataset.regia3838, fase: window.__CPM_PHASE && window.__CPM_PHASE() }; }, scena);
    let c = await leggi(); for (let k = 0; k < 60 && !c.arrivo && c.fase !== 'formations'; k++) { await gioca(); await sleep(500); c = await leggi(); }
    o.arrivo = c.arrivo; const t0 = Date.now(); let chiuso = false;
    while (c.arrivo && Date.now() - t0 < 120000) { o.campioni++; if (!c.sopra) o.coperti++; if (c.form || c.passo) o.montate++; if (o.campioni === 4) await scatta('1-arrivo');
      if (chiudi && !chiuso && o.campioni >= 8) { chiuso = true; if (chiudi === 'invio') await page.keyboard.press('Enter'); else await page.evaluate(t => document.querySelector(`[data-cpm="${t}"]`).click(), tasto); }
      await sleep(250); c = await leggi(); }
    for (let k = 0; k < 40 && !c.passo && !c.form; k++) { await sleep(150); c = await leggi(); }
    o.dopo = c; o.primo = await page.evaluate(() => ((window.__CPM_PASSI3983 || [])[0] || {}).f || null); await scatta('2-formazioni');
    if (!rosso && c.fase === 'formations') { await page.keyboard.press('Escape'); await sleep(800); o.indietro = (await leggi()).fase; let d = await leggi(), visto = false;
      for (let k = 0; k < 20 && d.fase !== 'formations'; k++) { await gioca(); await sleep(400); d = await leggi(); visto = visto || d.arrivo; }
      await sleep(1000); d = await leggi(); o.rientro = { fase: d.fase, form: d.form, arrivo: visto || d.arrivo }; }
  } catch (e) { o.motivo = String(e.message).slice(0, 200); }
  o.errori = errs; await ctx.close(); return o;
}
const A = o => o.arrivo && o.campioni >= 4 && o.coperti === 0 && o.montate === 0;
const B = o => o.dopo && !o.dopo.arrivo && o.dopo.fase === 'formations' && o.dopo.form && o.primo === 'sfida';
const C = o => o.indietro === 'matchday' && o.rientro && o.rientro.fase === 'formations' && o.rientro.form && !o.rientro.arrivo;
let male = 0; const righe = [];
for (const [n, p] of [['pullman-salta', { chiudi: 'salta' }], ['aereo-fine', { aereo: true }], ['pullman-invio', { chiudi: 'invio' }]]) {
  const o = await giro(n, p), ok = A(o) && B(o) && C(o) && !o.errori.length; if (!ok) male++;
  righe.push(`${ok ? '✓' : '✗'} verde ${n}: A ${A(o)} B ${B(o)} C ${C(o)} · ${JSON.stringify(o)}`); console.log(righe.at(-1)); }
for (const [n, p] of [['pullman-salta', { chiudi: 'salta', rosso: true }], ['aereo-fine', { aereo: true, rosso: true }]]) {
  const o = await giro(n, p), ok = o.arrivo && o.campioni > 0 && !A(o) && o.coperti > 0; if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} rosso ${n}: la sigla copre l'arrivo in ${o.coperti}/${o.campioni} campioni · ${JSON.stringify(o)}`); }
await browser.close(); srv.close();
console.log(male ? `\n❌ arrivo-prima-4182: ${male} casi non giusti` : '\n✅ arrivo-prima-4182: PASS (verde VERDE · rosso ROSSO)'); process.exit(male ? 1 : 0);
