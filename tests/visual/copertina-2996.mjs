#!/usr/bin/env node
/* [giro 2996 · PO-3223, Antonio 28/12 «si» alla copertina come schermata di apertura del gioco] GUARDIANO sul sito (dist-web).
   A  file: ogni copertina nominata nella pagina esiste, l'impronta nel nome e' quella del contenuto, AVIF entro 60 KB, il service worker
      la prende dalla memoria, nessun carattere con il doppio format() (regola buttata via dal browser: dalla 759 alla 780 il sito
      scriveva tutto, «Elite» compreso, nel carattere del telefono);
   B  col gioco trattenuto, a 360x800, 412x915, 384x940 (con tacca e tasti simulati: 48 e 34 px) e 1366x768: immagine giusta caricata,
      logo, scritta, barra e messaggio dentro la zona sicura, logo e scritte fuori dal volto e dal pallone (telefono), «Elite» nel suo carattere;
   C  immagine che non arriva mai: resta l'anteprima incorporata e il gioco parte lo stesso (la copertina non allunga l'avvio).
   Rosso (CPM_ROSSO=1): window.__CPM_NO_G2996 (schermata di prima) → B deve fallire.
   Uso: node ../../tools/build-dist.mjs --web && node copertina-2996.mjs && CPM_ROSSO=1 node copertina-2996.mjs */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), DIST = path.join(ROOT, 'dist-web');
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('❌ copertina-2996: manca dist-web, eseguire node tools/build-dist.mjs --web'); process.exit(2); }
const esiti = []; const g = (k, ok, msg) => { esiti.push([k, ok]); console.log(`${ok ? '✓' : '✗'} ${k} ${msg}`); };

const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
const nomi = [...new Set(html.match(/copertina-[vo]-[0-9a-f]{12}\.(?:avif|webp)/g) || [])], guasti = [];
for (const n of nomi) {
  const f = path.join(DIST, 'assets/apertura', n); if (!fs.existsSync(f)) { guasti.push(`manca ${n}`); continue; }
  const d = fs.readFileSync(f); if (crypto.createHash('sha256').update(d).digest('hex').slice(0, 12) !== n.slice(12, 24)) guasti.push(`impronta sbagliata ${n}`);
  if (n.endsWith('.avif') && d.length > 60 * 1024) guasti.push(`${n} pesa ${d.length} byte`);
}
if (nomi.length !== 4) guasti.push(`copertine nella pagina ${nomi.length}, attese 4`);
if (!/copertina-\[a-z\]-\[0-9a-f\]\{12\}/.test(sw)) guasti.push('sw.js non la prende dalla memoria');
if (/format\('woff2'\)\s*format\(/.test(html)) guasti.push('caratteri con il doppio format()');
g('A', !guasti.length, guasti.length ? guasti.join(' · ') : `${nomi.length} file con l'impronta giusta, caratteri dichiarati bene`);

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
let trattieni = /$^/;
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u === '/') u = '/index.html';
  if (trattieni.test(u)) return;/* la risposta non arriva mai */
  const f = path.join(DIST, u); if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const URLB = `http://localhost:${srv.address().port}/`, b = await launchBrowser();
async function apri(w, h, tel) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: tel, hasTouch: tel, serviceWorkers: 'block' });
  await c.addInitScript(rosso => { window.__CPM_G2794 = 1; if (rosso) window.__CPM_NO_G2996 = 1; }, ROSSO);
  const p = await c.newPage(); return [c, p];
}

