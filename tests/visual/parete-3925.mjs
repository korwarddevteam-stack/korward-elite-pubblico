/* [giro 3925 · PO-4152] la parete dello sponsor davanti allo stadio (presentazione): si disegnano prima uomini e parete e si saltano gli spicchi di folla nascosti.
   Giudica: A l'immagine e' la stessa del disegno di prima, punto per punto, da sei punti di vista · B dal posto della camera vera almeno uno spicchio nel quadro salta.
   I tempi (medie alternate) sono solo stampati. `node parete-3925.mjs` · rosso: `ROSSO=1` (__CPM_NO_G3925, deve cadere B). */
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./scene-sito-1202.mjs', import.meta.url), 'utf8');
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, OPP = { ...CLUB, id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff' };
const SCENE = eval('(' + src.slice(src.indexOf('const SCENE = {') + 14, src.indexOf('};', src.indexOf('const SCENE = {')) + 1) + ')');
const rosso = !!process.env.ROSSO, CPU = +(process.env.CPU || 1), GIRI = +(process.env.GIRI || 5), F = JSON.parse(process.env.FLAGS || '{}');
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 412, height: 816 }, isMobile: true, hasTouch: true }), page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(F => Object.assign(window, { __CPM_PRESENT: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_T196ON: 1 }, F), F);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1000);
const [comp, props] = SCENE.presentazione; if (process.env.PROPS) Object.assign(props, JSON.parse(process.env.PROPS));
await page.evaluate(([comp, props]) => { const vera = window._disegna3925; window.__N = 0; window._disegna3925 = (...a) => { window.__N++; if (window.__FERMO) return 0; window.__A = a; return vera(...a); }; window.__VERA = vera;
  document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(window[comp], props)); }, [comp, props]);
await page.waitForFunction(() => { if (window.__N < 5 || _veloAttivo1029() || _TIENI1521) { window.__VL = 0; return false; } if (!window.__VL) window.__VL = performance.now(); return performance.now() - window.__VL > 1500; }, null, { timeout: 150000, polling: 100 });
await sleep(+(process.env.OSS || 3) * 1000);
if (process.env.FOTO) await page.screenshot({ path: process.env.FOTO });
if (CPU > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
const o = await page.evaluate(async ([rosso, GIRI]) => { window.__FERMO = 1; const [r, scene, c, fo] = window.__A, gl = r.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, p1 = new Uint8Array(4), G = window.__VERA;
  const cam = c.clone(); cam.position.setFromMatrixPosition(c.matrixWorld); const pos = cam.position.clone(), q0 = c.quaternion.clone();
  const dis = no => { window.__CPM_NO_G3925 = no || rosso ? 1 : 0; return G(r, scene, cam, fo); }, foto = no => { const n = dis(no), b = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); return [b, n]; };
  const tel = scene.children.find(x => x.userData.quinta3925 === 2), Y = tel ? tel.position.y : 2, V = [['vera', null], ['larga', [0, 3, 16]], ['di lato', [9, 2, 10]], ['alta', [-6, 9, 18]], ['radente', [tel ? tel.geometry.parameters.width / 2 + 1 : 6, 2, 4.2]], ['da dietro', [2, 3, -9]]], esiti = [];
  for (const [k, p] of V) { if (p) { cam.position.set(...p); cam.lookAt(0, Y, 3); } else { cam.position.copy(pos); cam.quaternion.copy(q0); } cam.updateMatrixWorld(true); const [A, n] = foto(0), [B] = foto(1); let d = 0; for (let i = 0; i < A.length; i += 4) if (A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2]) d++; esiti.push([k, d, n]); }
  cam.position.copy(pos); cam.quaternion.copy(q0); cam.updateMatrixWorld(true); const T = [[], []], I = [];
  for (let g = 0; g < GIRI * 2; g++) for (const no of g & 1 ? [1, 0] : [0, 1]) for (let i = 0; i < 2; i++) { const t = performance.now(); dis(no); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p1); T[no].push(performance.now() - t); I[no] = [r.info.render.triangles, r.info.render.calls]; await new Promise(z => setTimeout(z, 4)); }
  const tc = performance.now(); if (tel) for (let i = 0; i < 200; i++) for (const x of _dietro3925(tel, cam, fo)) x.visible = true; const conto = +((performance.now() - tc) / 200).toFixed(2); const m = a => Math.round(a.sort((x, y) => x - y)[a.length >> 1]);
  return { forma: fo && fo.userData.forma499, telo: !!tel, conto, esiti, nuovo: [m(T[0]), ...I[0]], prima: [m(T[1]), ...I[1]] }; }, [rosso, GIRI]);
const diff = o.esiti.reduce((a, e) => a + e[1], 0), vera = o.esiti[0][2], okA = o.telo && diff === 0, okB = o.forma !== '3d' || vera > 0;
console.log(`vista · punti diversi · spicchi saltati: ${o.esiti.map(e => e.join(' ')).join(' | ')}`);
console.log(`tempo di un'immagine (ms, triangoli, disegni): nuovo ${o.nuovo.join(' ')} · prima ${o.prima.join(' ')} · folla ${o.forma} · conto degli spicchi ${o.conto} ms`);
if (err.length) console.log('ERRORI ' + err.slice(0, 3).join(' · '));
const ok = okA && okB && !err.length; console.log(`${rosso ? '[rosso] ' : ''}A immagine identica ${okA ? 'ok' : 'NO'} · B spicchi saltati ${okB ? 'ok' : 'NO'} → ${ok ? '✓' : '✗'}`); await b.close(); srv.close(); process.exit(ok ? 0 : 1);
