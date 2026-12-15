#!/usr/bin/env node
/* [giro 1003 · PO-1198 «nella festa il mister si gira col corpo verso il marcatore»]
   GUARDIANO. Corpi ACCESI, telefono 412x915, banco __CPM_APRI854 (festa, marcatore un compagno). Due scene della festa
   (gavettone e cerchio), ognuna in due bracci: verde · rosso window.__CPM_NO_G1003 (= com'era: il corpo resta fra gruppo e camera).
   Testimone G.gira1003 (src/16, GIRA1003): k (giro del corpo 0→1), corpo (gradi fra il petto e il marcatore), cam (gradi fra il petto
   e la camera vera), camT (gradi fra il petto e il punto dove la camera del beat 2 va). Lo sguardo e' quello del 992 (G.sguardo992).
   Verde, a fine beat 2 (il mister ride):
     CORPO   k = 1 e il petto punta al marcatore entro 3°
     CAMERA  la camera del beat 2 gira col mister: il suo punto sta a 35-50° dal petto (com'era prima rispetto al corpo: 41,5°),
             il viso resta di tre quarti in quadro; la camera vera arriva entro 75° (la segue con l'inerzia della regia)
     TESTA   scarto medio fra lo sguardo e la testa del marcatore <= 25° (col corpo fermo e il solo collo del 992: ~52-55°)
     FERMO   il mister non si sposta (gira sul posto: deriva dei piedi <= 2 cm, la tiene la festa) e nessun errore di pagina
   Rosso: k = 0 e il petto resta a >= 25° dal marcatore. Uso: node gira-1003.mjs · CPM_FOTO=1 foto 412 px (2x) in out/gira-1003/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const FOTO = !!process.env.CPM_FOTO, OUT = new URL('./out/gira-1003/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const FESTA = { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: false, marcNome: 'Simone Leone', marcNum: 8, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Il secchio stasera lo pago io!', avv: 'AC Lombarda', seme: 1 };
const FINE = { gavettone: 7.6, cerchio: 7.9 };/* poco prima della foto (TEMPI_FESTA: foto 7,7 · 8,0) */
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function corsa(sc, rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([sc, r, f]) => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_SCENA_festa = sc; if (r) window.__CPM_NO_G1003 = 1; window.__CPM_FERMA854 = f; }, [sc, rosso, FINE[sc]]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  const ok = await page.evaluate(p => typeof window.__CPM_APRI854 === 'function' ? window.__CPM_APRI854(p) : 'assente', { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, tipo: 'festa', festa: FESTA, mister: { name: 'Carlo Bruni', style: 'Offensivo' } });
  await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
  /* la cronologia si ferma a FINE: si aspetta che ci arrivi (evento), poi 2,5 s perche' la camera vera raggiunga il suo punto */
  await page.waitForFunction(f => window.__CPM_G854 && window.__CPM_G854.tScena >= f - 0.01, FINE[sc], { timeout: 90000 }).catch(() => {});
  await sleep(2500);
  const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}; const D = window.__CPM_G854_DBG; let deriva = null;
    try { const a = D.S.mister.av, h = D.S.mister.casa; deriva = +Math.hypot(a.position.x - h.x, a.position.z - h.z).toFixed(3); } catch (e) {}
    return { b: G.beat, s: G.tScena, gira: G.gira1003 ? JSON.parse(JSON.stringify(G.gira1003)) : null, sg: G.sguardo992 ? JSON.parse(JSON.stringify(G.sguardo992)) : null, deriva, err: G.errore }; });
  if (FOTO) await page.screenshot({ path: `${OUT}${sc}-${rosso ? 'prima' : 'dopo'}.png` });
  await ctx.close(); return { aperta: ok === true, ...c, errs };
}
const R = {}; for (const sc of ['gavettone', 'cerchio']) R[sc] = { verde: await corsa(sc, false), rosso: await corsa(sc, true) };
await browser.close(); srv.close();
console.log(JSON.stringify(R));
let tutto = true; const s = (ok, m) => { console.log(`${ok ? '✅' : '❌'} ${m}`); if (!ok) tutto = false; };
for (const sc of Object.keys(R)) { const V = R[sc].verde, Rr = R[sc].rosso, g = V.gira || {}, gr = Rr.gira || {}, sg = V.sg || {};
  s(V.aperta && V.b === 2 && g.on === true && g.k === 1 && g.corpo <= 3, `${sc} CORPO verde: k ${g.k}, petto a ${g.corpo}° dal marcatore (<= 3)`);
  s(g.camT >= 35 && g.camT <= 50 && g.cam <= 75, `${sc} CAMERA verde: punto a ${g.camT}° dal petto (35-50), camera vera a ${g.cam}° (<= 75)`);
  s(sg.n >= 5 && sg.errMed <= 25, `${sc} TESTA verde: scarto medio ${sg.errMed}° fra sguardo e marcatore (<= 25)`);
  s(V.deriva != null && V.deriva <= 0.02, `${sc} FERMO verde: deriva dei piedi ${V.deriva} m (<= 0,02)`);
  s(Rr.aperta && Rr.b === 2 && gr.on === false && gr.k === 0 && gr.corpo >= 25, `${sc} rosso: k ${gr.k}, petto a ${gr.corpo}° dal marcatore (>= 25) → il guardiano lo vede`);
  s(!V.errs.length && !Rr.errs.length && !V.err && !Rr.err, `${sc} errori di pagina ${V.errs.length}/${Rr.errs.length} ${JSON.stringify(V.errs.concat(Rr.errs)).slice(0, 200)}`); }
console.log(`ESITO gira-1003: ${tutto ? 'PASS (verde VERDE · rosso ROSSO)' : 'FAIL'}`); process.exit(tutto ? 0 : 1);
