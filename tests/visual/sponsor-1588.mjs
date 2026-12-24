#!/usr/bin/env node
/* [giro 1588 · PO-1815 «lo sponsor non si vede bene, anche negli spogliatoi»] GUARDIANO — LO SPONSOR SUL PETTO E' GRANDE, NITIDO, CENTRATO
   E CONTRASTATO. Il marchio di maglia ora e' un decalco a parte (src/12 _decal1588, trama 512x144 condivisa) invece di essere dipinto nella
   tela della maglia a 256 px. Per ogni maglia misurata: primo piano del petto dal davanti (camera nuova, stessa scena e stesse luci), disegnato
   due volte, col decalco e senza; la differenza e' la scritta.
     larghezza  della scritta / larghezza delle spalle  >= 0,45
     centro     |centro scritta - centro petto| / spalle <= 0,12
     contrasto  differenza media di luce sotto la scritta >= 45 (su 255)
     nitidezza  quota dei pixel di bordo della scritta che passano in <= 2 px dal 20% all'80% del salto >= 0,5
   Dove: spogliatoio, presentazione (scene montate dal banco) e partita (highlight forzato, corpi accesi: casa, trasferta, portieri). Piu':
   la Nazionale non porta sponsor di club, e un cambio di sponsor in carriera (window.__CPM_EROE23.sponsor) cambia il nome sul petto.
   [giro 1928] dal giro 1742 il marchio e' nello shader della maglia (il decalco non si monta piu'): «senza» = trama delle scritte nera
   (uniform t1742 letta dalle proprieta' del renderer); «vista» = la sola maglia disegnata. La maglia del club dell'eroe deve portare lo sponsor.
   Rosso: FL=__CPM_NO_G1090 (sponsor tolto dalla maglia) -> scritta 0 px sulla maglia del club; FL=__CPM_NO_G1588N -> Nazionale col marchio.
   CPM_PARTI=scene,partita per una parte sola; FOTO=1 salva i primi piani in out/sponsor-1588/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, apriPartita780, sleep } from './lib/harness.mjs';
const FL = (process.env.FL || '').split(',').filter(Boolean);
const PARTI = (process.env.CPM_PARTI || 'scene,partita').split(',');
const FOTO = !!process.env.FOTO; const OUT = 'out/sponsor-1588' + (FL.length ? '-rosso' : ''); if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
};
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const fails = [], righe = [];
/* misura dentro la pagina: tutte le maglie visibili (fino a `max`), primo piano dal davanti, col decalco e senza */
const MISURA = ({ max }) => {
  const T = THREE, W = window.__R1588; if (!W || !W.rr) return { err: 'nessun renderer' };
  const rr = W.rr, sc = W.sc; const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; };
  const C = rr.domElement, w = C.width, h = C.height; const out = []; const visti = new Set();
  const NERO = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, T.RGBAFormat); NERO.needsUpdate = true; const ATT = (window.__CPM_EROE23 && window.__CPM_EROE23.col || '').toLowerCase();
  const sh = []; sc.traverse(m => { if (m.isSkinnedMesh && vis(m) && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShirt' && !m.userData.dec1588) sh.push(m); });
  const c2d = document.createElement('canvas'); c2d.width = w; c2d.height = h; const g2 = c2d.getContext('2d', { willReadFrequently: true });
  const leggi = () => { g2.clearRect(0, 0, w, h); g2.drawImage(C, 0, 0); return g2.getImageData(0, 0, w, h).data; };
  for (const m of sh) {
    if (out.length >= max) break;
    const B = {}; for (const x of m.skeleton.bones) B[x.name] = x; const sp = B.spine_03, nk = B.neck_01, ul = B.upperarm_l, ur = B.upperarm_r; if (!sp || !nk || !ul || !ur) continue;
    const P = o => o.getWorldPosition(new T.Vector3()); const pS = P(sp), pN = P(nk), pL = P(ul), pR = P(ur);
    const up = pN.clone().sub(pS).normalize(), r = pR.clone().sub(pL); const sw = r.length(); r.addScaledVector(up, -r.dot(up)).normalize();
    const f = new T.Vector3().crossVectors(up, r).normalize(); /* davanti del busto */
    const ctr = pS.clone().lerp(pN, 0.25);
    const fr = 1.6 * sw / (2 * Math.tan(15 * Math.PI / 180) * (w / h)); /* le spalle occupano ~60% della larghezza */
    const cam = new T.PerspectiveCamera(30, w / h, Math.max(0.01, fr - 0.6 * sw), 200); /* il piano vicino taglia muri e armadietti davanti al petto, non le braccia */ cam.position.copy(ctr).addScaledVector(f, fr); cam.up.copy(up); cam.lookAt(ctr); cam.updateMatrixWorld(true);
    /* [giro 1928] dal giro 1742 la scritta e' nello shader della maglia (uniform t1742): «senza» = la stessa maglia con la trama delle scritte nera */
    const DC = (m.children || []).filter(x => x.userData && x.userData.dec1588); /* il decalco del giro 1588 resta dove la maglia non ha le scritte nello shader (serata) */
    const U = DC.length ? null : (rr.properties.get(m.material) || {}).uniforms; const dec = DC.length ? DC : U && U.t1742 ? [U] : [];
    const tScr = U && U.t1742 ? U.t1742.value : null; const con = v => { DC.forEach(d => { d.visible = v; }); if (U && U.t1742) U.t1742.value = v ? tScr : NERO; };
    const kit = (m.parent && (() => { for (let y = m; y; y = y.parent) if (y.userData && y.userData.kit868) return y.userData.kit868; return null; })()) || {};
    const pj = v => { const q = v.clone().project(cam); return [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h]; };
    const [cx0] = pj(ctr), sL = pj(pL), sR = pj(pR); const swPx = Math.hypot(sR[0] - sL[0], sR[1] - sL[1]);
    con(true); rr.render(sc, cam); const A = leggi(); const foto = c2d.toDataURL('image/jpeg', 0.85);
    con(false); rr.render(sc, cam); const Bd = leggi();
    /* quanta scritta si vede: la stessa camera con la sola maglia disegnata (nessun braccio o corpo davanti) */
    const nas = []; sc.traverse(o => { if (o.isMesh && o !== m && !DC.includes(o) && o.visible) { nas.push(o); o.visible = false; } });
    con(true); rr.render(sc, cam); const Z = leggi(); con(false); rr.render(sc, cam); const Zb = leggi(); con(true); nas.forEach(o => { o.visible = true; });
    const L = (D, i) => 0.299 * D[i] + 0.587 * D[i + 1] + 0.114 * D[i + 2];
    let n = 0, sx = 0, mnx = 1e9, mxx = -1e9, sd = 0; const msk = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = 4 * (y * w + x); const d = Math.abs(L(A, i) - L(Bd, i)); if (d > 25 && Math.abs(L(Z, i) - L(Zb, i)) > 25) { /* [giro 1928] solo dove la scritta c'e' anche con la sola maglia: fuochi e bandiere animati cambiano fra due disegni */ msk[y * w + x] = 1; n++; sx += x; sd += d; if (x < mnx) mnx = x; if (x > mxx) mxx = x; } }
    /* nitidezza: lungo le righe, per ogni bordo della scritta (salto di luce >= 40 fra 6 px) quanti pixel servono dal 20% all'80% */
    let bordi = 0, netti = 0; const LA = new Float32Array(w * h); for (let i = 0; i < w * h; i++) LA[i] = L(A, 4 * i);
    for (let y = 0; y < h; y += 2) for (let x = 3; x < w - 3; x++) { if (!msk[y * w + x]) continue; const a = LA[y * w + x - 3], c = LA[y * w + x + 3]; if (Math.abs(c - a) < 40) continue;
      const lo = Math.min(a, c), hi = Math.max(a, c), t20 = lo + 0.2 * (hi - lo), t80 = lo + 0.8 * (hi - lo); let k = 0; for (let q = -3; q <= 3; q++) { const v = LA[y * w + x + q]; if (v > t20 && v < t80) k++; }
      bordi++; if (k <= 2) netti++; x += 3; }
    let nz = 0; for (let i = 0; i < w * h; i++) if (Math.abs(L(Z, 4 * i) - L(Zb, 4 * i)) > 25) nz++;
    out.push({ sp: kit.sp || (DC.length ? 'decalco' : null) || (ATT && String(kit.shirt || '').toLowerCase() === ATT ? 'atteso' : null), vista: nz ? +(n / nz).toFixed(2) : 0, kit: kit.shirt || null, dec: dec.length, eroe: false, px: n, larg: n ? +((mxx - mnx) / swPx).toFixed(2) : 0, centro: n ? +(Math.abs(sx / n - cx0) / swPx).toFixed(2) : 1,
      contr: n ? +(sd / n).toFixed(1) : 0, netti: bordi ? +(netti / bordi).toFixed(2) : 0, bordi, foto });
  }
  return { out, maglie: sh.length };
};
const giudica = (dove, res) => {
  if (res.err) { fails.push(`${dove}: ${res.err}`); return; }
  let visti = 0;
  for (const [i, x] of res.out.entries()) {
    if (FOTO) fs.writeFileSync(`${OUT}/${dove}-${i}.jpg`, Buffer.from(x.foto.split(',')[1], 'base64'));
    /* una maglia senza decalco e' un difetto; una col decalco coperto (busto chinato, braccia davanti) non si giudica */
    if (!x.sp) { righe.push(`${dove} #${i} maglia ${x.kit} senza sponsor (arbitro, Nazionale o Primavera): non giudicata`); continue; }
    if (x.dec && x.vista < 0.85 && x.px > 0) { righe.push(`${dove} #${i} maglia ${x.kit} decalchi ${x.dec} · scritta coperta (${x.px} px, vista ${x.vista}), non giudicata`); continue; }
    visti++;
    const ok = x.dec > 0 && x.sp && x.px > 200 && x.larg >= 0.45 && x.centro <= 0.12 && x.contr >= 45 && x.netti >= 0.5;
    righe.push(`${dove} #${i} maglia ${x.kit} decalchi ${x.dec} · scritta ${x.px} px · larghezza ${x.larg} · centro ${x.centro} · contrasto ${x.contr} · nitidi ${x.netti} (${x.bordi} bordi) ${ok ? 'ok' : 'NO'}`);
    if (!ok) fails.push(`${dove} #${i}: scritta ${x.px} px, larghezza ${x.larg}, centro ${x.centro}, contrasto ${x.contr}, nitidi ${x.netti}`);
  }
  if (visti < 2) fails.push(`${dove}: ${visti} maglie giudicate su ${res.out.length} (non giudicato)`);
};
const SPIA = (f) => { const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer;
  const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__R1588 = { rr, sc: s }; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5);
  for (const k of f) window[k] = 1; };

