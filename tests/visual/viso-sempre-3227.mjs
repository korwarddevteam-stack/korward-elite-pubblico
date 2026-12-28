#!/usr/bin/env node
/* [giro 3227 · PO-3454, Antonio 27/12 «Occhio che al colloquio col mister, mentre stava in vai al prossimo momento, si è fermato, come giusto che sia, ma il viso non era
   quello del mister ma del giocatore di default del pacchetto. È importante che il viso venga caricato bene.»]
   CHI PARLA IN UNA SCENA HA IL SUO VISO, quando la scena si apre mentre la Home sta ancora preparando i volti o un file non arriva al primo colpo.
     A  ufficio del mister, sei modi di aprirlo: disco (volto gia' sul disco, ancora nella fila della Home) · cuoce (mai preparato, nella fila) · ferma («Simula» ferma la
        fila) · dati (l'elenco dei volti cade una volta) · ritratto (il ritratto cade una volta) · indice (l'indice arriva dopo 7 s);
     B  le altre persone, coi volti nella fila della Home: presidente (firma), medico (visita), giornalista (zona mista), mister a bordo campo.
   GIUDICA al momento in cui il velo si alza: il volto piu' grande in quadro e' pronto, e dopo 3 s nessuno nel quadro ha piu' la testa del pacchetto.
   ROSSO (__CPM_NO_G3227): «disco» e «indice» restano per sempre col viso del pacchetto.
   Uso: node viso-sempre-3227.mjs [casi] · FL=__CPM_NO_G3227 · CPU=2 · CPM_FOTO=1 → out/g3227/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const FOTO = process.env.CPM_FOTO === '1', CPU = +(process.env.CPU || 1), OUT = new URL('./out/g3227/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const FLX = (process.env.FL || '').split(',').filter(Boolean), A = ['disco', 'cuoce', 'ferma', 'dati', 'ritratto', 'indice'], B = ['firma', 'infermeria', 'zonamista', 'bordocampo'];
const ROSSI = ['disco', 'indice'], NOME = 'Rinaldi';
async function caso(b, url, n, flag) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x); let k = 0;
  const guasto = (re, ms) => x.route(re, async r => { if (++k > 1) return r.continue(); if (!ms) return r.abort(); await sleep(ms); return r.continue(); });
  if (n === 'dati') await guasto(/teste470\/figurine\.json/); if (n === 'indice') await guasto(/portraits\/ai\/indice\.json/, 7000);
  try {
    await p.addInitScript(f => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_NO_G3396: 1/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */, __CPM_DISCO502: 1 }); f.forEach(k => window[k] = 1); }, flag);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof UfficioStage862 === 'function', null, { timeout: 60000 });
    if (n !== 'indice') await p.evaluate(() => voltiPronti225(9000, false));
    if (n === 'ritratto') { const f = await p.evaluate(m => aspettoFigurina225(m, 'mister').file, NOME); await guasto(new RegExp(f.split('/').pop().replace(/[.?]/g, '\\$&'))); }
    if (n === 'disco') { /* il volto e' gia' stato preparato una volta: sta sul disco e non piu' in memoria */
      await p.evaluate(m => { preparaTeste502([aspettoFigurina225(m, 'mister')], { casa: true }); }, NOME); await p.waitForFunction(() => window.__CPM_T2356 && window.__CPM_T2356.lasciate === 1, null, { timeout: 60000, polling: 100 }); }
    if (CPU > 1) { const cd = await x.newCDPSession(p); await cd.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
    await p.evaluate(([n, m, sc]) => {
      const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { if (s && s.isScene) { window.__S = s; window.__C = c; } return R.call(r, s, c); }; return r; };
      const fila = L => preparaTeste502(['Marco Sonda', 'Luca Bianchi', ...L], { casa: true });
      if (n === 'disco' || n === 'cuoce' || n === 'ferma') fila([aspettoFigurina225(m, 'mister')]); if (n === 'ferma') setTimeout(fermaTeste2356, 50);
      if (sc) { const T = testa470; window.testa470 = function (av, f) { if (f && f.file && !TESTE470.rit[f.n] && !_PRE502.stato[f.n]) fila([f]); return T.apply(this, arguments); }; }/* chiunque entri in scena e' ancora nella fila della Home */
      const [comp, props] = sc || ['UfficioStage862', { club: CLUBS.find(c => c.id === 'atm') || CLUBS[0], coachName: m, tema: 'fiducia' }];
      document.getElementById('root').style.display = 'none'; const ld = document.getElementById('ld'); if (ld) ld.style.setProperty('display', 'none', 'important');
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); window.__T0 = performance.now(); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); }, [n, NOME, B.includes(n) ? SCENE[n] : null]);
    const visi = () => p.evaluate(() => { const T = THREE, v = new T.Vector3(), w = new T.Vector3(), c = window.__C, L = []; if (!window.__S) return { t: 0, L }; const f = new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorld.clone().invert())); c.getWorldPosition(w);
      window.__S.traverse(o => { const u = o.userData; if (!u || !u.chi240 || !u.chi240.nome) return; for (let q = o; q; q = q.parent) if (!q.visible) return; let h = null; o.traverse(b => { if (!h && b.isBone && b.name === 'head') h = b; }); (h || o).getWorldPosition(v); if (!f.containsPoint(v)) return; L.push([u.chi240.nome, !!(u.testa470 && u.testa470.pronta && u.testa470.tex), +v.distanceTo(w).toFixed(2)]); });
      return { t: +((performance.now() - window.__T0) / 1000).toFixed(1), L: L.sort((a, b) => a[2] - b[2]) }; });
    await p.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000, polling: 30 }); const a = await visi();
    if (FOTO) { await sleep(300); await p.screenshot({ path: `${OUT}${flag.length ? 'rosso' : 'verde'}-${n}.jpg`, type: 'jpeg', quality: 85 }); } await sleep(3000); const d = await visi();
    return { t: a.t, a: a.L, d: d.L, ok: a.L.length > 0 && a.L[0][1] && d.L.every(q => q[1]), mai: d.L.length > 0 && !d.L[0][1] };
  } catch (e) { return { err: String(e.message || e).slice(0, 160) }; } finally { await x.close(); } }
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), scelti = process.argv[2] ? process.argv[2].split(',') : null;
const coda = scelti ? scelti.map(n => [n, FLX]) : [...A.map(n => [n, []]), ...B.map(n => [n, []]), ...ROSSI.map(n => [n, ['__CPM_NO_G3227']])], E = [], q = coda.slice();
await Promise.all([0, 1, 2].map(async () => { while (q.length) { const [n, f] = q.shift(); const r = await caso(b, url, n, f); E.push({ n, f, r }); const s = L => (L || []).map(z => z[0] + (z[1] ? '' : ' COL VISO DEL PACCHETTO')).join(', ');
  console.log(`  ${f.length ? 'rosso' : 'verde'} ${n.padEnd(10)} ${r.err ? 'errore ' + r.err : `velo alzato a ${r.t} s: ${s(r.a)} · dopo 3 s: ${s(r.d)}`}`); } }));
await b.close(); srv.close(); if (scelti) process.exit(0);
const guasti = E.filter(e => e.r.err || !e.r.a.length), v = E.filter(e => !e.f.length), r = E.filter(e => e.f.length);
if (guasti.length) { console.log('❌ viso-sempre-3227: NON GIUDICATO (' + guasti.map(e => e.n).join(', ') + ')'); process.exit(1); }
const V = v.filter(e => !e.r.ok).map(e => e.n), R = r.every(e => e.r.mai);
console.log(`${!V.length && R ? '✅' : '❌'} viso-sempre-3227: ${v.length - V.length} casi su ${v.length} col viso giusto${V.length ? ' (no: ' + V.join(', ') + ')' : ''} · rosso ${R ? 'resta col viso del pacchetto' : 'NON SEPARA'}`); process.exit(!V.length && R ? 0 : 1);
