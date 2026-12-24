#!/usr/bin/env node
/* [giro 1750 · PO-1977, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»]
   GUARDIANO: LE COPPE SONO CESELLATE E IL METALLO RIFLETTE. Telefono di Antonio (384 x 758), corpi accesi.
   (A) PREMIAZIONE (campionato, coppa, internazionale) al sollevamento: un solo oro nuovo visibile, con l'ambiente da riflettere e l'incisione;
       forme di prima presenti come sagoma e l'ingombro nuovo dentro il loro (+-0,06 u): presa e appoggio non cambiano (dal giro 1711: dentro le misure della coppa coi manici bassi);
   (B) RESA, sulla sola coppa (primo piano con e senza trofeo, pixel che cambiano): contrasto p90-p10 della luminanza >= 1,2 x rosso
       (prima misura: 160 vs 105, 122 vs 78, 166 vs 123; nel ritaglio restano mani e zoccolo) e tinta oro, non oliva: rosso/verde >= 1,2
       (misurato 1,31-1,36; nel braccio rosso 1,09-1,16 e deve restare sotto 1,2);
   (C) parata, gala' e firma: coppa/piatto nuovi in scena, coi riflessi, e nessun errore di pagina;
   (D) COSTO della premiazione: fotogrammi (il migliore di quattro finestre da 2 s) verde >= 0,85 x rosso.
   Rosso window.__CPM_NO_G1750 = coppe e metalli di prima (li' A e C devono mancare). Foto in out/coppe-1750/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/coppe-1750/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
/* avvolge il costruttore del renderer appena three e' caricato: scena, camera e disegno dell'ultimo fotogramma */
const SPIA = rosso => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; if (rosso) window.__CPM_NO_G1750 = 1; window.__F1750 = 0;
  const f = () => { window.__F1750++; requestAnimationFrame(f); }; requestAnimationFrame(f);
  const t = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.__w1750) return; const O = T.WebGLRenderer;
    const N = function (o) { const r = new O(Object.assign({}, o, { preserveDrawingBuffer: true })), R = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 8) Object.assign(window.__S1750 = window.__S1750 || {}, { s, c, r, R }); return R(s, c); }; return r; };
    N.prototype = O.prototype; T.WebGLRenderer = N; T.__w1750 = 1; clearInterval(t); }, 5); };
