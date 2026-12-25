#!/usr/bin/env node
/* [giro 2559 · PO-2786] STRUMENTO (non guardiano): foto di PresentationStage3D a 384x758, corpi accesi.
   CPM_CASI="idClub:stagione[:tema][:youth],..."  CPM_BEAT=0,1,2,5  CPM_OUT=cartella  CPM_ROSSO=1 (window.__CPM_NO_G2559)  CPM_DPR=1|2
   Stampa per ogni caso il testimone della scena, le chiamate di disegno, i triangoli e i megapixel di trame. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || 'out/g2559'; fs.mkdirSync(OUT, { recursive: true });
const CASI = (process.env.CPM_CASI || 'sal:1').split(','), BEAT = (process.env.CPM_BEAT || '0,1,2,5').split(',').map(Number), ROSSO = !!process.env.CPM_ROSSO;
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
for (const caso of CASI) {
  const [id, sn, tema, yt] = caso.split(':');
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: +(process.env.CPM_DPR || 1) }), page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));page.on('console', m => { if (/pres2559/.test(m.text())) pe.push(m.text().slice(0, 400)); });
  await page.addInitScript(([r, t]) => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (r) window.__CPM_NO_G2559 = 1; if (t) window.__CPM_TEMA2559 = t; }, [ROSSO, tema || '']);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  const nome = await page.evaluate(([id, sn, yt]) => {
    const W = window.__R = { n: 0 }, Orig = THREE.WebGLRenderer, N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; W.tri = rr.info.render.triangles; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    const club = CLUBS.find(c => c.id === id); if (!club) return 'CLUB ASSENTE';
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden'; document.body.appendChild(el);
    const rt = ReactDOM.createRoot(el); const nc = window.__CPM_NO_G2559 || typeof tema2559 !== 'function' ? 3 : [2, 3, 3][tema2559(club, +sn, !!yt).lv], tt = nc + 3; window.__tt = tt; window.__beat = b => rt.render(React.createElement(PresentationStage3D, { club, stagione: +sn, beat: b === 5 ? tt - 1 : b, total: tt, seed: 7 + +sn, avatarId: 3, heroNum: 9, youth: !!yt, nomi: ['Marco Rossi', 'Luca Bianchi', 'Ivo Neri'].slice(0, nc).concat('Eroe Prova') })); window.__beat(0); return club.n + ' p' + club.p;
  }, [id, sn, yt]);
  await page.waitForFunction(() => window.__CPM_PRES200 && window.__R.n > 5, null, { timeout: 120000 }).catch(() => pe.push('corpi mai arrivati')); await page.waitForFunction(() => (window.__CPM_PRES142 || {}).el > 3, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
  for (const k of BEAT) { await page.evaluate(k => window.__beat(k), k); const n0 = await page.evaluate(() => window.__CPM_PRES142 ? window.__CPM_PRES142.el : 0); if (k < 2) await page.waitForTimeout(k ? 5500 : 4500); else await page.waitForFunction(q => (window.__CPM_PRES142 || {}).t144 > q, k === 5 ? 8.5 : 1.9, { timeout: 90000 }).catch(() => {});
    await page.screenshot({ path: `${OUT}/${caso.replace(/:/g, '-')}${ROSSO ? '-rosso' : ''}-b${k}.jpg`, type: 'jpeg', quality: 88 }).then(async f => { for (let i = 0; i < 4 && f.length < 9000; i++) { await page.waitForTimeout(900); f = await page.screenshot({ path: `${OUT}/${caso.replace(/:/g, '-')}${ROSSO ? '-rosso' : ''}-b${k}.jpg`, type: 'jpeg', quality: 88 }); pe.push('scatto nero ripetuto b' + k); } }); }
  const m = await page.evaluate(() => { const tx = new Set(); let px = 0; window.__R.sc && window.__R.sc.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const i = t.image; if (i && i.width) px += i.width * i.height / 1e6; }); return { calls: window.__R.calls, tri: window.__R.tri, mpx: +px.toFixed(1), n: window.__R.n, t: window.__CPM_PRES2559 || null, folla: (window.__CPM_PRES225 || {}).sagome }; });
  console.log(caso, nome, JSON.stringify(m), pe.length ? 'ERRORI ' + pe.join(' | ') : ''); await ctx.close();
}
await b.close(); srv.close();
