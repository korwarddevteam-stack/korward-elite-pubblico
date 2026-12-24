/* [giro 1552 PO-1779] guardiano «i modelli 3D del sito viaggiano compressi, e sono gli stessi».
   Costruisce il sito (tools/build-dist.mjs --web, salvo CPM_GZ_NOBUILD=1), lo serve come Cloudflare Pages (testi in gzip, .glb e .glb.gz
   cosi' come sono, etag + max-age=0) e apre due pagine nuove, cache vuota, service worker bloccato:
     verde  = pagina del sito;
     rosso  = stessa pagina con window.__CPM_NO_G1552 (caricamento di prima, i .glb interi).
   In entrambe chiede i modelli della prima partita (prepara233('partita'), lo stesso elenco del gioco) e ne calcola un'impronta
   (geometrie, ossa, clip, misure delle trame).
   VERDE se: impronte identiche fra i due bracci; nel verde ogni file dell'elenco che ha la copia .gz arriva dalla copia (testimone
   __CPM_GZ1552N) e i byte dei modelli scaricati sono al massimo il 75% di quelli del rosso; nel rosso nessun .gz chiesto.
   Esce 1 altrimenti. Misura e motivo in giri/giro1552/RAPPORTO-giro1552.md. */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser } = await import('./lib/harness.mjs');
const ROOT = path.resolve('../..'), DIR = path.join(ROOT, 'dist-web'), TETTO = 0.75;
if (!process.env.CPM_GZ_NOBUILD) execFileSync(process.execPath, ['tools/build-dist.mjs', '--web'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.glb': 'model/gltf-binary', '.gz': 'application/gzip', '.png': 'image/png', '.webp': 'image/webp', '.ogg': 'audio/ogg' };
let LOG = [];
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/') p = '/index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, d) => { if (e) { res.writeHead(404); return res.end(); }
    const ext = path.extname(fp).toLowerCase(), testo = /\.(html|js|json|webmanifest)$/.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '');
    const body = testo ? zlib.gzipSync(d) : d; LOG.push([p, body.length]);
    res.writeHead(200, Object.assign({ 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'public, max-age=0, must-revalidate' }, testo ? { 'content-encoding': 'gzip' } : {})); res.end(body); });
});
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const b = await launchBrowser();
async function braccio(rosso) {
  LOG = [];
  const ctx = await b.newContext({ viewport: { width: 412, height: 816 }, serviceWorkers: 'block' }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1552 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof loadGLB === 'function' && typeof prepara233 === 'function', null, { timeout: 120000 });
  const out = await page.evaluate(async () => {
    const g = prepara233('partita'); if (!g) return { err: 'prepara233 non parte' };
    const t0 = Date.now(); while (!g.fine && Date.now() - t0 < 240000) await new Promise(r => setTimeout(r, 200));
    const h = (a, x) => { let v = a >>> 0; v ^= x; return Math.imul(v, 16777619) >>> 0; };
    const arr = (a, x) => { if (!a) return x; const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let v = x; for (let i = 0; i < u.length; i++) v = h(v, u[i]); return h(v, u.length); };
    const fp = {};
    /* l'ordine dei figli nella scena caricata varia gia' fra due pagine col caricamento di prima (misurato: rosso contro rosso, lod1/lod2):
       l'impronta e' quindi per oggetto (nome, tipo, padre) e le impronte degli oggetti si ordinano prima di unirle */
    for (const u of g.urls) { let gl = null; try { gl = await _glbCache[u]; } catch (e) { fp[u] = 'errore'; continue; } const O = [];
      gl.scene.traverse(o => { let v = 2166136261; v = arr(new TextEncoder().encode(o.type + '|' + o.name + '|' + (o.parent ? o.parent.name : '')), v); if (o.isBone) v = arr(new Float32Array(o.quaternion.toArray().concat(o.position.toArray())), v);
        if (o.geometry) for (const k of Object.keys(o.geometry.attributes).sort()) v = arr(o.geometry.attributes[k].array, v);
        if (o.geometry && o.geometry.index) v = arr(o.geometry.index.array, v);
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap']) { const t = m[k]; const im = t && t.image; if (im) v = arr(new Uint32Array([im.width | 0, im.height | 0]), v); } O.push(v.toString(16).padStart(8, '0')); });
      let v = arr(new TextEncoder().encode(O.sort().join(',')), 2166136261);
      for (const c of gl.animations || []) { v = arr(new TextEncoder().encode(c.name), v); for (const t of c.tracks) { v = arr(t.times, v); v = arr(t.values, v); } }
      fp[u] = v.toString(16); }
    return { fp, urls: g.urls, fine: g.fine, gzN: Object.keys(window.__CPM_GZ1552N || {}), elenco: (window.__CPM_GZ1552 || []).length, conGz: g.urls.filter(u => typeof _gz1552 === 'function' && (window.__CPM_GZ1552 || []).map(x => x.replace(/^\.\//, '')).includes(u.replace(/^\.\//, ''))) };
  });
  const mod = LOG.filter(([p]) => /\.glb(\.gz)?$/.test(p)), byte = mod.reduce((s, [, n]) => s + n, 0), gz = mod.filter(([p]) => /\.gz$/.test(p)).length;
  await ctx.close(); return { ...out, byte, gz, nmod: mod.length, errs };
}
/* CPM_ROSSO1552=1: anche il braccio verde col caricamento di prima (il guardiano deve uscire rosso) */
const V = await braccio(!!process.env.CPM_ROSSO1552), R = await braccio(true);
await b.close(); srv.close();
const MB = x => (x / 1048576).toFixed(2), prob = [];
if (V.err || R.err) prob.push('flusso: ' + (V.err || R.err));
const diversi = (V.urls || []).filter(u => V.fp[u] !== R.fp[u]);
if (diversi.length) prob.push('impronte diverse su ' + diversi.length + ' modelli: ' + diversi.slice(0, 4).join(', '));
if (!V.conGz || !V.conGz.length) prob.push('verde: nessun modello della partita ha la copia compressa nell\'elenco (' + V.elenco + ' voci)');
const mancano = (V.conGz || []).filter(u => !V.gzN.includes(u)); if (mancano.length) prob.push('verde: ' + mancano.length + ' modelli con la copia .gz caricati interi: ' + mancano.slice(0, 3).join(', '));
if (R.gz) prob.push('rosso: chiesti ' + R.gz + ' file .gz');
if (!(V.byte <= R.byte * TETTO)) prob.push(`verde: ${MB(V.byte)} MB di modelli contro ${MB(R.byte)} del rosso (tetto ${TETTO * 100}%)`);
if (V.errs.length || R.errs.length) prob.push('errori di pagina: ' + JSON.stringify(V.errs.concat(R.errs).slice(0, 2)));
console.log(`verde: ${V.nmod} file di modelli, ${V.gz} compressi, ${MB(V.byte)} MB, pronti in ${(V.fine / 1000).toFixed(1)} s · impronte ${Object.keys(V.fp || {}).length}`);
console.log(`rosso: ${R.nmod} file di modelli, ${R.gz} compressi, ${MB(R.byte)} MB, pronti in ${(R.fine / 1000).toFixed(1)} s`);
console.log(`rapporto byte verde/rosso ${(V.byte / R.byte).toFixed(2)} (tetto ${TETTO}) · modelli con impronta diversa ${diversi.length}`);
if (prob.length) { console.log('❌ gz-1552 ROSSO:\n  ' + prob.join('\n  ')); process.exit(1); }
console.log('✅ gz-1552 VERDE: modelli della partita dalla copia compressa, identici a quelli interi');
