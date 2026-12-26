#!/usr/bin/env node
/* [giro 1043 · PO-1245] SONDA: la pelle delle teste COTTE a velo alzato (cioe' quando si vedono) in firma, ufficio, impegni e autografi.
   Ogni scena si monta da sola sul banco (?cpmtest=1, corpi accesi, 412x915), pagina nuova per scena. Si aspetta che il velo del giro 1029
   si alzi (sotto il velo c'e' la testa provvisoria, che nessuno vede), poi il testimone di pelle-240 (riquadro 0,18, rif532) misura ogni
   corpo con un nome: CIE76 fra il viso reso e la figurina (il metro dell'infermeria, giro 1029) e fra resa e ritratto sugli stessi pixel.
   CPM_SOLO=firma,ufficio,spot,... per alcune scene. CPM_D532='{"firma":[r,g,b]}' per tarare (solo banco). CPM_ROSSO=1 arma __CPM_NO_G1043.
   CPM_FOTO=<cartella> scrive una foto per scena. Stampa una riga JSON per scena. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { orologio1610 } from './braccia-passi-1610.mjs';
/* [giro 2962] orologio fermo per i controlli che misurano un viso in una scena che si muove: durante il caricamento la scena avanza di 1 ms a passo e disegna un passo su sei (i modelli
   arrivano in tempo vero), poi `avanti2962` la porta a un istante scelto (disegna solo gli ultimi due passi) e lascia ridisegnare quell'istante quante volte serve. `orologio2962` va messo prima della pagina. */
