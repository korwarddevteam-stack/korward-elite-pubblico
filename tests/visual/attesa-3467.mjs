#!/usr/bin/env node
/* [giro 3467 · PO-3694, Antonio 28/12 «i player si annoiano»] «CI SIAMO QUASI» NON RESTA SOPRA UNA SCENA GIA' PRONTA.
   Dalla 7.999.792 (giro 3441) una scena 3D senza volti da aspettare teneva la schermata d'attesa per 12 secondi: a ogni disegno _velo1029 leggeva _at41 fuori dal suo blocco,
   l'errore finiva in un catch vuoto e la riga che toglie la schermata non veniva mai raggiunta. Il conto dei fotogrammi era giusto: si vedeva solo la schermata.
   COME MISURA: la serata dei premi piu' una scena per ogni famiglia di SCENE2569; per ognuna, i secondi in cui la schermata d'attesa copre una tela che il gioco sta gia' disegnando
   senza velo (dal quarto disegno). Al massimo TETTO secondi per scena.
   Uso: npm run attesa-3467 · CPM_ROSSO=1 (__CPM_NO_G3467) deve bocciare · CPM_SOLO=gala per la sola serata. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', TETTO = +(process.env.CPM_TETTO || 1), SEC = +(process.env.CPM_SEC || 7);
const st = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')), SAVE = JSON.stringify(st.player || st);
const srv = await startServer(), b = await launchBrowser(), ko = []; let viste = 0, velate = 0;
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, serviceWorkers: 'block' }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await p.addInitScript(r => { window.__CPM_SCENE2569 = 1; if (r) window.__CPM_NO_G3467 = 1; }, ROSSO);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!window.__CPM_P2569, null, { timeout: 90000 }); await sleep(800);
let elenco = await p.evaluate(() => { document.getElementById('root').style.display = 'none'; const O = THREE.WebGLRenderer, S = window.__S67 = { r: [] }, N = function (o) { const r = new O(o), f = r.render, e = { r, n: 0 }; r.render = function () { e.n++; return f.apply(this, arguments); }; S.r.push(e); return r; }; N.prototype = O.prototype; N.__v1029 = true; THREE.WebGLRenderer = N;
  let prec = performance.now(); const g = () => { const ora = performance.now(), dt = Math.min(500, ora - prec); prec = ora; for (const e of S.r) { const c = e.r.domElement, h = c && c.parentElement, V = e.r.__velo1029; if (h && c.isConnected) { if (e.n > 3) S.dis = true; if (V && V.velato) S.vel = true; if (e.n > 3 && V && !V.velato && [...h.children].some(x => x.dataset && 'att2756' in x.dataset && x.style.opacity !== '0')) S.ms += dt; } } requestAnimationFrame(g); }; g();
  return [['gala', '']].concat(Object.entries(eval('SCENE2569')).map(([f, F]) => [f, Object.keys(F.chiavi)[0]])); });
if (process.env.CPM_SOLO) elenco = elenco.filter(x => process.env.CPM_SOLO.split(',').includes(x[0]));
for (const [fam, k] of elenco) {
  await p.evaluate(([fam, k, s]) => { const S = window.__S67; S.r = []; S.ms = 0; S.dis = S.vel = false; const h = React.createElement, e = document.createElement('div'); e.id = 'banco67'; e.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(e); e._r = ReactDOM.createRoot(e);
    e._r.render(fam === 'gala' ? h(eval('GalaStage3D'), { beat: 0, heroWins: false, avatarId: 3, seed: 7, act: 0 }) : h(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: JSON.parse(s), onFine: () => {} })); }, [fam, k, SAVE]);
  await sleep(SEC * 1000); const m = await p.evaluate(() => { const S = window.__S67, o = { ms: Math.round(S.ms), dis: !!S.dis, vel: !!S.vel }, e = document.getElementById('banco67'); e._r.unmount(); e.remove(); return o; }); await sleep(300);
  if (m.dis) viste++; if (m.vel) velate++; const male = m.ms > TETTO * 1000; if (male) ko.push(fam); console.log(`${male ? '  ✗ ' : '  ✓ '}${fam}${k ? '.' + k : ''} · coperta mentre si disegna ${(m.ms / 1000).toFixed(1)} s${m.dis ? '' : ' · nessun disegno in tempo'}${m.vel ? ' · col velo' : ''}`);
}
await b.close(); srv.close(); const giud = viste >= Math.max(1, elenco.length * .5); const bene = !err.length && giud && (ROSSO ? ko.includes('gala') || !elenco.some(x => x[0] === 'gala') : !ko.length);
if (err.length) console.log('  errori', err.slice(0, 3).join(' | ')); console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] scene ${elenco.length}, disegnate ${viste}, col velo ${velate}, coperte ${ko.length}${ko.length ? ': ' + ko.join() : ''}`); process.exit(bene ? 0 : 1);
