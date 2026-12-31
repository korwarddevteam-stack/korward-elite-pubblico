/* PROVA IPHONE (sonda, non cambia il gioco). Si carica con `node --import ./lib/webkit-iphone.mjs <sonda>.mjs`: ogni sonda che apre Chromium
   gira invece in WebKit, il motore di Safari, col formato di un iPhone. CPM_IPHONE = grande | piccolo | app :
     grande   iPhone 17 Pro Max in Safari verticale (440x763, la barra di Safari toglie il resto)
     piccolo  iPhone SE di terza generazione in Safari verticale (375x553)
     app      iPhone 17 Pro Max col gioco aggiunto alla schermata Home: lo stile della barra e' «default», quindi la pagina comincia
              SOTTO l'ora e la tacca (956 - 62 = 894, margine in alto 0) e arriva fino in fondo, dove iOS tiene la sua riga (34). WebKit di Playwright
              dice sempre 0 per i margini sicuri: qui si scrivono nella pagina al posto di env(safe-area-inset-*).
   Misura anche la memoria piu' alta dei processi di pagina di WebKit (Linux, /proc) e la stampa alla fine. Le velocita' sono della macchina, non di un telefono. */
import fs from 'node:fs';
import { chromium, webkit, devices } from 'playwright';
const Q = process.env.CPM_IPHONE || 'grande';
const F = { grande: { d: 'iPhone 17 Pro Max', vp: [440, 763], m: null }, piccolo: { d: 'iPhone SE (3rd gen)', vp: [375, 553], m: null }, app: { d: 'iPhone 17 Pro Max', vp: [440, 894], m: { top: 0, bottom: 34, left: 0, right: 0 } } }[Q];
export const FORMATO = F, NOME = Q;
const dev = { ...devices[F.d], viewport: { width: F.vp[0], height: F.vp[1] }, screen: devices[F.d].screen }; delete dev.defaultBrowserType; if (process.env.CPM_DSF) dev.deviceScaleFactor = +process.env.CPM_DSF;
const err = [];
/* in Safari 100vh e' l'altezza SENZA la sua barra: piu' alta di cio' che si vede (dvh e innerHeight no). Qui 80 px in piu' nei due formati col browser */
const alto = t => F.m ? t : t.replace(/(?<![\w.}])(\d+(?:\.\d+)?)vh\b/g, (_, n) => `calc(${n}vh + ${+(n * .8).toFixed(1)}px)`)
  .replace(/const alto(4044)\s*=[^;]+;/, "const alto$1 = n => _ios$1() ? n + 'dvh' : 'calc(' + n + 'vh + ' + n * .8 + 'px)';");
const margini = t => F.m ? t.replace(/env\(\s*safe-area-inset-(top|bottom|left|right)\s*(?:,\s*0(?:px)?\s*)?\)/g, (_, k) => F.m[k] + 'px') : t;
const _cr = chromium.launch.bind(chromium);
chromium.launch = async (op) => { const b = process.env.CPM_MOTORE === 'chromium' ? await _cr({ executablePath: process.env.CPM_CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'], ...op }) : await webkit.launch(), nuovo = b.newContext.bind(b);
  b.newContext = async (o = {}) => { const { viewport, isMobile, hasTouch, deviceScaleFactor, userAgent, ...resto } = o; const c = await nuovo({ ...resto, ...dev });
    c.newCDPSession = async () => ({ send: async () => ({}), on() {}, detach: async () => {} });
    await c.route(/CARRIER-MANAGER-AV\.html/, async r => { const q = await r.fetch(); await r.fulfill({ response: q, body: alto(margini(await q.text())) }); });
    c.on('page', p => { p.on('pageerror', e => err.push('pageerror ' + String(e.message).slice(0, 220))); p.on('crash', () => { err.push('CRASH della pagina'); console.log('!! CRASH della pagina'); });
      p.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 220); if (!/Failed to load resource/.test(t)) err.push('console ' + t); } }); }); return c; };
  return b; };
