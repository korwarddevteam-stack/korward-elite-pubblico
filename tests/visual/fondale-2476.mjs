#!/usr/bin/env node
/* [giro 2476 PO-2703] GUARDIANO: la citta' dietro gli spalti ha volume e dettagli. Legge la tela del cielo di quattro fondali (duomo, grattacieli, mare, paese)
   e conta gli stacchi di colore fra un punto e il vicino (finestre, costole, spigoli) nella fascia dei monumenti: un ritaglio piatto ne ha solo sul contorno.
   Verde: stacchi sopra il minimo del suo tipo (a meta' fra i due bracci misurati), un campanile solo accanto alla cupola, oggetti della scena uguali al braccio rosso, nessun errore di pagina.
   Rosso (__CPM_NO_G2476): fondali piatti, nessun testimone. Uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser();
const CASI = [['duomo', 'ferro', 30000], ['grattacieli', 'ferro', 30000], ['mare', 'ferro', 30000], ['paese', 'borgo', 3000]];
async function leggi(rosso, [tipo, tpl, cap]) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }), errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await installCdnRoutes(page);
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_FONDO1239 = o.tipo; window.__CPM_STADIUM_TPL_FORCE = o.tpl; window.__CPM_STADIUM_CAP_FORCE = o.cap; if (o.rosso) window.__CPM_NO_G2476 = 1; }, { tipo, tpl, cap, rosso });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Xfondo' }); await sleep(400);
  const r = await page.evaluate(y1 => {
    let m = null, oggetti = 0; window.__CPM3D.scene.traverse(o => { if (o.isMesh) oggetti++; if (o.geometry && o.geometry.type === 'CylinderGeometry' && o.material.map && o.renderOrder === -1) m = o; });
    if (!m) return null; const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const x = c.getContext('2d'); x.drawImage(m.material.map.image, 0, 0);
    const y0 = 200, d = x.getImageData(0, y0, 2048, y1 - y0).data; let stacchi = 0;
    for (let y = 0; y < y1 - y0; y++) for (let i = y * 8192; i < y * 8192 + 8188; i += 4) if (Math.abs(d[i] - d[i + 4]) + Math.abs(d[i + 1] - d[i + 5]) + Math.abs(d[i + 2] - d[i + 6]) > 36) stacchi++;
    return { stacchi, oggetti, t: window.__CPM_FONDALE2476 || null };
  }, tipo === 'duomo' ? 370 : 424);/* duomo: solo sopra i palazzi bassi */
  await page.close(); return { ...(r || { stacchi: NaN }), errs };
}
const righe = []; let ok = true;
for (const c of CASI) { const v = await leggi(false, c), r = await leggi(true, c), min = { duomo: 2500, grattacieli: 46000, mare: 6000, paese: 6000 }[c[0]];
  const verde = v.stacchi >= min && !!v.t && v.oggetti === r.oggetti && !v.errs.length && (c[0] !== 'duomo' || v.t.campanili === 1), rosso = r.stacchi < min && !r.t;
  if (!verde || !rosso) ok = false;
  righe.push(`${c[0]}: verde ${verde ? 'VERDE' : 'ROSSO'} stacchi ${v.stacchi} (minimo ${min}) oggetti ${v.oggetti} ${JSON.stringify(v.t)} ${v.errs.join(' ')} · rosso ${rosso ? 'ROSSO' : 'NON ROSSO'} stacchi ${r.stacchi} oggetti ${r.oggetti}`); }
await b.close(); srv.close(); console.log(righe.join('\n')); console.log(ok ? 'fondale-2476: VERDE (e il rosso e\' ROSSO)' : 'fondale-2476: ROSSO'); process.exit(ok ? 0 : 1);
