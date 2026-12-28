#!/usr/bin/env node
/* [giro 3323] Filmato dello scambio di maglia a tempo di scena vero: la scena va a passo fisso 1/60 s (__CPM_DT60), la pagina si ferma ogni
   1/30 s di scena e si scatta. Si ferma col ciclo di disegno spento (__CPM_PAUSA1944: due fotogrammi e stop), MAI con __CPM_FROZEN:
   a tempo fermo il ciclo continua a disegnare e le pose scritte dopo il mixer si accumulano (al distacco le mani salivano davanti ai visi
   solo nel filmato), quindi il filmato va alla velocita' vera anche sul banco lento. Camera del gioco o una vista
   ravvicinata (CPM_VISTA=lato|tre4|altro|alto). Uso: CPM_TAG=dopo CPM_DA=5.9 CPM_A=8.9 [CPM_FLAG=__CPM_NO_G3323] node abbraccio-3323-video.mjs
   Scrive out/abbraccio-3323/<tag>-<vista>.mp4 (412x915). */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriScambio, tempo, VISTE } from './abbraccio-3323-foto.mjs';
const OUT = 'out/abbraccio-3323', TAG = process.env.CPM_TAG || 'verde', V = process.env.CPM_VISTA || 'gioco';
const DA = +(process.env.CPM_DA || 5.9), A = +(process.env.CPM_A || 8.9), FL = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
const dir = path.join(OUT, `${TAG}-${V}-fot`); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const srv = await startServer(); const b = await launchBrowser();
try { const page = await apriScambio(b, srv.address().port, FL); const t0 = Date.now();
  while (Date.now() - t0 < 300000) { const o = await tempo(page); if (o.t >= DA - 0.2) break;
    if (o.ph === 'ceremony' && Date.now() - t0 > 4000 && !await page.evaluate(() => !!document.querySelector('[data-cpm="maglia868"]'))) await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /^Salta/.test((e.textContent || '').trim())); if (x) x.click(); });
    await sleep(100); }
  await page.evaluate(c => { if (c) window.__CPM_CAM904 = c; }, VISTE[V] || null);
  let n = 0; for (let tg = DA; tg <= A; tg += 1 / 30) {
    await page.waitForFunction(([x, nf]) => { const L = window.__CPM_F1025 || [], u = L[L.length - 1]; if (u && u[0] >= x) { if (!nf) window.__CPM_PAUSA1944 = true; return true; } return false; }, [tg, !!process.env.CPM_NOFREEZE], { polling: 'raf', timeout: 60000 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(dir, String(n++).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 88 });
    await page.evaluate(() => { window.__CPM_PAUSA1944 = false; }); }
  await page.evaluate(() => { window.__CPM_FROZEN = false; });
  const mp4 = path.join(OUT, `${TAG}-${V}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', path.join(dir, '%04d.jpg'), '-vf', 'scale=412:-2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', mp4]);
  console.log('video', mp4, n, 'fotogrammi');
} finally { await b.close().catch(() => {}); srv.close(); }
