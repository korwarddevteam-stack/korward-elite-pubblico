/* [giro 1346 · PO-1573, coordinatore 22/12 «movimenti ripetuti uguali»] GUARDIANO (e sonda): CORPI CHE FANNO LA STESSA MOSSA NELLO STESSO ISTANTE.
   Scena montata da sola (zfight-scene-1241), corpi accesi, 412 px, dopo 14 s si leggono per 8 s le rotazioni locali di braccia, schiena,
   testa e cosce di ogni corpo in quadro. Coppia «gemella» = nei fotogrammi in cui si muovono entrambi (>1,5 gradi da un fotogramma all'altro,
   almeno 8) la differenza media e' sotto 3 gradi. Uso: node gesti-1346.mjs scena1,scena2. Giudice: CPM_MAX=n (rosso se piu' di n coppie in
   una scena) o CPM_MIN=n (braccio rosso: rosso se meno di n), CPM_FLAGS per gli interruttori. Misurato negli autografi: 5 prima, 0 dopo.
   [giro 3285] braccio rosso __CPM_NO_G3285B (tre tifosi con la stessa clip senza sfasamento): una coppia; il vecchio __CPM_NO_G1346 non ne fa piu'. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const nomi = (process.argv[2] || Object.keys(SCENE).filter(k => k !== 'intro').join(',')).split(',');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const TOT = [];
const OSSA = ['upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r', 'spine_02', 'head', 'thigh_l', 'thigh_r'];
for (const nm of nomi) { const sc = SCENE[nm]; if (!sc) continue;
  const ctx = await b.newContext({ viewport: { width: 412, height: sc[2] || 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(([OS, f]) => { window.__CPM_GLB = true; window.__CPM_TETTO1050 = 90000; window.__CPM_NO_TESTE496 = 1; Object.assign(window, f); window.__S = { on: false, f: [] };
    const ag = () => { if (!window.THREE || !THREE.WebGLRenderer || THREE.WebGLRenderer.__s) return false; const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); const v = new THREE.Vector3();
      r.render = function (s, c) { const out = R(s, c); try { if (window.__S.on && s && s.isScene) { const fr = []; const vis = new Set(); s.traverse(o => { if (!o.isSkinnedMesh || vis.has(o.skeleton)) return; vis.add(o.skeleton); for (let p = o; p; p = p.parent) if (!p.visible) return; const B = {}; for (const bn of o.skeleton.bones) B[bn.name] = bn; if (!B.upperarm_l) return;
        B.pelvis && B.pelvis.getWorldPosition(v); const pr = v.clone().project(c); if (Math.abs(pr.x) > 1 || Math.abs(pr.y) > 1 || pr.z > 1) return;
        let id = o.skeleton.__id; if (!id) id = o.skeleton.__id = (window.__S.n = (window.__S.n || 0) + 1); if (!window.__S.chi) window.__S.chi = {}; if (!window.__S.chi[id]) { let ch = '?'; for (let p = o; p; p = p.parent) if (p.userData && p.userData.chi240) { ch = (p.userData.chi240.ruolo || '') + ':' + (p.userData.chi240.nome || ''); break; } let mx = ''; for (let p = o; p; p = p.parent) { const am = p._cg23 || null; if (am && am.act) { mx = am.act.getClip().name; break; } } window.__S.chi[id] = ch + ' ' + mx + ' @' + pr.x.toFixed(2) + ',' + pr.y.toFixed(2); } fr.push([id, OS.map(n => B[n] ? B[n].quaternion.toArray().map(x => +x.toFixed(4)) : null)]); }); window.__S.f.push(fr); if (window.__S.f.length > 400) window.__S.f.shift(); } } catch (_e) {} return out; }; return r; };
      N.prototype = O.prototype; for (const k of Object.keys(O)) try { N[k] = O[k]; } catch (_e) {} N.__s = 1; THREE.WebGLRenderer = N; return true; };
    let g = 0; const iv = setInterval(() => { if (ag() || ++g > 4000) clearInterval(iv); }, 5); }, [OSSA, JSON.parse(process.env.CPM_FLAGS || '{}')]);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForFunction(() => !!document.getElementById('root').children.length); await sleep(800);
  await page.evaluate(([comp, pj]) => { document.getElementById('root').style.display = 'none'; const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
    const P = JSON.parse(pj.replace(/"CLUB"/g, JSON.stringify(CLUB))); const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), P)); }, [sc[0], JSON.stringify(sc[1], (k, v) => (v && v.id === 'prova1029') ? 'CLUB' : v)]);
  /* [giro 3285] agli autografi si legge la FOTO: dopo 14 s fissi la scena era ancora a meta' fra firma e foto e restavano 3 corpi su 9, col braccio rosso cieco */
  if (nm === 'autografi') { await page.waitForFunction(() => { const a = window.__CPM_AUT883, v = window.__CPM_VELO1029; return a && a.pronta && a.fase === 'foto' && v && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {}); await sleep(800); } else await sleep(14000);
  await page.evaluate(() => { window.__S.on = true; }); await sleep(8000);
  const F = await page.evaluate(() => window.__S.f); const CHI = await page.evaluate(() => window.__S.chi || {}); await ctx.close();
  // per coppia: differenza angolare media sulle ossa, e quanto si muovono (escursione) — copie = movimento > 10° e differenza < 3°
  const ser = new Map(); for (const fr of F) for (const [id, q] of fr) { if (!ser.has(id)) ser.set(id, []); ser.get(id).push(q); }
  const ids = [...ser.keys()].filter(i => ser.get(i).length >= F.length * 0.8); const ang = (a, c) => 2 * Math.acos(Math.min(1, Math.abs(a[0] * c[0] + a[1] * c[1] + a[2] * c[2] + a[3] * c[3]))) * 57.3;
  const esc = id => { const S = ser.get(id); let m = 0; for (let k = 0; k < OSSA.length; k++) if (S[0][k]) for (const q of S) m = Math.max(m, ang(S[0][k], q[k])); return m; };
  const copie = []; for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const A = ser.get(ids[i]), C = ser.get(ids[j]); const n = Math.min(A.length, C.length); let s = 0, c = 0;
    let mv = 0; for (let t = 1; t < n; t++) { let ma = 0, mc = 0; for (let k = 0; k < OSSA.length; k++) if (A[t][k] && C[t][k]) { ma = Math.max(ma, ang(A[t][k], A[t - 1][k])); mc = Math.max(mc, ang(C[t][k], C[t - 1][k])); } if (ma < 1.5 || mc < 1.5) continue; mv++; for (let k = 0; k < OSSA.length; k++) if (A[t][k] && C[t][k]) { s += ang(A[t][k], C[t][k]); c++; } } const d = c ? s / c : 99; const e = Math.min(esc(ids[i]), esc(ids[j])); if (d < 3 && mv >= 8) copie.push(`${ids[i]}-${ids[j]} diff ${d.toFixed(1)}° in moto ${mv}`); }
  TOT.push(ids.length >= 2 ? copie.length : -1);
  console.log(nm, `corpi in quadro ${ids.length} · fotogrammi ${F.length} · coppie gemelle ${copie.length}`, copie.slice(0, 6).join(' | ')); if (copie.length) console.log(JSON.stringify(CHI));
}
await b.close(); srv.close();
if (process.env.CPM_MAX || process.env.CPM_MIN) { const ok = TOT.length && TOT.every(n => n >= 0 && (process.env.CPM_MAX ? n <= +process.env.CPM_MAX : n >= +process.env.CPM_MIN));
  console.log(`gesti-1346 ${process.env.CPM_MIN ? '(braccio rosso) ' : ''}coppie gemelle ${TOT.join(',')} → ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1); }
