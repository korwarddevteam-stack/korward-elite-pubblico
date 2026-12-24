#!/usr/bin/env node
/* GUARDIANO gomito-1592 — giro 1592, PO-1819 (Antonio 23/12 19:57 «mi raccomando alle scene 3D, al movimento del braccio e relativa
   posizione umana, in molte scene sembrano contorcersi»). Le clip di mocap dei gesti (scivolate, sgambetto, rimessa, parate) portano
   l'avambraccio fuori dal piano della cerniera del gomito (il gomito sembra piegato all'indietro): in partita, seme 123, scivolata
   mx-soccer-tackle-2 fino a 69 gradi. Ora _gomito1592 (src/12) applica ai corpi con un gesto in corso la risoluzione della cerniera della
   serata (_risolvi256, src/16) con continuita' fra fotogrammi (la torsione dell'omero insegue la soluzione a non piu' di 600 gradi/s).
   Testimone __CPM_G1592 (in pagina, solo cpmtest), per clip: max = fuori piano PRIMA della risoluzione (gradi), dopo = DOPO, omero =
   velocita' piu' alta degli omeri in gradi al secondo di scena (dopo la risoluzione, o della clip col rosso A).
   Partita vera (salvataggio S12, attaccante, pilota che tira, tramonto, corpi accesi), seme CPM_SEMI (123), primi CPM_MAXHL (2) highlight.
   Misurato: verde tackle-2 max 69 dopo 1,1 omero 2054 · rosso A (__CPM_NO_G1592, niente risoluzione) omero della clip 1939 ·
   rosso B (__CPM_NO_G1592B, risoluzione senza continuita') omero 3589 (l'omero si ribalta di 160-170 gradi in un fotogramma).
   VERDE: almeno una clip con max >= 40, ogni clip con dopo <= 12, omero di ogni clip <= 2700.
   ROSSO A: una clip resta fuori piano >= 40 (dopo non misurato = max). ROSSO B: una clip con omero >= 3000.
   Esce 0 solo con verde verde e i due rossi rossi. USO: CPM_CHROME=/opt/pw-browsers/chromium node gomito-1592.mjs
   [giro 1694 · PO-1921] RIPARATO: il seme 123 non produce piu' mx-soccer-tackle-2 (lo staging e' cambiato) e la clip, quando c'e', non
   ribalta piu' l'omero da sola: misurato al banco con la scivolata forzata, omero 1870 gradi/s col verde E col rosso B (il braccio rosso
   non separava piu', e il guardiano usciva rosso sul treno). Ora tutto al banco, pagina nuova per braccio: gi31 riuscita + gi168 fallita
   con l'esecuzione imposta (__CPM_VAR23_FORZA tackle = mx-soccer-tackle-2), testimone __CPM_G1592 come prima (verde: max >= 40,
   dopo <= 12, omero <= 2700; rosso A: dopo >= 40). Il ribaltamento che il rosso B deve mostrare il gioco non lo produce piu': lo
   PROVOCA la sonda (regola dei controlli instabili). Sul corpo dell'eroe, dentro un solo evaluate (il mixer non gira in mezzo), il
   gomito e' piegato 69 gradi e l'avambraccio salta di 150 gradi sul proprio asse ogni 30 fotogrammi (come il passaggio dietro la
   cerniera a pochi fotogrammi al secondo); la risoluzione con continuita' (_risolvi256 opt.cont, la stessa di _gomito1592) gira a
   1/60 s. Misurato: verde 602 gradi/s (il tetto di 600), rosso B 8938. Provocato verde <= 700, rosso B >= 3000. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const SCENE = [[31, 0, 'success'], [168, 0, 'fail']], CLIP = 'mx-soccer-tackle-2';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

/* il ribaltamento provocato: torna l'omero piu' veloce (gradi al secondo di scena) */
function provoca() { const T = THREE; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return { err: 'nessun corpo' };
  const h = AV.find(a => a && a.proc && a.proc._isHero && a._pkg1592 && a.visualRoot); if (!h || typeof _risolvi256 !== 'function') return { err: 'eroe senza pacchetto' };
  const r = h.visualRoot, B = {}; r.traverse(o => { if (o.isBone) B[o.name] = o; });
  const N = ['upperarm_l', 'lowerarm_l', 'hand_l', 'upperarm_twist_01_l', 'lowerarm_twist_01_l', 'upperarm_r', 'lowerarm_r', 'hand_r', 'upperarm_twist_01_r', 'lowerarm_twist_01_r'];
  const sv = N.map(n => B[n] ? B[n].quaternion.clone() : null), rimetti = () => N.forEach((n, i) => { if (B[n] && sv[i]) B[n].quaternion.copy(sv[i]); });
  const R = _risolvi256(r, h._pkg1592, { cont: true }); if (!R) { rimetti(); return { err: 'risoluzione assente' }; }
  let mx = 0, prev = null;
  for (let f = 0; f < 180; f++) { rimetti();
    for (const k of ['l', 'r']) { const L = B['lowerarm_' + k]; const ax = L.position.clone().normalize(); const pp = new T.Vector3(0, 0, 1); if (Math.abs(pp.dot(ax)) > 0.9) pp.set(0, 1, 0); pp.addScaledVector(ax, -pp.dot(ax)).normalize();
      L.quaternion.copy(new T.Quaternion().setFromAxisAngle(ax, (Math.floor(f / 30) % 2) * 2.6)).multiply(new T.Quaternion().setFromAxisAngle(pp, 1.2)); }
    r.updateMatrixWorld(true); R(1, 1 / 60); const cur = [B.upperarm_l.quaternion.clone(), B.upperarm_r.quaternion.clone()];
    if (prev) for (let i = 0; i < 2; i++) mx = Math.max(mx, cur[i].angleTo(prev[i]) * 57.2958 * 60); prev = cur; }
  R(0); rimetti(); return { omero: Math.round(mx) }; }

