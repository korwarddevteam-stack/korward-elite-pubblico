#!/usr/bin/env node
/* [giro 992 · PO-1192 = PO-1094 «il mister dell'ufficio gesticola mentre parla» + PO-1105 «lo sguardo verso chi ascolta nelle altre scene»]
   GUARDIANO. Corpi ACCESI, telefono 412x915. Quattro scene, ognuna in due bracci (verde · rosso window.__CPM_NO_G992 = com'era):
   UFFICIO (salvataggio S12, colloquio «panchina» col gancio misterUfficio862, window.__CPM_UFFICIO862=1):
     GESTO   testimone __CPM_UFF862.gesto992: peso arrivato a 1, almeno 2 battute della destra e 2 della sinistra, la mano piu' alta
             almeno 0,08 m sopra il piano (0,785), la destra percorre almeno 0,25 m
     BUSTO   mentre gesticola (5,5-7,4 s di scena, camera ferma dai 6 s) la testa si sposta di <= 0,5 cm
     POSA    finito il gesto (dopo 8,3 s) le mani tornano sul piano: polsi fra 0,79 e 0,87 m, e restano fermi (<= 0,5 cm in 2,5 s)
     SGUARDO fra lo sguardo (ossa) e la camera (gli occhi del giocatore) <= 1,5° a camera ferma (col rosso ~3°: l'alzata del 869 c'era gia')
   BORDO CAMPO (salvataggio S12, compito del big match forzato col gancio bordoCampo876(true), window.__CPM_BC876=1):
     SGUARDO fra lo sguardo e la camera <= 1,5° a camera ferma
   SPOGLIATOIO, discorso del mister prima della partita (banco __CPM_APRI854, scena «mister», tipo derby):
     SGUARDO testimone G.sguardo992: a peso pieno fra lo sguardo e la testa del seduto guardato <= 6° (errMax), almeno 3 seduti guardati
   FESTA (banco __CPM_APRI854, gavettone, marcatore un compagno):
     SGUARDO testimone G.sguardo992 (chi = marcatore): mentre il mister applaude e ride la testa si gira verso il marcatore, almeno 35° piu'
             vicina della testa della clip. Non arriva a guardarlo: la clip dell'applauso tiene la testa ~105° lontano e il collo ha il tetto di
             46° (misurato: ~106° → ~60°). Girare il corpo toglierebbe il viso dalla camera, che in quel momento inquadra lui.
   Rosso: GESTO assente nell'ufficio; gli scarti di sguardo misurati dallo stesso testimone (in tutti e due i bracci) sopra la soglia
   verde (BORDO CAMPO > 3°, SPOGLIATOIO > 6°, FESTA > 46°, il tetto del collo, e 35° oltre il verde: misurati 74,7° contro 8,6°; il vecchio 75 stava a un decimo di grado dalla misura, giro 3031). Errori di pagina = rosso.
   Uso: node gesti-sguardi-992.mjs · CPM_SOLO=ufficio|bordo|pre|festa (parziale: non vale) · CPM_FOTO=1 foto a 412 px (2x) in out/gesti-sguardi-992/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '', FOTO = !!process.env.CPM_FOTO;
const R1224 = !!process.env.CPM_ROSSO1224;/* [giro 1224 · PO-1451] il gesto di prima con la statura vera: UFFICIO GESTO deve uscire rosso */
const OUT = new URL('./out/gesti-sguardi-992/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const HERO = 'Giro Prova', MISTER = { name: 'Carlo Bruni', style: 'Offensivo' };
const FESTA = { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: false, marcNome: 'Simone Leone', marcNum: 8, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Il secchio stasera lo pago io!', avv: 'AC Lombarda', seme: 1 };
const srv = await startServer(), port = srv.address().port, url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, browser = await launchBrowser();
const d3 = (a, b) => (a && b) ? Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) : null;
async function pagina(init, arg) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 0.5 /* [giro 3031] senza foto basta meta' risoluzione: si misurano le ossa, servono fotogrammi (sul runner 0 campioni nella festa) */ }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(init, arg);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  return { ctx, page, errs };
}
async function carriera(page) {
  await sleep(1200); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
}
/* ── UFFICIO ── */
async function ufficio(rosso) {
  const { ctx, page, errs } = await pagina(([s, r, r1224]) => { window.__CPM_GLB = true; window.__CPM_UFFICIO862 = 1; window.__CPM_NO_G1026 = 1; window.__CPM_NO_G2224 = 1;/* [giro 3492] il respiro del mister e' spento qui: parte da un punto a caso e da solo sposta la testa oltre il limite di 0,5 cm (0,51 su una corsa, 0,25 sulla dopo; 38 % nel conto a tavolino): qui si giudica il gesto che finisce; il respiro lo giudica fluidita-2224 */ if (r1224) window.__CPM_NO_G1224 = window.__CPM_NO_G2977 = 1;/* [giro 1224] braccio rosso: l'alzata dell'avambraccio di prima (0,45 rad), che con la statura vera del 1096 porta la mano a 0,070 *//* [giro 1026] il gesto del mister seduto e' spento per scelta di Antonio (15/12, «solo le mani dalla scrivania»): vive solo col rosso del 1026, e qui si controlla che quel codice resti sano; le mani ferme le giudica spogliatoio-1026 */ if (r) window.__CPM_NO_G992 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, rosso, R1224]);
  await carriera(page); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.misterUfficio862('panchina'));
  await page.waitForFunction(() => window.__CPM_UFF862 && window.__CPM_UFF862.pronta, null, { timeout: 90000 }).catch(() => {});
  const C = []; const t0 = Date.now(); let foto = 0;
  while (Date.now() - t0 < 90000) {
    const c = await page.evaluate(() => { const u = window.__CPM_UFF862 || {}; return { t: u.t, pos: u.pos ? JSON.parse(JSON.stringify(u.pos)) : null, g: u.gesto992 ? JSON.parse(JSON.stringify(u.gesto992)) : null, sg: u.sguardo992 ? JSON.parse(JSON.stringify(u.sguardo992)) : null, mani: u.mani || null }; });
    C.push(c);
    if (FOTO && foto === 0 && c.t >= 6.3 && (rosso || (c.g && c.g.w > 0.95))) { foto++; await page.screenshot({ path: `${OUT}ufficio-${rosso ? 'prima' : 'dopo'}.png`, clip: { x: 0, y: 0, width: 412, height: 385 } }); }
    if (c.t > 11.2) break; await sleep(120);
  }
  await ctx.close();
  const last = C[C.length - 1] || {}, R = { g: last.g, mani: last.mani, errs, n: C.length, tFine: last.t };
  const fin = (a, b) => C.filter(c => c.t >= a && c.t <= b && c.pos);
  const esc = (L, k) => { let m = 0; for (const x of L) for (const y of L) { const d = d3(x.pos[k], y.pos[k]); if (d != null && d > m) m = d; } return L.length >= 2 ? +(100 * m).toFixed(2) : null; };
  const gest = fin(5.5, 7.4); R.testaGesto = esc(gest, 'head'); R.manoGesto = esc(gest, 'hand_r');
  /* [giro 2443] «dopo» parte dalla FINE VERA del gesto (peso 0), non solo da 8,3 s: a passi lunghi la coda del gesto cadeva nella finestra (mani 2,3 cm, una volta su tre); la posizione letta si rinnova ogni mezzo secondo, quindi si aspetta un rinnovo */ const fineG = Math.max(0, ...C.filter(c => c.g && c.g.w > 0).map(c => c.t)), dopo = fin(Math.max(8.3, Math.min(9.7, fineG + 0.6)), 11.2); R.testaDopo = esc(dopo, 'head'); R.maniDopo = Math.max(esc(dopo, 'hand_l') || 0, esc(dopo, 'hand_r') || 0);
  R.polsiDopo = dopo.length ? [Math.min(...dopo.map(c => Math.min(c.pos.hand_l[1], c.pos.hand_r[1]))), Math.max(...dopo.map(c => Math.max(c.pos.hand_l[1], c.pos.hand_r[1])))].map(v => +v.toFixed(3)) : null;
  const sgF = C.filter(c => c.t >= 6.3 && c.sg && c.sg.err != null).map(c => c.sg.err); R.sgMax = sgF.length ? Math.max(...sgF) : null; R.sgN = sgF.length;
  return R;
}
/* ── BORDO CAMPO ── */
async function bordo(rosso) {
  const { ctx, page, errs } = await pagina(([s, r]) => { window.__CPM_GLB = true; window.__CPM_BC876 = 1; if (r) window.__CPM_NO_G992 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, rosso]);
  await carriera(page); await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); await sleep(800); await page.evaluate(() => window.__CPM_CAREER.compito876() || window.__CPM_CAREER.bordoCampo876(true)).catch(() => {});
  await page.waitForFunction(() => window.__CPM_BC876W && window.__CPM_BC876W.pronta, null, { timeout: 90000 }).catch(() => {});
  const L = []; const t0 = Date.now(); let foto = 0;
  while (Date.now() - t0 < 60000) { const c = await page.evaluate(() => { const u = window.__CPM_BC876W || {}; return { t: u.t, fine: u.fine, sg: u.sguardo992 ? JSON.parse(JSON.stringify(u.sguardo992)) : null, k: Object.keys(u).join(','), dom: !!document.querySelector('[data-cpm="bordocampo876"]') }; });
    if (process.env.CPM_DBG) console.log(JSON.stringify(c));
    if (c.fine && c.sg && c.sg.err != null) L.push(c.sg.err);
    if (FOTO && c.fine && foto === 0) { foto++; await page.screenshot({ path: `${OUT}bordo-${rosso ? 'prima' : 'dopo'}.png`, clip: { x: 0, y: 0, width: 412, height: 385 } }); }
    if (L.length >= 8) break; await sleep(200); }
  await ctx.close(); return { sgMax: L.length ? Math.max(...L) : null, sgN: L.length, errs };
}
/* ── SPOGLIATOIO (discorso del mister) e FESTA ── */
async function banco854(rosso, festa) {
  const { ctx, page, errs } = await pagina(([r, f]) => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); if (r) { window.__CPM_NO_G992 = 1; window.__CPM_NO_G1003 = 1; }/* [giro 1003] il rosso e' «com'era»: anche il corpo del mister resta dov'era */ window.__CPM_SCENA_pre = 'mister'; if (f) window.__CPM_SCENA_festa = 'gavettone'; }, [rosso, festa]);
  const props = festa ? { club: CLUB, avatarId: 2, heroNum: 9, heroName: HERO, compagni: COMP, tipo: 'festa', festa: FESTA, mister: MISTER } : { club: CLUB, avatarId: 2, heroNum: 9, heroName: HERO, compagni: COMP, tipo: 'derby', mister: MISTER };
  const ok = await page.evaluate(p => { window.__CPM_FINE854 = null; return typeof window.__CPM_APRI854 === 'function' ? window.__CPM_APRI854(p) : 'assente'; }, props);
  await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
  const t0 = Date.now(); let last = null, foto = 0, beats = new Set();
  while (Date.now() - t0 < 60000) {
    const c = await page.evaluate(() => { const G = window.__CPM_G854 || {}; return { b: G.beat, s: G.tScena, fine: G.fine, sg: G.sguardo992 ? JSON.parse(JSON.stringify(G.sguardo992)) : null, err: G.errore }; });
    if (c.err) { last = c; break; } beats.add(c.b); if (c.sg) last = c;
    const bFoto = festa ? 2 : 1; if (FOTO && foto === 0 && c.b === bFoto && c.s > (festa ? 5.5 : 4.9)) { foto++; await page.screenshot({ path: `${OUT}${festa ? 'festa' : 'spogliatoio'}-${rosso ? 'prima' : 'dopo'}.png`, type: 'png' }); }
    if (c.fine || c.b >= (festa ? 3 : 2) && c.s > (festa ? 6.9 : 8.0)) break; await sleep(150);
  }
  await ctx.close(); return { aperta: ok === true, sg: last && last.sg, errs, beats: [...beats] };
}
const parti = SOLO ? SOLO.split(',') : ['ufficio', 'bordo', 'pre', 'festa'];
const R = {};
for (const p of parti) {
  const f = p === 'ufficio' ? ufficio : p === 'bordo' ? bordo : (r) => banco854(r, p === 'festa');
  R[p] = { verde: await f(false), rosso: await f(true) };
  console.log(p + ' ' + JSON.stringify(R[p]));
}
await browser.close(); srv.close();
const es = []; let ok = true; const s = (c, t) => { es.push(`${c ? '✅' : '❌'} ${t}`); ok = ok && !!c; };
if (R.ufficio) { const V = R.ufficio.verde, Rr = R.ufficio.rosso, g = V.g || {};
  s(g.sec >= 5 && g.battute && g.battute.r >= 2 && g.battute.l >= 2 && Math.max(...g.alto) >= 0.08 && g.strada >= 0.25, `UFFICIO GESTO verde: battute ${JSON.stringify(g.battute)} · mano piu' alta ${g.alto && Math.max(...g.alto)} m sul piano (>= 0,08) · strada destra ${g.strada} m (>= 0,25) · ${g.sec} s di gesto (>= 5)`);
  s(V.testaGesto != null && V.testaGesto <= 0.5 && V.manoGesto >= 3, `UFFICIO BUSTO verde: mentre gesticola la testa si sposta di ${V.testaGesto} cm (<= 0,5), la mano destra di ${V.manoGesto} cm`);
  s(V.polsiDopo && V.polsiDopo[0] >= 0.79 && V.polsiDopo[1] <= 0.87 && V.maniDopo <= 0.5 && V.testaDopo <= 0.5, `UFFICIO POSA verde: dopo il gesto polsi a ${JSON.stringify(V.polsiDopo)} m (0,79-0,87), fermi: mani ${V.maniDopo} cm · testa ${V.testaDopo} cm (<= 0,5)`);
  s(V.sgN >= 3 && V.sgMax <= 1.5, `UFFICIO SGUARDO verde: fra sguardo e camera max ${V.sgMax}° su ${V.sgN} campioni (<= 1,5°; col rosso ${Rr.sgMax}°: l'alzata del 869 guardava gia' quasi in camera, qui si aggiunge il lato)`);
  s(!Rr.g, `UFFICIO rosso: nessun gesto (${!Rr.g}) → il guardiano lo vede`);
  s(!V.errs.length && !Rr.errs.length, `UFFICIO errori di pagina ${V.errs.length}/${Rr.errs.length} ${JSON.stringify(V.errs.concat(Rr.errs)).slice(0, 200)}`); }
