#!/usr/bin/env node
/* GUARDIANO disappunto-1590 — giro 1590, PO-1817 (Antonio 23/12 19:57 «mi raccomando alle scene 3D, al movimento del braccio e relativa
   posizione umana, in molte scene sembrano contorcersi»). Il disappunto dell'eroe dopo un'occasione sprecata e' la clip del PO «Golf Bad
   Shot» (mx-disappunto, cgtrader-clip-po.glb): per tutta la clip le mani stavano strette su una mazza che non c'e' (davanti al petto con
   le braccia incrociate, poi giunte davanti all'inguine coi polsi piegati). Ora si gioca solo il tratto 0,37-0,83 s (mani alla testa) e
   l'eroe tiene le mani nei capelli per 0,6 s prima di tornare a correre (src/12, nascita dei gesti, rosso __CPM_NO_G1590 = la clip intera).
   Misura nel gioco (sonda nella pagina, ossa disegnate dell'eroe, ogni fotogramma con il disappunto a peso > 0,5): distanza fra le mani e
   quota delle mani lungo l'asse bacino->collo, divise per la distanza bacino->testa. «Mazza» = mani a meno di 0,45 l'una dall'altra e
   tutte e due sotto 0,5 (sotto il petto). «Testa» = una mano sopra 1,0.
   Partita vera (salvataggio S12, ruolo attaccante, pilota automatico che tira, tramonto, corpi accesi), seme CPM_SEMI (default 123),
   primi CPM_MAXHL highlight (default 3).
   VERDE: almeno 8 fotogrammi di disappunto, 0 «mazza», almeno 1 «testa». ROSSO (__CPM_NO_G1590): almeno 3 «mazza». Senza disappunto =
   non giudicato = rosso. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node disappunto-1590.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '123').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 3);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd; pl.position = 'Attaccante';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'dusk';
    if (r) { window.__CPM_NO_G1590 = 1; window.__CPM_NO_G2123 = 1; }
    const W = window.__CPM_G1590 = { n: 0, mazza: 0, testa: 0, minQ: 9, minD: 9 };
    const giro = () => { requestAnimationFrame(giro); try { const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return;
      const a = AV.find(x => x && x.proc && x.proc._isHero); if (!a || !a.root || !a._gAct || !a._gAct.getClip || a._gAct.getClip().name !== 'mx-disappunto' || !((a._gw || 0) > 0.5)) return;
      const r = a.root, B = r.userData._b1590g || (r.userData._b1590g = (() => { const o = {}; let sk = null; r.traverseVisible(x => { if (!sk && x.isSkinnedMesh && x.skeleton) sk = x.skeleton; }); if (sk) sk.bones.forEach(x => { if (/^(pelvis|neck_01|head|hand_[lr])$/.test(x.name)) o[x.name] = x; }); return o; })());
      if (!B.pelvis || !B.neck_01 || !B.head || !B.hand_l || !B.hand_r) return; r.updateMatrixWorld(true);
      const P = n => B[n].getWorldPosition(new THREE.Vector3()), pe = P('pelvis'), ne = P('neck_01'), hd = P('head'), hl = P('hand_l'), hr = P('hand_r');
      const H = hd.distanceTo(pe), ax = ne.clone().sub(pe).normalize(), ql = hl.clone().sub(pe).dot(ax) / H, qr = hr.clone().sub(pe).dot(ax) / H, d = hl.distanceTo(hr) / H;
      W.n++; if (d < 0.45 && ql < 0.5 && qr < 0.5) W.mazza++; if (Math.max(ql, qr) > 1.0) W.testa++; W.minQ = Math.min(W.minQ, +Math.max(ql, qr).toFixed(2)); W.minD = Math.min(W.minD, +d.toFixed(2)); } catch (e) { W.err = String(e && e.message || e); } };
    requestAnimationFrame(giro); localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1590')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1590', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), [sd]);
  const t0 = Date.now(); let hl = 0, prev = '', W = {};
  while (Date.now() - t0 < 420000) {
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); W = await page.evaluate(() => window.__CPM_G1590 || {}); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tot = { n: 0, mazza: 0, testa: 0 }; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k of ['n', 'mazza', 'testa']) tot[k] += r.W[k] | 0; if (r.W.err) console.log('errore sonda', r.W.err); }
  const nome = rosso ? 'ROSSO' : 'VERDE';
  console.log(`${nome}: highlight ${hl} · errori ${err} · fotogrammi di disappunto ${tot.n} · mani strette sulla mazza ${tot.mazza} · mani alla testa ${tot.testa}`);
  const ok = rosso ? tot.mazza >= 3 : (tot.n >= 8 && tot.mazza === 0 && tot.testa >= 1);
  console.log(`${nome}: → ${ok ? 'come atteso' : (tot.n < 8 ? 'NON GIUDICATO: disappunto non visto' : (rosso ? 'il rosso non si vede' : 'mani sulla mazza o mai alla testa'))}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ disappunto-1590 VERDE (verde col verde, rosso col rosso)' : '❌ disappunto-1590 ROSSO');
process.exit(ok ? 0 : 1);
