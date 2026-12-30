#!/usr/bin/env node
/* [giro 3719 · PO-3946, Antonio 29/12 «Puoi fare di più sull'ingresso in campo»] GUARDIANO: UNA STOFFA, UN PROGRAMMA GRAFICO.
   DA DOVE VIENE. Sotto l'attesa dell'ingresso la scheda grafica costruiva 4 programmi per la maglia (fango, senza fango, capitano, arbitro), 4 per i calzoncini, 2 per la pelle, 2 per le gambe: cose
   uguali a meno di un particolare. Ora il particolare lo spegne un numero e il programma e' uno. Misurato: 72 programmi -> 64, attesa 11,5 -> 8,5 s.
   COSA GIUDICA. Banco, corpi accesi, pioggia (col campo asciutto il fango non c'e' e le varianti sono meno). Due pagine insieme, una com'e' e una con __CPM_NO_G3719:
     A  nella partita com'e' maglie, calzoncini, gambe e braccia dei corpi hanno UNA chiave di programma per famiglia (lo staff, che ha tuta e abito, non si conta);
     B  arbitro, guardalinee, eroe, portiere e capitano in posa ferma, davanti, dietro e di fianco: stessa immagine nelle due pagine (al massimo 6 punti su 60.000 diversi: lo spigolo di un triangolo).
        Ogni foto deve avere il corpo nel quadro, almeno il 5% dei punti, o non e' giudicata.
   ROSSO (CPM_ROSSO=1): tutte e due le pagine senza il giro, A deve cadere.   npm run varianti-3719 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const conta = () => { const sc = window.__SC3719; if (!sc) return null; const F = { maglia: {}, calzoncini: {}, braccia: {}, gambe: {} }; let corpi = 0, larb = 0, lin = 0;
  sc.traverse(o => { const k = o.userData && o.userData.kit868; if (!k || o.userData.abito573) return; corpi++; if (((o.userData.chi240 || {}).ruolo) === 'arbitro') larb++; if (k.shirt === '#f4d43c') lin++;
    o.traverse(m => { if (!m.isSkinnedMesh || !m.material || !m.material.customProgramCacheKey) return; const n = m.material.name, f = n === 'HyperShirt' ? 'maglia' : n === 'HyperShorts' ? 'calzoncini' : n === 'Material.001' ? 'braccia' : /^HyperLeg/.test(n) ? 'gambe' : null;
      if (!f) return; const q = m.material.customProgramCacheKey(); if (/guanto/.test(q)) return; const c = q.replace(/^l1705\|/, '') + (m.material.map ? '' : ' senza trama'); F[f][c] = (F[f][c] || 0) + 1; }); });
  return { corpi, larb, lin, F }; };
const foto = () => { const r = window.__R3719, sc = window.__SC3719, T = THREE, W = 200, H = 300, rt = new T.WebGLRenderTarget(W, H), cam = new T.PerspectiveCamera(30, W / H, 0.05, 50), buf = new Uint8Array(W * H * 4), out = {}, visti = new Set();
  window.requestAnimationFrame = () => 0; const luci = [], corpi = []; sc.fog = null; sc.background = new T.Color(0x50a050); r.shadowMap.autoUpdate = false; r.toneMappingExposure = 1; rt.texture.encoding = r.outputEncoding;
  sc.traverse(o => { if (o.isLight) luci.push(o); else if (o.isMesh || o.isPoints || o.isSprite || o.isLine) o.layers.set(9); if (o.userData && o.userData.kit868 && !o.userData.abito573) corpi.push(o); });
  const F = { AmbientLight: 0.45, HemisphereLight: 0.5, DirectionalLight: 0.8, PointLight: 0.6, SpotLight: 0.7 }; luci.forEach(l => { l.intensity = F[l.type] || 0.5; for (let p = l; p; p = p.parent) p.visible = true; });
  for (const l of luci) if (l.castShadow && l.shadow && l.shadow.map) { r.setRenderTarget(l.shadow.map); r.setClearColor(0xffffff, 1); r.clear(); }
  for (const o of corpi) { const u = o.userData, c = u.chi240 || {}, lin = u.kit868.shirt === '#f4d43c'; let cap = false; o.traverse(m => { const f = m.isMesh && m.material && (r.properties.get(m.material) || {}).uniforms; if (f && f.f1748 && f.f1748.value.r >= 0) cap = true; });
    const chi = lin ? 'guardalinee' : c.ruolo === 'arbitro' ? 'arbitro' : cap ? 'capitano ' + c.ruolo : c.ruolo === 'eroe' ? 'eroe' : null; if (!chi || visti.has(chi)) continue; visti.add(chi);
    for (let p = o; p && p !== sc; p = p.parent) { p.visible = true; p.matrixAutoUpdate = true; if (p !== o) { p.position.set(0, 0, 0); p.quaternion.identity(); p.scale.set(1, 1, 1); } } o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(100, 100, 100);
    const parti = [], bn = {}; o.traverse(m => { m.visible = true; m.matrixAutoUpdate = true; if (m.isMesh && !/HyperShirtPattern/.test(m.name || '')) { parti.push(m); m.layers.set(0); } }); parti.find(m => m.isSkinnedMesh && m.material.name === 'HyperShirt').skeleton.pose(); sc.updateMatrixWorld(true);
    o.traverse(q => { if (q.isBone) bn[q.name] = q.getWorldPosition(new T.Vector3()); }); const te = bn.head, U = te.clone().sub(bn.foot_l.clone().add(bn.foot_r).multiplyScalar(0.5)), A = U.length(); U.normalize(); const R = bn.upperarm_l.clone().sub(bn.upperarm_r).normalize(), D = R.clone().cross(U).normalize(), ce = te.clone().addScaledVector(U, -A * 0.46);
    const scatta = a => { cam.up.copy(U); cam.position.copy(ce).addScaledVector(D, Math.cos(a) * A * 2.35).addScaledVector(R, Math.sin(a) * A * 2.35); cam.lookAt(ce); cam.updateMatrixWorld(true); r.setRenderTarget(rt); r.clear(); r.render(sc, cam); }; scatta(0);
    parti.forEach(m => { const f = (r.properties.get(m.material) || {}).uniforms; if (!f) return; if (!lin && f.uSporco866) f.uSporco866.value = 0.5; if (f.uResa240) f.uResa240.value = new T.Vector3(1.05, 1, 0.95); if (f.f1705) f.f1705.value = 0; });
    [0.35, Math.PI - 0.3, 1.5].forEach((a, i) => { scatta(a); r.readRenderTargetPixels(rt, 0, 0, W, H, buf); let s = ''; for (let k = 0; k < buf.length; k += 4) s += String.fromCharCode(buf[k], buf[k + 1], buf[k + 2]); out[chi + ' ' + ['davanti', 'dietro', 'di fianco'][i]] = btoa(s); });
    parti.forEach(m => m.layers.set(9)); }
  r.setRenderTarget(null); return out; };
const pagina = async spento => { const pe = []; const { page } = await apriPartita780(b, port, { name: 'Varianti3719' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => { p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
    await p.addInitScript(sp => { window.__CPM_GLB = true; window.__CPM_WFX458 = 'rain'; window.__CPM_TOD = 'night'; if (sp) window.__CPM_NO_G3719 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer, N = function (x) { const r = new O(x), RR = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20) { window.__SC3719 = s; window.__R3719 = r; } return RR(s, c); }; return r; }; N.prototype = O.prototype; for (const k of Object.keys(O)) N[k] = O[k]; THREE.WebGLRenderer = N; }, 2); }, spento); } });
  await page.waitForFunction(() => { let n = 0; if (window.__SC3719) window.__SC3719.traverse(o => { if (o.userData && o.userData.kit868) n++; }); return n > 40; }, null, { timeout: 120000, polling: 500 }).catch(() => {});
  await sleep(3000); /* la maschera dei capelli (giro 240) finche' non e' caricata e' bianca e i capelli prendono la tinta della pelle: si aspetta, non e' cosa di questo giro */
  const m0 = Date.now(), masc = await page.waitForFunction(() => { let ok = false; window.__SC3719.traverse(o => { if (ok || !o.isMesh || !/^KorwardNativeHair_/.test(o.material && o.material.name || '')) return; const f = (window.__R3719.properties.get(o.material) || {}).uniforms; ok = !!(f && f.uMasc240 && f.uMasc240.value.image.width === 256); }); return ok; }, null, { timeout: 40000, polling: 200 }).then(() => Date.now() - m0).catch(() => -1); await sleep(400);
  const C = await page.evaluate(conta), I = await page.evaluate(foto); await page.close(); return { C, I, pe, masc }; };
