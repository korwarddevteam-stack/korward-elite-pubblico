#!/usr/bin/env node
/* [giro 3228 · PO-3455, Antonio 27/12 «È importante che il viso venga caricato bene»] MISTER ED EROE PRENDONO IL VISO PRIMA DEI COMPAGNI SUL FONDO.
   Caso peggiore: spogliatoio e auguri del mister aperti quando nessun volto della scena e' stato ancora preparato (tutti in fila dalla Home).
   GIUDICA l'ORDINE in cui le teste sono pronte, non i secondi (il carico della macchina non conta): eroe e mister fra le prime tre (una puo' essere gia' cominciata
   prima che la camera ci sia), e a velo alzato col loro viso.
   ROSSO (__CPM_NO_G3228): il mister arriva dopo i compagni.
   Uso: node chi-conta-3228.mjs [scene]. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const CHI = process.argv[2] ? process.argv[2].split(',') : ['spogliatoio', 'natale0'], POSTI = 3;
async function caso(b, url, n, flag) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(f => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_NO_G3396: 1/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */, __CPM_DISCO502: 1 }); f.forEach(k => window[k] = 1); }, flag);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof Spogliatoio854 === 'function', null, { timeout: 60000 });
    await p.evaluate(() => voltiPronti225(9000, false));
    await p.evaluate(([comp, props]) => {
      const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { if (s && s.isScene) window.__S = s; return R.call(r, s, c); }; return r; };
      const T = testa470; window.testa470 = function (av, f) { if (f && f.file && !TESTE470.rit[f.n] && !_PRE502.stato[f.n]) preparaTeste502([f], { casa: true }); return T.apply(this, arguments); };/* tutti ancora nella fila della Home */
      window.__ORD = []; const viste = new Set(); setInterval(() => { for (const k in TESTE470.rit) { const R = TESTE470.rit[k]; if (R && R.ok && R.tex && !viste.has(k)) { viste.add(k); window.__ORD.push(k); } } }, 40);
      document.getElementById('root').style.display = 'none'; const ld = document.getElementById('ld'); if (ld) ld.style.setProperty('display', 'none', 'important');
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); }, SCENE[n]);
    const leggi = () => p.evaluate(() => { const L = {}; if (window.__S) window.__S.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome && u.testa470) L[u.testa470.n] = { nome: u.chi240.nome, ruolo: u.chi240.ruolo, ok: !!(u.testa470.pronta && u.testa470.tex) }; }); return { L, ord: window.__ORD.filter(k => L[k]) }; });
    await p.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000, polling: 50 }); const velo = await leggi(); let q = velo;
    const conta = r => Object.entries(r.L).filter(([, v]) => v.ruolo === 'mister' || v.ruolo === 'eroe'); for (let i = 0; i < 80 && !conta(q).every(([k]) => q.ord.includes(k)); i++) { await sleep(500); q = await leggi(); }
    return { tot: Object.keys(q.L).length, chi: conta(q).map(([k, v]) => ({ ruolo: v.ruolo, posto: q.ord.indexOf(k) + 1, velo: !!(velo.L[k] && velo.L[k].ok) })) };
  } catch (e) { return { err: String(e.message || e).slice(0, 160) }; } finally { await x.close(); } }
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), q = CHI.flatMap(n => [[n, []], [n, ['__CPM_NO_G3228']]]), E = [];
await Promise.all([0, 1].map(async () => { while (q.length) { const [n, f] = q.shift(), r = await caso(b, url, n, f); E.push({ n, rosso: f.length > 0, r });
  console.log(`  ${f.length ? 'rosso' : 'verde'} ${n.padEnd(12)} ${r.err ? 'errore ' + r.err : r.chi.map(c => `${c.ruolo}: ${c.posto || 'mai'}° su ${r.tot}, a velo alzato ${c.velo ? 'col suo viso' : 'COL VISO DEL PACCHETTO'}`).join(' · ')}`); } }));
await b.close(); srv.close();
if (E.some(e => e.r.err || e.r.chi.length < 2)) { console.log('❌ chi-conta-3228: NON GIUDICATO'); process.exit(1); }
const V = E.filter(e => !e.rosso).every(e => e.r.chi.every(c => c.posto > 0 && c.posto <= POSTI && c.velo)), R = E.filter(e => e.rosso).every(e => e.r.chi.some(c => !c.posto || c.posto > POSTI));
console.log(`${V && R ? '✅' : '❌'} chi-conta-3228: eroe e mister ${V ? 'fra le prime tre teste pronte' : 'NON sono fra i primi o senza viso a velo alzato'} · rosso ${R ? 'li lascia indietro' : 'NON SEPARA'}`); process.exit(V && R ? 0 : 1);
