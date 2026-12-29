#!/usr/bin/env node
/* [giro 3258 · PO-3485, prestazioni] LA CERIMONIA NON SI FERMA A COSTRUIRE IL MISTER. Partita vera di carriera, minuto portato a 81 col campo 2D a schermo; poi una
   premiazione. GIUDICA:
     A  il mister e' costruito prima, a pezzi (testimone __CPM_G3258: finito, piu' di 2 pezzi);
     B  la cerimonia usa quello pronto, ed e' sul campo, stesso nome, stessi materiali e stesso vestito del braccio rosso;
     C  nel primo secondo di cerimonia il filo non costruisce il mister: tempo dentro _misterG3258 misurato col profilo.
   ROSSO (__CPM_NO_G3258): nessuna preparazione, il mister nasce dentro la cerimonia. Uso: node cerimonia-pronta-3258.mjs. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_TOD: 'night', __CPM_NO_G3258: r }); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, rosso]);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 60000 }); await sleep(800);
    await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
    await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { if (s && s.isScene && c.isPerspectiveCamera) window.__S = s; return R.call(r, s, c); }; return r; }; window.__CPM_CAREER.playMatch(); });
    await p.waitForFunction(() => !!window.__CPM_AUTOPLAY, null, { timeout: 40000 }); await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 712, policy: 'shot', tickMs: 150 }));
    await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && window.__CPM_BENCH293 && window.__CPM_SOSP917, null, { timeout: 60000 }); await p.evaluate(() => window.__CPM_AUTOPLAY(false));
    await p.evaluate(() => { window.__CPM_SALTA297(81, 1, 0); }); if (!rosso) await p.waitForFunction(() => window.__CPM_G3258 && window.__CPM_G3258.v, null, { timeout: 40000 }).catch(() => {}); else await sleep(1500);
    const pre = await p.evaluate(() => { const c = window.__CPM_G3258; return { fase: window.__CPM_PHASE(), min: window.__CPM_CLOCK(), pronto: !!(c && c.v), pezzi: c ? c.pezzi : 0, ms: c ? Math.round(c.msMax) : 0, L: c ? c.ms : [] }; });
    if (process.env.V) console.log(rosso, JSON.stringify(pre)); const cd = await x.newCDPSession(p); await cd.send('Profiler.enable'); await cd.send('Profiler.setSamplingInterval', { interval: 1000 }); await cd.send('Profiler.start');
    await p.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'Coppa', kind: 'cup' }));
    const cerca = () => { let g = null; window.__S && window.__S.traverse(o => { if (o.userData && o.userData.m553 && o.userData.m553.chi === 'premiazione') g = o; }); return g; };
    await p.waitForFunction(`(${cerca})()`, null, { timeout: 60000 }); await sleep(300); const P = (await cd.send('Profiler.stop')).profile;
    const N = new Map(P.nodes.map(n => [n.id, n])), pa = new Map(); P.nodes.forEach(n => (n.children || []).forEach(c => pa.set(c, n.id))); let ms = 0; P.samples.forEach((id, i) => { for (let q = id; q; q = pa.get(q)) if (/misterG3258/.test(N.get(q).callFrame.functionName)) { ms += P.timeDeltas[i] / 1000; break; } });
    const dopo = await p.evaluate(`(() => { const g = (${cerca})(), L = []; let v = true; for (let q = g; q; q = q.parent) if (!q.visible) v = false; g.traverse(o => { if (o.isSkinnedMesh) [].concat(o.material).forEach(m => L.push((m.name || o.name) + ':' + (m.color ? m.color.getHexString() : '') + (m.map ? '+' + (m.map.image && m.map.image.width) : ''))); }); const u = g.userData; return { v, chi: u.chi240.nome, abito: JSON.stringify(Object.entries(u.abito573 || {}).sort((a, b) => a[0] < b[0] ? -1 : 1)), vesti: L.sort().join(' '), usato: window.__CPM_G3258 ? window.__CPM_G3258.usato : 0 }; })()`);
    if (process.env.CPM_FOTO) { await sleep(5000); await p.screenshot({ path: `${process.env.CPM_FOTO}/${rosso ? 'rosso' : 'verde'}.jpg`, type: 'jpeg', quality: 85 }); }
    return { pre, ms: Math.round(ms), dopo };
  } catch (e) { return { err: String(e.message || e).slice(0, 200) }; } finally { await x.close(); } }
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
for (const [n, q] of [['verde', v], ['rosso', r]]) console.log(`  ${n}: ` + (q.err ? 'errore ' + q.err : `al ${q.pre.min}' (${q.pre.fase}) ${q.pre.pronto ? `pronto in ${q.pre.pezzi} pezzi, il più lungo ${q.pre.ms} ms` : 'non pronto'} · costruzione dentro la cerimonia ${q.ms} ms · mister ${q.dopo.chi} ${q.dopo.v ? 'in campo' : 'NASCOSTO'}`));
if (v.err || r.err) { console.log('❌ cerimonia-pronta-3258: NON GIUDICATO'); process.exit(1); }
const A = v.pre.pronto && v.pre.pezzi > 2, B = v.dopo.usato === 1 && v.dopo.v && v.dopo.chi === r.dopo.chi && v.dopo.abito === r.dopo.abito && v.dopo.vesti === r.dopo.vesti, C = v.ms <= 5, R = !r.pre.pronto && r.ms >= 60;
console.log(`${A && B && C && R ? '✅' : '❌'} cerimonia-pronta-3258: pronto prima ${A} · stesso mister ${B} · niente costruzione ${C} · rosso separa ${R}`); if (!B) { console.log(`  differenza: usato ${v.dopo.usato} · in campo ${v.dopo.v} · abito ${v.dopo.abito} / ${r.dopo.abito}`); const V = v.dopo.vesti.split(' '), Q = r.dopo.vesti.split(' '); console.log('  solo verde ' + V.filter(z => !Q.includes(z)).join(' ') + '\n  solo rosso ' + Q.filter(z => !V.includes(z)).join(' ')); }
process.exit(A && B && C && R ? 0 : 1);