export const orologio2962 = async page => { await page.addInitScript(() => { window.__RAF2962 = window.requestAnimationFrame.bind(window); }); await page.addInitScript(orologio1610); };
export const fermo2962 = page => page.evaluate(() => { const P = window.__P1610, O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), R = r.render; r.render = function () { if (!P.salta) return R.apply(this, arguments); }; return r; }; N.prototype = O.prototype; Object.assign(N, O); THREE.WebGLRenderer = N; P.mano = true; P.d = 1; let k = 0; const g = () => { if (P.d != null && !P.occupato) { P.salta = P.d > 0 && k++ % 6 > 0; P.passo(P.d); P.salta = false; } window.__RAF2962(g); }; window.__RAF2962(g); });
export const avanti2962 = (page, ms, passo = 1000 / 30) => page.evaluate(async ([ms, p]) => { const P = window.__P1610; P.occupato = true; for (let i = Math.round(ms / p); i > 0; i--) { P.salta = i > 2; P.passo(p); await new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = r; m.port2.postMessage(0); }); } P.salta = false; P.d = 0; P.occupato = false; }, [ms, passo]);
export const CLUB = { id: 'prova1043', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
export const SCENE = [
  { k: 'firma', comp: 'FirmaStage1019', fasi: ['firma', 'foto'], props: { tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 } },
  { k: 'ufficio', comp: 'UfficioStage862', props: { coachName: 'Aldo Benvenuti', tema: 'fiducia' } },
  { k: 'impegno-spot', comp: 'ImpegnoStage863', props: { tipo: 'spot', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, stagione: 6 }, fermo: 2400 },
  { k: 'impegno-ospedale', comp: 'ImpegnoStage863', props: { tipo: 'ospedale', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, stagione: 6 } },
  { k: 'impegno-scuola', comp: 'ImpegnoStage863', props: { tipo: 'scuola', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, stagione: 6 }, fermo: 2400 },
  { k: 'impegno-beneficenza', comp: 'ImpegnoStage863', props: { tipo: 'beneficenza', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, stagione: 6 } },
  { k: 'autografi-883', comp: 'AutografiStage883', props: { nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, stagione: 6, gradino: 2 }, pin: 2500 },
];
const lab = ([r, g, bb]) => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const R = f(r), G = f(g), B = f(bb);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883; const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; x = t(x); y = t(y); z = t(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const hex = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const de = (a, b) => { const A = lab(a), B = lab(b); return +Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]).toFixed(1); };
/* viso e mani letti dallo schermo: pixel di pelle (r>g>b) nel cerchio del viso (0,6 del raggio) e della mano; mediana per canale */
export async function schermo(page) {
  await page.evaluate(() => { window.__S1043 = { chiedi: true, minPx: 412 * 600 }; });
  await page.waitForFunction(() => window.__S1043 && window.__S1043.url, null, { timeout: 30000 }).catch(() => {});
  return page.evaluate(async () => { const W = window.__S1043; if (!W || !W.url) return { errore: window.__S1043E || 'nessun disegno' }; const im = new Image(); im.src = W.url; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const g = cv.getContext('2d'); g.drawImage(im, 0, 0); const D = g.getImageData(0, 0, cv.width, cv.height).data;
    const leggi = (c, rad) => { const a = [[], [], []]; const R = Math.max(2, rad); for (let y = Math.floor(c[1] - R); y <= c[1] + R; y++) for (let x = Math.floor(c[0] - R); x <= c[0] + R; x++) { if (x < 0 || y < 0 || x >= cv.width || y >= cv.height || (x - c[0]) ** 2 + (y - c[1]) ** 2 > R * R) continue;
      const i = (y * cv.width + x) * 4, r = D[i], gg = D[i + 1], b = D[i + 2]; if (r > 60 && r > gg && gg > b && r - b > 25) { a[0].push(r); a[1].push(gg); a[2].push(b); } }
      if (a[0].length < 20) return null; return { n: a[0].length, p: a.map(z => { z.sort((x, y) => x - y); return z[z.length >> 1]; }) }; };
    return W.visi.filter(v => v.vis && v.c[2] < 1).map(v => { const f = window.__CPM_FIG240 ? window.__CPM_FIG240(v.nome) : null; const ms = v.mani.map(m => leggi(m.c, m.rad)).filter(Boolean);
      let crop = null; try { const R = v.rad, x0 = Math.max(0, v.c[0] - 4 * R), y0 = Math.max(0, v.c[1] - 3 * R), w = Math.min(cv.width - x0, 8 * R), h = Math.min(cv.height - y0, 12 * R); const c2 = document.createElement('canvas'); c2.width = 240; c2.height = 360; c2.getContext('2d').drawImage(cv, x0, y0, w, h, 0, 0, 240, 360); crop = c2.toDataURL('image/jpeg', 0.9); } catch (e) {}
      return { r: v.ruolo, cotta: v.cotta, rad: +v.rad.toFixed(1), crop, viso: leggi(v.c, v.rad * 0.6), mano: ms.length ? ms.sort((a, b) => b.n - a.n)[0] : null, collo: v.collo ? leggi(v.collo.c, v.collo.rad) : null, fig: f && f.p }; }); });
}
export async function misuraScena(b, port, S, { rosso = false, d532 = null, foto = null, w = 412, h = 915, dsf = 1, flag = null, primaDiChiudere = null } = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; window.__CPM_IMPEGNI863 = 1; window.__CPM_UFFICIO862 = 1; window.__CPM_AUTOGRAFI883 = 1;
    if (o.rosso) window.__CPM_NO_G1043 = 1; if (o.d532) window.__CPM_D532 = o.d532; if (o.flag) for (const k of Object.keys(o.flag)) window[k] = o.flag[k];
    /* MISURA SULLO SCHERMO: nel disegno stesso della camera di scena (la tela piu' grande), viso e mani proiettati e letti dalla tela appena disegnata */
    window.__ARMA1043 = () => { const O = THREE.WebGLRenderer; if (O.__s1043) return; const N = function (op) { const r = new O(op); const R0 = r.render.bind(r); r.render = function (sc, cam) { const out = R0(sc, cam); try { const W = window.__S1043; const cv = r.domElement;
        if (W && W.chiedi && sc && sc.isScene && cam && cv.isConnected && cv.width * cv.height >= W.minPx) { const T = THREE, v = new T.Vector3(), up = new T.Vector3(), dx = new T.Vector3(); W.chiedi = false; const visi = [];
          cam.updateMatrixWorld(true); dx.setFromMatrixColumn(cam.matrixWorld, 0).normalize(); const pr = q => { v.copy(q).project(cam); return [(v.x + 1) / 2 * cv.width, (1 - v.y) / 2 * cv.height, v.z]; };
          sc.traverse(o => { const u = o.userData; if (!u || !u.chi240 || !u.chi240.nome || !u.testa470) return; let H = null, Nk = null, hs = []; o.traverse(b => { if (!b.isBone) return; const n = b.name.toLowerCase(); if (n === 'head' && !H) H = b; if (n === 'neck_01' && !Nk) Nk = b; if (/^hand_[lr]$/.test(n)) hs.push(b); });
            if (!H) return; o.updateMatrixWorld(true); const h = H.getWorldPosition(new T.Vector3()); up.set(0, 1, 0); const c = h.clone().addScaledVector(up, 0.09), r = c.clone().addScaledVector(dx, 0.075);
            const pc = pr(c), pq = pr(r); const vis = o.visible !== false; visi.push({ nome: u.chi240.nome, ruolo: u.chi240.ruolo, cotta: !!(u.testa470.tex && u.testa470.pronta), c: pc, rad: Math.hypot(pq[0] - pc[0], pq[1] - pc[1]), vis,
              collo: Nk ? (() => { const m = Nk.getWorldPosition(new T.Vector3()).lerp(h, 0.35); const pm = pr(m), pm2 = pr(m.clone().addScaledVector(dx, 0.035)); return { c: pm, rad: Math.hypot(pm2[0] - pm[0], pm2[1] - pm[1]) }; })() : null, mani: hs.map(b => { const m = b.getWorldPosition(new T.Vector3()); const pm = pr(m), pm2 = pr(m.clone().addScaledVector(dx, 0.04)); return { c: pm, rad: Math.hypot(pm2[0] - pm[0], pm2[1] - pm[1]) }; }) }); });
          W.visi = visi; W.url = cv.toDataURL('image/png'); W.wh = [cv.width, cv.height]; } } catch (e) { window.__S1043E = String(e.message); } return out; }; return r; }; N.prototype = O.prototype; N.__s1043 = true; N.__v1029 = true; THREE.WebGLRenderer = N; }; }, { rosso, d532, flag });
  if (S.fermo) await orologio2962(page);/* [giro 2962] spot e scuola: la scena corre, la misura si fa sempre S.fermo ms dopo l'alzata del velo */
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const R = { k: S.k, rosso };
  await page.evaluate(() => window.__ARMA1043()); if (S.fermo) await fermo2962(page);
  R.mont = await page.evaluate(([S, CLUB]) => { try { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(window[S.comp] || eval(S.comp), Object.assign({ club: CLUB }, S.props))); return true; } catch (e) { return String(e && e.message || e); } }, [S, CLUB]);
  if (R.mont === true) {
    /* [giro 1054 · PO-1257] FASE DI SCENA FISSATA: gli autografi hanno due tempi sull'orologio della pagina (fila 0-4,6 s, foto dopo: i bambini
       cambiano posto, camera e luce relativa). La misura cadeva nell'uno o nell'altro secondo quanto la macchina era carica (da sola: fila,
       bambini a 2-9 dal ritratto; con sei pagine in parallelo: foto, 14-19). Qui il tempo di scena e' tenuto fermo a mezza fila (S.pin ms)
       con un accessorio su stato.t0: lo strumento giudica sempre lo stesso momento. Solo banco, solo per le scene che lo chiedono. */
    if (S.pin) await page.evaluate(ms => { const mette = () => { const st = window.__CPM_AUT883; if (!st) return false; Object.defineProperty(st, 't0', { configurable: true, get: () => performance.now() - ms, set: () => {} }); return true; };
      if (!mette()) { const iv = setInterval(() => { if (mette()) clearInterval(iv); }, 5); } }, S.pin);
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 90000 }).catch(() => {});
    R.velo = await page.evaluate(() => window.__CPM_VELO1029 ? Object.assign({}, window.__CPM_VELO1029) : null);
    /* [giro 1054 · PO-1257] ATTESA DELLA COTTURA: il velo ha un tetto di 10 s (giro 1029), quindi su una macchina carica si alza con le teste ancora
       provvisorie e la misura non trova bambini cotti (0 su 8 con sei pagine in parallelo, 2 su 2 volte su 3 sul treno). Il volto non c'entra:
       si aspetta che ogni testa con un nome e visibile sia cotta (stessa lettura del testimone di schermo), tetto 150 s; se non lo e' la misura
       lo dichiara (R.cottura) e il guardiano resta ROSSO, mai verde per scarsita di campioni. */
    R.cottura = await (async () => { const t0 = Date.now(); let ultimo = null;
      while (Date.now() - t0 < 150000) { ultimo = await page.evaluate(async () => { const W = window.__S1043 = { chiedi: true, minPx: 412 * 600 }; for (let i = 0; i < 400 && !W.url && !window.__S1043E; i++) await new Promise(r => setTimeout(r, 50));
          const v = (W.visi || []).filter(x => x.vis && x.c[2] < 1 && x.nome); return { tot: v.length, cotte: v.filter(x => x.cotta).length }; });
        if (ultimo.tot > 0 && ultimo.cotte === ultimo.tot) return Object.assign({ ms: Date.now() - t0 }, ultimo); await sleep(1500); }
      return Object.assign({ ms: Date.now() - t0, scaduta: true }, ultimo); })();
    if (S.fermo) await avanti2962(page, S.fermo); await sleep(1200);
    if (foto) { fs.mkdirSync(foto, { recursive: true }); await page.screenshot({ path: `${foto}/${S.k}${rosso ? '-prima' : '-dopo'}.jpg`, type: 'jpeg', quality: 85 }); }
    R.schermo = await schermo(page);
    R.visi = []; for (const fase of (S.fasi || [null])) {
    if (fase) await page.waitForFunction(f => window.__CPM_F1019 && window.__CPM_F1019.fase === f, fase, { timeout: 20000 }).catch(() => {});
    if (fase === 'foto') { await page.waitForFunction(() => window.__CPM_F1019 && window.__CPM_F1019.lampi >= 3, null, { timeout: 30000 }).catch(() => {}); await sleep(400); }/* la foto si misura dopo l'ultimo lampo (9,3 s di scena, dura 0,25 s): il lampo e' luce di scena, non pelle *//* sul banco il testimone parte prima del primo lampo (7,3 s di scena) */
    await page.evaluate(() => { window.__CPM_G240W = { chiedi: true, scena: '', esiti: [], raggio: 0.18, foto: null, fotoMax: 0, tutti: true, rif532: true }; });
    await page.waitForFunction(() => window.__CPM_G240W.esiti.length > 0 || window.__CPM_G240W.errore, null, { timeout: 60000 }).catch(() => {});
    const C = await page.evaluate(() => { const W = window.__CPM_G240W, e = W.esiti[0]; if (!e) return { errore: W.errore || 'nessun esito' };
      return e.corpi.filter(c => c.nome).map(c => { const f = window.__CPM_FIG240 ? window.__CPM_FIG240(c.nome) : null; return { r: c.ruolo, nome: c.nome, reso: c.reso, fig: f && f.p, cotta: !!c.cotta532, rif: c.rif532, reso532: c.reso532, px: c.px }; }); });
    const fz = await page.evaluate(() => window.__CPM_F1019 ? window.__CPM_F1019.fase + (window.__CPM_F1019.lampi ? '/l' + window.__CPM_F1019.lampi : '') : null);
    if (Array.isArray(C)) R.visi.push(...C.map(c => ({ fase: fase ? fz : null, r: c.r, cotta: c.cotta, px: c.px, dFig: (c.reso && c.fig) ? de(c.reso, hex(c.fig)) : null, dRit: (c.rif && c.reso532) ? de(c.reso532, c.rif) : null, reso: c.reso, reso532: c.reso532, fig: c.fig, rif: c.rif })));
    else R.errore = C.errore; }
    if (primaDiChiudere) R.extra = await primaDiChiudere(page);/* [giro 2507] */
    R.mem = await page.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null);
  }
  R.pe = pe; await ctx.close(); return R;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const solo = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null; const d532 = process.env.CPM_D532 ? JSON.parse(process.env.CPM_D532) : null;
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  for (const S of SCENE.filter(s => !solo || solo.some(x => s.k.includes(x)))) { const R = await misuraScena(b, port, S, { rosso: process.env.CPM_ROSSO === '1', d532, foto: process.env.CPM_FOTO || null });
    console.log(JSON.stringify({ k: R.k, mont: R.mont, velo: R.velo && [R.velo.velate, R.velo.rivelate, R.velo.tetto], sch: Array.isArray(R.schermo) ? R.schermo.map(v => `${v.r}${v.cotta ? '*' : ''} r${v.rad} viso ${v.viso && v.viso.p} mano ${v.mano && v.mano.p} fig ${v.fig} dV ${v.viso && v.fig ? de(v.viso.p, hex(v.fig)) : '-'} dVM ${v.viso && v.mano ? de(v.viso.p, v.mano.p) : '-'} collo ${v.collo && v.collo.p} dVC ${v.viso && v.collo ? de(v.viso.p, v.collo.p) : '-'}`) : R.schermo, visi: R.visi && R.visi.map(v => `${v.fase ? v.fase + ':' : ''}${v.r}${v.cotta ? '*' : ''} fig ${v.dFig} rit ${v.dRit}`), err: R.errore, mem: R.mem, pe: R.pe })); }
  await b.close(); srv.close();
}
