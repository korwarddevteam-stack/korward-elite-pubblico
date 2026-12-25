/* [giro 1334 · PO-1561] Guardiano «la postura delle spalle non rifa' lo scheletro dieci volte per corpo».
   Partita vera col GLB acceso, highlight forzato (gi14 e gi50) in scelta. Nella pagina, per ogni corpo visibile, dallo STESSO stato
   (ossa + memoria userData salvate e rimesse): _corrPostura23 col gioco com'e' (verde) e col rosso __CPM_NO_G1334 (ricalcoli di prima).
   Verde se: (1) le ossa locali escono IDENTICHE nei due bracci (scarto massimo 0), (2) dopo il verde le matrici del corpo sono fresche
   (uguali a un ricalcolo completo), (3) il tempo del verde e' <= 0,6 x il rosso (misurato al giro: 0,3x), (4) almeno 8 corpi giudicati.
   CPM_ROSSO1334=1: il braccio «verde» gira col rosso acceso e il guardiano deve uscire rosso (tempo ~1x). */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO1334;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; }); };
const { page } = await apriPartita780(b, port, { name: 'Postura1334' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
const ris = [];
for (const gi of [14, 50]) {
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).catch(() => {});
  await sleep(3000);
  ris.push(await page.evaluate(rosso => {
    const corpi = (window.__CPM_CORPI146 ? window.__CPM_CORPI146() : []).filter(c => c.cg).map(c => c.v);
    const ossaDi = v => { const L = []; v.traverse(o => { if (o.isBone) L.push(o); }); return L; };
    const cl = x => (x && x.isObject3D) ? x : (x && typeof x.clone === 'function') ? x.clone() : (x && typeof x === 'object' ? JSON.parse(JSON.stringify(x)) : x);
    /* [giro 2192 PO-2419] i gomiti e i polsi del giro 1875 si ammorbidiscono col TEMPO e ricordano il fotogramma prima (stato f/p/t/tp nel
       riposo r1875, non enumerabile dal giro 1952): senza rimetterlo e col tempo che scorre, due giri dalla stessa posa non escono mai
       identici, nemmeno verde contro verde (misurato 1,5e-6 - 4e-5). Il guardiano rimette anche quello stato e ferma l'orologio. */
    const S1875 = L => { const R = []; L.forEach(o => { const r = o.isBone && o.userData && o.userData.r1875; if (r) for (const k of ['l', 'r']) if (r[k]) R.push([r[k], { f: r[k].f, p: r[k].p, t: r[k].t, tp: r[k].tp }]); }); return R; };
    const R1875 = S => { for (const [b, x] of S) Object.assign(b, x); };
    const foto0 = L => L.map(o => ({ o, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone(), u: Object.fromEntries(Object.entries(o.userData).map(([k, v]) => [k, cl(v)])) }));
    const foto = L => { const F = foto0(L); F.s1875 = S1875(L); return F; };
    const rimetti = F => { R1875(F.s1875 || []); for (const f of F) { f.o.position.copy(f.p); f.o.quaternion.copy(f.q); f.o.scale.copy(f.s); for (const k of Object.keys(f.o.userData)) if (!(k in f.u)) delete f.o.userData[k]; for (const [k, v] of Object.entries(f.u)) f.o.userData[k] = cl(v); } };
    const locali = L => L.map(o => [...o.position.toArray(), ...o.quaternion.toArray(), ...o.scale.toArray()]);
    const PN = performance.now.bind(performance), T0 = PN();
    const gira = (no, v, B) => { const p = window.__CPM_NO_G1334; window.__CPM_NO_G1334 = no ? 1 : 0; performance.now = () => T0; try { _corrPostura23(B); } finally { window.__CPM_NO_G1334 = p; performance.now = PN; } };
    let scarto = 0, stantio = 0, tV = 0, tR = 0, n = 0;
    for (const v of corpi) { const B = _ossa23(v); if (!B || !B.upperarm_l || !B.thigh_l) continue; const L = ossaDi(v); const F = foto(L);
      gira(rosso, v, B); const A = locali(L); const MW = L.map(o => o.matrixWorld.clone()); v.updateMatrixWorld(true);
      L.forEach((o, i) => { const a = MW[i].elements, c = o.matrixWorld.elements; for (let j = 0; j < 16; j++) stantio = Math.max(stantio, Math.abs(a[j] - c[j])); });
      rimetti(F); v.updateMatrixWorld(true); gira(true, v, B); const R = locali(L);
      A.forEach((r, i) => r.forEach((x, j) => { scarto = Math.max(scarto, Math.abs(x - R[i][j])); }));
      for (let k = 0; k < 15; k++) { rimetti(F); let t = performance.now(); gira(rosso, v, B); tV += performance.now() - t; rimetti(F); t = performance.now(); gira(true, v, B); tR += performance.now() - t; }
      rimetti(F); v.updateMatrixWorld(true); n++; }
    return { n, scarto, stantio, tV: +tV.toFixed(1), tR: +tR.toFixed(1) };
  }, ROSSO));
}
await b.close(); srv.close();
const n = ris.reduce((a, r) => a + r.n, 0), sc = Math.max(...ris.map(r => r.scarto)), st = Math.max(...ris.map(r => r.stantio)), tV = ris.reduce((a, r) => a + r.tV, 0), tR = ris.reduce((a, r) => a + r.tR, 0), k = tR > 0 ? tV / tR : 9;
const ok = n >= 8 && sc === 0 && st < 1e-9 && k <= 0.6;
console.log(`postura-1334${ROSSO ? ' [braccio rosso]' : ''}: corpi ${n} (almeno 8) · scarto ossa ${sc} (deve essere 0) · matrici stantie ${st.toExponential(1)} · tempo verde/rosso ${k.toFixed(2)} (tetto 0,6; ${tV.toFixed(0)} contro ${tR.toFixed(0)} ms)`);
console.log(ok ? '✅ VERDE' : '❌ ROSSO'); process.exit(ok ? 0 : 1);
