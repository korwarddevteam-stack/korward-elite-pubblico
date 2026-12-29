#!/usr/bin/env node
/* [giro 3639 · PO-3866] GUARDIANO: maniche lunghe e teste arrotondate si calcolano una volta e restano sul telefono.
   Si apre il gioco, dalla Home una scena (preparatore atletico), si aspetta che le forme siano scritte, si chiude; si riapre il gioco e la stessa scena:
     S · (statico) ogni funzione usata dal conto sta nella firma: chi la cambia butta le copie vecchie;
     A · alla prima apertura le forme si calcolano (almeno una manica e una testa) e si scrivono tutte;
     B · alla riapertura si riprendono tutte, nessuna si ricalcola;
     C · ogni forma ripresa e' quella calcolata, numero per numero (punti, normali, disegno, pesi, triangoli, dati allegati).
   Uso: npm run forme-3639 · CPM_ROSSO=1 (__CPM_NO_G3639) deve fallire B. */
import fs from 'node:fs'; import { createRequire } from 'node:module';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const NEUTRI = '_g2186 _mix573 _rgb573 _hex573 _CPM_TEST THREE TESTE470 _GEO2014 _ORIG2014 _W3639 _M3639 _chiaveManiche3639 _chiaveTesta3639 _prendi3639 _metti3639';/* _g2186: se arrotondare, non come · _mix573 e C.: il colore dei quadratini di stoffa, dipinti sempre */
/* S · (statico) ogni funzione di modulo usata dal conto sta nella firma, o fra i neutri dichiarati */
let statico = [true, 'nel rosso non si rifa']; if (!ROSSO) { const require = createRequire(import.meta.url), B = require('@babel/standalone'), html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8'), a = html.indexOf('<script type="text/babel"'), code = html.slice(html.indexOf('>', a) + 1, html.lastIndexOf('</script>')), fuori = [], N = new Set(NEUTRI.split(' ')); let visti = 0;
  B.registerPlugin('dip3639', () => ({ visitor: { Program(p) { const top = p.scope.bindings; for (const [firma, radice] of [['_chiaveManiche3639', '_maniche2014'], ['_chiaveTesta3639', '_tondo3446g']]) { const F = new Set(), S = new Set(); top[firma].path.traverse({ Identifier(r) { F.add(r.node.name); } });
    const segui = n => { if (S.has(n) || N.has(n)) return; S.add(n); visti++; if (!F.has(n)) fuori.push(n); top[n].path.traverse({ ReferencedIdentifier(r) { const m = r.node.name; if (top[m] && r.scope.getBinding(m) === top[m]) segui(m); } }); }; segui(radice); } } } }));
  B.transform(code, { plugins: ['dip3639'], presets: ['react'], code: false, compact: false }); statico = [visti >= 10 && !fuori.length, `funzioni seguite ${visti}, fuori dalla firma: ${fuori.join(' ') || 'nessuna'}`]; }
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const giro = async () => { const p = await ctx.newPage();
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_DISCO3639: 1, __CPM_SCENE2569: 1, __CPM_SORTE3524: false }); if (r) window.__CPM_NO_G3639 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} const t = setInterval(() => { if (window.__CPM_W3639) { window.__CPM_W3639.imp = window.__CPM_W3639.imp || []; clearInterval(t); } }, 5); }, [testo, ROSSO]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(3000);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 }); });
  await p.waitForFunction(() => { return [...document.querySelectorAll('[data-cpm="scelta2569"]')].some(e => !e.closest('[data-pronta3441="attesa"]')); }, null, { timeout: 90000, polling: 200 }).catch(() => null);
  const W = () => p.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_W3639))); let w = await W(), n = -1, t0 = Date.now();
  while (Date.now() - t0 < 25000) { await sleep(2500); w = await W(); const q = w.calcolate + w.riprese; if (q === n && w.scritte >= w.calcolate) break; n = q; } await p.close(); return w; };
const a = await giro(), z = await giro(); await b.close(); srv.close();
const C = {}; for (const [q, k, h] of a.imp) if (q === 'd') C[k] = h; const rip = z.imp.filter(x => x[0] === 'r'), man = Object.keys(C).filter(k => k.startsWith('maniche')).length, tes = Object.keys(C).filter(k => k.startsWith('testa')).length, div = rip.filter(x => C[x[1]] !== x[2]).length;
const E = [['S', ...statico], ['A', ROSSO || (man > 0 && tes > 0 && a.scritte === a.calcolate), `prima volta: maniche ${man}, teste ${tes}, scritte ${a.scritte}/${a.calcolate}, ${a.kb} KB`], ['B', rip.length >= 2 && z.calcolate === 0, `riaperto: riprese ${z.riprese}, ricalcolate ${z.calcolate}`], ['C', ROSSO || (rip.length > 0 && !div), `riprese diverse da quelle calcolate: ${div} su ${rip.length}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const v = E.every(e => e[1]); console.log(`${v ? '✅' : '❌'} forme-3639 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(v ? 0 : 1);
