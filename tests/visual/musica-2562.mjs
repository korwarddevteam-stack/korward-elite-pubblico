#!/usr/bin/env node
/* [giro 2562 · PO-2789] GUARDIANO musica-2562 — la musica della serata di presentazione cambia col club e di anno in anno.
   A. brani: ogni file delle tre fasce esiste (ogg+mp3), e' nel registro LICENZE.json come CC0 con la pagina di origine; nessuna fascia ripete lo stesso brano due anni di fila.
   B. sito servito (dist-web, audio vero): per piccolo/medio/grande e due anni il brano chiesto e' quello che suona, in ripetizione e col volume della fascia; l'uscita
      spegne; chiudere la scena mentre il file si scarica non lascia musica dietro; senza brano (convocati, fine stagione) suona quello di prima.
   Se il file non si scarica suona il brano di sempre, mai il silenzio.
   Rosso window.__CPM_NO_G2562: tutte le serate tornano al brano unico. «Non giudicato» = rosso. */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { startServer, installCdnRoutes, launchBrowser, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(QUI, '../..'), DIST = path.join(ROOT, 'dist-web'), guai = [];
const no = (c, t) => { if (!c) guai.push(t); };
const src = fs.readFileSync(path.join(ROOT, 'src/09-audio-scout-anagrafiche.jsx'), 'utf8'), m = src.match(/const BRANI2562=(\[\[.*?\]\]),/);
const FASCE = m ? eval(m[1]) : []; const REG = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8'));
no(FASCE.length === 3, 'A le tre fasce non si leggono');
for (const L of FASCE) { no(new Set(L).size === L.length && L.length > 1, 'A una fascia non alterna'); for (const f of L) { const v = REG.file[f] || REG.altri[f + '.ogg'];
  no(v && v.sorgente && /^CC0/.test(v.sorgente.licenza) && /^https:\/\/opengameart\.org\//.test(v.sorgente.pagina), 'A licenza: ' + f);
  for (const e of ['ogg', 'mp3']) no(fs.existsSync(path.join(ROOT, 'assets/audio', f + '.' + e)), 'A file assente: ' + f + '.' + e); } }
if (!process.env.CPM_NO_BUILD) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
const BASE = '/gioco/', MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname).slice(BASE.length) || 'index.html', f = path.join(DIST, u);
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
async function braccio(rosso, manca) {
  const b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), err = [];
  p.on('pageerror', e => err.push(String(e.message).slice(0, 120))); if (rosso) await ctx.addInitScript(() => { window.__CPM_NO_G2562 = true; });
  if (manca) await p.route(/429-c-stadio/, r => r.abort());
  await p.goto(`http://localhost:${srv.address().port}${BASE}`, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 40000 }).catch(() => {});
  await p.mouse.click(192, 40); let r = null;
  for (let t = 0; t < 60; t++) { if (await p.evaluate(() => { const a = window.__CPM_AUDIO149?.(); return !!a && ['music.presentazione', 'music.cerimonia', 'music.career'].every(k => a.eventi[k]?.file.every(f => f.caricato)); })) { r = true; break; } await sleep(500); }
  if (r) r = await p.evaluate(async () => {
    const A = () => window.__CPM_AUDIO161(), z = t => new Promise(k => setTimeout(k, t)), out = [];
    const att = async () => { for (let i = 0; i < 60; i++) { if (A().musica) break; await z(250); } const a = A(); return { musica: a.musica, brano: a.brano, loop: a.loop, vol: a.vol }; };
    AudioMgr.scene('career');
    for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 2; i++) { AudioMgr.ceremony('presentazione', AudioMgr.brano2562(lv, i)); const a = await att(); AudioMgr.ceremony(null); await z(50); out.push({ lv, i, ...a, dopo: A().musica }); }
    AudioMgr.ceremony('presentazione', AudioMgr.brano2562(2, 1)); AudioMgr.ceremony(null); await z(4000); const fuga = A().musica;
    AudioMgr.ceremony('presentazione'); const conv = await att(); AudioMgr.ceremony(null); AudioMgr.ceremony('finestagione'); const fine = await att(); AudioMgr.ceremony(null);
    return { out, fuga, conv, fine };
  }).catch(e => ({ err: String(e).slice(0, 200) }));
  await b.close(); return { ...(r || { err: 'audio non pronto' }), err: r && r.err ? r.err : r ? null : 'audio non pronto', pagina: err };
}
/* C. carriera vera: si carica il salvataggio, si apre la serata e si legge il brano che la carriera chiede */
async function carriera(f, club, piu) {
  const s = JSON.parse(fs.readFileSync(path.join(QUI, 'fixtures', f + '.json'), 'utf8')); s.player.season += piu; if (club) s.player.club = { ...s.player.club, p: club };
  const server = await startServer(), url = `http://localhost:${server.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript(x => { localStorage.setItem('cpm-v3', JSON.stringify(x)); localStorage.setItem('cpm-intro-seen', '1'); }, s);
  await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 });
  await p.evaluate(() => { window.__C = []; const o = AudioMgr.ceremony; AudioMgr.ceremony = (k, x) => { window.__C.push([k, x && x.f]); return o(k, x); }; });
  await sleep(900); await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }).catch(() => {}); await sleep(800);
  const r = await p.evaluate(async () => { window.__CPM_CAREER.apriPresentazione(0); await new Promise(k => setTimeout(k, 1500)); return window.__C.filter(x => x[0] === 'presentazione').pop() || null; }).catch(e => ['errore', String(e).slice(0, 150)]);
  await b.close(); server.close(); return r;
}
const C = []; for (const [f, club, lv] of [['save-1457-sett5-chiave', 0, 0], ['save-1537-offerta', 66, 1], ['save-1537-offerta', 0, 2]]) { const due = [await carriera(f, club, 0), await carriera(f, club, 1)]; C.push({ lv, due });
  no(due.every(x => x && x[0] === 'presentazione' && FASCE[lv].includes(x[1])) && due[0][1] !== due[1][1], `C fascia ${lv}: ${JSON.stringify(due)}`); }
console.log('CARRIERA', JSON.stringify(C));
const V = await braccio(false), R = await braccio(true), S = await braccio(false, true); srv.close();
no(S.out && S.out[5] && S.out[5].musica === 'cer:presentazione', 'B senza il file la serata resta muta ' + JSON.stringify(S).slice(0, 200));
no(!V.err && !V.pagina.length, 'B verde non giudicato ' + (V.err || V.pagina));
for (const o of V.out || []) { no(o.brano === FASCE[o.lv][o.i] && o.musica === 'cer:presentazione' && o.loop, `B fascia ${o.lv} anno ${o.i}: ${JSON.stringify(o)}`); no(o.dopo == null, `B la musica resta accesa ${o.lv}/${o.i}`); }
if (V.out) { no(V.out[0].vol < V.out[2].vol && V.out[2].vol < V.out[4].vol, 'B il volume non cresce col club'); no(V.fuga == null, 'B musica partita a scena chiusa'); no(V.conv.brano === 'music.presentazione' && V.fine.brano === 'music.cerimonia', 'B le altre cerimonie hanno cambiato brano'); }
const cade = !R.err && (R.out || []).length === 6 && R.out.every(o => o.brano === 'music.presentazione'); no(cade, 'il rosso NON cade ' + JSON.stringify(R).slice(0, 300));
console.log('VERDE', JSON.stringify(V)); console.log('ROSSO', JSON.stringify(R));
console.log(guai.length ? 'musica-2562: ROSSO\n' + guai.join('\n') : 'musica-2562: VERDE'); process.exit(guai.length ? 1 : 0);