if (R.bordo) { const V = R.bordo.verde, Rr = R.bordo.rosso;
  s(V.sgN >= 3 && V.sgMax <= 1.5, `BORDO CAMPO SGUARDO verde: fra sguardo e camera max ${V.sgMax}° su ${V.sgN} (<= 1,5°)`);
  s(Rr.sgMax != null && Rr.sgMax > 3, `BORDO CAMPO rosso: sguardo a ${Rr.sgMax}° (> 3°) → il guardiano lo vede`);
  s(!V.errs.length && !Rr.errs.length, `BORDO CAMPO errori di pagina ${V.errs.length}/${Rr.errs.length}`); }
if (R.pre) { const V = R.pre.verde, Rr = R.pre.rosso, g = V.sg || {}, gr = Rr.sg || {};
  s(V.aperta && g.n >= 5 && g.errMax <= 6 && (g.guardati || []).length >= 3 && g.chi === 'seduti', `SPOGLIATOIO SGUARDO verde: ${g.n} campioni a peso pieno, scarto max ${g.errMax}° (<= 6) · medio ${g.errMed}° · seduti guardati ${JSON.stringify(g.guardati)} (>= 3)`);
  s(Rr.aperta && gr.n >= 5 && gr.errMed > 6, `SPOGLIATOIO rosso: scarto medio ${gr.errMed}° (max ${gr.errMax}°) con la testa della clip (> 6) → il guardiano lo vede`);
  s(!V.errs.length && !Rr.errs.length, `SPOGLIATOIO errori di pagina ${V.errs.length}/${Rr.errs.length} ${JSON.stringify(V.errs.concat(Rr.errs)).slice(0, 200)}`); }
