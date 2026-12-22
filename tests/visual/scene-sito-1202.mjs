#!/usr/bin/env node
/* [giro 1202 · PO-1428] LE SCENE 3D FUORI PARTITA SULLA BUILD DEL SITO, COL TELEFONO (coordinatore 22/12 00:41, dopo il blocco al 95%
   della 7.999.523): «passa tutte le scene 3D fuori partita: ognuna deve finire il caricamento e avere un'uscita se un modello manca o
   arriva in ritardo». Stesso banco di prova-sito (giro 1199): build dist-web servita in locale, nessuna rete esterna, telefono 412x816
   col tocco, CPU x2, file pesanti in un tubo a banda condivisa (CPM_KBS, default 2000 KB/s).
   Ogni scena si monta da sola (come censimento-scene-1029) in tre reti:
     normale  i modelli arrivano dal tubo;
     manca    ogni modello .glb risponde con un errore (file perso, server giu');
     lento    ogni modello .glb resta appeso oltre la soglia del velo (CPM_LENTO s, default 90: rete che non risponde).
   ROSSO per una scena se, in una delle tre reti:
     (1) un velo resta sopra la scena piu' di VELO s di fila (default 30): schermata «Caricamento dei giocatori» (attesa233), tela nera
         del velo dei volti (giro 1029) o i suoi tre puntini. Un velo che non se ne va copre la scena E i tasti della scena;
     (2) la scena non disegna nemmeno un fotogramma entro VELO s;
     (3) errori di pagina.
   Le scene nella partita (ingresso, premiazione, festa in campo) le giudica prova-sito.
   Prova del rosso (CPM_PROVA_ROSSO=1, sulla sola presentazione in rete lenta): bandiere CPM_FLAGS_ROSSO (default __CPM_NO_G1202) = il gioco
   di prima: DEVE cadere su (1).
   Uso: node scene-sito-1202.mjs [scena,scena] (CPM_SITO_DIR=<cartella> per non ricostruire; CPM_RETI=normale,manca,lento) */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { launchBrowser, sleep } = await import('./lib/harness.mjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const KBS = +(process.env.CPM_KBS || 2000), LAT = +(process.env.CPM_LAT || 80), CPU = +(process.env.CPM_CPU || 2);
const VELO = +(process.env.CPM_VELO || 30), LENTO = +(process.env.CPM_LENTO || 90), OSS = +(process.env.CPM_OSS || VELO + 8);
const RETI = ROSSO ? ['lento'] : (process.env.CPM_RETI || 'normale,manca,lento').split(',');
const DIR = path.resolve(ROOT, process.env.CPM_SITO_DIR || 'dist-web');
if (!process.env.CPM_SITO_DIR) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIR, 'index.html'))) { console.log(`❌ scene-sito-1202 NON GIUDICATA: manca ${DIR}/index.html`); process.exit(2); }
const versione = (() => { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'version.json'), 'utf8')).versione; } catch (e) { return '?'; } })();

const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = {/* le stesse props del censimento 1029, piu' la sala stampa (giro 1187) */
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'campo', modo: 'vivo', stagione: 1, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  aereo: ['Aereo1348', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  spot: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
  sala: ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', eroe: 'Marco Ferrante' }],
};
const scelte = ROSSO ? ['presentazione'] : (process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE));

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/') p = '/index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); res.end(d); });
});
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const FOTO = path.join(ROOT, 'tests/visual/out/scene-sito-1202'); fs.mkdirSync(FOTO, { recursive: true });
const browser = await launchBrowser();

/* veli sopra la scena, e fotogrammi disegnati */
const STATO = () => {
  const vis = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
  const v = [];
  if ([...document.querySelectorAll('[data-cpm="attesa233"]')].some(vis)) v.push('attesa233');
  if ([...document.querySelectorAll('.a1029v')].some(vis)) v.push('puntini1029');
  if ([...document.querySelectorAll('#banco1202 canvas')].some(c => vis(c) && /brightness\(0\)/.test(c.style.filter || ''))) v.push('tela-nera1029');
  const W = window.__R1202 || {}; return { veli: v, n: W.n || 0 };
};

