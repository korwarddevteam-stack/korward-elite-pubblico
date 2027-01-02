#!/usr/bin/env node
/* [giro 2693 · PO-2920] GUARDIANO di tamburi, battimani e cori — `npm run tamburi-2693` (verde, poi rosso con CPM_ROSSO=1 = __CPM_NO_G2693,
   che deve cadere). Serve dist-web (CPM_NO_BUILD=1 per non rifarla). Audio VERO, niente ?cpmtest: tre pagine insieme.
   A. FILE: tutti nel registro, peso sotto 0,8 MB, attacco del tamburo entro 6 ms, un coro dura due battute (4,14 s) piu' la coda.
   B. GRANDE (derby): file decodificati; ogni colpo sta sulla griglia; sul colpo la mano e' giu' (sx o dx <= 0,15) e sul battito le mani si
      toccano; mai le due curve insieme; col gol la curva tace subito e poi canta forte; al gol subito rispondono gli ospiti; al fischio finale
      silenzio e tutto liberato; livello in uscita: la curva si sente (3-9 dB sopra il solo brusio) ma resta almeno 3 dB sotto il boato.
   C. PICCOLO: un tamburo solo, niente curva grande. D. MUTO: il ritmo avanza lo stesso. E. Provino, amichevole e giovanili: nessun tamburo.
   Non giudica se i cori SEMBRANO veri: quello lo decide l'orecchio. */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { sito, apriSito, registra, aMp3, loud, ROOT, DIST } = await import('./lib/audio-172.mjs');
const ROSSO = !!process.env.CPM_ROSSO, OUT = path.join(ROOT, 'tests/visual/out/tamburi-2693'); fs.mkdirSync(OUT, { recursive: true });
const st = []; const ok = (n, c, i = '') => st.push([n, !!c, i]);
/* A */
const AUD = path.join(ROOT, 'assets/audio'), REG = JSON.parse(fs.readFileSync(path.join(AUD, 'LICENZE.json'), 'utf8')).altri, dir = path.join(AUD, 'sfx/tifo'), F = fs.readdirSync(dir);
const peso = F.reduce((s, f) => s + fs.statSync(path.join(dir, f)).size, 0);
ok('A file nel registro e leggeri', F.length === 24 && F.every(f => REG['sfx/tifo/' + f]?.cc0) && peso < 0.8 * 1048576, `${F.length} file, ${(peso / 1024).toFixed(0)} KB`);
const pcm = f => { const b = spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(dir, f), '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 26 }).stdout; return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const att = ['tamburo-1.ogg', 'tamburo-2.ogg', 'tamburo-solo.ogg', 'tamburo-1.mp3'].map(f => { const x = pcm(f); let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return x.findIndex(v => Math.abs(v) > m * 0.4) / 48; });
ok('A attacco del tamburo entro 6 ms', att.every(a => a >= 0 && a <= 6), att.map(a => a.toFixed(1)).join(' · ') + ' ms');
const dur = ['coro-1', 'coro-2', 'coro-3', 'coro-ospiti'].map(n => pcm(n + '.ogg').length / 48000); ok('A coro = due battute piu\' coda', dur.every(d => d > 4.14 && d < 5.6), dur.map(d => d.toFixed(2)).join(' · ') + ' s');
/* B-E */
if (!process.env.CPM_NO_BUILD && !ROSSO) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('manca dist-web'); process.exit(2); }
const { srv, url } = sito();
const GR = { tier: 'derby', attendance: 60000, derby: true, intensity: 0.8 }, PI = { tier: 'league', attendance: 6000, intensity: 0.4 };
const avvia = (c, pre = '') => `${ROSSO ? 'window.__CPM_NO_G2693=true;' : ''}${pre}window.__S=[];AudioMgr.enterMatch(77);AudioMgr.tifo({crowd:${JSON.stringify(c)},casa:true});AudioMgr.tifoFase('playing');
  window.__I=setInterval(()=>{const r=__CPM_RITMO2693(),t=__CPM_TIFO2693();__S.push([t.ora,r.casa.on,r.ospiti.on,r.sx,r.dx,r.mani,r.casa.lv,r.barra,r.acc,t.vivi]);},8);`;
