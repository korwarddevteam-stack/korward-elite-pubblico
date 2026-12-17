#!/usr/bin/env node
/* SONDA del giro 1049 (PO-1251 «l'infermiera luccica in alcuni punti»): apre la visita medica vera (trasferimento), corpi accesi,
   telefono 390x844 a densita' 3, e scrive: materiali dei corpi (tipo, roughness, metalness, envMap, specular, shininess, mappe) e
   foto intera + ingrandimento del medico in out/g1049/. CPM_TAG=<nome> per i file; CPM_W=json con flag di finestra (es. rosso). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
let window_side;
const TAG = process.env.CPM_TAG || 'ora', W = process.env.CPM_W ? JSON.parse(process.env.CPM_W) : {};
const base = { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } };
fs.mkdirSync('out/g1049', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: o.p })); localStorage.setItem('cpm-intro-seen', '1');
  Object.assign(window, { __CPM_GLB: true, __CPM_INFERMERIA1018: 1 }, o.w); }, { p: base, w: W });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
await page.evaluate(() => { const O = THREE.WebGLRenderer; const N = function (a) { const r = new O(a); const f = r.render; r.render = function (s, c) { window.__S1049 = s; window.__C1049 = c; window.__R1049 = r; try { const H = window.__STORIA1049 || (window.__STORIA1049 = []); window.__FR1049 = (window.__FR1049 || 0) + 1; s.traverse(o => { if (!o.isSkinnedMesh) return; const m = o.material; if (!m || !/^HyperLeg/.test(m.name)) return; const k = o.uuid.slice(0, 4) + ':' + m.uuid.slice(0, 4) + ':' + m.side; if (!H.includes(k)) H.push(k, window.__FR1049); }); } catch (e) {} return f.call(r, s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; });
await page.evaluate(() => { const C = window.__CPM_CAREER; const k = CLUBS.find(x => x.id !== C.snapshot().club.id && (x.lg || '') !== 'Lega A' && x.p >= 80) || CLUBS[5];
  const o = generateTransferOffer(C.snapshot()) || { wage: 30000, duration: 3 }; o.club = { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }; o.type = 'Trasferimento'; o.isRenewal = false; window.__o = o; });
for (let t = 0; t < 4; t++) { await page.evaluate(() => window.__CPM_CAREER.setOffer(window.__o)); await sleep(700); await page.evaluate(() => window.__CPM_CAREER.acceptOffer()); await sleep(900);
  if (await page.evaluate(() => !!document.querySelector('[data-cpm=infermeria1018]'))) break; }
await page.waitForFunction(() => window.__CPM_INF1018 && window.__CPM_INF1018.pronta, null, { timeout: 60000 });
await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
await sleep(2200);
if (window_side = process.env.CPM_SIDE) { await page.evaluate(sd => { window.__S1049.traverse(o => { if (!o.isSkinnedMesh) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3) return; const m = o.material; if (m && /^HyperLeg/.test(m.name)) { m.side = +sd; m.needsUpdate = true; } }); }, window_side); await sleep(1500); }
if (process.env.CPM_GRIGIO) { await page.evaluate(() => { window.__S1049.traverse(o => { if (!o.isMesh) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3 || wp.x > 1.3) return; const m = o.material; if (m && m.name === 'Material.001') { m.map = null; m.color.set('#ff00ff'); m.needsUpdate = true; } }); }); await sleep(1500); }
if (process.env.CPM_UV) { await page.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let u = 0; u < 256; u++) { const o = 4 * (y * 256 + u); d.data[o] = u; d.data[o + 1] = y; d.data[o + 2] = 0; d.data[o + 3] = 255; } x.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.magFilter = t.minFilter = THREE.NearestFilter;
    window.__S1049.traverse(o => { if (!o.isMesh || !o.visible) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3 || wp.x > 1.3) return; const n = (Array.isArray(o.material) ? o.material[0] : o.material).name;
      o.material = new THREE.MeshBasicMaterial({ map: n === 'Material.001' ? t : null, color: n === 'Material.001' ? '#ffffff' : (n === 'HyperShirt' ? '#0000ff' : '#00ff88'), skinning: !!o.isSkinnedMesh, side: THREE.DoubleSide, toneMapped: false }); }); window.__R1049.outputEncoding = THREE.LinearEncoding; });
  await sleep(1500); await page.screenshot({ path: 'out/g1049/uv.png', clip: { x: 225, y: 205, width: 45, height: 45 } }); }
if (process.env.CPM_NOSH) { console.log(await page.evaluate(() => { const S = window.__S1049, R = window.__R1049; let n = 0; S.traverse(o => { if (!o.isMesh) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3 || wp.x > 1.3) return; if (o.receiveShadow) n++; o.receiveShadow = false; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); });
  return JSON.stringify({ ricevevano: n, ombre: R.shadowMap.enabled, tipo: R.shadowMap.type }); })); await sleep(1500); }
const M = await page.evaluate(() => { const S = window.__S1049, out = [], visti = new Set();
  S.traverse(o => { if (!o.isMesh || !o.visible) return; let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) vis = false; if (!vis) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) { if (!m || visti.has(m.uuid)) continue; visti.add(m.uuid); if (!o.isSkinnedMesh) continue;
      const wp = o.getWorldPosition(new THREE.Vector3());
      out.push({ mesh: o.name, x: +wp.x.toFixed(2), tipo: m.type, nome: m.name, col: m.color && m.color.getHexString(), rough: m.roughness, metal: m.metalness, env: !!m.envMap, envI: m.envMapIntensity,
        spec: m.specular && m.specular.getHexString(), shin: m.shininess, map: !!m.map, rmap: !!m.roughnessMap, mmap: !!m.metalnessMap, nmap: !!m.normalMap, smap: !!m.specularMap, emis: m.emissive && m.emissive.getHexString(),
        side: m.side, clear: m.clearcoat, sheen: m.sheen, refl: m.reflectivity, spInt: m.specularIntensity }); } });
  const S2 = window.__S1049; return { mats: out, env: !!S2.environment, luci: (() => { const L = []; S2.traverse(o => { if (o.isLight) L.push(o.type + ':' + o.intensity.toFixed(2) + ':' + o.color.getHexString()); }); return L; })() }; });
if (process.env.CPM_TRAME) { const T = await page.evaluate(() => { const S = window.__S1049, out = {}; S.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3) return;
    const m = o.material; if (!m || !m.map || !m.map.image) return; const im = m.map.image; const c = document.createElement('canvas'); c.width = Math.min(1024, im.width); c.height = Math.min(1024, im.height); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); out[m.name + '_' + o.name] = c.toDataURL('image/png'); }); return out; });
  for (const [k, v] of Object.entries(T)) fs.writeFileSync(`out/g1049/trama-${k}.png`, Buffer.from(v.split(',')[1], 'base64')); }
if (process.env.CPM_MARCA) { await page.evaluate(() => { const S = window.__S1049; S.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (wp.x < 0.3) return;
    const m = o.material; if (!m || m.name !== (window.__MARCA_GAMBE ? m.name.replace(/^(?!HyperLeg).*/, '#') : 'Material.001') || !m.map || !m.map.image || !m.map.image.getContext) return; const c = m.map.image, x = c.getContext('2d'), W = c.width, d = x.getImageData(0, 0, W, W);
    for (let q = 0; q < W * W; q++) { const r = d.data[4 * q], g = d.data[4 * q + 1], bb = d.data[4 * q + 2], px = q % W, py = (q / W) | 0; if (window.__MARCA_GAMBE ? (window.__MARCA_GAMBE === 2 ? (r + g + bb < window.__MARCA_SCURO) : py > W * 0.80) : (r > g + 25 && r > bb + 25 && py < W * 0.70)) { d.data[4 * q] = 0; d.data[4 * q + 1] = 255; d.data[4 * q + 2] = 0; } }
    x.putImageData(d, 0, 0); m.map.needsUpdate = true; }); }); await sleep(1500); }