let esito = 1;
try {
  const [V, S] = await Promise.all([pagina(ROSSO), pagina(true)]); const nomi = Object.keys(V.C.F), n = X => nomi.map(f => Object.keys(X.C.F[f]).length);
  const vivo = V.C.larb > 0 && V.C.lin === 2 && V.masc >= 0 && S.masc >= 0, A = n(V).every(k => k === 1);
  console.log(`corpi ${V.C.corpi} · programmi per famiglia (${nomi.join(', ')}): ${n(V).join(' · ')} contro ${n(S).join(' · ')} senza il giro · maschera dei capelli dopo ${V.masc} e ${S.masc} ms`);
  if (!A) for (const f of nomi) console.log('  ' + f + ': ' + JSON.stringify(V.C.F[f]));
  let peggio = 0, vuote = 0, chi = new Set(); for (const k of Object.keys(V.I)) { const a = Buffer.from(V.I[k], 'base64'), c = Buffer.from(S.I[k] || '', 'base64'); let d = 0, corpo = 0; for (let i = 0; i < a.length; i += 3) { if (a[i] !== c[i] || a[i + 1] !== c[i + 1] || a[i + 2] !== c[i + 2]) d++; if (a[i] !== a[0] || a[i + 1] !== a[1] || a[i + 2] !== a[2]) corpo++; }
    if (corpo < 3000) vuote++; chi.add(k.replace(/ (davanti|dietro|di fianco)$/, '')); peggio = Math.max(peggio, d); if (d) console.log(`  ${k}: ${d} punti diversi`); }
  const foto = chi.has('arbitro') && chi.has('guardalinee') && chi.has('eroe') && [...chi].some(x => /capitano/.test(x)) || false, B = peggio <= 6;
  console.log(`foto: ${Object.keys(V.I).length} (${[...chi].join(', ')}) · senza corpo ${vuote} · differenza massima ${peggio} punti`); const pe = V.pe.concat(S.pe); if (pe.length) console.log('errori pagina: ' + pe.slice(0, 3).join(' | '));
  if (!vivo || !foto || vuote) { console.log('❌ non giudicato: mancano corpi in campo o nelle foto'); esito = 2; }
  else if (ROSSO) { esito = !A ? 0 : 1; console.log(!A ? '✅ varianti-3719 rosso: senza il giro le varianti tornano e il controllo cade' : '❌ varianti-3719 rosso: il guardiano non guarda'); }
  else { esito = A && B && !pe.length ? 0 : 1; console.log(esito ? '❌ FAIL varianti-3719' : '✅ PASS varianti-3719: un programma per stoffa, stessa immagine'); }
} catch (e) { console.log('❌ errore: ' + String(e.message || e).slice(0, 300)); esito = 2; }
await b.close(); srv.close(); process.exit(esito);
