/* [giro 1175a] schermata d'attesa delle scene 3D: foto a 412x816 (copri233 per 3 scene + versione React della partita), controlli: opaca, barra e % presenti,
   niente testo tagliato, colore del club. --rosso = __CPM_NO_G1175a (look vecchio: niente alone ne' titolo scena). Uscita 0 solo se verde (o rosso che fallisce). */
import { chromium } from 'playwright'; import path from 'node:path'; import fs from 'node:fs';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs'; import { conPrivacy542 } from './lib/privacy-542.mjs'; import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.argv.includes('--rosso'); const OUT = process.env.CPM_OUT || 'out/attesa-1175a'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const b = await chromium.launch(conPrivacy542({ headless: true, executablePath: process.env.CPM_CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox'] }));
const ctx = await b.newContext({ viewport: { width: 412, height: 816 }, deviceScaleFactor: 2 }); const pg = await ctx.newPage(); await installCdnRoutes(pg);
const errs = []; pg.on('pageerror', e => { errs.push(String(e).slice(0, 200)); console.log('PAGEERROR', String(e).slice(0,300)); });
await pg.addInitScript(INIT, { seme: 4242, tema: 'dark', rossi: [], save: SAVE, fisAperte: false });
await pg.addInitScript(r => { if (r) window.__CPM_NO_G1175a = true; }, ROSSO);
await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }).catch(async e => { console.log('ROOT?', await pg.evaluate(() => document.body.innerText.slice(0,200)+' | '+document.readyState)); await pg.screenshot({path:'/tmp/a1175a.png'}); throw e; }); await pg.waitForFunction(() => typeof copri233 === 'function', null, { timeout: 30000 }); await sleep(1500);
const out = [];
for (const [nome, col] of [['intro', '#c8102e'], ['presentazione', '#1d4ed8'], ['spogliatoio854', '#16a34a'], ['partita', '#f59e0b']]) {
  const r = await pg.evaluate(async ([nome, col, ROSSO_]) => {
    try { _TP235.c = col; } catch (e) {}
    const old = document.getElementById('h1175a'); if (old) old.remove();
    const host = document.createElement('div'); host.id = 'h1175a'; host.style.cssText = 'position:fixed;inset:0;z-index:9000;background:#000'; document.body.appendChild(host);
    if (nome === 'partita') { const el = document.createElement('div'); el.style.cssText = 'position:absolute;inset:0'; host.appendChild(el); const root = ReactDOM.createRoot(el); root.render(React.createElement(typeof AttesaScena1175a === 'function' ? AttesaScena1175a : 'div', { nome: 'partita', pct: 0.42, marca: 'attesa196' })); }
    else copri233(host, ['./assets/__prova1175a.glb'], new Promise(() => {}), nome);
    await new Promise(r => setTimeout(r, 900));
    const at = host.querySelector('[data-cpm="attesa233"],[data-cpm="attesa196"]'); if (!at) return { nome, manca: true };
    const q = at.getBoundingClientRect(), cs = getComputedStyle(at); const tagliati = [...at.querySelectorAll('div')].filter(d => d.scrollWidth > d.clientWidth + 1 && getComputedStyle(d).overflow !== 'hidden').length;
    return { nome, testo: at.innerText.replace(/\n+/g, ' | ').slice(0, 160), w: Math.round(q.width), h: Math.round(q.height), opaca: ROSSO_ ? !/transparent/.test(cs.backgroundColor) && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' : /rgb\(5, 8, 20\)/.test(cs.backgroundImage) , fondo: cs.backgroundImage.slice(0, 60), barra: !!at.querySelector('[data-b]'), tagliati, alone: /gradient/.test(cs.backgroundImage) };
  }, [nome, col, ROSSO]);
  await pg.screenshot({ path: path.join(OUT, `${ROSSO ? 'prima' : 'dopo'}-${nome}.png`) }); out.push(r); console.log(JSON.stringify(r));
}
await b.close(); srv.close();
const ok = out.every(r => !r.manca && r.opaca && r.barra && r.tagliati === 0 && r.w === 412 && /Caricamento dei giocatori/i.test(r.testo)) && errs.length === 0 && out.every(r => r.alone && /\|/.test(r.testo));
console.log(ok ? '✅ PASS' : '❌ FAIL', errs.length ? errs : ''); process.exit(ok ? 0 : 1);
