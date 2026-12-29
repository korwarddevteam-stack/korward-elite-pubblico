#!/usr/bin/env node
/* [giro 3398 · PO-3625] UNA SCENA 3D CHIUSA NON RESTA IN MEMORIA. Difetto: chiusa la serata, la parata o l'arrivo del pullman, i testimoni window.__CPM_* tenevano
   in vita tutta la scena (corpi, stadio, folla) per il resto della partita.
   COME MISURA: pagina COME IN GIOCO (senza ?cpmtest=1: sul banco i testimoni restano apposta), scene aperte e chiuse una dopo l'altra; dopo ogni chiusura,
   pulizia forzata e conto delle THREE.Scene piene ancora vive (Runtime.queryObjects).
   VERDE  la misura vede la scena mentre e' aperta, zero scene vive dopo ogni chiusura, nessun errore di pagina.
   ROSSO (window.__CPM_NO_G3398)  almeno tre delle scene restano in memoria.
   Uso: node memoria-scene-3398.mjs   (CPM_SCENE=parata,pullman · CPM_BRACCIO=verde|rosso; i due bracci girano insieme) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const NOMI = (process.env.CPM_SCENE || 'presentazione,parata,pullman,pullmansera,spogliatoio').split(','), BR = process.env.CPM_BRACCIO;
const srv = await startServer(), URLP = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`;
async function braccio(rosso) {
  const b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), err = [], R = []; let aperta = 0;
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1 }); if (r) window.__CPM_NO_G3398 = 1; }, rosso);
  const cdp = await page.context().newCDPSession(page);
  await page.goto(URLP, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
  const vivi = async () => { for (let i = 0; i < 2; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(400); }
    const conta = async (expr, fn) => { const p = await cdp.send('Runtime.evaluate', { expression: expr }), o = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId }), n = (await cdp.send('Runtime.callFunctionOn', { objectId: o.objects.objectId, functionDeclaration: fn, returnByValue: true })).result.value; await cdp.send('Runtime.releaseObject', { objectId: o.objects.objectId }); return n; };
    return { scene: await conta('THREE.Scene.prototype', 'function(){return this.filter(s=>s.children&&s.children.length).length}'), oggetti: await conta('THREE.Object3D.prototype', 'function(){return this.length}'), mb: +((await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576).toFixed(1) }; };
  for (const n of NOMI) { const [comp, props] = SCENE[n];
    await page.evaluate(([comp, props]) => { const el = document.createElement('div'); el.id = 'b3398'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__R3398 = ReactDOM.createRoot(el);
      const f = () => {}; window.__R3398.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, { onDone: f, onClose: f, onFine: f, onContinue: f, onChiudi: f, ...props })); }, [comp, props]);
    const ok = await page.waitForFunction(() => { const c = document.querySelector('#b3398 canvas'); return !!c && (window.__T3398 = window.__T3398 || performance.now(), performance.now() - window.__T3398 > 1500) && !_veloAttivo1029(); }, null, { timeout: 40000 }).then(() => true, () => false); await sleep(800);
    if (n === NOMI[0]) aperta = (await vivi()).scene;
    await page.evaluate(() => { window.__T3398 = 0; window.__R3398.unmount(); window.__R3398 = null; document.getElementById('b3398').remove(); }); await sleep(900);
    /* [giro 3663] il volto che si stava preparando tiene il suo corpo finche' non e' finito (una scena, misurato meno di 4 s): si aspetta la fine di quella fila, al massimo 15 s, poi si conta. Una perdita vera resta. */
    const t0 = Date.now(); await page.waitForFunction(() => !_TURNO496.vivo && !_TURNO496.q.length, null, { timeout: 15000, polling: 200 }).catch(() => {}); const att = (Date.now() - t0) / 1000;
    R.push({ n, ok, att, ...await vivi() }); }
  await b.close(); return { R, err, aperta };
}
const [V, X] = await Promise.all([BR === 'rosso' ? null : braccio(false), BR === 'verde' ? null : braccio(true)]); srv.close();
const riga = (t, B) => console.log(`${t}  ${B.R.map(r => `${r.n} ${r.scene} (${r.oggetti} oggetti, ${r.mb} MB${r.ok ? '' : ', NON APERTA'})`).join(' · ')}`); let ok = true;
if (V) { riga('verde', V); const g = []; if (!V.aperta) g.push('la misura non vede la scena aperta'); if (V.R.some(r => !r.ok)) g.push('una scena non si e\' aperta'); const m = V.R.filter(r => r.scene); if (m.length) g.push(`restano in memoria: ${m.map(r => r.n).join(', ')}`); if (V.err.length) g.push('errori: ' + V.err.slice(0, 2).join(' | '));
  ok = ok && !g.length; console.log(`${g.length ? 'ROSSO' : 'VERDE'} verde${g.length ? ': ' + g.join(' · ') : ': nessuna scena chiusa resta in memoria'}`); }
if (X) { riga('rosso', X); const k = X.R.filter(r => r.scene).length, c = X.aperta > 0 && k >= Math.min(3, NOMI.length); ok = ok && c; console.log(`${c ? 'VERDE' : 'ROSSO'} braccio rosso: ${k} chiusure su ${NOMI.length} con una scena ancora in memoria`); }
console.log(`${ok ? 'VERDE' : 'ROSSO'} memoria-scene-3398`); process.exit(ok ? 0 : 1);
