#!/usr/bin/env node
/* SONDA del giro 1046 (PO-1248, teste cotte piu' chiare del ritratto all'INGRESSO IN CAMPO) — il guardiano e' pelle-1046.mjs.
   Stesso testimone di misura-532 (misuraPelle240 con rif532: viso con le luci della scena contro il solo ritratto cotto, stessi pixel), ma
   sulla fila del walkout: si aspetta in «formazioni» che le teste della partita siano tutte cotte (__CPM_PRE502), si entra in campo e, per
   tenere l'ingresso abbastanza a lungo sul banco veloce, si rallenta la CPU (CDP, CPM_THR, default 6: come il runner lento che lo misurava).
   Uso: node misura-1046.mjs · CPM_ORE=night,day · CPM_FLAG=__CPM_NO_G1046 · CPM_FOTO=prefisso (ritagli + schermo) · CPM_TEL=1 (telefono 412)
        CPM_SERIE=prefisso (schermate ogni 2,5 s durante l'ingresso) · CPM_D532 come misura-532. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { passata, lab, dE, med, riassunto } from './misura-532.mjs';
import fs from 'node:fs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
export async function walk(b, port, tod, flags, opz = {}) {
  const ctx = await b.newContext({ viewport: process.env.CPM_TEL ? { width: 412, height: 915 } : { width: 800, height: 450 }, deviceScaleFactor: process.env.CPM_TEL ? 2 : 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([o, f, tod, d532]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; for (const k of f) window[k] = 1; if (d532) window.__CPM_D532 = d532; localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, flags, tod, process.env.CPM_D532 ? JSON.parse(process.env.CPM_D532) : null]);
  try { await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1200); try { await p.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await p.evaluate(() => window.__CPM_CAREER.playMatch());
    const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    const clic = (re) => p.evaluate((s) => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(q => new RegExp(s, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re).catch(() => false);
    let pre = null;
    for (let k = 0; k < 200; k++) { const f = await ph(); if (f === 'walkout') break;
      if (f === 'formations' && !pre) { await p.waitForFunction(() => { const P = window.__CPM_PRE502; return P && P.chiesti >= 20 && P.pronti >= P.chiesti; }, null, { timeout: 300000 }).catch(() => {}); pre = await p.evaluate(() => window.__CPM_PRE502).catch(() => null); console.log('pre502', JSON.stringify(pre)); }
      await clic('Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +(process.env.CPM_THR || 6) }); const cdpOff = () => cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }).catch(() => {});
    const fasi = [];
    await p.waitForFunction(() => { let n = 0, ok = 0; const s = window.__CPM3D && window.__CPM3D.scene; if (!s) return false; s.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome) { n++; if (u.testa470 && u.testa470.pronta) ok++; } }); return n >= 20 && ok >= n - 1; }, null, { timeout: 180000 }).catch(() => {});
    const per = {}; let foto = []; const fm = opz.foto || 0;
    for (let g = 0; g < 3; g++) { const f = await ph(); fasi.push(f); if (f !== 'walkout') break; const q = await passata(p, 'partita:', fm ? fm - foto.length : 0); if (q.errore) { await sleep(500); continue; }
      if (q.foto) for (const x of q.foto) if (foto.length < fm && !foto.some(y => y.nome === x.nome)) foto.push(x);
      for (const c of q.corpi) { if (!c.cotta || !c.rif) continue; (per[c.nome] || (per[c.nome] = { nome: c.nome, ruolo: c.ruolo, k: c.k, v: [] })).v.push(c); } await sleep(700); }
    const shot = opz.shot ? await p.screenshot({ type: 'png' }) : null;
    if (process.env.CPM_SERIE) { for (let i = 0; i < 14; i++) { if (await ph() !== 'walkout') break; const t = await p.evaluate(() => window.__CPM_WALKDBG74 ? 0 : 0).catch(() => 0); fs.writeFileSync(`${process.env.CPM_SERIE}-${tod}-${String(i).padStart(2, '0')}.png`, await p.screenshot({ type: 'png' })); await sleep(2500); } }
    let dopo = null; if (opz.dopo) { await cdpOff(); for (let k = 0; k < 240; k++) { const f = await ph(); if (f && /^hl_/.test(f)) { await sleep(1500); dopo = await p.evaluate(() => window.__CPM_D1046 || null).catch(() => null); if (dopo) dopo.fase = f; break; } await sleep(1000); } }
    const corpi = Object.values(per).map(o => { const rif = [0, 1, 2].map(i => med(o.v.map(c => c.rif[i]))), reso = [0, 1, 2].map(i => med(o.v.map(c => c.reso[i])));
      return { nome: o.nome, ruolo: o.ruolo, k: o.k, n: o.v.length, rif, reso, dL: +(lab(reso)[0] - lab(rif)[0]).toFixed(1), dE: +dE(reso, rif).toFixed(1) }; });
    return { corpi, fasi, dopo, err: err.slice(0, 3), foto, shot }; } finally { await ctx.close(); } }
if (import.meta.url === `file://${process.argv[1]}`) {
  const ORE = (process.env.CPM_ORE || 'night').split(','), FL = (process.env.CPM_FLAG || '').split(',').filter(Boolean), PRE = process.env.CPM_FOTO || '';
  const srv = await startServer(); const b = await launchBrowser();
  for (const tod of ORE) { const r = await walk(b, srv.address().port, tod, FL, { foto: PRE ? 4 : 0, shot: !!PRE });
    console.log(`walk-${tod} ${FL.join(',')} fasi ${r.fasi} ${JSON.stringify(riassunto(r.corpi))} err ${r.err}`);
    r.corpi.forEach(c => console.log(`  ${String(c.nome).padEnd(20)} ${c.ruolo} k ${c.k} rit ${c.rif} resa ${c.reso} dL ${c.dL} (${c.n})`));
    if (PRE) { r.foto.forEach((f, i) => { for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${PRE}-${tod}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); }); if (r.shot) fs.writeFileSync(`${PRE}-${tod}-schermo.png`, r.shot); } }
  await b.close(); srv.close(); }
