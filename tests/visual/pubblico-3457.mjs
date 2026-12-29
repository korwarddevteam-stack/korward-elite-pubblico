#!/usr/bin/env node
/* [giro 3457 · PO-3684] GUARDIANO pubblico-3457 — il pubblico disegnato della tribuna e dello stadio pesa meno e si vede uguale.
   Chiede al gioco gli stessi disegni nei due modi (teste riunite / un cerchio per testa, __CPM_NO_G3457) per sei coppie di colori e li
   confronta punto per punto, a 1, 2 e 3 punti per pixel.
   VERDE: i valori che cambiano di piu' di 12 livelli su 255 sono meno dello 0,15% (misurato 0,055%: solo il bordo sfumato delle teste, che il
   browser disegna con un altro calcolo) e la media delle differenze resta sotto 0,15 livelli; elementi al massimo il 40%.
   ROSSO: col modo di prima gli elementi sono piu' di 640 (la prova del peso lo boccia); un raggio cambiato di 0,4 deve superare l'1% (misurato 1,2-9,4%).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium npm run pubblico-3457 */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const srv = await startServer(); const browser = await launchBrowser(); const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof tribuna2797 === 'function' && typeof luogo2797 === 'function', null, { timeout: 60000 });
const R = await page.evaluate(async () => {
  const svuota = () => { for (const k in _TRIB2797) delete _TRIB2797[k]; for (const k in _LUOGO2797) delete _LUOGO2797[k]; };
  const fai = (f, no) => { svuota(); window.__CPM_NO_G3457 = no; const u = f(); window.__CPM_NO_G3457 = 0; svuota(); return u.slice(5, -2); };
  const conta = u => (decodeURIComponent(u).match(/<[a-zA-Z]/g) || []).length;
  const punti = (u, W, H) => new Promise((si, no) => { const i = new Image(); i.onerror = () => no(new Error('disegno non valido')); i.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.fillStyle = '#0d0f14'; g.fillRect(0, 0, W, H); g.drawImage(i, 0, 0, W, H); si(g.getImageData(0, 0, W, H).data); }; i.width = W; i.height = H; i.src = u; });
  const diff = (a, b) => { let m = 0, s = 0, n = 0; for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d > m) m = d; if (d > 12) n++; s += d; } return [m, +(s / a.length).toFixed(4), +(n * 100 / a.length).toFixed(4)]; };
  const C = [['#8e1f33', '#f4f1ea'], ['#0b3d91', '#ffffff'], ['#111111', '#ffd400'], ['#f97316', '#15803d'], ['#ffffff', '#e11d48'], ['#5b21b6', '#22d3ee']], out = [];
  for (const [c, c2] of C) for (const [nome, f, W, H] of [['tribuna', () => tribuna2797({ c, c2 }), 366, 90], ['stadio', () => luogo2797('stadio', { c, c2 }), 400, 520]]) {
    const v = fai(f, 0), r = fai(f, 1); const q = {}; for (const k of [1, 2, 3]) q[k] = diff(await punti(v, W * k, H * k), await punti(r, W * k, H * k));
    const x = decodeURIComponent(v), rott = encodeURIComponent(x.replace(/a2\.2 2\.2 0 1 0 4\.4 0/g, 'a2.6 2.6 0 1 0 5.2 0').replace(/a3 3 0 1 0 6 0/g, 'a3.4 3.4 0 1 0 6.8 0').replace('data:image/svg+xml,', ''));
    const z = diff(await punti('data:image/svg+xml,' + rott, W, H), await punti(r, W, H));
    out.push({ nome, c, q, ev: conta(v), er: conta(r), z: z[2] }); }
  return out; });
for (const x of R) console.log(`    ${x.nome} ${x.c}: elementi ${x.er} → ${x.ev} · [massima, media, % oltre 12] ${JSON.stringify(x.q)} · rotto apposta ${x.z}`);
ok(R.length === 12, '12 disegni confrontati');
ok(R.every(x => Object.values(x.q).every(q => q[2] < 0.15 && q[1] < 0.15)), 'stesso disegno, bordi sfumati a parte');
ok(R.every(x => x.ev <= x.er * 0.4), 'elementi al massimo il 40% di prima');
ok(R.every(x => x.er > 640), 'rosso bocciato: un cerchio per testa sono piu\' di 640 elementi');
ok(R.every(x => x.z > 1), 'un disegno cambiato apposta viene visto');
await browser.close(); srv.close(); console.log(fails.length ? 'FAIL: ' + fails.join(' · ') : 'PASS pubblico-3457'); process.exit(fails.length ? 1 : 0);
