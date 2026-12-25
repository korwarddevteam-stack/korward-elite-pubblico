// Sonda giro 2248: durata vera del timer di scelta e della barra, spento vs «Senza fretta», 3 livelli, 384x758.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = () => { window.__T=[];const _st=window.setTimeout.bind(window);
  window.setTimeout=function(fn,d,...a){if(typeof fn==='function'&&d>=3000&&d<=70000)window.__T.push({d,t:performance.now()});return _st(fn,d,...a);}; };
const fase = p => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
let ko = 0;
for (const sf of [0, 1]) {
  const srv = await startServer(); const b = await launchBrowser();
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript((s) => { window.__CPM_GLB = false; if (s) localStorage.setItem('cpm-senza-fretta', '1'); }, sf);
  await p.addInitScript(SONDA);
  await openMatch(p, srv.address().port); await sleep(800);
  const gi = await p.evaluate(() => { for (let i = 0; i < SITUATIONS.length; i++) { const s = SITUATIONS[i]; if (!s.lockMovement && !(window.isAimSit && isAimSit(s))) return i; } return 0; });
  for (const [nome, dd, atteso] of [['lontano', 85, 16000], ['medio', 40, 12000], ['addosso', 5, 9000]]) {
    await p.evaluate(() => { window.__T.length = 0; });
    await p.evaluate(v => window.__CPM_DD221(v), dd);
    await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    let ok = false; for (let k = 0; k < 100 && !ok; k++) { ok = (await fase(p)) === 'hl_choose'; if (!ok) await sleep(60); }
    await sleep(500);
    const r = await p.evaluate(() => { const el = document.querySelector('[data-cpm="tempo-hl-v2"]'); const an = el && el.getAnimations ? el.getAnimations({ subtree: true }).find(a => /cpmPress905/.test(a.animationName || '')) : null;
      return { barra: an ? an.effect.getTiming().duration : null, timer: window.__T.map(x => x.d) }; });
    const att = atteso * (sf ? 4 : 1);
    const giusto = r.barra === att && r.timer.some(t => Math.abs(t - att) <= 50);
    if (!giusto) ko++;
    console.log(sf ? 'ACCESO ' : 'SPENTO', nome, 'atteso', att, JSON.stringify(r), giusto ? 'ok' : 'ROSSO');
  }
  await b.close(); srv.close();
}
console.log(ko ? 'ROSSO' : 'VERDE misura-2248'); process.exit(ko ? 1 : 0);