async function prova(nome, rete) {
  const [comp, props] = SCENE[nome];
  const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  let libero = 0; const tubo = { file: 0, byte: 0, glb: 0 };
  await ctx.route(/\/assets\/.*\.(glb|png|jpg|jpeg|webp|ogg|mp3)(\?|$)/i, async r => {
    const u = new URL(r.request().url()); const glb = /\.glb$/i.test(u.pathname);
    if (glb) tubo.glb++;
    if (glb && rete === 'manca') return r.fulfill({ status: 404, body: '' });
    if (glb && rete === 'lento') { await sleep(LENTO * 1000); try { await r.fallback(); } catch (e) {} return; }
    let byte = 0; try { byte = fs.statSync(path.join(DIR, decodeURIComponent(u.pathname))).size; } catch (e) {}
    const ora = Date.now(); const fine = KBS > 0 ? Math.max(ora + LAT, libero) + byte / KBS : ora; libero = fine; tubo.file++; tubo.byte += byte;
    await sleep(fine - ora); try { await r.fallback(); } catch (e) {} });
  const page = await ctx.newPage(); const errori = [], esterne = [];
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.route(/^https?:\/\//, r => { const u = r.request().url(); if (/^https?:\/\/(localhost|127\.0\.0\.1)/.test(u)) return r.fallback(); esterne.push(u.slice(0, 80)); return r.abort(); });
  await page.addInitScript(f => { window.__CPM_PRESENT = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_T196ON = 1; if (f) Object.assign(window, f); },
    ROSSO ? JSON.parse(process.env.CPM_FLAGS_ROSSO || '{"__CPM_NO_G1202":1}') : (process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null));
  const out = { scena: nome, rete, veloMax: 0, velo: null, primo: null, n: 0 };
  try {
    await page.goto(`http://localhost:${port}/?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
    if (CPU > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
    out.mont = await page.evaluate(([comp, props]) => {
      try {
        const C = window[comp]; if (typeof C !== 'function') return 'manca ' + comp;
        const W = window.__R1202 = { n: 0 }; const Orig = THREE.WebGLRenderer;
        const Nuovo = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene) W.n++; return Or(s, c); }; return rr; };
        Nuovo.prototype = Orig.prototype; THREE.WebGLRenderer = Nuovo;
        document.getElementById('root').style.display = 'none';
        const el = document.createElement('div'); el.id = 'banco1202'; el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden';
        document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); return true;
      } catch (e) { return String(e && e.message || e); }
    }, [comp, props]);
    if (out.mont !== true) throw new Error('montaggio: ' + out.mont);
    const t0 = Date.now(); let da = null;
    while ((Date.now() - t0) / 1000 < OSS) {
      const s = await page.evaluate(STATO).catch(() => null); const t = (Date.now() - t0) / 1000;
      if (s) { out.n = s.n; if (s.n > 0 && out.primo == null) out.primo = +t.toFixed(1);
        if (s.veli.length) { if (da == null) da = t; const d = t - da; if (d > out.veloMax) { out.veloMax = +d.toFixed(1); out.velo = s.veli.join(','); } } else da = null;
        if (out.veloMax > VELO) { await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${nome}-${rete}-velo.jpg`), type: 'jpeg', quality: 70 }).catch(() => {}); break; }
        if (out.primo != null && !s.veli.length && t > out.primo + 3 && (rete !== 'lento' || t > VELO / 2)) break; }/* disegnata e senza velo da un po': giudicata */
      await sleep(500);
    }
    out.sec = +((Date.now() - t0) / 1000).toFixed(1);
    await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${nome}-${rete}.jpg`), type: 'jpeg', quality: 70 }).catch(() => {});
  } catch (e) { out.errore = String(e.message).slice(0, 160); }
  out.glb = tubo.glb; out.mb = +(tubo.byte / 1e6).toFixed(1); out.errori = errori.slice(0, 3); out.esterne = esterne.slice(0, 2);
  await ctx.close(); return out;
}

const R = [];
for (const nome of scelte) for (const rete of RETI) { const r = await prova(nome, rete); R.push(r); console.log(JSON.stringify(r)); }
await browser.close(); srv.close();
fs.writeFileSync(path.join(FOTO, `esito-${ROSSO ? 'rosso' : 'verde'}.json`), JSON.stringify(R, null, 1));
const ko = [];
for (const r of R) {
  const k = `${r.scena}/${r.rete}`;
  if (r.errore) { ko.push(`${k}: non giudicata (${r.errore})`); continue; }
  if (r.veloMax > VELO) ko.push(`${k}: velo sopra la scena oltre ${VELO} s (${r.velo})`);
  if (r.primo == null || r.primo > VELO) ko.push(`${k}: nessun fotogramma disegnato entro ${VELO} s`);
  if (r.errori.length) ko.push(`${k}: errori di pagina ${r.errori.join(' | ')}`);
  if (r.esterne.length) ko.push(`${k}: richieste esterne ${r.esterne.join(' ')}`);
}
if (ROSSO) {
  const r = R[0]; const cade = r && r.veloMax > VELO;
  console.log(cade ? `✅ scene-sito-1202 ROSSO ATTESO (${versione}): presentazione/lento, velo ${r.velo} oltre ${VELO} s` : `❌ scene-sito-1202 ROSSO NON SEPARA (${versione}): ${JSON.stringify(r)}`);
  process.exit(cade ? 0 : 1);
}
console.log(ko.length ? `❌ scene-sito-1202 (${versione}):\n  · ${ko.join('\n  · ')}` : `✅ scene-sito-1202 (${versione}): ${R.length} prove (${scelte.length} scene x ${RETI.join('/')}), velo massimo ${Math.max(...R.map(r => r.veloMax))} s`);
process.exit(ko.length ? 1 : 0);
