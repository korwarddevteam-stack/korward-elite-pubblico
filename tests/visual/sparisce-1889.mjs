#!/usr/bin/env node
/* [giro 1889 · PO-2116] GUARDIANO «chi e' in scena non sparisce»: per ogni fotogramma dell'esito conta i corpi (non eroe) che erano disegnati al
   fotogramma prima, stanno nel quadro (piedi o testa dentro lo schermo) e ora sono spenti. Verde: 0 sparizioni su almeno 5 scene; rosso
   (CPM_ROSSO=1 → __CPM_NO_G1889): almeno 2 scene con una sparizione. Lista CPM_LISTA=gi:k (default 47:0,176:0,57:0,64:2,29:0,89:0,95:2).
   [giro 1887] copia di misura-1885 che registra anche i piedi (ossa foot/toe del corpo disegnato) di chi ha un gesto: campo «pd» = distanza minima piede-pallone. CPM_LISTA=gi:k,gi:k sceglie scena e azione.
   [giro 1885] copia di film-1700 che registra anche, per fotogramma dell'esito, i gesti dei corpi diversi dall'eroe (nome, clip, peso, tempo,
   posizione sullo schermo) in scene.json → campo «mate». Usata da doppio-calcio-1885.
   [giro 1700] SONDA (non guardiano): FILMA gli highlight di una partita vera a passo fisso, 412x915, corpi accesi, teatro acceso.
   L'orologio della pagina (performance.now, Date, timer, rAF, animazioni CSS) lo muove la sonda: ogni fotogramma vale CPM_DT ms
   (33 di default) qualunque sia la velocita' del banco, quindi si vede cio' che vede un telefono a 30 fps. Fuori dai fotogrammi
   salvati le chiamate di disegno WebGL sono saltate (la logica gira intera).
   Uso: CPM_OUT=/tmp/f CPM_SEME=1 CPM_HL=1 CPM_ESITO=success CPM_TOD=night CPM_OGNI=4 CPM_FLAGS=__CPM_NO_G1700 CPM_CEL=knee_slide CPM_HEAT=3 node film-1700.mjs
   Gli esiti stanno in indice.json (fase, tempo, testimoni letti con CPM_LEGGI="nome,nome"). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const E = process.env; if (E.CPM_ROSSO) E.CPM_FLAGS = [E.CPM_FLAGS, '__CPM_NO_G1889'].filter(Boolean).join(',');
const OUT = E.CPM_OUT || 'out/sparisce-1889', SEME = +(E.CPM_SEME || 1), HL = +(E.CPM_HL || 1), OGNI = +(E.CPM_OGNI || 0), DT = +(E.CPM_DT || 33);
fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: +(E.CPM_W || 412), height: +(E.CPM_H || 915) }, deviceScaleFactor: +(E.CPM_DSF || 1) });
const page = await ctx.newPage(); await installCdnRoutes(page);
page.on('pageerror', e => console.log('ERRORE PAGINA', String(e).slice(0, 300)));
export const OROLOGIO = () => { /* orologio della pagina guidato dalla sonda */
  const rNow = performance.now.bind(performance), rST = window.setTimeout.bind(window), rDate = Date.now(), r0 = rNow();
  let off = 0, film = false, V = 0, id = 1; const T = new Map(), R = new Map(); const now = () => film ? V : rNow() + off;
  performance.now = now; const _D = Date; window.Date = class extends _D { constructor(...a) { if (a.length) super(...a); else super(rDate + now() - r0); } static now() { return rDate + now() - r0; } };
  window.setTimeout = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(0, +d || 0), f, a }); return i; };
  window.setInterval = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(1, +d || 0), f, a, p: Math.max(1, +d || 0) }); return i; };
  window.clearTimeout = window.clearInterval = i => { T.delete(i); };
  window.requestAnimationFrame = f => { const i = id++; R.set(i, f); return i; }; window.cancelAnimationFrame = i => { R.delete(i); };
  const chiama = (f, a) => { try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { rST(() => { throw e; }, 0); } };
  const timer = () => { const n = now(); let g = 0; for (;;) { let k = null, kt = n; for (const [i, q] of T) if (q.t <= kt) { kt = q.t; k = i; } if (k == null || ++g > 200) break; const q = T.get(k); if (q.p) q.t = Math.max(q.t + q.p, n - q.p); else T.delete(k); chiama(q.f, q.a); } };
  const raf = () => { const L = [...R.values()]; R.clear(); const n = now(); for (const f of L) chiama(f, [n]); };
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, P1 = window.WebGLRenderingContext && WebGLRenderingContext.prototype;
  for (const p of [P, P1]) if (p) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) if (p[m]) { const o = p[m]; p[m] = function (...a) { if (window.__SALTA) return; return o.apply(this, a); }; }
  const ciclo = () => { if (!film) { timer(); raf(); } rST(ciclo, 8); }; rST(ciclo, 8);
  window.__FILM = { on() { V = now(); film = true; }, off() { off = V - rNow(); film = false; window.__SALTA = false; },
    async passo(ms, salta) { window.__SALTA = !!salta; V += ms; for (const a of document.getAnimations()) { try { if (!a.__f) { a.__f = 1; a.pause(); } a.currentTime = (+a.currentTime || 0) + ms; } catch (e) {} } timer(); raf(); await new Promise(r => rST(r, 0)); } }; };
