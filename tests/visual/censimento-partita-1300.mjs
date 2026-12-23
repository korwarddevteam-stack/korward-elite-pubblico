#!/usr/bin/env node
/* [giro 1300 · PO-1527] SONDA (non guardiano): le finestre e i riquadri che compaiono DURANTE la partita.
   Seguito del censimento 1246 (che giocava la carriera e simulava le gare). Una partita vera del provino col pilota automatico
   seedato, a 360x740 col testo al 130% e a 412x915 al 100%: ogni 400 ms elenca gli strati sopra il campo (fissi o assoluti
   con z-index, larghi almeno il 40% o alti almeno il 15% dello schermo), e per ognuno la prima volta che compare scrive
   fase, quota coperta, tasti (e quelli sotto 44 px), testo tagliato, e una foto in out/partita1300/.
   Uso: node censimento-partita-1300.mjs [--solo 360g|412n] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import fs from 'fs';
const OUT = 'out/partita1300'; fs.mkdirSync(OUT, { recursive: true });
const solo = (process.argv[process.argv.indexOf('--solo') + 1] || '').split(',').filter(x => /^\d+[gn]$/.test(x));
const CONF = [['360g', 360, 740, 130], ['412n', 412, 915, 100]].filter(c => !solo.length || solo.includes(c[0]));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const strati = () => {
  const W = innerWidth, H = innerHeight, out = [];
  for (const e of document.querySelectorAll('body *')) {
    const s = getComputedStyle(e); if (s.position !== 'fixed' && s.position !== 'absolute') continue;
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.2) continue;
    const z = parseInt(s.zIndex); if (!(z >= 5)) continue;
    const r = e.getBoundingClientRect(); if (r.width < W * 0.4 && r.height < H * 0.15) continue; if (r.width * r.height < 1) continue;
    if (e.tagName === 'CANVAS') continue;
    const txt = (e.innerText || '').replace(/\s+/g, ' ').trim(); if (!txt) continue;
    let p = e.parentElement, dentro = false; while (p) { if (out.some(o => o.el === p)) { dentro = true; break; } p = p.parentElement; } if (dentro) continue;
    const vx = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)), vy = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
    const btn = [...e.querySelectorAll('button,[role=button]')].filter(x => x.offsetParent !== null);
    const piccoli = btn.map(x => x.getBoundingClientRect()).filter(q => q.height < 44 || q.width < 44).length;
    const tagliati = [...e.querySelectorAll('*')].filter(x => x.children.length === 0 && (x.innerText || '').trim() && (x.scrollWidth > x.clientWidth + 2) && getComputedStyle(x).overflow !== 'visible').length;
    out.push({ el: e, cpm: e.getAttribute('data-cpm') || e.closest('[data-cpm]')?.getAttribute('data-cpm') || '', z, copre: Math.round(100 * vx * vy / (W * H)),
      box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], btn: btn.length, piccoli, tagliati,
      etichette: btn.slice(0, 5).map(x => (x.innerText || x.getAttribute('aria-label') || '').trim().slice(0, 24)), testo: txt.slice(0, 70) });
  }
  return out.map(({ el, ...o }) => o);
};
const tutti = {};
for (const [nome, w, h, pc] of CONF) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = false; });
  await openMatch(page, port, { skipLoadAll: true, name: 'Censo' + w });
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 1300, policy: 'seeded', tickMs: 300 }));
  const visti = new Map(); const t0 = Date.now(); let fase = '', fasi = {};
  while (Date.now() - t0 < 300000) {
    fase = await page.evaluate(() => (window.__CPM_PHASE && window.__CPM_PHASE()) || '?').catch(() => '?'); fasi[fase] = (fasi[fase] || 0) + 1;
    const ss = await page.evaluate(`(${strati.toString()})()`).catch(() => []);
    for (const s of ss) {
      const k = (s.cpm || '-') + '|' + s.testo.replace(/[0-9]+/g, '#').slice(0, 30);
      if (!visti.has(k)) { const n = visti.size; visti.set(k, { ...s, fase, volte: 1, foto: `${nome}-${String(n).padStart(2, '0')}.jpg` }); await page.screenshot({ path: `${OUT}/${nome}-${String(n).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70 }).catch(() => {}); }
      else visti.get(k).volte++;
    }
    if (fase === 'ended') { await sleep(2500); const ss2 = await page.evaluate(`(${strati.toString()})()`).catch(() => []); for (const s of ss2) { const k = (s.cpm || '-') + '|' + s.testo.replace(/[0-9]+/g, '#').slice(0, 30); if (!visti.has(k)) { const n = visti.size; visti.set(k, { ...s, fase: 'ended', volte: 1, foto: `${nome}-${String(n).padStart(2, '0')}.jpg` }); await page.screenshot({ path: `${OUT}/${nome}-${String(n).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70 }).catch(() => {}); } } break; }
    await sleep(400);
  }
  tutti[nome] = { fasi, strati: [...visti.values()] };
  console.log(`\n== ${nome} (${w}x${h}, testo ${pc}%) · fase finale ${fase} · ${visti.size} strati diversi`);
  for (const v of visti.values()) console.log(`  [${v.fase}] ${v.cpm || '-'} z${v.z} copre ${v.copre}% box ${v.box.join(',')} · tasti ${v.btn} (piccoli ${v.piccoli}) · tagliati ${v.tagliati} · visto ${v.volte} · «${v.testo}» · ${v.foto}`);
  await ctx.close();
}
fs.writeFileSync(`${OUT}/censimento.json`, JSON.stringify(tutti, null, 1));
await b.close(); srv.close();
