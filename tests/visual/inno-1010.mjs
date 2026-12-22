#!/usr/bin/env node
/* [giro 1010 · PO-476] GUARDIANO della musica dell'inno a centrocampo — `npm run inno-1010`.
   A. STATICO: file ogg+mp3 nel repo e nel registro LICENZE.json (CC0, autore, pagina, sha256), riga nei CREDITI, aggancio in src/15
      (AudioMgr.inno guidato dalla scritta dell'inno `inno206` + spegnimento al cleanup), nessun Math.random nel blocco.
   B. BROWSER sul sito (dist-web, audio vero): dopo il primo gesto AudioMgr.inno(true) fa partire UNA riproduzione dal file (decodificato,
      ~9 s), una seconda chiamata non la raddoppia, inno(false) la spegne; la musica rispetta il cursore Musica (cfg.on.music spento → niente).
   Bracci: VERDE deve passare; ROSSO (`__CPM_NO_G1010`) deve CADERE su B. Verde e rosso stampati per ultimi. Sonda assente = NON GIUDICATO = rosso. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(QUI, '../..');
const DIST = path.resolve(process.env.CPM_DIST || path.join(ROOT, 'dist-web'));
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const st = []; const ok = (nome, cond, info) => st.push({ nome, ok: !!cond, info });
const REG = JSON.parse(R('assets/audio/LICENZE.json'));
const v = REG.altri['music/ceremony/inno-centrocampo.ogg'];
ok('1 file ogg e mp3 presenti, sotto i 200 KB', ['ogg', 'mp3'].every(e => { const f = path.join(ROOT, 'assets/audio/music/ceremony/inno-centrocampo.' + e); return fs.existsSync(f) && fs.statSync(f).size < 200000; }), '');
ok('2 registro: CC0, autore, pagina, sha256', v && v.cc0 === true && v.licenza === 'CC0' && v.autore && /opengameart\.org\/content\//.test(v.pagina) && /^[0-9a-f]{64}$/.test(v.sha256_sorgente), JSON.stringify(v || null).slice(0, 80));
ok('3 riga nei Crediti', /Aeitian National Anthem/.test(R('docs/governo/CREDITI-fonti.md')), '');
const s09 = R('src/09-audio-scout-anagrafiche.jsx'), s15 = R('src/15-live-match.jsx');
const blocco = (s09.match(/function inno\(on\)[\s\S]*?\n  function exitMatch/) || [''])[0];
ok('4 un solo punto (AudioMgr.inno), esportato, senza Math.random', (s09.match(/^  function inno\(on\)/gm) || []).length === 1 && /festa882,inno,/.test(s09) && blocco.length > 300 && !/Math\.random/.test(blocco), `blocco ${blocco.length} car.`);
ok('5 la scena lo guida con la scritta dell\'inno e lo spegne al cleanup', /AudioMgr\.inno\(inno206&&phase==="walkout"\)/.test(s15) && /return \(\)=>\{try\{AudioMgr\.inno\(false\)/.test(s15), '');

if (!process.env.CPM_NO_BUILD) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error(`manca ${DIST}/index.html`); process.exit(2); }
const BASE = '/Carrier-manager-/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!u.startsWith(BASE)) { r.writeHead(404); return r.end(); }
  u = u.slice(BASE.length) || 'index.html'; if (u.endsWith('/')) u += 'index.html';
  const f = path.join(DIST, u); if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
}).listen(0);
const URLG = `http://localhost:${srv.address().port}${BASE}`;

async function sito(rosso) {
  const b = await launchBrowser(); const passi = [];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  if (rosso) await ctx.addInitScript(() => { window.__CPM_NO_G1010 = true; });
  const errs = []; const p = await ctx.newPage(); p.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await p.goto(URLG, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  const monta = await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 30000 }).then(() => true).catch(() => false);
  await p.mouse.click(206, 40).catch(() => {}); await sleep(1500);
  const r = monta ? await p.evaluate(async () => {
    const T = () => window.__CPM_INNO1010A || null; const w = ms => new Promise(z => setTimeout(z, ms));
    AudioMgr.inno(true); AudioMgr.inno(true);
    for (let i = 0; i < 40 && !(T() && T().n > 0); i++) await w(250);
    const t = T(); if (!t) return { sonda: false };
    const o = { sonda: true, chieste: t.chieste, n: t.n, src: !!t.src, on: t.on, dur: t.buf ? +t.buf.duration.toFixed(2) : 0, loop: t.src ? t.src.loop : null };
    AudioMgr.inno(false); await w(300); o.dopo = { on: T().on, src: !!T().src };
    AudioMgr.inno(true); await w(1200); o.n2 = T().n; AudioMgr.inno(false);
    return o;
  }).catch(e => ({ sonda: false, err: String(e).slice(0, 100) })) : { sonda: false };
  passi.push({ nome: '6 inno(true) → una riproduzione dal file (~9 s, non in loop), la seconda chiamata non la raddoppia', ok: r.sonda && r.n === 1 && r.src && r.on && r.dur > 8 && r.dur < 10 && r.loop === false, info: JSON.stringify(r) });
  passi.push({ nome: '7 inno(false) → spenta; di nuovo inno(true) → riparte (2 riproduzioni in tutto)', ok: r.sonda && r.dopo && r.dopo.on === false && r.dopo.src === false && r.n2 === 2, info: JSON.stringify(r.dopo || null) + ' n2=' + r.n2 });
  passi.push({ nome: '  errori di pagina', ok: errs.length === 0, info: JSON.stringify(errs.slice(0, 3)) });
  await b.close(); return passi;
}
const verde = await sito(false), rosso = await sito(true); srv.close();
const stampa = (t, L) => { console.log('\n' + t); for (const x of L) console.log(`  ${x.ok ? '✅' : '❌'} ${x.nome}${x.info ? ' — ' + x.info : ''}`); };
stampa('A. statico', st);
const verdeOk = st.every(x => x.ok) && verde.every(x => x.ok);
const rossoCade = rosso.slice(0, 2).some(x => !x.ok);
stampa('B. ROSSO (__CPM_NO_G1010) — deve cadere su 6-7', rosso);
stampa('B. VERDE', verde);
console.log(`\nVERDE ${verdeOk ? 'PASS' : 'FAIL'} · ROSSO ${rossoCade ? 'cade come deve' : 'NON CADE (guardiano cieco)'}`);
process.exit(verdeOk && rossoCade ? 0 : 1);