if (R.festa) { const V = R.festa.verde, Rr = R.festa.rosso, g = V.sg || {}, gr = Rr.sg || {};/* la clip dell'applauso gira la testa di ~105° lontano dal marcatore: il collo arriva al suo tetto (46°), non oltre */
  s(V.aperta && g.n >= 5 && g.chi === 'marcatore' && gr.errMed - g.errMed >= 35, `FESTA SGUARDO verde: la testa si gira verso il marcatore · scarto medio ${g.errMed}° contro ${gr.errMed}° della clip (almeno 35° in meno; il tetto del collo e' 46°)`);
  s(Rr.aperta && gr.n >= 5 && gr.errMed > 46 && gr.errMed >= g.errMed + 35, `FESTA rosso: scarto medio ${gr.errMed}° con la testa della clip (> 46, piu' di quanto il collo possa girare, e 35 oltre il verde) → il guardiano lo vede`);
  s(!V.errs.length && !Rr.errs.length, `FESTA errori di pagina ${V.errs.length}/${Rr.errs.length} ${JSON.stringify(V.errs.concat(Rr.errs)).slice(0, 200)}`); }
console.log(es.join('\n'));
const tutto = parti.length === 4;
console.log(ok ? (tutto ? 'ESITO gesti-sguardi-992: PASS (verde VERDE · rosso ROSSO)' : 'ESITO gesti-sguardi-992: parziale verde (CPM_SOLO: non vale)') : 'ESITO gesti-sguardi-992: FAIL');
process.exit(ok ? 0 : 1);
