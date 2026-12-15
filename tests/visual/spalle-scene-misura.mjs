#!/usr/bin/env node
/* [PO 14/12 «In tutte tutte le scene 3d sistema la proporzione delle spalle» · «Negli highlights eroe sono già ok»] CENSIMENTO DELLE SPALLE
   SCENA PER SCENA. Monta ogni scena 3D fuori dal campo DIRETTAMENTE (componente React su una pagina pulita, GLB acceso), aspetta che i corpi
   siano in scena e misura OGNI corpo che il renderer disegna davvero (__misura146 di spalle-146-misura.mjs: Sj/Aj spalle/anche alle
   articolazioni, Sj/H spalle/statura, qS quota delle spalle rispetto al collo). Il riferimento sono gli highlight (Sj/Aj 2,36-2,44).
   Uso: node spalle-scene-misura.mjs  · CPM_SOLO=gala,intervista · CPM_W='{"__CPM_NO_G...":1}' · CPM_TAG=prima|dopo (foto in out/spalle/)
   Esporta SCENE e misuraScena per il guardiano spalle-scene.mjs. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { INIETTA146 } from './spalle-146-misura.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CLUB = { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 80, c: '#c8102e', c2: '#ffffff', nat: '🏴', lg: 'Premier Division' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Paolo Riva', 4], ['Dario Conti', 5], ['Luis Moreno', 3], ['Sergio Galli', 8], ['Rafael Costa', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
/* [nome scena, componente, props, attesa ms] */
export const SCENE = [
  /* intervista 3D: nel gioco e' spenta (si vede solo col varco __CPM_NO963, la scena e' 2D): misurata a 2,11, lasciata com'e' */
  ['intervista', 'InterviewStage3D', { avatarId: 0, club: CLUB, ctx: 'win', seed: 7, jName: 'Giulia Marchi' }, 9000],
  ['presentazione', 'PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 0, heroNum: 9 }, 12000],
  ['parata', 'ParataBus3D', { club: CLUB, euroWin: false, avatarId: 0, heroNum: 9 }, 14000],
  ['gala', 'GalaStage3D', { beat: 4, heroWins: true, avatarId: 0, seed: 7, act: 1 }, 12000],
  ['partita', null, null, 3000],/* la partita vera (openMatch): campo, arbitro, guardalinee, panchina — gli highlight sono il riferimento */
  ['ingresso', null, null, 2500],/* i bambini dell'ingresso in campo (partita vera, __CPM_FORCE_WALKOUT): corpi da __CPM_HYPER_MASCOT_LIST */
  ['ritiro', null, null, 6000],/* il racconto del ritiro vero (misura-489 apriRitiro): corpi da __CPM_R481_DBG */
  ['spogliatoio', 'Spogliatoio854', { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: 'derby' }, 14000],
  ['ufficio', 'UfficioStage862', { club: CLUB, coachName: 'Mister Valli', tema: 'fiducia' }, 10000],
  ['impegno', 'ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 0, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }, 12000],
  ['bordocampo', 'BordoCampoStage876', { club: CLUB, coachName: 'Mister Valli' }, 10000],
];
/* dentro la pagina: registra le scene che il renderer disegna; trova i corpi (radice comune a maglia skinnata e ossa) e li misura */
const SPIA = () => { const prova = () => { if (!window.THREE || !THREE.WebGLRenderer || THREE.WebGLRenderer.__spia) return !!(window.THREE && THREE.WebGLRenderer && THREE.WebGLRenderer.__spia);
    const R = THREE.WebGLRenderer; const W = function (...a) { const r = new R(...a); const o = r.render.bind(r); r.render = (s, c) => { try { if (s && s.isScene) { window.__SC_SPALLE = window.__SC_SPALLE || new Map(); window.__SC_SPALLE.set(s, performance.now()); } } catch (e) {} return o(s, c); }; return r; };
    W.prototype = R.prototype; W.__spia = true; THREE.WebGLRenderer = W; return true; };
  if (!prova()) { const t = setInterval(() => { if (prova()) clearInterval(t); }, 5); } };
const MISURA = () => { const now = performance.now(), out = [], visti = new Set();
  const vivo = o => { for (let p = o; p; p = p.parent) if (p.visible === false) return false; return true; };
  for (const [s, t] of (window.__SC_SPALLE || new Map())) { if (now - t > 1500) continue;
    s.traverse(m => { if (!m.isSkinnedMesh || !vivo(m) || !m.skeleton) return; const th = m.skeleton.bones.find(b => /(^|:|mixamorig\d*)(thigh_l|LeftUpLeg)$/i.test(b.name) || /^Bip01[ _]L[ _]Thigh$/i.test(b.name)); if (!th) return;
      let top = th; while (top.parent && top.parent.isBone) top = top.parent; if (visti.has(top)) return; visti.add(top);
      const anc = new Set(); for (let p = th; p; p = p.parent) anc.add(p); let r = m; while (r && !anc.has(r)) r = r.parent; if (!r) return;
      const x = window.__misura146(r); if (!x || x.errore) return; const u = r.userData || {}; let nome = (u.chi240 && (u.chi240.nome || u.chi240)) || r.name || '';
      let ruolo = null; try { const L = (window.__CPM_CORPI146 && window.__CPM_CORPI146()) || []; const a = L.find(a => a.v && (a.v === r || a.v.getObjectById(r.id) || r.getObjectById(a.v.id)));
        if (a) ruolo = a.eroe ? 'eroe' : a.arb ? 'arbitro' : a.panca ? 'panchina' : a.gk ? 'portiere' : 'giocatore'; else if (L.length) ruolo = 'altro'; } catch (e) {}
      const wp = r.getWorldPosition(new THREE.Vector3());
      out.push({ nome: String(nome).slice(0, 24), ruolo, pos: [+wp.x.toFixed(1), +wp.z.toFixed(1)], ...x }); }); }
  return out; };
async function misuraRitiro(browser, port, attesa, w, tag) { const { ctx, page, err } = await apriRitiro(browser, port, { __CPM_GLB: true, ...w }, { viewport: { width: 412, height: 915 } }); const C = []; let esito = null;
  try { await page.evaluate(INIETTA146); await attendiPronta(page); await sleep(attesa);
    for (let k = 0; k < 3; k++) { const L = await page.evaluate(() => { const D = window.__CPM_R481_DBG; if (!D) return []; return [...(D.uomini || []), ...((D.S && D.S.tif701) || [])].map((u, i) => ({ nome: 'r' + i, ...window.__misura146(u.av) })).filter(x => !x.errore); });
      C.push(...L.map(x => ({ ...x, k }))); await sleep(700); }
    if (tag) { fs.mkdirSync('out/spalle', { recursive: true }); await page.screenshot({ path: `out/spalle/ritiro-${tag}.png` }); }
  } catch (e) { esito = String(e.message || e).slice(0, 160); }
  await ctx.close(); return { scena: 'ritiro', corpi: C, errore: esito, pageerror: err }; }
export async function misuraScena(browser, port, [nome, comp, props, attesa], { w = {}, tag = null, vp = { width: 412, height: 915 }, scatta = null } = {}) {
  if (nome === 'ritiro') return misuraRitiro(browser, port, attesa, w, tag);
  if (nome === 'ingresso') { const ctx = await browser.newContext({ viewport: vp, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); const err = [], C = []; let esito = null;
    page.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await page.addInitScript(INIETTA146); await page.addInitScript(SPIA);
    await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; Object.assign(window, o); }, w);
    try { await openMatch(page, port, { name: 'Spalle Probe' });
      await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 });
      await page.evaluate(() => window.__CPM_FORCE_WALKOUT && window.__CPM_FORCE_WALKOUT());
      await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'walkout' && (window.__CPM_HYPER_MASCOT_LIST || []).some(m => m.glb911 && m.glb911.root && m.glb911.root.visible), null, { timeout: 90000 });
      await sleep(attesa);
      for (let k = 0; k < 3; k++) { const L = await page.evaluate(() => (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.root && m.glb911.root.visible).map((m, i) => ({ nome: 'bambino' + i, ruolo: 'bambino', ...window.__misura146(m.glb911.visualRoot || m.glb911.root) })).filter(x => !x.errore));
        C.push(...L.map(x => ({ ...x, k }))); await sleep(600); }
      if (tag) { fs.mkdirSync('out/spalle', { recursive: true }); await page.screenshot({ path: `out/spalle/ingresso-${tag}.png` }); }
      if (scatta) await scatta(page);
    } catch (e) { esito = String(e.message || e).slice(0, 160); }
    await ctx.close(); return { scena: 'ingresso', corpi: C, errore: esito, pageerror: err }; }
  if (nome === 'partita') { const ctx = await browser.newContext({ viewport: vp, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); const err = [], C = []; let esito = null;
    page.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await page.addInitScript(INIETTA146); await page.addInitScript(SPIA);
    await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; Object.assign(window, o); }, w);
    try { await openMatch(page, port, { name: 'Spalle Probe' });
      await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }); await sleep(attesa);
      await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_FORCE_SIT(18, true); }); await sleep(2500);
      for (let k = 0; k < 3; k++) { const L = await page.evaluate(MISURA); C.push(...L.map(x => ({ ...x, k }))); await sleep(700); }
      if (tag) { fs.mkdirSync('out/spalle', { recursive: true }); await page.screenshot({ path: `out/spalle/partita-${tag}.png` }); }
      if (scatta) await scatta(page);
    } catch (e) { esito = String(e.message || e).slice(0, 160); }
    await ctx.close(); return { scena: 'partita', corpi: C, errore: esito, pageerror: err }; }
  const ctx = await browser.newContext({ viewport: vp, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(INIETTA146); await page.addInitScript(SPIA);
  await page.addInitScript(o => { window.__CPM_GLB = true; try { localStorage.setItem('cpm-intro-seen', '1'); } catch (e) {} Object.assign(window, o); }, w);
  let C = [], esito = null;
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(c => typeof window[c] === 'function' && window.React && window.ReactDOM, comp, { timeout: 90000 });
    await page.evaluate(([c, p]) => { document.body.innerHTML = '<div id="sc" style="position:fixed;inset:0;background:#000"></div>';
      ReactDOM.createRoot(document.getElementById('sc')).render(React.createElement(window[c], p)); }, [comp, props]);
    /* si aspetta che i corpi ci siano, poi la scena per `attesa` */
    const fine = Date.now() + 120000; let n = 0, prec = -1, fermi = 0;
    while (Date.now() < fine) { await sleep(1500); n = await page.evaluate(MISURA).then(L => L.length).catch(() => 0); if (n > 0 && n === prec) fermi++; else fermi = 0; prec = n; if (n > 0 && fermi >= 2) break; }
    await sleep(attesa);
    for (let k = 0; k < 3; k++) { const L = await page.evaluate(MISURA); C.push(...L.map(x => ({ ...x, k }))); await sleep(700); }
    if (tag) { fs.mkdirSync('out/spalle', { recursive: true }); await page.screenshot({ path: `out/spalle/${nome}-${tag}.png` }); }
    if (scatta) await scatta(page);
  } catch (e) { esito = String(e.message || e).slice(0, 160); }
  await ctx.close(); return { scena: nome, corpi: C, errore: esito, pageerror: err };
}
const r3 = x => x == null ? null : +x.toFixed(3);
export const riassunto = (R) => { const L = R.corpi; if (!L.length) return { scena: R.scena, n: 0, errore: R.errore || 'nessun corpo misurato' };
  const v = L.map(x => x.SjAj).sort((a, b) => a - b), h = L.map(x => x.SjH).sort((a, b) => a - b);
  return { scena: R.scena, n: L.length, corpi: new Set(L.map(x => x.nome + '|' + (L.indexOf(x) % 99))).size, SjAj: [r3(v[0]), r3(v[v.length >> 1]), r3(v[v.length - 1])], SjH: [r3(h[0]), r3(h[h.length >> 1]), r3(h[h.length - 1])],
    peggiori: L.filter(x => x.SjAj < 2.30 || x.SjAj > 2.65).slice(0, 4).map(x => `${x.nome || '?'} ${x.SjAj}`) }; };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const SOLO = process.env.CPM_SOLO ? process.env.CPM_SOLO.split(',') : null, W = process.env.CPM_W ? JSON.parse(process.env.CPM_W) : {}, TAG = process.env.CPM_TAG || null;
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const tutto = [];
  for (const S of SCENE.filter(s => !SOLO || SOLO.includes(s[0]))) { const R = await misuraScena(b, port, S, { w: W, tag: TAG }); tutto.push(R);
    console.log(JSON.stringify(riassunto(R)), R.pageerror.length ? 'ERR ' + R.pageerror[0] : ''); }
  fs.mkdirSync('out/spalle', { recursive: true }); fs.writeFileSync(`out/spalle/misura-${TAG || 'prova'}.json`, JSON.stringify(tutto, null, 1));
  await b.close(); srv.close();
}
