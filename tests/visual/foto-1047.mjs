#!/usr/bin/env node
/* FOTO del giro 1047 (non e' un guardiano): ritiro al tramonto a schermo intero (telefono), la STESSA posa prima e dopo. Ferma le clip,
   fotografa con la correzione (dopo), poi rimette il peso della normale piegata a 0 e il fattore D532 di prima e rifotografa (prima).
   Uso: node foto-1047.mjs · OUT=cartella */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, vaiAllaFoto } from './misura-489.mjs';
import { attendiTeste, passata } from './misura-532.mjs';
import { guance } from './sonda-627.mjs';
import fs from 'node:fs';
const OUT = process.env.OUT || '/tmp/g1047/foto'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const { ctx, page } = await apriRitiro(b, port, { __CPM_GLB: true, __CPM_TOD: 'dusk' });
await attendiPronta(page);
await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.uomini.length && D.uomini.every(u => { const h = u.av.userData.cpmNativeHair; return h && h.applied; }); }, null, { timeout: 60000 }).catch(() => {});
await vaiAllaFoto(page); await sleep(3000); await attendiTeste(page); await sleep(2000);
await page.evaluate(() => { const M = THREE.AnimationMixer.prototype; M._o1047 = M.update; M.update = function () { return this; }; });
await sleep(1500);
const imposta = (dopo) => page.evaluate((dopo) => { const D = window.__CPM_R481_DBG, S = TESTE470; let n = 0;
  D.uomini.forEach(u => u.av.traverse(m => { if (!m.isMesh) return; for (const c of (Array.isArray(m.material) ? m.material : [m.material])) { const F = c && S.fatti.get(c); if (!F || !F.w1047) continue;
    if (!F.d0) F.d0 = F.d532.clone(); F.w1047.value = dopo ? 1 : 0; if (dopo) F.d532.copy(F.d0); else F.d532.set(0.683, 0.786, 0.848); n++; } })); return n; }, dopo);
console.log('materiali', await imposta(true)); await sleep(1500); await page.screenshot({ path: `${OUT}/dopo.png` });
await imposta(false); await sleep(1500); await page.screenshot({ path: `${OUT}/prima.png` });
await imposta(true); await sleep(1500); await page.screenshot({ path: `${OUT}/dopo2.png` });
for (const [k, dopo] of [['dopo', true], ['prima', false]]) { await imposta(dopo); await sleep(1000); const r = await passata(page, 'ritiro', 6);
  (r.foto || []).forEach((f, i) => { for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${OUT}/pp-${k}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); const m = guance(f.resa, f.ritratto, 12); console.log(k, i, m && m.guance); }); }
await ctx.close(); await b.close(); srv.close();