let max = 0, chi = '';
const t = setInterval(() => { try { for (const p of fs.readdirSync('/proc')) { if (!/^\d+$/.test(p)) continue; let s; try { s = fs.readFileSync(`/proc/${p}/status`, 'utf8'); } catch (e) { continue; }
  if (!/^Name:.*Web(Kit)?(Web)?(Pro|Con)/m.test(s) && !/^Name:\s*(WPEWeb|WebKitWeb)/m.test(s)) continue; const k = +((s.match(/VmRSS:\s+(\d+)/) || [])[1] || 0); if (k > max) { max = k; chi = (s.match(/^Name:\s*(.*)/m) || [])[1]; } } } catch (e) {} }, 700); t.unref();
export const memoria = () => Math.round(max / 1024);
process.on('exit', () => { const u = [...new Set(err)]; console.log(`[iphone ${Q}] memoria piu' alta della pagina ${memoria()} MB (${chi}) · errori di pagina ${err.length}: ${u.slice(0, 12).join(' || ')}`); });
/* CPM_MEMLOG=1: ogni 10 secondi la memoria di TUTTI i processi del browser aperti da questa prova (pagina, piu' quello grafico in Chromium) */
if (process.env.CPM_MEMLOG) { const T0 = Date.now(), riga = []; const figli = () => { const P = {}; for (const p of fs.readdirSync('/proc')) if (/^\d+$/.test(p)) try { const s = fs.readFileSync(`/proc/${p}/status`, 'utf8'); (P[/PPid:\s+(\d+)/.exec(s)[1]] ||= []).push([p, +(/VmRSS:\s+(\d+)/.exec(s) || [0, 0])[1], fs.readFileSync(`/proc/${p}/cmdline`, 'utf8')]); } catch (e) {} const v = {}; const giu = q => { for (const [p, m, c] of P[q] || []) { const k = /WebProcess/.test(c) ? 'pagina' : /type=renderer/.test(c) ? 'pagina' : /type=gpu/.test(c) ? 'grafica' : ''; if (k) v[k] = Math.max(v[k] || 0, Math.round(m / 1024)); giu(p); } }; giu(String(process.pid)); return v; };
  setInterval(() => { const v = figli(); riga.push(`${Math.round((Date.now() - T0) / 1000)}:${v.pagina || 0}${v.grafica ? '+' + v.grafica : ''}`); }, 10000).unref(); process.on('exit', () => console.log('MEMORIA ' + riga.join(' '))); }