const leggi = p => p.evaluate(() => { clearInterval(window.__I); return { s: window.__S, t: window.__TF || window.__CPM_TIFO2693(), fine: window.__CPM_TIFO2693(), ev: window.__EV || {} }; });
const ora = '__CPM_TIFO2693().ora';
const [B, C, D, N] = await Promise.all([
  (async () => { const x = await apriSito(url); const w = await registra(x.p, avvia(GR) + `window.__EV={};
      setTimeout(()=>{__EV.gol=${ora};AudioMgr.event({type:'GoalHero'});},9000);setTimeout(()=>{__EV.sub=${ora};AudioMgr.event({type:'GoalAgainst'});},27000);setTimeout(()=>{window.__TF=__CPM_TIFO2693();AudioMgr.hushMatch();},42000);`, 44500);
    const r = await leggi(x.p); r.mp3 = aMp3(w, path.join(OUT, (ROSSO ? 'rosso' : 'verde') + '.mp3')); r.errs = x.errs; r.ok = x.monta; await x.b.close(); return r; })(),
  (async () => { const x = await apriSito(url); await registra(x.p, avvia(PI), 16000); const r = await leggi(x.p); await x.b.close(); return r; })(),
  (async () => { const x = await apriSito(url); await registra(x.p, avvia(GR, 'if(!AudioMgr.getCfg().mute)AudioMgr.toggleMute();'), 9000); const r = await leggi(x.p);
    r.z = await x.p.evaluate(() => ['trial', 'friendly', 'u18'].map(t => __CPM_TAMBURI2693({ tier: t, attendance: 50000 })).concat([__CPM_TAMBURI2693({ tier: 'league', attendance: 20000 }), __CPM_TAMBURI2693({ tier: 'big', attendance: 50000 })])); await x.b.close(); return r; })(),
  (async () => { const x = await apriSito(url); const w = await registra(x.p, `window.__CPM_NO_G2693=true;AudioMgr.enterMatch(77);AudioMgr.tifo({crowd:{}});`, 9000); await x.b.close(); return aMp3(w, path.join(OUT, 'solo-brusio.mp3')); })()]);
