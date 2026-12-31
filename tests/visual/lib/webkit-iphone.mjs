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
