#!/usr/bin/env node
/* [giri 3518-3519 · PO-3745, PO-3746] GUARDIANO delle musiche al momento giusto — `npm run momenti-3519` (verde e rosso insieme, ~1 minuto). Vuole dist-web fresca.
   Antonio 28/12: «Nessuna canzone / musica triste» e «usali nei momenti giusti!».
   A. NIENTE BRANI TRISTI: ogni file di music/temi ha qui sotto il suo umore (dal titolo e dalla pagina dell'autore); un file nuovo senza riga = rosso. I tre brani tolti non
      tornano: ne' file, ne' registro, ne' crediti. Prova del rosso: gli stessi controlli con un brano triste aggiunto devono cadere.
   B. OGNI SCENA chiede un tema che esiste; infortunio senza musica; nessuna sigla di retrocessione.
   D. AVVISI: fanfara solo a trofeo vinto, suono negativo solo per le cattive notizie (12 avvisi veri).
   C. UNA STAGIONE DI FILA (riunione, prepartita, fine partita, vita, rientro): mai lo stesso brano due volte di seguito; dopo una sconfitta mai il brano di chi vince.
      Rosso __CPM_NO_G3519: riunione e prepartita con gli stessi tamburi. */
import fs from 'node:fs'; import path from 'node:path';
import { sito, apriSito, sleep, ROOT } from './lib/audio-172.mjs';
const UMORE = { vigilia: 'solenne', 'vigilia-b': 'tamburi', 'vigilia-c': 'tamburi', vittoria: 'festa', 'vittoria-b': 'festa', riscossa: 'grinta', terrazza: 'sereno', bonghi: 'festa', sfida: 'grinta', vita: 'sereno', 'vita-b': 'sereno', presidente: 'neutro', tenera: 'sereno' };
const VIA = ['Sad Orchestral Theme', 'A New Start', 'positive melancholy', 'Generic trailer music'/* giro 3520: «più grintoso» */], leggi = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), st = [], ok = (n, c, i = '') => st.push([n, !!c, i]);
const src = fs.readdirSync(path.join(ROOT, 'src')).filter(f => /\.jsx$/.test(f)).map(f => leggi('src/' + f)), tutto = src.join('\n'), reg = leggi('assets/audio/LICENZE.json');
const file = [...new Set(fs.readdirSync(path.join(ROOT, 'assets/audio/music/temi')).map(f => f.replace(/^2696-|\.(ogg|mp3)$/g, '')))];
const tristi = (F, T) => [...F.filter(k => !UMORE[k]), ...VIA.filter(v => T.includes(`«${v}`) && /\{n:"«/.test(T) && T.includes(`{n:"«${v}`) || T.includes(`"titolo": "${v}`))];
ok('A nessun brano triste nei file, nel registro e nei crediti', !tristi(file, tutto + reg).length, tristi(file, tutto + reg).join()); ok('A · il rosso si vede', tristi([...file, 'ricordo'], tutto + reg).length === 1 && tristi(file, reg + '"titolo": "Sad Orchestral Theme"').length === 1);
const tab = /const BRANI96=(\{[\s\S]*?\});/.exec(tutto), BR = tab ? (0, eval)('(' + tab[1] + ')') : {}, usa = new Set();
for (const m of tutto.matchAll(/(?:useTema2696|useScena3513|setTema96)\(([^;]*?)\);/g)) for (const q of m[1].matchAll(/[?:,(]\s*["']([a-z]+)["']|^["']([a-z]+)["']/g)) usa.add(q[1] || q[2]);
const LUOGHI = new Set(['ufficio', 'infermeria', 'palestra', 'casa', 'strada', 'gente', 'campo', 'cortile', 'contesta', 'stadio', 'sala', 'matrimonio', 'nascita', 'pallone', 'murale', 'inv', 'mental', 'natale', 'rinnovo', 'dashboard', 'giu', 'cosi', 'casamare']);
const ignoti = [...usa].filter(k => !BR[k] && !LUOGHI.has(k)); ok('B ogni scena chiede un tema che esiste', Object.keys(BR).length >= 9 && usa.has('presidente') && usa.has('sfida') && !ignoti.length && Object.values(BR).flat().every(f => file.includes(f)), ignoti.join());
const inf = src.find(s => s.includes('function InfermeriaScena1018')) || '', pi = inf.indexOf('function InfermeriaScena1018'); ok('B infortunio: solo i suoni del posto', pi > 0 && /useScena3513\(inf\?'infermeria':null,inf&&inf\.tipo==='visita'\?'vita':null\)/.test(inf.slice(pi, pi + 6000)) && !/useTema2696\(inf/.test(inf));
ok('B nessuna sigla di retrocessione', !/(useMomento3514|AudioMgr\.(play|momento))\([^)]*season\.relegation/.test(tutto));
const AVVISI = [['🏆🏆 HAI VINTO LA COPPA NAZIONALE! Straordinario!', 'career.trophy'], ['🏆🌍 Europeo VINTO! Italia CAMPIONI!', 'career.trophy'], ['🏆 Coppa · Finale: 🏆 COPPA VINTA (sim.) vs X', 'career.trophy'], ['🏆 In SEMIFINALE KEC!', 'notify.pos'],
  ['🏆 Coppa · Quarti (sim): 2–1 vs X — ✅ PASSA', 'notify.pos'], ['🏆 Coppa · Quarti: ❌ ELIMINATO vs X', 'notify.neg'], ['Il campionato riprende sabato', 'notify.info'], ['Hai recuperato dall\'infortunio!', 'notify.pos'], ['Sei infortunato!', 'notify.neg'],
  ['🎯 RECORD PERSONALE! 20 gol in una stagione!', 'career.record'], ['❌ Il club respinge la cessione', 'notify.neg'], ['✅ Contratto firmato', 'notify.pos']];
const STAGIONE = ['riunione', 'vigilia', 'sconfitta', 'vita', 'riunione', 'vigilia', 'vittoria', 'sfida', 'sconfitta', 'sfida', 'vita', 'vittoria', 'addio'];
async function braccio(rosso) {
  const { srv, url } = sito(), { b, p, errs } = await apriSito(url, { extra: rosso ? () => { window.__CPM_NO_G3519 = true; } : null }), L = [];
  const avv = {};
  try { for (const [m] of AVVISI) { avv[m] = await p.evaluate(async m => { const c = () => ({ ...__CPM_AUDIO149().plays }), a = c(); AudioMgr.notifyCue(m); await new Promise(r => setTimeout(r, 550)); const b = c(); return ['career.trophy', 'career.record', 'notify.neg', 'notify.pos', 'notify.info'].find(k => (b[k] || 0) > (a[k] || 0)) || null; }, m); }
    await p.evaluate(() => AudioMgr.scene('loading')); for (const k of STAGIONE) { await p.evaluate(k => AudioMgr.tema(k, true), k); await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: 15000 }).catch(() => {});
    L.push(await p.evaluate(() => { const s = __CPM_TEMA2696(); return s.suona ? s.file : null; })); await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(250); } } finally { await b.close(); srv.close(); } return { L, errs, avv };
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]), C = x => x.L.every((f, i) => f && f !== x.L[i - 1]) && x.L.every((f, i) => STAGIONE[i] !== 'sconfitta' || (UMORE[f] !== 'festa' && UMORE[f] !== 'sereno'));
ok('C mai lo stesso brano due volte di seguito, mai festa dopo una sconfitta', C(v), v.L.join(' · ')); ok('C · il rosso si vede', !C(r), r.L.join(' · ')); const D = x => AVVISI.filter(([m, k]) => x.avv[m] !== k).map(([m]) => `${m} → ${x.avv[m]}`); ok('D ogni avviso ha il suono della sua notizia', !D(v).length, D(v).join(' | ')); ok('D · il rosso si vede', D(r).length >= 3, D(r).join(' | '));
ok('pagine senza errori', ![...v.errs, ...r.errs].length, [...v.errs, ...r.errs].join());
st.forEach(([n, o, i]) => console.log((o ? '✓ ' : '✗ ') + n + (i ? ' — ' + i : ''))); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO momenti-3519: ${male} su ${st.length}` : `VERDE momenti-3519: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