/* CPM_INVENTARIO=<secondi>: conta cio' che resta vivo nella pagina (tele, immagini, suoni, trame e buffer della scheda grafica) dopo aver chiesto la pulizia della memoria. Byte stimati da misure e formato. */
export const INVENTARIO = () => { if (window.__INV) return; const C0 = ArrayBuffer; const I = window.__INV = { vivi: {}, gl: [] }, reg = new FinalizationRegistry(([k, n]) => { const v = I.vivi[k]; v.n--; v.b -= n; }); const nato = (k, o, b) => { const v = I.vivi[k] ||= { n: 0, b: 0 }; v.n++; v.b += b; reg.register(o, [k, b]); };
  for (const [k, C] of [['offscreen', window.OffscreenCanvas], ['tela', window.HTMLCanvasElement]]) if (C) { const f = C.prototype.getContext; C.prototype.getContext = function (t) { const x = f.apply(this, arguments); if (x && !this.__inv) { this.__inv = 1; const w = this; if (/webgl/.test(t)) gl(x, nome()); else setTimeout(() => nato(k, w, w.width * w.height * 4), 1500); } return x; }; }
  const nome = () => 'gl' + I.gl.length; const visti = new WeakSet();
  if (window.createImageBitmap) { const f = window.createImageBitmap; window.createImageBitmap = function () { return f.apply(this, arguments).then(b => { nato('bitmap', b, b.width * b.height * 4); return b; }); }; }
  { const f = BaseAudioContext.prototype.decodeAudioData; BaseAudioContext.prototype.decodeAudioData = function (a, si, no) { const g = b => { if (b && !visti.has(b)) { visti.add(b); nato('suono', b, b.length * b.numberOfChannels * 4); } return b; }; const r = f.call(this, a, si && (b => si(g(b))), no); return r && r.then ? r.then(g) : r; }; }
  { const f = Response.prototype.arrayBuffer; Response.prototype.arrayBuffer = function () { return f.apply(this, arguments).then(b => { nato('scaricati', b, b.byteLength); return b; }); }; }
  for (const T of ['Float32Array', 'Uint8Array', 'Uint8ClampedArray', 'Uint16Array', 'Uint32Array', 'Float64Array', 'ArrayBuffer']) { const C = window[T]; window[T] = new Proxy(C, { construct(t, a, n) { const o = Reflect.construct(t, a, n === window[T] ? t : n); if (o.byteLength > 65536 && (T === 'ArrayBuffer' || !(a[0] instanceof C0))) nato(T, o, o.byteLength); return o; } }); }
  { const P = CanvasRenderingContext2D.prototype, O = window.OffscreenCanvasRenderingContext2D && OffscreenCanvasRenderingContext2D.prototype; for (const q of [P, O]) if (q) { const f = q.getImageData; q.getImageData = function () { const r = f.apply(this, arguments); nato('pixel letti', r, r.data.length); return r; }; } }
  { const f = XMLHttpRequest.prototype.send; XMLHttpRequest.prototype.send = function () { this.addEventListener('load', () => { try { const r = this.response; if (r && r.byteLength && !visti.has(r)) { visti.add(r); nato('xhr', r, r.byteLength); } } catch (e) {} }); return f.apply(this, arguments); }; }
  const gl = (x, k) => { const S = { k, tr: 0, buf: 0, persa: 0 }; I.gl.push(S); nato('contesti', x, 0); const T = new Map(), B = new Map(); let t = {}, b = {}; const N = (o, n) => { const f = x[n]; if (f) x[n] = function (...a) { o.apply(null, a); return f.apply(x, a); }; }; let u = 0;
    N(n => { u = n; }, 'activeTexture'); N((q, o) => { t[q + ':' + u] = o; }, 'bindTexture'); N((q, o) => { b[q] = o; }, 'bindBuffer');
    const met = (o, k, n) => { if (!o) return; let m = T.get(o); if (!m) T.set(o, m = {}); S.tr += n - (m[k] || 0); m[k] = n; };
    N((...a) => { const q = a[0], cub = q >= 0x8515 && q <= 0x851A, o = t[(cub ? 0x8513 : q) + ':' + u], s = a.length <= 6 ? a[a.length - 1] : null, w = s ? (s.width || s.videoWidth || 0) : a[3], h = s ? (s.height || 0) : a[4]; met(o, q + ':' + a[1], w * h * 4); }, 'texImage2D');
    N((q, l, f, w, h) => met(t[q + ':' + u], q, w * h * 4 * (l > 1 ? 1.33 : 1)), 'texStorage2D');
    N(o => { const m = T.get(o); if (m) { for (const k in m) S.tr -= m[k]; T.delete(o); } }, 'deleteTexture');
    N((q, d) => { const o = b[q]; if (!o) return; const n = typeof d === 'number' ? d : d ? d.byteLength : 0; S.buf += n - (B.get(o) || 0); B.set(o, n); }, 'bufferData'); N(o => { S.buf -= B.get(o) || 0; B.delete(o); }, 'deleteBuffer');
    const e = x.getExtension; x.getExtension = function (n) { const r = e.call(x, n); if (r && n === 'WEBGL_lose_context' && !r.__i) { r.__i = 1; const l = r.loseContext; r.loseContext = function () { S.persa = 1; return l.call(r); }; } return r; }; };
  window.__INV_DI = () => { const M = n => Math.round(n / 1048576); return Object.entries(I.vivi).map(([k, v]) => k + ' ' + v.n + '/' + M(v.b)).join(' · ') + ' · ' + I.gl.map(s => `${s.k}${s.persa ? 'x' : ''} ${M(s.tr)}+${M(s.buf)}`).join(' '); }; };
if (process.env.CPM_INVENTARIO) { const T0 = Date.now(), l0 = chromium.launch; chromium.launch = async op => { const b = await l0(op), n0 = b.newContext; b.newContext = async o => { const c = await n0(o); await c.addInitScript(INVENTARIO); c.on('page', p => { const t = setInterval(async () => { try { if (p.isClosed()) return clearInterval(t); if (!process.env.CPM_NOGC) await p.requestGC(); console.log('INV ' + Math.round((Date.now() - T0) / 1000) + 's ' + await p.evaluate(() => window.__INV_DI && window.__INV_DI())); } catch (e) {} }, +process.env.CPM_INVENTARIO * 1000); t.unref(); }); return c; }; return b; }; }