srv.close();
const L = B.t.log, S = B.s, vic = (b, j) => { let m = null, d = 9; for (const s of S) if (s[0] != null && Math.abs(s[0] - b) < d) { d = Math.abs(s[0] - b); m = s; } return d < 0.05 ? m[j] : null; };
const tipi = L.reduce((o, l) => (o[l[0]] = (o[l[0]] || 0) + 1, o), {});
ok('B pagina e file', B.ok && !B.errs.length && B.t.caricati === 12, `${B.t.caricati} file decodificati ${B.errs.join()}`);
/* [giro 3586] Antonio 02/01: la melodia dei cori generati sembrava la sigla di una serie. In campo niente melodia, la curva batte e grida «eh!» */
ok('B tamburi, mani e «eh!» suonano, nessuna melodia', (tipi.tamburo || 0) >= 20 && (tipi.mani || 0) >= 8 && (tipi.grido || 0) >= 6 && !tipi.coro && !tipi.pochi, JSON.stringify(tipi));
const fuori = L.filter(l => Math.abs((l[1] + (l[0] === 'mani' || l[0] === 'poche' ? 0.05 : 0) - B.t.t0) / B.t.q - l[2]) > 0.01); ok('B ogni colpo sulla griglia', L.length > 40 && !fuori.length, `${L.length} colpi, ${fuori.length} fuori`);
/* la mano si giudica sul colpo VISTO: l'orologio della scena toglie il ritardo dell'uscita; qui si usa la distanza dal minimo vicino (±60 ms) */
const giu = (b, js) => { let m = null; for (const s of S) if (s[0] != null && Math.abs(s[0] - b) < 0.16 && (s[1] || s[2])) for (const j of js) if (m == null || s[j] < m) m = s[j]; return m; };
const col = L.filter(l => l[0] === 'tamburo').map(l => giu(l[2], [3, 4])).filter(v => v != null), man = L.filter(l => l[0] === 'mani').map(l => giu(l[2], [5])).filter(v => v != null);
ok('B mano giu\' sul colpo', col.length > 15 && col.filter(v => v <= 0.15).length >= col.length * 0.95, `${col.filter(v => v <= 0.15).length}/${col.length}`);
ok('B mani unite sul battito', man.length > 5 && man.filter(v => v <= 0.15).length >= man.length * 0.95, `${man.filter(v => v <= 0.15).length}/${man.length}`);
ok('B mai due curve insieme, e la curva riposa', S.some(s => s[1]) && !S.some(s => s[1] && s[2]) && S.some(s => s[0] != null && !s[1] && !s[2]), `${S.length} campioni`);
const dopo = (e, a, b) => S.filter(s => s[0] != null && s[0] > e + a && s[0] < e + b);
ok('B dopo il gol tace, poi canta forte', B.ev.gol && dopo(B.ev.gol, 0.3, 2).every(s => !s[1] && s[9] === 0) && dopo(B.ev.gol, 16, 24).some(s => s[1] && s[6] >= 3), `gol al colpo ${B.ev.gol?.toFixed?.(1)}`);
ok('B gol subito: rispondono gli ospiti', B.ev.sub && dopo(B.ev.sub, 0.3, 8).every(s => !s[1]) && dopo(B.ev.sub, 8, 30).some(s => s[2]), `gol subito al colpo ${B.ev.sub?.toFixed?.(1)}`);
ok('B al fischio finale tutto liberato', B.t.on && !B.fine.on && B.fine.caricati === 0 && B.fine.vivi === 0, JSON.stringify({ on: B.fine.on, file: B.fine.caricati, vivi: B.fine.vivi }));
const taglia = (f, da, s) => { const o = f.replace('.mp3', `-${da}.wav`); execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(da), '-t', String(s), '-i', f, o]); const l = loud(o); fs.unlinkSync(o); return l; };
const br = taglia(N, 4, 5).lufs, cu = taglia(B.mp3, 19, 6).lufs, bo = taglia(B.mp3, 9.3, 2).lufs;
ok('B livello: si sente, sotto il boato', cu - br >= 3 && cu - br <= 9 && bo - cu >= 3, `brusio ${br} · curva ${cu} · boato ${bo} LUFS`);
const tc = C.t.log.reduce((o, l) => (o[l[0]] = 1, o), {}); ok('C piccola piazza: un tamburo solo', C.t.casa === 1 && C.t.ospiti === 0 && tc.solo && !tc.tamburo && !tc.coro, Object.keys(tc).join());
ok('D muto: il ritmo avanza', D.s.length > 100 && D.s.at(-1)[0] - D.s[0][0] > 10, `${(D.s.at(-1)?.[0] - D.s[0]?.[0]).toFixed(1)} colpi`);
ok('E quanti tamburi', JSON.stringify(D.z.map(z => z.casa)) === '[0,0,0,3,4]', JSON.stringify(D.z));
for (const [n, c, i] of st) console.log(`${c ? '✓' : '✗'} ${n} — ${i}`);
const ko = st.filter(s => !s[1]); console.log(`${ko.length ? 'ROSSO' : 'VERDE'} braccio ${ROSSO ? 'ROSSO (senza tifo)' : 'VERDE'}: ${ko.map(s => s[0]).join(' | ') || 'tutto a posto'}`); process.exit(ko.length ? 1 : 0);
