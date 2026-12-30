#!/usr/bin/env node
/* [giro 1700] SONDA (non guardiano): FILMA gli highlight di una partita vera a passo fisso, 412x915, corpi accesi, teatro acceso.
   L'orologio della pagina (performance.now, Date, timer, rAF, animazioni CSS) lo muove la sonda: ogni fotogramma vale CPM_DT ms
   (33 di default) qualunque sia la velocita' del banco, quindi si vede cio' che vede un telefono a 30 fps. Fuori dai fotogrammi
   salvati le chiamate di disegno WebGL sono saltate (la logica gira intera).
   Uso: CPM_OUT=/tmp/f CPM_SEME=1 CPM_HL=1 CPM_ESITO=success CPM_TOD=night CPM_OGNI=4 CPM_FLAGS=__CPM_NO_G1700 CPM_CEL=knee_slide CPM_HEAT=3 CPM_RUOLO=Difensore node film-1700.mjs
   Gli esiti stanno in indice.json (fase, tempo, testimoni letti con CPM_LEGGI="nome,nome"). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const E = process.env, OUT = E.CPM_OUT || 'out/film-1700', SEME = +(E.CPM_SEME || 1), HL = +(E.CPM_HL || 1), OGNI = +(E.CPM_OGNI || 4), DT = +(E.CPM_DT || 33);
fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(process.env.CPM_SAVE || new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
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
  window.__FILM = { tondo(k, f) { V = Math.ceil(V / k) * k + f; }, on() { V = now(); film = true; }, off() { off = V - rNow(); film = false; window.__SALTA = false; },
    async passo(ms, salta) { window.__SALTA = !!salta; V += ms; for (const a of document.getAnimations()) { try { if (!a.__f) { a.__f = 1; a.pause(); } a.currentTime = (+a.currentTime || 0) + ms; } catch (e) {} } timer(); raf(); await new Promise(r => rST(r, 0)); } }; };
await page.addInitScript(OROLOGIO);
if (E.CPM_INIT) await page.addInitScript({ content: E.CPM_INIT }); /* misure proprie di un guardiano (funzioni lette con CPM_LEGGI) */
await page.addInitScript(([s, tod, es, fl]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = tod; window.__CPM_NO_G2822 = 1; /* [giro 2822] le scene dei semi noti restano quelle su cui sono tarate le prove; CPM_FLAGS=__CPM_NO_G2822=0 per filmare le scelte e i minuti di oggi */ window.__CPM_NO_G2986 = 1; /* [giro 3118] come sopra: il 2986 (campo fra due momenti) sposta le scene dei semi noti */ window.__CPM_NO_G3053 = 1; window.__CPM_NO_G3054 = 1; /* [giro 3136] idem: il fischio d'inizio col pallone al centro (3053) e le schede uguali a ogni velocita' (3054) spostano le scene dei semi noti */ window.__CPM_CONTA2178 = 1; /* [giro 2178] di suo filma i momenti che contano (primi piani accesi); CPM_FLAGS=__CPM_CONTA2178=0 per un highlight normale */
  if (es) window.__CPM_FORCE_OUTCOME = es; for (const f of fl) { const [k, v] = f.split('='); window[k] = v == null ? 1 : (isNaN(+v) ? v : +v); }
  localStorage.setItem('cpm-match-speed', '1'); if (!sessionStorage.getItem('__p')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p', '1'); }
}, [(() => { const v = JSON.parse(JSON.stringify(save)), pl = v.player || v; pl.name = E.CPM_NOME || (pl.name + ' ' + SEME); if (E.CPM_RUOLO) pl.position = E.CPM_RUOLO; return v; })(), E.CPM_TOD || 'night', E.CPM_ESITO || '', (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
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
await att(() => !!window.__CPM_AUTOPLAY, 20000); if (E.CPM_CASO) await page.evaluate(() => window.__FILM.tondo(60000, 0)); /* [giro 3735] CPM_CASO=1,2,3...: l'orologio guidato parte sempre dalla stessa ora (e ogni numero e' una partenza diversa). Senza, partiva dall'ora vera del caricamento: la stessa scena forzata cambiava da una prova all'altra e i controlli al limite uscivano rossi a caso. Con lo stesso numero otto prove su otto sono identiche */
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
if (E.CPM_GI) {
  await page.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__CPM_FORCE_INTRO = 1; window.__FILM.on(); });
  const fuori = {}, SEC = +(E.CPM_SEC || 5);
  const _P = E.CPM_POS ? E.CPM_POS.split(';').map(q => q.split(',').map(Number)) : null; let _ip = 0; const _pos = () => _P ? _P[Math.min(_ip++, _P.length - 1)] : null;
  for (const gi of E.CPM_GI.split(',').map(Number)) {
    const k = E.CPM_AZ != null ? +E.CPM_AZ : await page.evaluate(([g, f]) => window.__CPM_SITS[g].actions.findIndex(a => !f || a.fail === f), [gi, E.CPM_FALLO || '']).catch(() => -1);
    if (k < 0) continue;
    if (E.CPM_CASO) await page.evaluate(f => window.__FILM.tondo(20000, f), (+E.CPM_CASO - 1) * 370);
    await page.evaluate(([g, p]) => { if (p) { const z = { x: [p[0] - 1, p[0] + 1], y: [p[1] - 1, p[1] + 1] }; SITUATIONS[g].startZone = z; } window.__CPM_FORCE_SIT(g, true, p ? { x: p[0], y: p[1] } : undefined); }, [gi, _pos()]); /* [giro 3366] CPM_POS="88,46": la scena si gioca in quel punto del campo; [giro 3856] piu' punti con ";" = uno per scena, in ordine */
    let visto = false, att0 = 0, nI = 0; /* CPM_INTRO=n: foto della presentazione ogni n fotogrammi (giro 1976) */ for (let i = 0; i < 400; i++) { const fi = !!E.CPM_INTRO && visto && nI++ % +E.CPM_INTRO === 0; const ph = await page.evaluate(([d, z]) => window.__FILM.passo(d, z).then(() => window.__CPM_PHASE()), [DT, !fi]); if (fi) await page.screenshot({ path: OUT + `/gi${gi}-intro-${String(nI).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85, animations: 'allow' }); if (ph === 'hl_intro') visto = true; if (ph === 'hl_choose' && (visto || i > 60) && ++att0 > +(E.CPM_ATTESA || 45)) break; }
    if (E.CPM_ESITO) await page.evaluate(e => { window.__CPM_FORCE_OUTCOME = e; }, E.CPM_ESITO);
    if (E.CPM_SP) { const [st, es] = E.CPM_SP.split(':'); console.log('piazzato', JSON.stringify(await page.evaluate(([a, b]) => { window.__CPM_FORCE_SP = b; return window.__CPM_SETPIECE(a); }, [st, es]))); } /* [giro 3301] CPM_SP=pen_low:goal: il pulsante vero del rigore o della punizione, con l'esito imposto */
    else await page.evaluate(z => window.__CPM_RESOLVE(z), k);
    const fr = [];
    for (let i = 0; i < SEC * 1000 / DT; i++) { const foto = OGNI > 0 && i % OGNI === 0;
      const q = await page.evaluate(async ([d, s]) => { await window.__FILM.passo(d, s); const g = window.__CPM_G96 ? window.__CPM_G96() : null; return g && { ph: window.__CPM_PHASE(), tit: (document.querySelector('[data-cpm="esito"],[data-cpm="esito-pc"]') || {}).innerText || null, tab: window.__CPM_TAB3301 ? window.__CPM_TAB3301() : null, b: g.b, bw: g.bw, hf: g.hf, hh: g.hh, hw: g.hw, c: g.c, dir: g.dir, st: g.st, fov: g.fov, arc: g.arc, pp: g.pp, corpi: g.corpi, op: window.__CPM_G1708 ? window.__CPM_G1708() : null, rete: (window.__CPM_G1701W || []).splice(0).pop() || null }; }, [DT, !foto]);
      if (q) fr.push(q); if (!q || q.ph !== 'hl_result') { if (i > 30) break; }
      if (foto) await page.screenshot({ path: OUT + `/gi${gi}-${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85, animations: 'allow' }); }
    fuori[gi] = fr; console.log('gi' + gi, 'azione', k, 'fotogrammi', fr.length, 's', ((Date.now() - T00) / 1000) | 0);
  }
  await regArray();
  fs.writeFileSync(OUT + '/scene.json', JSON.stringify(fuori)); await b.close(); srv.close(); process.exit(0);
}
/* [giro 3593] RIGORE DI SOLA VISIONE (stesso ramo della serie finale): CPM_VIS=goal|saved|wide|post[:eroe|:avv], una scena per voce separata da virgola */
if (E.CPM_VIS) {
  await page.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__FILM.on(); }); const fuori = {}, SEC = +(E.CPM_SEC || 5); let nv = 0;
  for (const v of E.CPM_VIS.split(',')) { const [es, chi] = v.split(':'), fr = [], nome = 'vis' + nv++;
    const pz = /^pun_/.test(chi || '') ? chi.split('_') : null; /* [giro 3614] goal:pun_79_58_46[_eroe] = punizione di sola visione dal punto 79,58 verso 46 */
    if (pz) console.log(nome, v, await page.evaluate(q => window.__CPM_VIS926_FORCE(q[0], q[1], q[2], q[3], q[4]), [es, +pz[1], +pz[2], +pz[3], pz[4] === 'eroe']));
    else console.log(nome, v, await page.evaluate(([e, h, a]) => window.__CPM_VIS204_FORCE(e, null, false, h, a ? 'A' : 'H'), [es, chi === 'eroe', chi === 'avv']));
    for (let i = 0; i < SEC * 1000 / DT; i++) { const foto = OGNI > 0 && i % OGNI === 0; fr.push(await page.evaluate(async ([d, s]) => { await window.__FILM.passo(d, s); return { t: performance.now(), tit: document.body.innerText.includes('PROVA') }; }, [DT, !foto]));
      if (foto) await page.screenshot({ path: OUT + `/${nome}-${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85, animations: 'allow' }); }
    fuori[nome] = fr; for (let i = 0; i < 40; i++) await page.evaluate(() => window.__FILM.passo(100, true)); }
  await regArray(); fs.writeFileSync(OUT + '/scene.json', JSON.stringify(fuori)); await b.close(); srv.close(); process.exit(0);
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
