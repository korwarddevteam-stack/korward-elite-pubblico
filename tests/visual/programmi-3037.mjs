/* [giro 3037 · PO-3264] I PROGRAMMI SI CHIEDONO TUTTI INSIEME E NON SI ASPETTANO, E L'IMMAGINE E' LA STESSA. Una scena di prova (materiali con luce e senza, trama, istanze,
   ossa, ombre, un materiale con programma suo) si disegna in due contesti nuovi: uno col lancio anticipato, uno senza. I punti devono essere identici, anche dopo una luce
   in piu' (tutti i programmi cambiano) e dopo un lancio su materiali gia' disegnati. Durante il lancio la pagina non aspetta la scheda.
   Verde + rosso (CPM_ROSSO3037=1 → __CPM_NO_G3037: il lancio non parte). Uso: npm run programmi-3037. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO3037 === '1'; let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); const pe = []; page.on('pageerror', e => pe.push(e.message)); page.on('console', m => { if (m.type() === 'error' && /WebGL|shader/i.test(m.text())) pe.push(m.text().slice(0, 200)); });
await installCdnRoutes(page); await page.addInitScript(r => { if (r) window.__CPM_NO_G3037 = 1; }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_R3033 && document.getElementById('root').children.length, null, { timeout: 120000 });
const R = await page.evaluate(() => { const T = THREE, lancia = eval('_lancia3037'), butta = eval('butta3033');
  const fai = anticipa => { butta(); const r = new T.WebGLRenderer({ antialias: true }); r.setSize(200, 200, false); r.outputEncoding = T.sRGBEncoding; r.shadowMap.enabled = true; document.body.appendChild(r.domElement);
    const s = new T.Scene(), c = new T.PerspectiveCamera(50, 1, .1, 50); c.position.set(0, 1.5, 7); c.lookAt(0, 0, 0); s.fog = new T.Fog(0x334455, 4, 20);
    s.add(new T.HemisphereLight(0xffffff, 0x335522, .6)); const d = new T.DirectionalLight(0xffeecc, 1); d.position.set(2, 4, 3); d.castShadow = true; s.add(d);
    const px = new Uint8Array(64 * 4).map((_, i) => (i * 37) % 256), t = new T.DataTexture(px, 8, 8, T.RGBAFormat); t.needsUpdate = true;
    const M = [new T.MeshLambertMaterial({ map: t }), new T.MeshStandardMaterial({ color: 0xaa3322, roughness: .5 }), new T.MeshPhongMaterial({ color: 0x2255cc }), new T.MeshBasicMaterial({ map: t }), new T.MeshLambertMaterial({ color: 0x88cc44, transparent: true, opacity: .6 })];
    const suo = new T.MeshLambertMaterial({ color: 0xffffff }); suo.onBeforeCompile = p => { p.uniforms.tinta = { value: new T.Color(0xcc44aa) }; p.fragmentShader = 'uniform vec3 tinta;\n' + p.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb*=tinta;'); }; M.push(suo);
    M.forEach((m, i) => { const o = new T.Mesh(new T.SphereGeometry(.6, 16, 12), m); o.position.set((i % 3 - 1) * 1.5, i < 3 ? 1 : -.6, 0); o.castShadow = o.receiveShadow = true; s.add(o); });
    const I = new T.InstancedMesh(new T.BoxGeometry(.3, .3, .3), new T.MeshLambertMaterial({ color: 0xffcc00 }), 5); for (let i = 0; i < 5; i++) I.setMatrixAt(i, new T.Matrix4().setPosition(i * .6 - 1.2, -1.7, 1)); s.add(I);
    const g = new T.CylinderGeometry(.2, .2, 2, 8, 4), n = g.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = g.attributes.position.getY(i) > 0 ? 1 : 0; sw[i * 4] = 1; } g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4));
    const K = new T.SkinnedMesh(g, new T.MeshLambertMaterial({ color: 0x44ddee, skinning: true })), b0 = new T.Bone(), b1 = new T.Bone(); b0.add(b1); K.add(b0); K.bind(new T.Skeleton([b0, b1])); b1.rotation.z = .5; K.position.set(2.3, 0, 0); s.add(K);
    const muto = new T.Mesh(new T.BoxGeometry(), new T.MeshToonMaterial({ color: 1 })); muto.visible = false; s.add(muto);
    const W = window.__CPM_R3033, out = { L: [], P: [] }; const leggi = () => { r.render(s, c); const g = r.getContext(), a = new Uint8Array(200 * 200 * 4); g.readPixels(0, 0, 200, 200, g.RGBA, g.UNSIGNED_BYTE, a); out.P.push(a); };
    const va = () => { if (!anticipa) return; const a0 = W.attesa; out.L.push([lancia(r, s, c), W.attesa - a0]); };
    va(); leggi(); va(); leggi(); const p = new T.PointLight(0xff8800, 1, 10); p.position.set(-2, 1, 3); s.add(p); r.__c3037 && (r.__c3037.visti3037 = null); va(); leggi();
    out.tot = r.info.programs.length; r.domElement.remove(); r.dispose(); r.forceContextLoss(); return out; };
  const A = fai(true), B = fai(false), diff = A.P.map((p, i) => { let n = 0; for (let j = 0; j < p.length; j++) if (p[j] !== B.P[i][j]) n++; return n; }), colori = B.P.map(p => new Set(new Uint32Array(p.buffer)).size), cambia = B.P[0].some((v, i) => v !== B.P[2][i]);
  return { L: A.L, diff, colori, cambia, prog: [A.tot, B.tot] }; });
console.log(ROSSO ? 'ROSSO: lancio spento' : 'VERDE'); console.log('  ' + JSON.stringify(R));
ok(R.L[0][0] >= 6, `programmi chiesti insieme al primo lancio: ${R.L[0][0]}`); ok(R.L.every(x => x[1] === 0), `attesa della scheda durante i lanci: ${R.L.map(x => x[1].toFixed(1)).join(' · ')} ms`);
ok(R.L[1][0] === 0, `rilancio su materiali gia' pronti: ${R.L[1][0]} programmi nuovi`); ok(R.L[2][0] >= 5, `dopo una luce in piu': ${R.L[2][0]} programmi chiesti insieme`);
ok(R.diff.every(x => x === 0), `punti diversi fra i due bracci: ${R.diff.join(' · ')}`); ok(R.colori.every(x => x > 200) && R.cambia, `la scena di prova si vede (${R.colori.join(' · ')} colori) e la luce la cambia`);
ok(R.prog[0] === R.prog[1], `programmi in uso uguali: ${R.prog.join(' e ')} (chi e' nascosto non si chiede)`); ok(!pe.length, `errori: ${pe[0] || 'nessuno'}`);
await b.close(); srv.close(); console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : "VERDE: programmi chiesti insieme, immagine identica"); process.exit(rossi ? 1 : 0);
