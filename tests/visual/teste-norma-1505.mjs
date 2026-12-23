#!/usr/bin/env node
/* [mani e fluidita' 23/12, giro 1505 · PO-1745] GUARDIANO: LE OSSA DI POSTURA RESTANO ROTAZIONI PURE. Nella presentazione (vita142, src/16) la postura si
   raddrizza riportando una rotazione di mondo nello spazio del genitore; con la corporatura le ossa hanno scala non uniforme e il quaternione di
   mondo del genitore non e' unitario: testa a norma 0,958-1,066, cioe' scalata di |q|^2 = 0,92-1,14 (teste di misure diverse). Scena montata da
   sola, 412 x 915, corpi accesi, 12 s: a ogni disegno la norma del quaternione locale di bacino, colonna, collo e testa di ogni corpo.
   Verde: in presentazione, spogliatoio e parata ogni norma in [0,98 · 1,02]. Rosso __CPM_NO_G1505: in presentazione la testa esce da [0,97 · 1,03]. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
};
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function misura(nome, rosso) { const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1505 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try { const S = window.__N15 = { fot: 0, nm: {} };
    const RE = /^(pelvis|spine_0[1-3]|neck_01|head)$/i;
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { try { if (s && s.isScene) { S.fot++; const vis = new Set(); s.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton || vis.has(o.skeleton)) return; vis.add(o.skeleton); for (let p = o; p; p = p.parent) if (!p.visible) return;
      for (const bn of o.skeleton.bones) { if (!RE.test(bn.name)) continue; const q = bn.quaternion, n = Math.hypot(q.x, q.y, q.z, q.w), e = S.nm[bn.name] || (S.nm[bn.name] = [9, 0]); e[0] = Math.min(e[0], n); e[1] = Math.max(e[1], n); } }); } } catch (_e) {} return R(s, cm); }; return r; };
    N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  let r = { mont }; if (mont === true) { await sleep(12000); r = await page.evaluate(() => window.__N15); } r.pe = pe; await ctx.close();
  const nm = r.nm || {}; let lo = 9, hi = 0; for (const k in nm) { lo = Math.min(lo, nm[k][0]); hi = Math.max(hi, nm[k][1]); } const h = nm.head || nm.Head || null;
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome}: disegni ${r.fot || 0} · ossa ${Object.keys(nm).length} · norma ${lo.toFixed(3)}-${hi.toFixed(3)} · testa ${h ? h.map(x => x.toFixed(3)).join('-') : '?'}${pe.length ? ' · errori ' + pe[0] : ''}`);
  return { nome, fot: r.fot || 0, n: Object.keys(nm).length, lo, hi, h, pe: pe.length }; }
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
const V = []; for (const n of Object.keys(SCENE)) V.push(await misura(n, false)); const R = await misura('presentazione', true);
await b.close(); srv.close(); console.log('');
ok(V.every(v => v.fot >= 20 && v.n >= 4 && !v.pe), `VERDE giudicato: ${V.map(v => `${v.nome} ${v.fot} disegni, ${v.n} ossa, errori ${v.pe}`).join(' · ')}`);
ok(V.every(v => v.lo >= 0.98 && v.hi <= 1.02), `VERDE rotazioni pure: ${V.map(v => `${v.nome} ${v.lo.toFixed(3)}-${v.hi.toFixed(3)}`).join(' · ')} (in [0,98 · 1,02])`);
ok(R.fot >= 20 && R.h && (R.h[0] < 0.97 || R.h[1] > 1.03), `ROSSO __CPM_NO_G1505 cade: testa in presentazione ${R.h ? R.h.map(x => x.toFixed(3)).join('-') : '?'} (fuori da [0,97 · 1,03])`);
console.log(why.length ? '\n❌ TESTE-NORMA-1505: FALLITO' : '\n✅ TESTE-NORMA-1505: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
