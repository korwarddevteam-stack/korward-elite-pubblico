#!/usr/bin/env node
/* [giro 1019 · PO-1208 «La firma del contratto», scena S2 del questionario 1012] GUARDIANO: LA FIRMA NELL'UFFICIO DEL PRESIDENTE.
   Banco: la scena si monta da sola (window.__CPM_APRI1019, solo ?cpmtest=1, armata da window.__CPM_FIRMA1019), corpi ACCESI, vista
   telefono 412x915. Testimone window.__CPM_F1019.
   VERDE: (A) due corpi caricati, figurine di eroe e presidente; (B) le mani NON attraversano la scrivania: nessun punto delle mani (polso e
   punte delle dita) nella meta' dell'altro, nessuno sotto il piano (tolleranza 5 mm), in tutto il tempo da seduti; (C) chi e' seduto sta
   FERMO: bacino, polpacci e piedi del presidente entro 5 mm per tutta la scena da seduti; in piedi per la foto, l'eroe entro 5 mm;
   (D) la firma lascia l'inchiostro sul foglio (almeno 8 tratti); (E) la foto: sciarpa tesa fra le mani (larghezza fra 0,4 e 0,9 m), almeno
   2 lampi; (F) «Salta» presente (alto almeno 44 px, dentro lo schermo) e la scena si chiude da sola (__CPM_FINE1019 = «tempo»);
   (G) nessun errore di pagina. (H) l'integrazione: un trasferimento accettato col gancio di collaudo (setOffer → acceptTransfer) apre
   [data-cpm=firma1019] sopra la presentazione del club.
   (I) [7.999.379] ORDINE dopo il trasferimento (anche l'infermeria armata): firma, poi visite mediche, poi presentazione; mai due scene insieme.
   ROSSO window.__CPM_NO_G1019: nessuna scena (A e H rossi). Foto: out/firma-1019/*.png (tre momenti). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/firma-1019/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([r]) => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; if (r) window.__CPM_NO_G1019 = 1; }, [rosso]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1000);
  const R = { rosso };
  R.apri = await page.evaluate(() => window.__CPM_APRI1019 ? window.__CPM_APRI1019() : 'manca');
  if (R.apri === true) {
    await page.waitForFunction(() => window.__CPM_F1019 && (window.__CPM_F1019.pronta || window.__CPM_F1019.errore), null, { timeout: 120000 }).catch(() => {});
    for (const [fase, nome] of [['firma', '1-firma'], ['sguardi', '2-sguardi'], ['foto', '3-foto']]) {
      await page.waitForFunction(f => { const s = window.__CPM_F1019; return !s || s.fase === f || s.errore; }, fase, { timeout: 90000 }).catch(() => {});
      await sleep(fase === 'foto' ? 1800 : fase === 'firma' ? 1500 : 200);
      if (fase === 'foto') await page.waitForFunction(() => { const s = window.__CPM_F1019; return !s || s.lampi >= 1; }, null, { timeout: 20000 }).catch(() => {});
      await page.screenshot({ path: new URL(`${nome}.png`, OUT).pathname });
    }
    await page.waitForFunction(() => window.__CPM_FINE1019, null, { timeout: 60000 }).catch(() => {});
    R.salta = await page.evaluate(() => { const s = document.querySelector('[data-cpm="salta1019"]'); if (!s) return null; const r = s.getBoundingClientRect(); return { h: Math.round(r.height), dentro: r.top >= 0 && r.right <= innerWidth }; });
    R.F = await page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_F1019 || null)));
    R.fine = await page.evaluate(() => window.__CPM_FINE1019 || null);
  }
  /* H · integrazione: un trasferimento firmato apre la scena */
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.evaluate(s => { localStorage.setItem('cpm-v3', JSON.stringify(s)); }, save);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  R.H = await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }).then(async () => {
    await sleep(1200); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(500);
    await page.evaluate(() => window.__CPM_CAREER.setOffer({ club: { id: 'prova1019', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, type: 'transfer', wage: 9000, duration: 3 })); await sleep(800);
    await page.evaluate(() => { const k = [...document.querySelectorAll('button')].find(x => /Accetta|Firma/.test(x.textContent || '')); if (k) k.click(); return !!k; });
    await sleep(1500);
    const h = await page.evaluate(() => ({ scena: !!document.querySelector('[data-cpm="firma1019"]'), tipo: (document.querySelector('[data-cpm="firma1019"]') || {}).getAttribute?.('data-tipo') || null }));
    /* I · ORDINE (7.999.379): dopo la firma le visite mediche, poi la presentazione; mai due scene insieme. Si campiona lo schermo fino alla presentazione libera */
    const seq = [], t0 = Date.now(); let insieme = 0, prec = '';
    while (Date.now() - t0 < 90000) { const s = await page.evaluate(() => (document.querySelector('[data-cpm="firma1019"]') ? 'F' : '') + (document.querySelector('[data-cpm="infermeria1018"]') ? 'I' : ''));
      if (s.length > 1) insieme++; if (s !== prec) { seq.push(s || 'P'); prec = s; } if (s === '' && seq.includes('I')) break; await sleep(250); }
    h.ordine = seq.join('>'); h.insieme = insieme;
    h.presentazione = await page.evaluate(() => /Benvenuto|presentazione|Presentazione/.test(document.body.innerText));
    return h;
  }).catch(e => ({ errore: String(e.message).slice(0, 100) }));
  R.pageerror = pe; await ctx.close(); return R;
}
const V = await braccio(false), Rr = await braccio(true);
await b.close(); srv.close();
const F = V.F || {}, M = F.mani || {}, fz = F.fermo || {};
const ok = {
  A: V.apri === true && F.corpi === 2 && F.figurine >= 1 && !F.errore,
  B: (M.n || 0) >= 5 && M.attraversa === 0 && M.sotto === 0,
  C: fz.seduti != null && fz.seduti <= 0.005 && fz.foto != null && fz.foto <= 0.005,
  D: (F.inchiostro || 0) >= 8,
  E: !!F.sciarpa && F.sciarpa.mani >= 0.4 && F.sciarpa.mani <= 0.9 && (F.lampi || 0) >= 2,
  F: !!V.salta && V.salta.h >= 44 && V.salta.dentro && V.fine === 'tempo',
  G: V.pageerror.length === 0,
  H: !!(V.H && V.H.scena && V.H.tipo === 'trasferimento'),
  I: !!(V.H && V.H.ordine === 'F>I>P' && V.H.insieme === 0),
};
const rossoOk = Rr.apri !== true && !(Rr.H && Rr.H.scena);
console.log(JSON.stringify({ verde: { apri: V.apri, F: { corpi: F.corpi, figurine: F.figurine, mani: M, fermo: fz, inchiostro: F.inchiostro, sciarpa: F.sciarpa, lampi: F.lampi, ik: F.ik, errore: F.errore }, salta: V.salta, fine: V.fine, H: V.H, pageerror: V.pageerror }, rosso: { apri: Rr.apri, H: Rr.H, pageerror: Rr.pageerror } }, null, 1));
const tutti = Object.values(ok).every(Boolean) && rossoOk;
console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? 'ok (nessuna scena)' : 'NON ROSSO');
console.log(tutti ? '✅ firma-1019 VERDE (e il rosso spegne la scena)' : '❌ firma-1019 ROSSO');
process.exit(tutti ? 0 : 1);
