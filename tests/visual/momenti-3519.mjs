#!/usr/bin/env node
/* [giri 3518-3519 · PO-3745, PO-3746] GUARDIANO delle musiche al momento giusto — `npm run momenti-3519` (verde e rosso insieme, ~1 minuto). Vuole dist-web fresca.
   Antonio 28/12: «Nessuna canzone / musica triste» e «usali nei momenti giusti!».
   A. NIENTE BRANI TRISTI: ogni file di music/temi ha qui sotto il suo umore (dal titolo e dalla pagina dell'autore); un file nuovo senza riga = rosso. I tre brani tolti non
      tornano: ne' file, ne' registro, ne' crediti. Prova del rosso: gli stessi controlli con un brano triste aggiunto devono cadere.
   E. [giro 3586 · PO-3813] NESSUN BRANO LENTO (Antonio 02/01: «nel brindisi di Natale c'è una canzone che sembra di un funerale»): il titolo non basta, conta il ritmo misurato.
      Ogni musica del gioco ha i suoi colpi al secondo in RITMO; sotto 4,5, o scritta in SOLENNI, nessun tema, cerimonia o festa la puo' usare. Musica senza riga = rosso.
      Il brindisi di Natale si monta davvero. Rosso __CPM_NO_G3586: la tabella di prima, col pianoforte.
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
const ignoti = [...usa].filter(k => !BR[k] && !LUOGHI.has(k)); ok('B ogni scena chiede un tema che esiste', Object.keys(BR).length >= 9 && usa.has('presidente') && usa.has('sfida') && !ignoti.length && Object.values(BR).flat().every(f => f.includes('/') ? fs.existsSync(path.join(ROOT, 'assets/audio', f + '.ogg')) : file.includes(f)), ignoti.join());
/* colpi al secondo: attacchi nel suono (flusso dello spettro, soglia mobile), misura del 2/1/2027 su tutto il file ogg */
const RITMO = { 'awards/fanfara-1': 6.1, 'awards/trionfo': 6.5, 'career/avventura-loop': 6.2, 'ceremony/cacciatori-di-tempeste': 1.7, 'ceremony/il-mondo-e-nostro': 5.7, 'ceremony/inno-centrocampo': 2.3, 'menu/3584-tutti-in-campo': 4.5, 'menu/429-a-orchestra': 5.8,
  'menu/429-b-elettronica': 7.3, 'menu/429-c-stadio': 6.5, 'menu/spiaggia-loop': 4.8, 'temi/2696-bonghi': 7.9, 'temi/2696-presidente': 2.2, 'temi/2696-riscossa': 7.8, 'temi/2696-sfida': 2.7, 'temi/2696-tenera': 3.0, 'temi/2696-terrazza': 7.3, 'temi/2696-vigilia-b': 5.4,
  'temi/2696-vigilia-c': 5.2, 'temi/2696-vigilia': 4.6, 'temi/2696-vita-b': 4.8, 'temi/2696-vita': 4.0, 'temi/2696-vittoria-b': 1.8, 'temi/2696-vittoria': 5.5 };
