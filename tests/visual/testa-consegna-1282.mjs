// [giro 1282 PO-1509] «Il cross e' gia' arrivato». Su una ricezione aerea (colpo di testa, rovesciata, rimbalzo in area)
// il pallone e' gia' sull'eroe quando parte l'esito: la consegna d'apertura lo ha portato dal crossatore. La costruzione
// del catalogo (HEADER_ATTACK) lo riportava al crossatore e lo crossava una seconda volta: andata e ritorno di 8-32 u
// (gi52 «Lancio lungo! Il portiere esce», segnalato dal thread delle parate). Ora la costruzione non si gioca e l'eroe
// colpisce il pallone che ha.
//
// Misura: scrittori del pallone (__CPM_WS38_REC) dalla scelta (registro svuotato al RESOLVE) fino all'esito. «Andata» = distanza massima del pallone
// dal punto in cui stava a inizio registrazione, prima che parta l'arco della conclusione (scrittore 2).
// Verde: nelle scene di testa andata <= 3 u e arco presente; nelle scene di controllo (cross dell'eroe dalla fascia, gi16/gi17)
// la costruzione resta (scrittore 13 presente) e il testimone non salta. Rosso (CPM_ROSSO1282=1 -> __CPM_NO_G1282): le scene
// di testa devono tornare all'andata e ritorno (> 6 u), altrimenti il guardiano e' cieco.
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1282 === '1';
const TESTA = (process.env.CPM_TESTA || '52:0,7:0,64:0,1:1,48:1').split(',');
const CTRL = ROSSO ? [] : (process.env.CPM_CTRL || '16:0').split(',').filter(Boolean);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const gioca = async (s) => {
  const [gi, ai] = s.split(':').map(Number);
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_NO_G3200 = 1; /* [giro 3264] dal 3200 il pallone a terra lo firma un altro scrittore (14, non 13) */ window.__CPM_TOD = 'night'; window.__CPM_FORCE_OUTCOME = 'success'; if (r) window.__CPM_NO_G1282 = 1; }, ROSSO);
  await openMatch(page, port); await sleep(800);
  await page.evaluate(g => { window.__CPM_WS38_REC = 1; window.__CPM_WS38 = []; window.__CPM_G1282 = []; window.__CPM_FORCE_SIT(g, true); }, gi).catch(() => {});
  const t0 = Date.now(); let resolved = false, tRes = 0;
  while (Date.now() - t0 < (resolved ? 90000 : 40000)) {
    const p = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (p === 'hl_intro') await page.mouse.click(206, 560).catch(() => {});
    if (p === 'hl_choose' && !resolved && Date.now() - t0 > 2500) { await page.waitForFunction(() => (window.__CPM_WS38 || []).some(e => e[1] === 1), null, { timeout: 12000 }).catch(() => {}); /* [giro 2371] il pallone va al suo posto sotto il nero pieno (758/1289): a macchina lenta la scelta arrivava prima, e lo spostamento di scena contava come un secondo cross */ await sleep(1000); resolved = true; tRes = Date.now(); await page.evaluate(a => { window.__CPM_WS38 = []; window.__CPM_RESOLVE(a); }, ai).catch(() => {}); }
    /* [25/12] si aspetta il colpo (scrittore 2), non un tempo fisso: a macchina lenta 8 s finivano prima e il controllo diceva «senza arco». Tetto 40 s dalla scelta. */
    if (resolved && Date.now() - tRes > 8000 && (Date.now() - tRes > 40000 || await page.evaluate(() => (window.__CPM_WS38 || []).some(e => e[1] === 2)).catch(() => true))) break;
    await sleep(200);
  }
  const r = await page.evaluate(() => ({ w: window.__CPM_WS38 || [], g: window.__CPM_G1282 || [] })).catch(() => ({ w: [], g: [] }));
  await page.close();
  let w = r.w; const im = w.map(e => e[1]).lastIndexOf(1), i2 = w.findIndex(e => e[1] === 2); if (im >= 0 && (i2 < 0 || im < i2)) w = w.slice(im);/* [25/12] la messa in scena (scrittore 1) arrivata tardi non e' un secondo cross: si misura dal pallone al suo posto */ const ia = w.findIndex(e => e[1] === 2);
  const pre = ia >= 0 ? w.slice(0, ia) : w;
  const x0 = w.length ? w[0][2] : 0, z0 = w.length ? w[0][3] : 0;
  const andata = pre.reduce((m, e) => Math.max(m, Math.hypot(e[2] - x0, e[3] - z0)), 0);
  return { s, arco: ia >= 0, andata: +andata.toFixed(1), bu: w.some(e => e[1] === 13), salta: r.g.some(x => x.salta && !x.no), n: w.length };
};
const out = { testa: [], ctrl: [] };
for (const s of TESTA) { const x = await gioca(s); out.testa.push(x); console.log('testa', JSON.stringify(x)); }
for (const s of CTRL) { const x = await gioca(s); out.ctrl.push(x); console.log('controllo', JSON.stringify(x)); }
await b.close(); srv.close();
if (process.env.CPM_DUMP) fs.writeFileSync(process.env.CPM_DUMP, JSON.stringify(out));
const giudicate = out.testa.filter(x => x.n > 0);
let ok, motivo;
if (giudicate.length < Math.max(3, Math.ceil(TESTA.length / 2))) { ok = false; motivo = `non giudicato: solo ${giudicate.length} scene di testa registrate`; }
else if (ROSSO) {
  const tornano = giudicate.filter(x => x.andata > 6).length;
  ok = tornano >= Math.ceil(giudicate.length / 2); motivo = `rosso: ${tornano}/${giudicate.length} scene con andata e ritorno > 6 u (deve essere la maggioranza)`;
} else {
  const male = giudicate.filter(x => x.andata > 3 || !x.arco);
  const cm = out.ctrl.filter(x => x.n > 0 && (!x.bu || x.salta));
  ok = !male.length && !cm.length;
  motivo = `verde: andata max ${Math.max(...giudicate.map(x => x.andata))} u su ${giudicate.length} scene di testa (tetto 3, arco sempre presente)` + (male.length ? ` · FUORI: ${male.map(x => x.s + '=' + x.andata + (x.arco ? '' : ' senza arco')).join(', ')}` : '') + ` · controllo cross dell'eroe: ${out.ctrl.map(x => x.s + (x.bu && !x.salta ? ' costruzione intatta' : ' COSTRUZIONE TOLTA')).join(', ')}`;
}
console.log(`${ok ? '✅' : '❌'} testa-consegna-1282 (${ROSSO ? 'braccio rosso' : 'braccio verde'}): ${motivo}`);
process.exit(ok ? 0 : 1);