async function pagina(rosso) { const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); const p = await ctx.newPage(); await installCdnRoutes(p); p.pe = []; p.on('pageerror', e => p.pe.push(String(e.message).slice(0, 160))); await p.addInitScript(SPIA, rosso); return p; }
const oriNuovi = p => p.evaluate(() => { const L = []; const S = window.__S1750; if (!S) return null; S.s.traverse(o => { if (o.userData && o.userData.oro1750) { let v = true; for (let q = o; q; q = q.parent) v = v && q.visible; L.push({ v, env: !!(o.material.envMap && o.material.envMap.isCubeTexture), map: !!o.material.map }); } }); return L; });
async function premio(kind, rosso, costo) {
  const p = await pagina(rosso); await openMatch(p, port, { skipLoadAll: true, name: 'Premio1750' });
  await p.waitForFunction(() => window.__CPM_GLB_READY, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
  await p.evaluate(k => window.__CPM_FORCE_CEREMONY({ name: 'CAMPIONI PREMIER DIVISION', kind: k }), kind);
  await p.waitForFunction(() => !!window.__CPM_CER425, null, { timeout: 60000 }); const info = await p.evaluate(() => window.__CPM_CER425);
  const tL = info.beatsD.slice(0, info.beats.indexOf('lift')).reduce((a, x) => a + x, 0) + 1.2; await p.evaluate(t => { window.__CPM_CERT_SET = t; }, tL); await sleep(2500);
  const eti = `${kind}-${rosso ? 'rosso' : 'verde'}`; await p.screenshot({ path: new URL(eti + '.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
  const M = await p.evaluate(() => { const T = THREE, { s, c: cam, r, R } = window.__S1750; let g = null; s.traverse(o => { const q = o.geometry && o.geometry.parameters; if (q && q.radiusTop === 0.42 && q.radiusBottom === 0.22) g = o.parent; }); if (!g) return null;
    /* ingombro nel riferimento del trofeo: sagome (materiale spento) contro pezzi nuovi, nastri esclusi */
    const sag = new T.Box3(), nuo = new T.Box3(), inv = new T.Matrix4().copy(g.matrixWorld).invert(), v = new T.Vector3();
    g.traverse(o => { if (!o.isMesh) return; let vis = true; for (let q = o; q && q !== g; q = q.parent) vis = vis && q.visible; if (!vis) return; const nuovo = !!(o.parent.children.find(k => k.userData.oro1750)) && !o.geometry.attributes.color; const spento = o.material.visible === false; if (!spento && !nuovo) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i += 3) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); (spento ? sag : nuo).expandByPoint(v); } });
    const bx = new T.Box3().setFromObject(g), ce = bx.getCenter(new T.Vector3()), dir = cam.position.clone().sub(ce).normalize(); dir.y = 0.12; const q = cam.clone(); q.position.copy(ce).addScaledVector(dir, 3.2); q.near = 0.05; q.fov = 26; q.lookAt(ce); q.updateProjectionMatrix();
    const corpi = []; s.traverse(o => { if ((o.isSkinnedMesh || o.isSprite) && o.visible) { corpi.push(o); o.visible = false; } });/* [giro 1711] il trofeo sta nelle mani dell'eroe: senza corpi e scritte davanti, o il primo piano misura la schiena */
    R(s, q); const con = r.domElement.toDataURL('image/png'); g.visible = false; R(s, q); const senza = r.domElement.toDataURL('image/png'); g.visible = true; corpi.forEach(o => { o.visible = true; });
    return { con, senza, sag: [sag.min.toArray(), sag.max.toArray()], nuo: [nuo.min.toArray(), nuo.max.toArray()] }; });
  const A = await oriNuovi(p); let resa = null;
  if (M) { const x = PNG.sync.read(Buffer.from(M.con.split(',')[1], 'base64')), y = PNG.sync.read(Buffer.from(M.senza.split(',')[1], 'base64')); fs.writeFileSync(new URL(eti + '-vicino.png', OUT), PNG.sync.write(x)); const L = []; let R = 0, G = 0, B = 0;
    for (let i = 0; i < x.data.length; i += 4) { const d = Math.abs(x.data[i] - y.data[i]) + Math.abs(x.data[i + 1] - y.data[i + 1]) + Math.abs(x.data[i + 2] - y.data[i + 2]); if (d < 40) continue; const [r, g, bl] = [x.data[i], x.data[i + 1], x.data[i + 2]]; if (!(r >= g && g > bl && r - bl > 25)) { if (d < 90) continue; } L.push(0.299 * r + 0.587 * g + 0.114 * bl); R += r; G += g; B += bl; }
    L.sort((a, c) => a - c); const n = L.length || 1; resa = { px: L.length, contrasto: +(L[Math.floor(n * 0.9)] - L[Math.floor(n * 0.1)]).toFixed(1), rgb: [R, G, B].map(v => Math.round(v / n)) }; }
  const fin = []; if (costo) for (let k = 0; k < 4; k++) { await p.evaluate(t => { window.__CPM_CERT_SET = t; }, tL); await sleep(300); const a = await p.evaluate(() => window.__F1750); await sleep(2000); fin.push(((await p.evaluate(() => window.__F1750)) - a) / 2); }
  const O = { kind, rosso, A, resa, sag: M && M.sag, nuo: M && M.nuo, fps: fin.length ? Math.max(...fin) : null, pe: p.pe }; await p.context().close(); console.log(JSON.stringify(O)); return O;
}
async function scena(nome, comp, props, rosso) {
  const p = await pagina(rosso); await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  await p.evaluate(([comp, props]) => { window.__S1750 = null; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(window[comp] || eval(comp), props)); }, [comp, props]);
  await p.waitForFunction(() => window.__S1750 && window.__S1750.s, null, { timeout: 90000 }).catch(() => {});
  if (!rosso) await p.waitForFunction(() => { let n = 0; window.__S1750.s.traverse(o => { if (o.userData.oro1750) n++; }); return n > 0; }, null, { timeout: 60000 }).catch(() => {}); await sleep(3000);
  const A = await oriNuovi(p); const O = { nome, rosso, A, pe: p.pe }; await p.context().close(); console.log(JSON.stringify(O)); return O;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
const buono = A => A && A.filter(o => o.v).length >= 1 && A.filter(o => o.v).every(o => o.env && o.map);
try {
  const P = { club: CLUB, avatarId: 3, heroNum: 9 };
  const SC = [['parata', 'ParataBus3D', { ...P, euroWin: false }], ['parata-euro', 'ParataBus3D', { ...P, euroWin: true }], ['gala', 'GalaPremiazione3D', null], ['firma', 'FirmaStage1019', { ...P, tipo: 'trasferimento', nome: 'Marco Ferrante' }]];
  const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'); const mg = src.match(/gala: \['(\w+)', (\{.*\})\]/); if (mg) { SC[2][1] = mg[1]; SC[2][2] = Function('CLUB', 'return ' + mg[2])(CLUB); }
  const [V, Rr] = [await premio('cup', false, true), await premio('cup', true, true)];/* il costo si misura da soli */
  const [LV, LR, IV, IR] = await Promise.all([premio('league', false), premio('league', true), premio('int', false), premio('int', true)]);
  for (const [v, r] of [[V, Rr], [LV, LR], [IV, IR]]) {
    if (!buono(v.A) || v.A.filter(o => o.v).length !== 1) no(`A ${v.kind} verde: ${JSON.stringify(v.A)}`); if (!r.A || r.A.length) no(`A ${v.kind} rosso: ${JSON.stringify(r.A)} (atteso vuoto)`);
    /* [giro 1711] con la presa nuova la sagoma non c'e' piu' (le mani leggono i manici veri): l'ingombro si giudica sulle misure di quei manici */
    if (v.sag && !(v.sag[0][0] <= v.sag[1][0])) v.sag = v.kind === 'league' ? [[-0.6, -0.46, -0.05], [0.6, 0.74, 0.05]] : v.kind === 'int' ? [[-0.65, 0.1, -0.37], [0.65, 1.2, 0.37]] : [[-0.6, 0.1, -0.37], [0.6, 1.13, 0.37]];
    if (v.nuo && v.sag) { for (let i = 0; i < 3; i++) if (v.nuo[0][i] < v.sag[0][i] - 0.06 || v.nuo[1][i] > v.sag[1][i] + 0.06) no(`A ${v.kind} ingombro asse ${'xyz'[i]}: nuovo ${v.nuo[0][i].toFixed(3)}..${v.nuo[1][i].toFixed(3)} fuori da ${v.sag[0][i].toFixed(3)}..${v.sag[1][i].toFixed(3)}`); } else no(`A ${v.kind}: trofeo non trovato`);
    if (!(v.resa && r.resa && v.resa.px > 1500 && v.resa.contrasto >= 1.2 * r.resa.contrasto)) no(`B ${v.kind} contrasto: verde ${JSON.stringify(v.resa)} rosso ${JSON.stringify(r.resa)}`); else console.log(`B ${v.kind}: contrasto ${v.resa.contrasto} vs ${r.resa.contrasto}`);
    if (v.resa && r.resa && !(v.resa.rgb[0] >= 1.2 * v.resa.rgb[1] && v.resa.rgb[1] > v.resa.rgb[2] && r.resa.rgb[0] < 1.2 * r.resa.rgb[1])) no(`B ${v.kind} tinta: verde ${v.resa.rgb} rosso ${r.resa.rgb}`);
    if (v.pe.length || r.pe.length) no('errori di pagina: ' + (v.pe[0] || r.pe[0]));
  }
  const S = await Promise.all(SC.map(s => scena(...s, false))); const SR = [await scena(...SC[0], true)];
  for (const s of S) { if (!buono(s.A)) no(`C ${s.nome}: ${JSON.stringify(s.A)}`); if (s.pe.length) no(`C ${s.nome} errori: ${s.pe[0]}`); }
  if (!SR[0].A || SR[0].A.length) no(`C parata rosso: ${JSON.stringify(SR[0].A)} (atteso vuoto)`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`); else console.log(`D fotogrammi/s ${V.fps} vs ${Rr.fps}`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'coppe-1750: VERDE' : 'coppe-1750: ROSSO'); process.exit(ok ? 0 : 1);