async function braccio(rosso) { const C = {}; let err = 0, prov = null;
  for (const [gi, ak, es] of SCENE) {
    const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); page.on('pageerror', () => err++);
    await page.addInitScript(([r, c]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'dusk'; window.__CPM_G1592 = {};
      if (r === 'A') window.__CPM_NO_G1592 = 1; if (r === 'B') window.__CPM_NO_G1592B = 1; window.__CPM_VAR23_FORZA = { tackle: c, slideTackle: c }; }, [rosso, CLIP]);
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
    const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 1.6) await sleep(80); }
    await page.mouse.click(206, 560).catch(() => {});
    await page.evaluate(e => { window.__CPM_FORCE_OUTCOME = e; }, es);
    await page.evaluate(k => window.__CPM_RESOLVE(k), ak).catch(() => {});
    { const c0 = await scena(), t0 = Date.now(); while ((await scena()) - c0 < 4.5 && Date.now() - t0 < 120000) await sleep(150); }
    const W = await page.evaluate(() => window.__CPM_G1592 || {}).catch(() => ({}));
    for (const [k, e] of Object.entries(W.clip || {})) { const c = C[k] || (C[k] = { n: 0, max: 0, dopo: 0, omero: 0 }); c.n += e.n; c.max = Math.max(c.max, e.max); c.dopo = Math.max(c.dopo, rosso === 'A' ? e.max : e.dopo); c.omero = Math.max(c.omero, e.omero || 0); }
    if (!prov && rosso !== 'A') prov = await page.evaluate(provoca).catch(e => ({ err: String(e).slice(0, 120) }));
    await page.close().catch(() => {}); }
  const nome = rosso ? 'ROSSO ' + rosso : 'VERDE', L = Object.values(C), giud = !!(C[CLIP] && C[CLIP].max >= 40);
  const fuori = L.reduce((m, c) => Math.max(m, c.dopo), 0), om = L.reduce((m, c) => Math.max(m, c.omero), 0), po = prov && prov.omero;
  console.log(`${nome}: errori ${err} · ${JSON.stringify(C)} · provocato ${JSON.stringify(prov)}`);
  let ok, perche;
  if (!giud) { ok = false; perche = 'NON GIUDICATO: la scivolata imposta non e\' uscita fuori piano'; }
  else if (rosso === 'A') { ok = fuori >= 40; perche = ok ? 'come atteso' : 'il rosso non si vede'; }
  else if (!(po >= 0)) { ok = false; perche = 'NON GIUDICATO: ribaltamento provocato non misurato'; }
  else if (rosso === 'B') { ok = po >= 3000; perche = ok ? 'come atteso' : 'il rosso non si vede'; }
  else { ok = fuori <= 12 && om <= 2700 && po <= 700; perche = ok ? 'come atteso' : 'gomito fuori cerniera o omero a scatti'; }
  console.log(`${nome}: fuori piano dopo ${fuori} · omero ${om} gradi/s · provocato ${po} → ${perche}`);
  return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio('')) && ok;
if (!process.env.CPM_SOLO_VERDE) { ok = (await braccio('A')) && ok; ok = (await braccio('B')) && ok; }
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ gomito-1592 VERDE (verde col verde, rosso col rosso)' : '❌ gomito-1592 ROSSO');
process.exit(ok ? 0 : 1);
