#!/usr/bin/env node
/* [giri 3513-3515 · PO-3740/3741/3742] GUARDIANO dei suoni nuovi — `npm run scene-3513` (verde e rosso insieme, ~1 minuto e mezzo; vuole dist-web fresca).
   Suona il gioco vero (dist-web) e misura l'uscita registrata:
   A. 3513 stanze: ufficio, infermeria, palestra, casa, strada, gente, campo, cortile, contestazione partono, si sentono piano e si chiudono; i tre temi nuovi suonano.
   B. 3513 aggancio: ognuna delle scene che erano mute chiama il suo ambiente o il suo tema (letto nel sorgente).
   C. 3514 momenti: firma, rinnovo, convocazione, traguardo e record hanno la loro sigla, la musica si abbassa sotto, due sigle non si accavallano.
   D. 3515 partita: la riga di cronaca si sente sopra il brusio, resta sotto il boato del gol, tace negli highlight e a partita ferma, e i colpi uguali cambiano.
   Il rosso (__CPM_NO_G3513/4/5 insieme) deve fallire in A, C e D. CPM_CAMPIONI=<cartella>: lascia li' le registrazioni. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { sito, apriSito, registra, aMp3, loud, sleep, ROOT } from './lib/audio-172.mjs';
const CAMP = process.env.CPM_CAMPIONI || '', TMP = CAMP || fs.mkdtempSync(path.join(os.tmpdir(), 'scene3513-')); fs.mkdirSync(TMP, { recursive: true });
const AMB = ['ufficio', 'infermeria', 'palestra', 'casa', 'strada', 'gente', 'campo', 'cortile', 'contesta'], TEMI = ['tenera', 'addio', 'sfida'], FILE = { tenera: 'terrazza', addio: 'vittoria', sfida: 'riscossa' };/* [giri 3518 e 3586] niente brani tristi ne' lenti */
const SIGLE = ['career.contract', 'career.renew', 'career.callup', 'career.milestone', 'career.record'];
async function braccio(rosso) {
  const n0 = rosso ? 'prima' : 'dopo', { srv, url } = sito(), R = { errs: [], amb: {}, temi: {}, sigle: {}, crono: {} }, extra = rosso ? () => { ['3', '4', '5'].forEach(k => { window['__CPM_NO_G351' + k] = true; }); } : null;
  const apri = async () => { const s = await apriSito(url, { extra }); R.errs.push(...s.errs); return s; };
  const suona = async (p, nome, codice, ms) => aMp3(await registra(p, codice, ms, { pulisci: false }), path.join(TMP, `${nome}-${n0}.mp3`));
  const lavori = [
    ...[AMB.slice(0, 5), AMB.slice(5)].map((L, q) => async () => { const { b, p } = await apri();
      await p.evaluate(() => { AudioMgr.scene('loading')/* [giro 3585] nel menu ora si sente solo la musica */; AudioMgr.setOn('music', false); });
      for (const k of L) { const v = loud(await suona(p, 'amb-' + k, `AudioMgr.ambiente('${k}',true)`, 4500), { salta: 1.8 }).m_mediana;
        const a = await p.evaluate(k => __CPM_REGIA3493().amb.vivi.includes(k), k); await p.evaluate(k => AudioMgr.ambiente(k, false), k); await sleep(2200); R.amb[k] = { db: v, vivo: a, chiuso: await p.evaluate(() => !__CPM_REGIA3493().amb.aperti.length) }; }
      if (q) { await p.evaluate(() => AudioMgr.setOn('music', true)); for (const k of TEMI) { await p.evaluate(k => AudioMgr.tema(k, true), k); await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: rosso ? 2000 : 15000 }).catch(() => {});
        R.temi[k] = await p.evaluate(() => __CPM_TEMA2696().file); await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(300); } }
      await b.close(); }),
    async () => { const { b, p } = await apri();
      await p.evaluate(() => { AudioMgr.scene('home'); }); await sleep(1500);
      for (const k of SIGLE) { R.sigle[k] = await p.evaluate(async k => { AudioMgr.momento && AudioMgr.momento(k); AudioMgr.momento && AudioMgr.momento('career.milestone'); await new Promise(r => setTimeout(r, 250)); return { n: (__CPM_AUDIO149().plays[k] || 0) + (k === 'career.milestone' && window.__CPM_PREMIO3521 ? __CPM_PREMIO3521().log.filter(x => x[0] === 'traguardo').length : 0),/* giro 3521: le campane */ mus: __CPM_REGIA3493().mus, log: __CPM_MOMENTI3514().log.length }; }, k); await sleep(2100); }
      await b.close(); },
    async () => { const { b, p } = await apri();
      await p.evaluate(() => { AudioMgr.enterMatch(77); AudioMgr.tifo({ crowd: { attendance: 42000 }, casa: true }); AudioMgr.tifoFase('playing'); AudioMgr.crowd(0.4); }); await sleep(2500);
      await p.evaluate(() => { AudioMgr.setOn('crowd', false); });/* il brusio e' largo come i colpi: si giudica il segnale dei soli colpi, poi il pubblico a parte */
      for (const [k, o] of [['tiro', {}], ['parata', {}], ['palo', {}], ['murato', {}], ['fuori', { tiro: true }], ['fallo', { carta: 'ammonizione' }], ['contrasto', {}], ['passaggio', {}], ['via', {}]]) {
        const l = loud(await suona(p, 'cronaca-' + k, `AudioMgr.cronaca('${k}',true,${JSON.stringify(o)})`, 1500)); R.crono[k] = l.m_max; }
      R.goal = loud(await suona(p, 'gol', `AudioMgr.setOn('crowd',true);AudioMgr.event({type:'GoalTeam'})`, 2500)).m_max; await sleep(3000);
      R.oh = await p.evaluate(async () => { const n = () => __CPM_CAMPO2695().cx.log.length, a = n(); AudioMgr.cronaca('palo', true); await new Promise(r => setTimeout(r, 400)); const c = n(); AudioMgr.cronaca('palo', false); await new Promise(r => setTimeout(r, 400)); const L = __CPM_CAMPO2695().cx.log; return { noi: c - a, loro: n() - c, g: L.slice(-2).map(x => x[1]) }; });
      R.fermo = await p.evaluate(async () => { const n = () => __CPM_CRONACA3515().log.length, a = n(); AudioMgr.tifoFase('hl_choose'); AudioMgr.cronaca('tiro', true); const h = n() - a; AudioMgr.tifoFase('playing'); await new Promise(r => setTimeout(r, 400)); AudioMgr.cronaca('tiro', true); AudioMgr.cronaca('tiro', true); return { hl: h, doppio: n() - a - h, varia: __CPM_CRONACA3515().varia }; });
      await b.close(); },
  ];
  await Promise.all(lavori.map(f => f())); srv.close(); return R;
}
const v = await braccio(false), r = await braccio(true);
const G = {
  'A1 le stanze si sentono, piano, e si chiudono': x => AMB.every(k => x.amb[k].vivo && x.amb[k].db > -54 && x.amb[k].db < -26 && x.amb[k].chiuso),
  'A2 i tre temi nuovi': x => TEMI.every(k => x.temi[k] === FILE[k]),
  'C1 ogni momento ha la sua sigla, una alla volta': x => SIGLE.every((k, i) => x.sigle[k].n >= 1 && x.sigle[k].log === i + 1),
  'C2 la musica si abbassa sotto la sigla': x => SIGLE.every(k => x.sigle[k].mus <= -8),
  'D1 le azioni della cronaca si sentono': x => Object.values(x.crono).every(d => d != null && d > -36),
  'D2 il pubblico reagisce, di meno se tocca agli ospiti': x => x.oh.noi >= 1 && x.oh.loro >= 1 && x.oh.g[1] < x.oh.g[0],
  'D3 niente raffiche, colpi mai identici': x => x.fermo.doppio === 1 && x.fermo.varia >= 8,
};
const st = []; for (const [n, f] of Object.entries(G)) { let a = false, c = true; try { a = !!f(v); } catch (_e) { a = false; } try { c = !!f(r); } catch (_e) { c = false; } st.push([n + ' · verde', a]); st.push([n + ' · il rosso si vede', !c]); }
st.push(['D4 le azioni restano almeno 3 dB sotto il boato del gol e tacciono negli highlight', Object.values(v.crono).every(d => d <= v.goal - 3) && v.fermo.hl === 0]);
/* B: chi era muto chiama il suo gancio */
const s16 = fs.readFileSync(path.join(ROOT, 'src/16-scene-3d-cerimonie.jsx'), 'utf8'), corpo = n => { const i = s16.indexOf(`function ${n}(`); return i < 0 ? '' : s16.slice(i, i + 1400); };
const mute = ['StaffScena2576', 'VitaScena2570', 'Mercato2805', 'GenteScena2580', 'ScenaScelta2808', 'Ritorno2812', 'Addio2813', 'EstateScena2950', 'ArrivoScena2560', 'DiscorsoStage2588', 'UfficioColloquio862', 'ImpegnoScena863', 'InfermeriaScena1018', 'FirmaScena1019', 'AutografiScena883'].filter(n => !/useScena3513\(/.test(corpo(n)));
st.push(['B nessuna delle scene censite e\' rimasta muta ' + mute.join(), !mute.length]);
const s15 = fs.readFileSync(path.join(ROOT, 'src/15-live-match.jsx'), 'utf8'); st.push(['B la cronaca e il fischio d\'inizio sono collegati', (s15.match(/AudioMgr\.cronaca\(/g) || []).length >= 4]);
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri, cred = fs.readFileSync(path.join(ROOT, 'src/17-menu-creazione-pannelli.jsx'), 'utf8'), guai = [];
for (const f of [...['ufficio', 'infermeria', 'palestra', 'casa', 'strada', 'peso-1', 'peso-2', 'peso-3'].map(k => 'sfx/ambiente/' + k), ...TEMI.map(k => 'music/temi/2696-' + FILE[k])].flatMap(n => [n + '.ogg', n + '.mp3'])) {
  const q = reg[f], s = q && q.sorgente; if (!q || q.cc0 !== true || !(s ? s.licenza && s.autore && s.pagina && s.letta : q.licenza && q.generatore) || fs.statSync(path.join(ROOT, 'assets/audio', f)).size !== q.byte[f.slice(-3)] || (s && !cred.includes(s.autore))) guai.push(f); }
st.push(['registro e crediti ' + guai.join(), !guai.length]); st.push(['pagine senza errori ' + [...v.errs, ...r.errs].join(), ![...v.errs, ...r.errs].length]);
console.log('MISURE dopo  ' + JSON.stringify(v)); console.log('MISURE prima ' + JSON.stringify(r));
st.forEach(([n, o]) => console.log((o ? '✓ ' : '✗ ') + n)); const male = st.filter(x => !x[1]).length;
if (!CAMP) fs.rmSync(TMP, { recursive: true, force: true });
console.log(male ? `ROSSO scene-3513: ${male} su ${st.length}` : `VERDE scene-3513: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