const SOLENNI = ['temi/2696-vigilia'], SCELTI = ['ceremony/cacciatori-di-tempeste'/* Antonio 21/11, serata di presentazione */, 'ceremony/inno-centrocampo'/* l'inno, 9 secondi */];
const lento = k => !SCELTI.includes(k) && (!(RITMO[k] >= 4.5) || SOLENNI.includes(k)), nome = f => f.includes('/') ? f.replace(/^music\//, '') : 'temi/2696-' + f;
const MUS = path.join(ROOT, 'assets/audio/music'), tutte = fs.readdirSync(MUS).flatMap(d => fs.readdirSync(path.join(MUS, d)).map(f => d + '/' + f.replace(/\.(ogg|mp3)$/, '')));
const senza = [...new Set(tutte)].filter(k => !RITMO[k]), codice = tutto.replace(/\/\*[\s\S]*?\*\//g, ''), lenti = (B, T) => [...Object.entries(B).flatMap(([k, L]) => L.filter(f => lento(nome(f))).map(f => k + ':' + f)), ...[...T.matchAll(/['"]music\/([a-z]+\/[\w-]+)['"]/g)].map(m => m[1]).filter(k => k !== 'temi/2696-'/* il prefisso dei temi */ && !/429-a-orchestra/.test(k)).filter(lento)];
ok('E ogni musica ha il suo ritmo misurato', !senza.length, senza.join()); ok('E nessuna scena usa un brano lento o solenne', Object.keys(BR).length >= 9 && !lenti(BR, codice).length, lenti(BR, codice).join());
ok('E · il rosso si vede', lenti({ ...BR, tenera: ['tenera'] }, codice).length === 1 && lenti(BR, codice + "'music/temi/2696-sfida'").length === 1);
const inf = src.find(s => s.includes('function InfermeriaScena1018')) || '', pi = inf.indexOf('function InfermeriaScena1018'); ok('B infortunio: solo i suoni del posto', pi > 0 && /useScena3513\(inf\?'infermeria':null,inf&&inf\.tipo==='visita'\?'vita':null\)/.test(inf.slice(pi, pi + 6000)) && !/useTema2696\(inf/.test(inf));
ok('B nessuna sigla di retrocessione', !/(useMomento3514|AudioMgr\.(play|momento))\([^)]*season\.relegation/.test(tutto));
const AVVISI = [['🏆🏆 HAI VINTO LA COPPA NAZIONALE! Straordinario!', 'career.trophy'], ['🏆🌍 Europeo VINTO! Italia CAMPIONI!', 'career.trophy'], ['🏆 Coppa · Finale: 🏆 COPPA VINTA (sim.) vs X', 'career.trophy'], ['🏆 In SEMIFINALE KEC!', 'notify.pos'],
  ['🏆 Coppa · Quarti (sim): 2–1 vs X — ✅ PASSA', 'notify.pos'], ['🏆 Coppa · Quarti: ❌ ELIMINATO vs X', 'notify.neg'], ['Il campionato riprende sabato', 'notify.info'], ['Hai recuperato dall\'infortunio!', 'notify.pos'], ['Sei infortunato!', 'notify.neg'],
  ['🎯 RECORD PERSONALE! 20 gol in una stagione!', 'career.record'], ['❌ Il club respinge la cessione', 'notify.neg'], ['✅ Contratto firmato', 'notify.pos']];
const STAGIONE = ['riunione', 'vigilia', 'sconfitta', 'vita', 'riunione', 'vigilia', 'vittoria', 'sfida', 'sconfitta', 'sfida', 'vita', 'vittoria', 'addio'];
async function natale(rosso) {
  const { srv, url } = sito(), { b, p } = await apriSito(url, { extra: rosso ? () => { window.__CPM_NO_G3586 = true; } : null });
  try { return await p.evaluate(async () => { const w = t => new Promise(r => setTimeout(r, t)), e = document.createElement('div'); document.body.appendChild(e); AudioMgr.scene('loading'); const r = ReactDOM.createRoot(e), F = (0, eval)('DiscorsoStage2588');
    r.render(React.createElement(F, { club: CLUBS[0], avatarId: 3, heroNum: 9, heroName: 'Marco Prova', compagni: [], mister: { name: 'Carlo Bruni' }, trofei: [], dati: { tipo: 'natale', luogo: 'club', vr: 0, testata: 'Brindisi', chi: 'presidente', frase1: 'Buone feste.', frase2: 'A gennaio.', brindisi: 'Auguri' } }));
    for (let i = 0; i < 150 && !__CPM_TEMA2696().suona; i++) await w(200); const s = __CPM_TEMA2696(); r.unmount(); await w(600); return { file: s.suona ? s.file : null, dopo: __CPM_TEMA2696().suona }; }); } finally { await b.close(); srv.close(); }
}
async function braccio(rosso) {
  const { srv, url } = sito(), { b, p, errs } = await apriSito(url, { extra: rosso ? () => { window.__CPM_NO_G3519 = true; } : null }), L = [];
  const avv = {};
  try { for (const [m] of AVVISI) { avv[m] = await p.evaluate(async m => { const c = () => ({ ...__CPM_AUDIO149().plays }), a = c(); AudioMgr.notifyCue(m); await new Promise(r => setTimeout(r, 550)); const b = c(); return ['career.trophy', 'career.record', 'notify.neg', 'notify.pos', 'notify.info'].find(k => (b[k] || 0) > (a[k] || 0)) || null; }, m); }
    await p.evaluate(() => AudioMgr.scene('loading')); for (const k of STAGIONE) { await p.evaluate(k => AudioMgr.tema(k, true), k); await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: 15000 }).catch(() => {});
    L.push(await p.evaluate(() => { const s = __CPM_TEMA2696(); return s.suona ? s.file : null; })); await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(250); } } finally { await b.close(); srv.close(); } return { L, errs, avv };
}
const nv = await natale(false), nr = await natale(true); ok('E brindisi di Natale: brano di festa, poi silenzio', nv.file && !lento(nome(nv.file)) && UMORE[nv.file] !== 'grinta' && !nv.dopo, JSON.stringify(nv)); ok('E · brindisi, il rosso si vede', nr.file === 'tenera', JSON.stringify(nr));
const [v, r] = await Promise.all([braccio(false), braccio(true)]), C = x => x.L.every((f, i) => f && f !== x.L[i - 1]) && x.L.every((f, i) => STAGIONE[i] !== 'sconfitta' || (UMORE[f] !== 'festa' && UMORE[f] !== 'sereno'));
ok('C mai lo stesso brano due volte di seguito, mai festa dopo una sconfitta', C(v), v.L.join(' · ')); ok('C · il rosso si vede', !C(r), r.L.join(' · ')); const D = x => AVVISI.filter(([m, k]) => x.avv[m] !== k).map(([m]) => `${m} → ${x.avv[m]}`); ok('D ogni avviso ha il suono della sua notizia', !D(v).length, D(v).join(' | ')); ok('D · il rosso si vede', D(r).length >= 3, D(r).join(' | '));
ok('pagine senza errori', ![...v.errs, ...r.errs].length, [...v.errs, ...r.errs].join());
st.forEach(([n, o, i]) => console.log((o ? '✓ ' : '✗ ') + n + (i ? ' — ' + i : ''))); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO momenti-3519: ${male} su ${st.length}` : `VERDE momenti-3519: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
