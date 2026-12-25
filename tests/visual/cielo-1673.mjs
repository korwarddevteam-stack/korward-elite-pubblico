#!/usr/bin/env node
/* [giro 1673 · PO-1900] GUARDIANO: CIELO VERO E FARI SUL TETTO. Stadio coperto (moderno_it), stessa camera verso l'alto, bracci di giorno e di notte.
   Pretende nel verde: almeno 4 testate montate a meno di 1,5 u dal filo di una copertura vera; di notte almeno tanti aloni quante testate, stelle e luna;
   di giorno nuvole e NESSUN alone; nel cielo nessun gradino orizzontale oltre 6 livelli (il bordo del cilindro) dove il rosso ne ha uno;
   oggetti in scena non sopra il rosso di piu' di 4 (i disegni no: cambiano di 27 coi giocatori in quadro); nessun errore di pagina. CPM_ROSSO=1: gira con __CPM_NO_G1673 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(no, tod) {
  const page = await b.newPage({ viewport: { width: 412, height: 700 } }); await installCdnRoutes(page); page.on('pageerror', e => guai.push('errore: ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([no, tod]) => { window.__CPM_GLB = false; window.__CPM_TOD = tod; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; if (no) window.__CPM_NO_G1673 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (!(s && s.isScene && c && c.isPerspectiveCamera)) return pr(s, c); window.__S73 = s; const f = window.__FC; if (!f) return pr(s, c);
        const q = c.clone(); q.fov = 60; q.position.set(f[0], f[1], f[2]); q.lookAt(f[3], f[4], f[5]); q.updateProjectionMatrix(); q.updateMatrixWorld(true); return pr(s, q); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, [no, tod]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Cielo1673' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  await page.evaluate(() => { window.__FC = [-10, 4, -15, -15, 22, 60]; }); await sleep(2500);
  /* la foto e' del solo cielo: tetto e insegna dell'impianto entravano nella fascia misurata e il salto era il loro (rosso anche prima del giro 2262) */
  await page.evaluate(() => { const R = window.__S73 && window.__S73.getObjectByName('stadiumRoot732'); if (R) R.visible = false; }); await sleep(600);
  const png = (await page.screenshot({ type: 'png' })).toString('base64');
  await page.evaluate(() => { const R = window.__S73 && window.__S73.getObjectByName('stadiumRoot732'); if (R) R.visible = true; });
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    /* gradino nel cielo: per ogni colonna il salto piu' forte fra righe vicine sopra lo stadio (il canvas comincia a y 100); mediana delle colonne (una stella non conta) */
    const top = 114, H = 150, D = x.getImageData(0, top, im.width, H).data, m = []; for (let q = 10; q < im.width - 10; q += 4) { let k = 0; for (let y = 2; y < H; y++) { const i = 4 * (y * im.width + q), j = i - 8 * im.width; k = Math.max(k, Math.abs(D[i] - D[j]) + Math.abs(D[i + 1] - D[j + 1]) + Math.abs(D[i + 2] - D[j + 2])); } m.push(k / 3); } m.sort((a, b) => a - b);
    const S = window.__S73, F = window.__CPM_FARI206 || {}, C = window.__CPM_CIELO1673 || {}; let lont = null, banchi = 0, oggetti = 0; if (S) S.traverseVisible(o => { if (o.isMesh || o.isSprite) oggetti++; }); if (S) { S.updateMatrixWorld(true); const tel = []; S.traverse(o => { if (o.name === 'telai1673') { const M = new THREE.Matrix4(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); tel.push(new THREE.Vector3().setFromMatrixPosition(M).applyMatrix4(o.matrixWorld)); } } });
      const fasce = []; S.traverse(o => { const g = o.isMesh && o.geometry && o.geometry.parameters; if (g && g.height === 1.1 && g.depth === 0.35 && g.width > 20) fasce.push([o, g]); });
      banchi = tel.length; for (const t of tel) { let d = 1e9; for (const [o, g] of fasce) { const p = o.worldToLocal(t.clone()); d = Math.min(d, Math.hypot(Math.max(0, Math.abs(p.x) - g.width / 2), Math.max(0, Math.abs(p.y) - 0.55), Math.max(0, Math.abs(p.z) - 0.175))); } lont = Math.max(lont || 0, d); } }
    return { gradino: +m[m.length >> 1].toFixed(1), banchi, lontano: lont === null ? null : +lont.toFixed(2), aloni: F.aloni, tipo: F.tipo, ...C, oggetti, scena: !!S }; }, png);
  if (!r.scena) guai.push('non giudicato: scena non trovata'); await page.close(); return r;
}
for (const tod of ['day', 'night']) {
  const O = await braccio(true, tod), V = await braccio(process.env.CPM_ROSSO === '1', tod); console.log(tod, 'rosso', JSON.stringify(O)); console.log(tod, 'verde', JSON.stringify(V));
  if (V.banchi < 4) guai.push(`${tod}: testate sul tetto ${V.banchi}`); if (!(V.lontano !== null && V.lontano <= 1.5)) guai.push(`${tod}: una testata sta a ${V.lontano} u dal filo del tetto`);
  if (!(V.nuvole >= 4)) guai.push(`${tod}: nuvole ${V.nuvole}`); if (V.gradino > 6) guai.push(`${tod}: gradino nel cielo ${V.gradino} (rosso ${O.gradino})`);
  if (tod === 'day' ? V.aloni !== 0 : !(V.aloni >= V.banchi && V.stelle > 200 && V.luna)) guai.push(`${tod}: aloni ${V.aloni}, stelle ${V.stelle}, luna ${V.luna}`);
  if (V.oggetti > O.oggetti + 4) guai.push(`${tod}: oggetti in scena ${V.oggetti} contro ${O.oggetti}`);
}
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