await page.addInitScript(OROLOGIO);
if (E.CPM_INIT) await page.addInitScript({ content: E.CPM_INIT }); /* misure proprie di un guardiano (funzioni lette con CPM_LEGGI) */
await page.addInitScript(([s, tod, es, fl]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = tod;
  if (es) window.__CPM_FORCE_OUTCOME = es; for (const f of fl) { const [k, v] = f.split('='); window[k] = v == null ? 1 : (isNaN(+v) ? v : +v); }
  localStorage.setItem('cpm-match-speed', '1'); if (!sessionStorage.getItem('__p')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p', '1'); }
}, [(() => { const v = JSON.parse(JSON.stringify(save)), pl = v.player || v; pl.name = E.CPM_NOME || (pl.name + ' ' + SEME); return v; })(), E.CPM_TOD || 'night', E.CPM_ESITO || 'success', (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1${E.CPM_URL || ''}`, { waitUntil: 'load', timeout: 90000 });
const T00 = Date.now(), seg = n => { if (E.CPM_TEMPI) console.log('  tempo', n, ((Date.now() - T00) / 1000).toFixed(1)); };
const att = async (f, ms = 90000, a) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await page.evaluate(f, a)) return true; } catch (e) {} await sleep(100); } return false; };
await att(() => !!document.getElementById('root').children.length); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await att(() => !!window.__CPM_CAREER, 20000); await sleep(1500);
await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
seg('carriera'); await page.evaluate(() => window.__CPM_CAREER.playMatch());
/* formazioni e ingresso in campo a orologio guidato: passi da 100 ms senza disegno (dal vero duravano 90 s) */
await page.evaluate(() => window.__FILM.on());
await att(() => !!window.__CPM_AUTOPLAY, 20000);
await page.evaluate(([s, p]) => window.__CPM_AUTOPLAY(true, { seed: s, policy: p, tickMs: 150 }), [SEME, E.CPM_POLITICA || 'shot']);
for (let k = 0; k < 1500; k++) { const ph = await page.evaluate(() => { try { return window.__CPM_PHASE ? window.__CPM_PHASE() : ''; } catch (e) { return ''; } }); if (E.CPM_TEMPI && ph !== globalThis.__pp) { globalThis.__pp = ph; seg('fase ' + ph + ' passo ' + k); } if (ph === 'playing' || ph.startsWith('hl_')) break; await page.evaluate(() => window.__FILM.passo(100, true)); await sleep(8); }
/* i corpi si caricano in tempo vero: si aspettano */
for (let k = 0; k < 400; k++) { const pronti = await page.evaluate(async () => { await window.__FILM.passo(1, true); return (window.__CPM_MXCLIP | 0) > 0; }); if (pronti) { if (k) await sleep(1500); break; } await sleep(50); } seg('in gioco');
if (E.CPM_CEL || E.CPM_HEAT) await page.evaluate(([id, h]) => { /* esultanza e peso del gol imposti (come esultanza-fronte-1413) */
  if (h != null) { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: h } : r; }; }
  if (id) { const o = window.pickCelebration; window.pickCelebration = (c, opt) => (window.CELEBRATIONS || []).find(y => y.id === id) || o(c, opt); } }, [E.CPM_CEL || null, E.CPM_HEAT == null ? null : +E.CPM_HEAT]);
if (E.CPM_ARRAY) await page.evaluate(k => { for (const q of k.split(',')) window[q] = []; }, E.CPM_ARRAY); /* registro per fotogramma del gioco, salvato in array.json */
const regArray = async () => { if (E.CPM_ARRAY) fs.writeFileSync(OUT + '/array.json', JSON.stringify(await page.evaluate(k => k.includes(',') ? Object.fromEntries(k.split(',').map(q => [q, window[q]])) : window[k], E.CPM_ARRAY))); };
/* [giro 1708] SCENE FORZATE a passo fisso: CPM_GI=44,45 (piu' scene sulla stessa partita), CPM_FALLO=chiave d'errore dell'azione da giocare (goal_against) o CPM_AZ=indice.
   Per ogni fotogramma dell'esito salva la camera disegnata (__CPM_G96) piu' la nostra porta sul quadro in scene.json; foto ogni CPM_OGNI fotogrammi (0 = nessuna). */
if (true) {
  await page.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__CPM_FORCE_INTRO = 1; window.__FILM.on(); });
  const fuori = {}, SEC = +(E.CPM_SEC || 5);
  for (const gk of (E.CPM_LISTA || E.CPM_GI || '47:0,176:0,57:0,64:2,29:0,89:0,95:2').split(',')) { const gi = +gk.split(':')[0];
    const k = gk.includes(':') ? +gk.split(':')[1] : E.CPM_AZ != null ? +E.CPM_AZ : await page.evaluate(([g, f]) => window.__CPM_SITS[g].actions.findIndex(a => !f || a.fail === f), [gi, E.CPM_FALLO || '']).catch(() => -1);
    if (k < 0) continue;
    await page.evaluate(g => { window.__pv89 = new Map(); window.__CPM_FORCE_SIT(g, true); }, gi);
    let visto = false, att0 = 0; for (let i = 0; i < 400; i++) { const ph = await page.evaluate(d => window.__FILM.passo(d, true).then(() => window.__CPM_PHASE()), DT); if (ph === 'hl_intro') visto = true; if (ph === 'hl_choose' && (visto || i > 60) && ++att0 > 45) break; }
    await page.evaluate(e => { window.__CPM_FORCE_OUTCOME = e; }, E.CPM_ESITO || 'success');
    await page.evaluate(z => window.__CPM_RESOLVE(z), k);
    const fr = [];
    for (let i = 0; i < SEC * 1000 / DT; i++) { const foto = OGNI > 0 && i % OGNI === 0;
      const q = await page.evaluate(async ([d, s, E8]) => { await window.__FILM.passo(d, s); const g = window.__CPM_G96 ? window.__CPM_G96() : null;
        const cam = window.__CPM_CAM499, AV = window.__CPM_AV1029 ? window.__CPM_AV1029() : [], mate = [];
        try { const V = cam.position.constructor; for (const a of AV) { if (!a || !a.proc || a.proc._isHero) continue; const gn = a._gName || null; const gw = +(+a._gw || 0);
          if (!gn || gw < 0.05) continue; const r = a.root, p0 = new V(), p1 = new V(); r.getWorldPosition(p0); p1.copy(p0); p1.y += 2.0; cam.updateMatrixWorld(true);
          const s0 = p0.clone().project(cam), s1 = p1.clone().project(cam); let pd = null; try { if (!a.__piedi) { a.__piedi = []; r.traverseVisible(o => { if (o.isSkinnedMesh && o.skeleton && !a.__piedi.length) for (const bn of o.skeleton.bones) if (/foot|toe|^ball_[lr]$/i.test(bn.name) && !/^ik_|root/i.test(bn.name)) a.__piedi.push(bn); }); }
            const bb = window.__CPM_BALL && window.__CPM_BALL(); if (bb && a.__piedi.length) { const bp = new V(bb.x - 50, bb.worldY, (bb.y - 50) * 0.68), q = new V(); pd = 1e9; a.__pf = []; for (const bn of a.__piedi) { bn.getWorldPosition(q); pd = Math.min(pd, q.distanceTo(bp)); a.__pf.push([bn.name, +(q.x - p0.x).toFixed(3), +q.y.toFixed(3), +(q.z - p0.z).toFixed(3)]); } pd = +pd.toFixed(2); } } catch (e) {}
          mate.push({ pd, pf: a.__pf || null, gn, gw: +gw.toFixed(2), t: a._gAct ? +(+a._gAct.time).toFixed(2) : null, clip: a._gAct && a._gAct.getClip ? a._gAct.getClip().name : null, dur: a._gAct && a._gAct.getClip ? +a._gAct.getClip().duration.toFixed(3) : null, ts: a._gAct ? +(+a._gAct.getEffectiveTimeScale()).toFixed(2) : null, x0: +s0.x.toFixed(3), y0: +s0.y.toFixed(3), y1: +s1.y.toFixed(3), team: a.proc._team || null, w: [+p0.x.toFixed(2), +p0.z.toFixed(2)], ry: +r.rotation.y.toFixed(2), pry: +a.proc.rotation.y.toFixed(2) }); } } catch (e) { mate.push({ err: String(e) }); }
        let pop = []; try { const PV = window.__pv89 || (window.__pv89 = new Map()); for (let ii = 0; ii < AV.length; ii++) { const a = AV[ii]; if (!a || !a.root || !a.proc || a.proc._isHero) continue; const vis = !!a.root.visible;
          if (PV.get(ii) && !vis) { const V = cam.position.constructor, p = new V(a.proc.position.x, 0.1, a.proc.position.z), h = new V(a.proc.position.x, 1.8, a.proc.position.z); const dentro = v => v.z < 1 && Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.95; if (dentro(p.project(cam)) || dentro(h.project(cam))) pop.push(E8 ? [ii, a._gName || a._gPrev || null, a._isGk ? 'gk' : a._team, a._isRef ? 'ref' : '', JSON.stringify(window.__CPM_G1889 || null), +Math.hypot(a.proc.position.x - (window.__CPM_BALL().x - 50), a.proc.position.z - (window.__CPM_BALL().y - 50) * 0.68).toFixed(1)] : ii); } PV.set(ii, vis); } } catch (e) {}
        let ball = null; try { ball = window.__CPM_BALL ? window.__CPM_BALL() : null; } catch (e) {}
        return g && { pop, mate, ball, ph: window.__CPM_PHASE(), b: g.b, bw: g.bw, hf: g.hf, hh: g.hh, hw: g.hw, c: g.c, fov: g.fov, arc: g.arc, op: window.__CPM_G1708 ? window.__CPM_G1708() : null, rete: (window.__CPM_G1701W || []).splice(0).pop() || null }; }, [DT, !foto, !!E.CPM_DIAG]);
      if (q) fr.push(q); if (!q || q.ph !== 'hl_result') { if (i > 30) break; }
      if (foto) await page.screenshot({ path: OUT + `/gi${gi}-${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85, animations: 'allow' }); }
    fuori[gk] = fr; console.log('gi' + gk, 'azione', k, 'fotogrammi', fr.length, 's', ((Date.now() - T00) / 1000) | 0);
  }
  await regArray();
  fs.writeFileSync(OUT + '/scene.json', JSON.stringify(fuori)); await b.close(); srv.close();
  let giud = 0, sp = 0; for (const [gk, fr] of Object.entries(fuori)) { if (fr.length < 20) { console.log('  ', gk, 'non giudicata (', fr.length, 'fotogrammi)'); continue; } giud++; const n = fr.reduce((s, f) => s + (f.pop || []).length, 0); if (n) sp++; console.log('  ', gk, 'sparizioni in quadro', n); if (E.CPM_DIAG) fr.forEach((f, i) => (f.pop || []).length && console.log('     f', i, f.ph, JSON.stringify(f.pop))); }
  const ros = !!E.CPM_ROSSO, ok = ros ? sp >= 2 : (giud >= 5 && sp === 0);
  console.log((ros ? 'braccio ROSSO' : 'braccio VERDE') + ': scene giudicate ' + giud + ', scene con sparizioni ' + sp + ' → ' + (ok ? 'PASS' : 'FALLITO'));
  process.exit(ok ? 0 : 1);
}
let n = 0, hl = 0, prev = ''; const idx = [], t0 = Date.now(), MAX = +(E.CPM_MAXF || 900), leggi = (E.CPM_LEGGI || '').split(',').filter(Boolean);
await page.evaluate(() => window.__FILM.on());
while (Date.now() - t0 < +(E.CPM_TETTO || 500000)) {
  const ph = await page.evaluate(() => window.__CPM_PHASE());
  if (ph === 'ended') break;
  const inHl = ph.startsWith('hl_'); if (inHl && !prev.startsWith('hl_')) { hl++; n = 0; } prev = ph;
  if (!inHl && hl >= HL) break;
  if (inHl && hl === HL) { const daSalvare = (E.CPM_TUTTO || ph === 'hl_result') && n % OGNI === 0; await page.evaluate(([d, s]) => window.__FILM.passo(d, s), [DT, !daSalvare]);
    if (daSalvare) { const f = String(n).padStart(4, '0') + '-' + ph + '.jpg'; await page.screenshot({ path: OUT + '/' + f, type: 'jpeg', quality: 85, animations: 'allow' });
      idx.push({ f, ph, v: await page.evaluate(L => { const o = {}; for (const k of L) { const q = window[k]; o[k] = typeof q === 'function' ? q() : JSON.parse(JSON.stringify(q === undefined ? null : q)); } return o; }, leggi) }); }
    if (++n > MAX) break; }
  else await page.evaluate(d => window.__FILM.passo(d, true), inHl ? DT : 100);
}
await regArray();
fs.writeFileSync(OUT + '/indice.json', JSON.stringify(idx)); console.log('highlight', hl, 'fotogrammi', n, 'salvati', idx.length, 's', ((Date.now() - t0) / 1000) | 0);
seg('filmato'); await b.close(); srv.close(); seg('chiuso');