if (PARTI.includes('scene')) for (const [nome, [comp, props]] of Object.entries(SCENE)) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(([c, f]) => { window.__CPM_EROE23 = { nome: 'Marco Ferrante', avatarId: 3, col: c, c2: '#f2d14b', sponsor: { name: 'VOLTARA', clubId: 'prova1029' }, stagione: 1 }; for (const k of f) window[k] = 1; }, [CLUB.c, FL]);
  await page.addInitScript(SPIA, []);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e); } }, [comp, props]);
  if (mont !== true) { fails.push(`${nome}: non montata ${mont}`); await ctx.close(); continue; }
  await page.waitForFunction(() => !!window.__R1588, null, { timeout: 90000 }).catch(() => {}); await sleep(7000);
  giudica(nome, await page.evaluate(MISURA, { max: 4 }));
  await ctx.close();
}

if (PARTI.includes('partita')) {
  const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Sponsor1588' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara: async p => { await p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; for (const k of f) window[k] = 1; }, FL); await p.addInitScript(SPIA, []); } });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false));
  /* un highlight forzato: in campo i ventidue coi corpi veri (casa, trasferta, portieri) */
  await page.evaluate(() => window.__CPM_FORCE_SIT(0, false));
  await page.waitForFunction(() => window.__R1588 && (window.__CPM_AV1029 ? (window.__CPM_AV1029() || []).length >= 20 : true), null, { timeout: 90000 }).catch(() => {}); await sleep(9000);
  const res = await page.evaluate(MISURA, { max: 40 });
  if (!res.err) { /* uno per colore di maglia (casa, trasferta, i due portieri) */ const per = {}; res.out = res.out.filter(x => { const k = x.kit || '?'; per[k] = (per[k] || 0) + 1; return per[k] <= 2; }); }
  giudica('partita', res);
  if (!res.err) { const colori = new Set(res.out.map(x => x.kit)); righe.push(`partita: colori di maglia misurati ${[...colori].join(' ')}`); if (colori.size < 3) fails.push(`partita: solo ${colori.size} colori di maglia misurati (servono casa, trasferta e almeno un portiere)`); }
  /* Nazionale senza sponsor di club · cambio di sponsor in carriera */
  const naz = await page.evaluate(() => { const club = { id: 'prova1588', n: 'Prova', p: 70, lg: 'ita' }; const E = window.__CPM_EROE23 = Object.assign({}, window.__CPM_EROE23 || {}, { sponsor: { name: 'PRIMOMARCHIO', clubId: 'prova1588' } });
    const a = sponsorMaglia1090(club); E.sponsor = { name: 'SECONDOMARCHIO', clubId: 'prova1588' }; const b2 = sponsorMaglia1090(club);
    return { a, b: b2, it: sponsorMaglia1090({ id: 'it-nt', n: 'Italia', c: '#003399' }), br: sponsorMaglia1090({ id: 'br-nt', n: 'Brasile' }), nt: sponsorMaglia1090({ id: 'nt', n: 'Italia' }), lg: sponsorMaglia1090({ id: 'x', n: 'Italia', lg: 'Nazionale' }) }; });
  righe.push(`carriera: sponsor ${naz.a} -> ${naz.b} · Nazionale: Italia ${naz.it} · Brasile ${naz.br} · nt ${naz.nt} · lega Nazionale ${naz.lg}`);
  if (naz.a !== 'PRIMOMARCHIO' || naz.b !== 'SECONDOMARCHIO') fails.push(`il cambio di sponsor in carriera non arriva al petto (${naz.a} -> ${naz.b})`);
  if (naz.it || naz.br || naz.nt || naz.lg) fails.push(`la Nazionale porta uno sponsor di club (${naz.it}/${naz.br}/${naz.nt}/${naz.lg})`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r);
if (FL.length) { /* braccio rosso: ogni bandiera deve far cadere il suo controllo */
  const att = []; if (FL.includes('__CPM_NO_G1090')) att.push(['sponsor tolto', fails.some(f => / #\d+: scritta 0 px/.test(f))]);
  if (FL.includes('__CPM_NO_G1588N')) att.push(['Nazionale', fails.some(f => /Nazionale porta/.test(f))]);
  const ok = att.length && att.every(a => a[1]); console.log(fails.map(f => '  ' + f).join('\n'));
  console.log(ok ? `✅ ROSSO come atteso (${att.map(a => a[0]).join(' + ')})` : `❌ il rosso non riproduce: ${JSON.stringify(att)}`); process.exit(ok ? 0 : 1); }
const braccio = 'verde';
console.log(fails.length ? `❌ FAIL sponsor-1588 [${braccio}]\n  ` + fails.join('\n  ') : `✅ PASS sponsor-1588 [${braccio}]`);
process.exit(fails.length ? 1 : 0);
