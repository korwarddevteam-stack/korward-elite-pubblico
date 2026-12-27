#!/usr/bin/env node
/* [giro 3230 · PO-3457, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] GUARDIANO: L'ARBITRO ENTRA IN CAMPO COL SUO VISO.
   Partita vera, corpi accesi, salvataggio S12. Si resta nel prepartita finche' tutte le teste chieste sono pronte (testimone __CPM_PRE502), poi ingresso in campo:
   (A) verde: appena il 3D e' montato la testa dell'arbitro (chi240.ruolo «arbitro», livello in vista) e' pronta, e nessun altro in campo e' senza;
   (B) rosso window.__CPM_NO_G3230 (l'arbitro fuori dalla lista): in quello stesso momento la sua testa non c'e'.
   I due bracci vanno insieme, ognuno col suo browser. Uso: node arbitro-pronto-3230.mjs · FOTO=1 mette le foto in out/arbitro-3230/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8'), OUT = new URL('./out/arbitro-3230/', import.meta.url);
const srv = await startServer(), port = srv.address().port;
async function braccio(rosso) {
  const b = await launchBrowser(); try {
    const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e).slice(0, 160)));
    await p.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G3230 = 1; localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, rosso]);
    await p.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 90000 });
    await p.getByText('Continua', { exact: false }).first().click({ timeout: 30000 }); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
    await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
    const clic = re => p.evaluate(s => { const x = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null).find(q => new RegExp(s, 'i').test(q.textContent || '')); if (x) x.click(); }, re).catch(() => {}), fase = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    for (let k = 0; k < 120 && await fase() !== 'matchday'; k++) { await clic('Diplomatico|Siamo pronti|Continua'); await sleep(300); }
    await p.waitForFunction(() => { const q = window.__CPM_PRE502; return q && q.chiesti >= 20 && q.pronti >= q.chiesti; }, null, { timeout: 150000, polling: 300 });
    const chieste = await p.evaluate(() => window.__CPM_PRE502.chiesti);
    for (let k = 0; k < 400; k++) { if (await p.evaluate(() => { if (!(window.__CPM_PHASE && window.__CPM_PHASE() === 'walkout' && window.__CPM3D && window.__CPM3D.scene)) return false; let n = 0; window.__CPM3D.scene.traverse(o => { if (o.userData && o.userData.testa470) n++; }); return n >= 60; }).catch(() => false)) break; await clic('Ingresso in campo|Vedi le formazioni|Diplomatico|Siamo pronti|Continua'); await sleep(200); }
    const r = await p.evaluate(() => { const R = { arbitro: null, altri: 0, corpi: 0 }; window.__CPM3D.scene.traverse(o => { const u = o.userData && o.userData.testa470; if (!u) return; let ch = null, v = true; for (let y = o; y; y = y.parent) { ch = ch || (y.userData && y.userData.chi240); if (!y.visible) v = false; } if (!v) return; const ok = !!(u.pronta && u.geo); R.corpi++; if (ch && ch.ruolo === 'arbitro') R.arbitro = ok; else if (!ok) R.altri++; }); return R; });
    if (process.env.FOTO) { fs.mkdirSync(OUT, { recursive: true }); for (let k = 0; k < 4; k++) { await p.screenshot({ path: new URL(`${rosso ? 'rosso' : 'verde'}-${k}.jpg`, OUT).pathname, type: 'jpeg', quality: 85 }); await sleep(2000); } }
    return { chieste, ...r, err };
  } catch (e) { return { errore: String(e).slice(0, 200) }; } finally { await b.close(); } }
const [V, R] = await Promise.all([braccio(false), braccio(true)]); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R)); const ko = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) if (x.errore || x.err.length || x.corpi < 20 || x.arbitro === null) ko.push(`${n} non giudicato: ${x.errore || x.err[0] || JSON.stringify(x)}`);
if (!ko.length) { if (V.arbitro !== true) ko.push("A · l'arbitro entra senza il suo viso"); if (V.altri) ko.push(`A · ${V.altri} in campo senza viso`); if (R.arbitro !== false) ko.push('B · il rosso non separa'); }
ko.forEach(x => console.log('  ✗ ' + x)); console.log(ko.length ? '❌ arbitro-pronto-3230' : '✅ PASS arbitro-pronto-3230'); process.exit(ko.length ? 1 : 0);
