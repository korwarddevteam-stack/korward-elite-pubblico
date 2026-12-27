#!/usr/bin/env node
/* SONDA giro 3197: tutti i gesti su un corpo isolato, misurati col metro del braccio vero (lib/braccio-vero.mjs). Uso: node braccia-censimento-3197.mjs [filtro regex] [--foto cartella] */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs'); const { installaBV } = await import('./lib/braccio-vero.mjs');
const A = process.argv.slice(2), fi = A.indexOf('--foto'), FOTO = fi >= 0 ? A[fi + 1] : '', FIL = A.find((a, i) => !a.startsWith('--') && (fi < 0 || i !== fi + 1)) || '.', US = (process.env.U || '0,0.2,0.4,0.6,0.8,1').split(',').map(Number);
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 800, height: 600 } }); await installCdnRoutes(page); page.on('pageerror', e => console.log('ERR', e.message));
for (const f of (process.env.CPM_FLAG || '').split(',').filter(Boolean)) await page.addInitScript(k => { window[k] = 1; }, f);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { try { return typeof loadGLB === 'function' && typeof corpoCG23 === 'function' && typeof _esulta577 === 'function' && typeof _gomito225 === 'function'; } catch (e) { return false; } }, null, { timeout: 90000 });
await page.evaluate(installaBV);
const R = await page.evaluate(async ({ FIL, US, FOTO }) => { const T = THREE, pkg = await loadGLB('./assets/cgtrader-review-lod0-kit-adapter.glb'), idle = pkg.animations.find(c => c.name === 'idle'); BV.taratura(pkg); const re = new RegExp(FIL), G = [];
  for (const c of pkg.animations) G.push(['base/' + c.name, () => c]);
  for (const n of ['mixamo', 'po', 'po2', 'rohr']) { try { const g = await loadGLB(`./assets/cgtrader-clip-${n}.glb`); for (const c of g.animations) G.push([n + '/' + c.name, () => c]); } catch (e) { G.push([n + '/ERR ' + e, () => null]); } }
  for (const n of [...Object.keys(CHIAVI577), 'sconforto577', ...Object.keys(CHIAVI2326)]) G.push(['mano/' + n, av => _esulta577(idle, av, n)]);
  let R3 = null, sc, cam; if (FOTO) { R3 = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R3.setSize(1000, 520); R3.outputEncoding = T.sRGBEncoding; sc = new T.Scene(); sc.background = new T.Color(0x8a93a3); sc.add(new T.HemisphereLight(0xffffff, 0x666666, 0.75)); const l = new T.DirectionalLight(0xffffff, 0.8); l.position.set(2, 4, 5); sc.add(l); cam = new T.PerspectiveCamera(28, 500 / 520, 0.1, 50); }
  const out = [], foto = [];
  for (const [nome, fa] of G) { if (!re.test(nome)) continue; const av = corpoCG23(pkg, { shirt: '#7a3cf0', shorts: '#fff', socks: '#7a3cf0', altezza: 1.8 }), B = BV.ossa(av); const c = fa(av); if (!c) { out.push({ nome, vuota: 1 }); continue; } try { _polsi1695({ visualRoot: av }, [c]); } catch (e) {}
    const mx = new T.AnimationMixer(av), a = mx.clipAction(c); a.setLoop(T.LoopOnce, 1); a.clampWhenFinished = true; a.play(); const r = { nome, d: c.duration, m: [] };
    for (const u of US) { mx.setTime(u * c.duration * 0.999); av.updateMatrixWorld(true); _spalle146(_ossa23(av)); if (window.__DOPO) window.__DOPO(av, u); window.__CPM_ORA3198 = (window.__CPM_ORA3198 || 1) + 1000; r.m.push({ u, ...BV.disegnato(av, B) });
      if (R3) { sc.add(av); const y = B.neck_01.getWorldPosition(new T.Vector3()); R3.setScissorTest(true); [[0, 0.1, 3.4], [2.4, 0.3, 2.4]].forEach((p, i) => { R3.setViewport(i * 500, 0, 500, 520); R3.setScissor(i * 500, 0, 500, 520); cam.position.set(y.x + p[0], y.y + p[1], y.z + p[2]); cam.lookAt(y.x, y.y + 0.05, y.z); R3.render(sc, cam); }); foto.push([nome.replace(/\W+/g, '_') + '-' + String(u).replace('.', ''), R3.domElement.toDataURL('image/jpeg', 0.9)]); sc.remove(av); } }
    out.push(r); }
  return { out, foto }; }, { FIL, US, FOTO });
await b.close(); srv.close(); if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); for (const [n, d] of R.foto) fs.writeFileSync(`${FOTO}/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
fs.mkdirSync('out/g3197', { recursive: true }); fs.writeFileSync('out/g3197/censimento.json', JSON.stringify(R.out));
const n0 = x => String(Math.round(x)).padStart(4), v3 = v => '[' + v.map(x => x.toFixed(1)).join(' ') + ']';
if (process.env.LISTA || R.out.length < 12) for (const g of R.out) { console.log(g.nome, g.vuota ? 'VUOTA' : g.d.toFixed(2)); for (const m of g.m || []) for (const k of ['l', 'r']) { const x = m[k]; console.log(`  u${m.u} ${k} ele${n0(x.ele)} gom${n0(x.gom)} pia${n0(x.piano)} rot${n0(x.rot)} pron${n0(x.pron)} pol${n0(x.pol)} dev${n0(x.dev)} piega${v3(x.piega)} poll${v3(x.pollice)} palmo${v3(x.palmo)} pd ${x.pdot.toFixed(3)}`); } }
else console.log(R.out.map(g => g.nome).join('\n'));
