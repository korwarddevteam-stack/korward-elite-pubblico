#!/usr/bin/env node
/* [giri 2770-2772 · PO-2997-2999] GUARDIANO «sotto la curva gambe e braccia non scattano» (Antonio 25/12 20:10), orologio della pagina a passi di 1/30 s,
   sonda corpo-2629 sui corpi nel quadro. Tre misure:
   salti   = festa dopo il quinto secondo (la fila salta): fotogrammi in cui un ginocchio va 3,5 cm piu' svelto dei due prima e dei due dopo
   passi   = scuse dopo il quarto secondo (la fila e' ferma): compagni con un canale di passo rimasto acceso sopra la posa ferma
   gomiti  = scuse e festa in trasferta dopo i 3 secondi: lo stesso conto dei salti sull'avambraccio
   Rossi: __CPM_NO_G2770 (salti), __CPM_NO_G2771 (passi), __CPM_NO_G2772 (gomiti). CPM_OUT=cartella salva le misure. */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs'), { conta, leggi } = await import('./corpo-2629.mjs');
const FPS = 30, NO = ['__CPM_NO_G2770', '__CPM_NO_G2771', '__CPM_NO_G2772'], srv = await startServer(), falli = [];
const gira = async (tipo, variante, no) => { const b = await launchBrowser()/* un browser per prova: due pagine nello stesso si fermano a vicenda */, ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), pe = []; p.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); await installCdnRoutes(p);
  await p.addInitScript(no => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 40000;
    window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' }; for (const f of no) window[f] = 1;
    const go = () => { if (!window.THREE || !THREE.WebGLRenderer) return setTimeout(go, 5); if (THREE.__h) return; THREE.__h = 1; const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), R = r.render.bind(r); r.render = (s, c) => { if (c && c.isPerspectiveCamera && s && s.children && s.children.length > 5) window.__P1610 = { s, c, t: 0 }; return R(s, c); }; return r; }; try { THREE.WebGLRenderer = N; } catch (e) { } }; go(); }, no);
  await openMatch(p, srv.address().port, { name: 'Curva2583' }); await sleep(2500); await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1200);
  await p.evaluate(([t, v]) => window.__CPM_FORCE_CEREMONY({ name: 'VITTORIA', kind: 'curva', light: true, festa: { titolo: 'Prova', riga: '…', punteggio: '3-2', avversario: 'FC Prova', casa: true, voci: [] }, curva: { tipo: t, tifo: t === 'festa' ? 'festa' : 'applausi', perche: 'prova', variante: v, dona: false } }), [tipo, variante]);
  await p.waitForFunction(() => window.__CPM_G2583 && window.__CPM_G2583.n > 0, null, { timeout: 90000 });
  await p.evaluate(() => { const Q = []; let id = 1e6; window.requestAnimationFrame = f => { Q.push([++id, f]); return id; }; window.cancelAnimationFrame = i => { const k = Q.findIndex(q => q[0] === i); if (k >= 0) Q.splice(k, 1); };
    let v = performance.now(); performance.now = () => v; window.__passo = ms => { v += ms; for (const q of Q.splice(0)) q[1](v); }; }); await sleep(400);
  await p.evaluate(() => { window.__CPM_CERT_SET = 0.0001; }); let accesi = 0, n = 0, T = 0;
  for (let i = 0; i < 9.3 * FPS; i++) { await p.evaluate(ms => { window.__passo(ms); }, 1000 / FPS); const g = await p.evaluate(c => { const Z = window.__P1610; if (Z) { window.__T0 = window.__T0 || performance.now(); Z.t = performance.now() - window.__T0; (window.__f70 || (window.__f70 = new Function(c)))(); } const w = window.__CPM_G2583; return w && { t: w.t, n: w.n, p: w.passi }; }, conta);
    if (i % 20 === 10) await p.screenshot({ type: 'jpeg', quality: 20 });/* senza foto il banco non chiede fotogrammi e la scena si ferma */ if (g) T = g.t;
    if (g && g.p) n = g.n; if (g && g.t > 4 && g.p) accesi = Math.max(accesi, g.p.filter(x => x > 0.1).length); }
  const W = await p.evaluate(() => { const w = window.__K29; return w && { L: w.L, cop: w.cop }; }), R = W ? leggi(W).filter(r => r.quadro >= 0.05 && !/mister|mesh_rep/i.test(r.n)) : []; await b.close();
  const q = (re, da) => R.flatMap(r => (r.scatti || []).filter(s => re.test(s[0]) && s[2] > da)), g = q(/calf/, 5), a = q(/lowerarm/, 3), M = L => +Math.max(0, ...L.map(s => s[1])).toFixed(1);
  if (pe.length || T < 8 || n < 10 || R.length < 6) falli.push(`${tipo} ${variante} non giudicato: ${pe[0] || `${n} in fila, ${R.length} nel quadro, scena ferma a ${T} s`}`);
  return { t: T, corpi: R.length, ginocchia: g.length, ginMax: M(g), gomiti: a.length, gomMax: M(a), accesi }; };
const ok = (c, m) => { console.log((c ? '  ok   ' : '  NO   ') + m); if (!c) falli.push(m); }, J = JSON.stringify;
const [fv, fr, sv, sr, tv, tr] = await (async () => { const o = [], S = process.env.CPM_SOLO; if (S) { const [t, v, n] = S.split(':'); console.log(S, J(await gira(t, v, n ? NO : [])), falli.join()); process.exit(0); } for (const [t, v] of [['festa', ''], ['scuse', ''], ['festa', 'trasferta']]) o.push(...await Promise.all([gira(t, v, []), gira(t, v, NO)])); return o; })();
for (const [n, x] of [['festa verde', fv], ['festa rosso', fr], ['scuse verde', sv], ['scuse rosso', sr], ['trasferta verde', tv], ['trasferta rosso', tr]]) console.log(n, J(x));
ok(fv.ginocchia * 3 <= fr.ginocchia && fr.ginocchia >= 6, `salti: ginocchia ${fv.ginocchia} (rosso ${fr.ginocchia})`);
ok(sv.accesi === 0 && sr.accesi >= 1, `passi rimasti accesi: ${sv.accesi} (rosso ${sr.accesi})`);
ok(sv.gomiti <= 2 && sv.gomMax < 6 && sr.gomiti >= 6, `gomiti nelle scuse: ${sv.gomiti}, max ${sv.gomMax} (rosso ${sr.gomiti}, max ${sr.gomMax})`);
ok(tv.gomiti <= 3 && tv.gomMax < 6 && tr.gomiti >= 6, `gomiti in trasferta: ${tv.gomiti}, max ${tv.gomMax} (rosso ${tr.gomiti}, max ${tr.gomMax})`);
srv.close(); console.log(falli.length ? `ROSSO curva-gambe-2770\n${falli.join('\n')}` : 'VERDE curva-gambe-2770'); process.exit(falli.length ? 1 : 0);