trattieni = /\/app[12]?-/;
for (const [w, h, tel, su, giu] of [[360, 800, true, 0, 0], [412, 915, true, 0, 0], [384, 940, true, 48, 34], [1366, 768, false, 0, 0]]) {
  const [c, p] = await apri(w, h, tel);
  if (su) { const cdp = await c.newCDPSession(p); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: su, bottom: giu } }); }
  p.goto(URLB).catch(() => {});
  await p.waitForFunction(() => { const i = document.querySelector('.cop2996 img'), m = document.querySelector('#ld .sp3bar');
    return i && i.complete && i.naturalWidth > 0 && m && +getComputedStyle(m).opacity > 0.7 && document.fonts.status === 'loaded'; }, null, { timeout: 30000 }).catch(() => {});
  const s = await p.evaluate(() => { const q = x => document.querySelector(x), r = e => { const a = e.getBoundingClientRect(); return { x: a.left, y: a.top, r: a.right, b: a.bottom }; };
    const i = q('.cop2996 img'); return { vista: i.getClientRects().length > 0, src: (i.currentSrc || '').split('/').pop(), nw: i.naturalWidth, img: r(i),
      logo: r(q('#ld .sp3mark')), elite: r(q('#ld .sp3elite')), sub: r(q('#ld .sp3sub')), bar: r(q('#ld .sp3bar')), msg: r(q('#sp3msg')),
      kw: [...document.fonts].some(f => /KWScript/.test(f.family) && f.status === 'loaded') }; });
  const m = [];
  if (!s.vista || !(s.nw > 0)) m.push('immagine non visibile');
  if (!s.src.startsWith(tel ? 'copertina-v-' : 'copertina-o-')) m.push(`file ${s.src || 'nessuno'}`);
  for (const k of ['logo', 'elite', 'sub', 'bar', 'msg']) { const a = s[k]; if (a.x < 8 || a.r > w - 8 || a.y < su + 8 || a.b > h - giu - 8) m.push(`${k} fuori dalla zona sicura (${Math.round(a.x)}-${Math.round(a.r)}, ${Math.round(a.y)}-${Math.round(a.b)})`); }
  if (tel) {/* nel disegno 9:16 il volto comincia al 36,5% dell'altezza e la scarpa finisce all'82%: riportati sul riquadro disegnato */
    const H = s.img.b - s.img.y, W = s.img.r - s.img.x, alta = Math.max(H, W * 16 / 9), cima = s.img.y + (H - alta) / 2;
    if (s.elite.b > cima + alta * .365) m.push('il logo copre il volto'); if (s.sub.y < cima + alta * .82) m.push('la scritta copre pallone o scarpa');
    const larga = alta * 9 / 16, sin = (W - larga) / 2; if (sin + larga * .109 < 0 || sin + larga * .884 > w) m.push('pallone o piede tagliati');
  }
  if (!s.kw) m.push('«Elite» non e\' nel suo carattere');
  g(`B ${w}x${h}`, !m.length, m.length ? m.join(' · ') : `${s.src}, logo e barra nella zona sicura`); await c.close();
}

trattieni = /copertina-/;
{ const [c, p] = await apri(412, 915, true), t0 = Date.now(); p.goto(URLB, { waitUntil: 'commit' }).catch(() => {});
  await p.waitForSelector('.cop2996 img', { state: 'attached', timeout: 30000 });
  const mini = await p.evaluate(() => /^url\("data:image\/webp/.test(getComputedStyle(document.querySelector('.cop2996 img')).backgroundImage));
  const via = await p.waitForFunction(() => document.getElementById('root').children.length && getComputedStyle(document.getElementById('ld')).display === 'none', null, { timeout: 60000 }).then(() => true, () => false);
  g('C', mini && via, `immagine mai arrivata: anteprima ${mini ? 'presente' : 'assente'}, gioco ${via ? `aperto in ${((Date.now() - t0) / 1000).toFixed(1)} s` : 'NON aperto'}`); await c.close(); }
await b.close(); srv.closeAllConnections(); srv.close();
const rossi = esiti.filter(e => !e[1]).map(e => e[0]);
if (ROSSO) { const ok = rossi.filter(k => k.startsWith('B')).length === 4; console.log(`${ok ? '✅' : '❌'} copertina-2996 [rosso]: ${ok ? 'senza il giro 2996 la copertina non c\'e\'' : 'il rosso non si vede (guardiano cieco)'}`); process.exit(ok ? 0 : 1); }
console.log(`${rossi.length ? '❌' : '✅'} copertina-2996 [verde]: ${rossi.length ? 'rossi ' + rossi.join(', ') : 'tutto a posto'}`); process.exit(rossi.length ? 1 : 0);