if (process.env.CPM_ID) { const L = await page.evaluate(() => { const S = window.__S1049, pal = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#8800ff', '#ffffff', '#008800'], L = []; let i = 0;
    S.traverse(o => { if (!o.isMesh || !o.visible) return; const wp = o.getWorldPosition(new THREE.Vector3()); if (Math.abs(wp.x - 0.75) > 0.6 || wp.y > 2.5) return; if (!o.isSkinnedMesh && !/test|head|testa|470/i.test(o.name + (o.parent && o.parent.name))) {}
      const col = pal[i % pal.length]; L.push([o.name, o.isSkinnedMesh, (Array.isArray(o.material) ? o.material[0] : o.material).name, col]); i++;
      const nm = (Array.isArray(o.material) ? o.material[0] : o.material).name; o.material = new THREE.MeshBasicMaterial({ color: col, skinning: !!o.isSkinnedMesh, side: THREE.DoubleSide }); if (window.__OFF1049 && nm === 'HyperShorts') { o.material.polygonOffset = true; o.material.polygonOffsetFactor = window.__OFF1049[0]; o.material.polygonOffsetUnits = window.__OFF1049[1]; } }); return L; }); console.log(JSON.stringify(L)); await sleep(1500); }
fs.writeFileSync(`out/g1049/materiali-${TAG}.json`, JSON.stringify(M, null, 1));
await page.screenshot({ path: `out/g1049/intera-${TAG}.jpg`, quality: 90, type: 'jpeg' });
await page.screenshot({ path: `out/g1049/medico-${TAG}.png`, clip: { x: 200, y: 120, width: 140, height: 340 } });
console.log(JSON.stringify(await page.evaluate(() => window.__STORIA1049)));
console.log(JSON.stringify({ tag: TAG, materiali: M.mats.length, env: M.env, luci: M.luci, errori: err }));
await b.close(); srv.close(); process.exit(0);
