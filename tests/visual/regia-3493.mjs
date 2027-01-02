#!/usr/bin/env node
/* [giri 3493-3497 · PO-3720/3721/3722/3723/3724] GUARDIANO della regia dei suoni — `npm run regia-3493` (verde e rosso insieme, pagine nuove, ~2 minuti).
   Suona il gioco vero (dist-web) e misura l'uscita registrata:
   A. 3493 pause: gli eventi arrivati mentre il gioco e' fermo non scoppiano tutti insieme al ritorno; fermato dal telefono riparte da solo;
      la musica spenta e riaccesa torna subito; sotto l'inno e la fanfara il resto si abbassa; negli spogliatoi lo stadio e' oltre il muro.
   B. 3494 ambienti: ognuno parte da solo, si sente, sta sotto il pubblico e i suoni del campo, e chiudendolo tace e libera la memoria.
   C. 3495 spazio: il colpo esce dal lato del pallone, il pubblico e' diverso fra destra e sinistra.
   D. 3496 musiche: aperto due volte, un tema porta due brani diversi, tutti nel registro con licenza e autore.
   Il rosso (__CPM_NO_G3493/4/5/6 insieme) deve fallire in OGNI sezione. CPM_CAMPIONI=<cartella>: lascia li' le registrazioni. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { sito, apriSito, registra, aMp3, loud, sleep, ROOT } from './lib/audio-172.mjs';
const CAMP = process.env.CPM_CAMPIONI || '', TMP = CAMP || fs.mkdtempSync(path.join(os.tmpdir(), 'regia3493-')); fs.mkdirSync(TMP, { recursive: true });
const AMB = ['pioggia', 'temporale', 'vento', 'mare', 'prato', 'sera', 'pullman', 'aereo', 'sala', 'stadio'];
/* campioni stereo a 48 kHz del pezzo registrato */
function canali(f, da = 0) {
  const b = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(da), '-i', f, '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], { maxBuffer: 1 << 28 });
  const x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~7))); let l = 0, r = 0, lr = 0; for (let i = 0; i < x.length; i += 2) { l += x[i] * x[i]; r += x[i + 1] * x[i + 1]; lr += x[i] * x[i + 1]; }
  return { diff: +(10 * Math.log10((l + 1e-12) / (r + 1e-12))).toFixed(1), cor: +(lr / Math.sqrt(l * r + 1e-18)).toFixed(3) };
}
async function braccio(rosso) {
  const n0 = rosso ? 'prima' : 'dopo', { srv, url } = sito(), R = {}, extra = rosso ? () => { ['3', '4', '5', '6', '7'].forEach(k => { window['__CPM_NO_G349' + k] = true; }); } : null;
  const apri = async () => { const s = await apriSito(url, { extra }); R.errs = [...(R.errs || []), ...s.errs]; return s; };
  const suona = async (p, nome, codice, ms, opz) => { const f = aMp3(await registra(p, codice, ms, opz), path.join(TMP, `${nome}-${n0}.mp3`)); return f; };
  const partita = 'AudioMgr.enterMatch(77);AudioMgr.tifo({crowd:{attendance:42000},casa:true});AudioMgr.tifoFase("playing");AudioMgr.crowd(0.5);';
  const lavori = [
    async () => { const { b, p } = await apri();/* A */
      R.colpo = loud(await suona(p, 'colpo', 'AudioMgr.play("crowd.roar")', 2500)).m_max;
      R.pausa = loud(await suona(p, 'pausa', `AudioMgr.setSuspended(true);['crowd.roar','crowd.ohh','ball.post','crowd.boo','crowd.cheer','ref.goal'].forEach((k,i)=>setTimeout(()=>AudioMgr.play(k),300+i*150));setTimeout(()=>AudioMgr.setSuspended(false),2000)`, 5000)).m_max;
      R.telefonata = await p.evaluate(async () => { const c = window.__REC_CTX; await c.suspend(); await new Promise(r => setTimeout(r, 1500)); const s = c.state; if (s !== 'running') await c.resume(); return s; });
      R.riaccesa = await p.evaluate(async () => { AudioMgr.setOn('music', false); AudioMgr.ceremony('premiazioni'); await new Promise(r => setTimeout(r, 1500)); AudioMgr.setOn('music', true); return 1; }) && loud(await suona(p, 'riaccesa', '1', 2500, { pulisci: false })).m_max;
      R.fanfara = await p.evaluate(async () => { AudioMgr.play('career.trophy'); await new Promise(r => setTimeout(r, 200)); const v = __CPM_REGIA3493().mus; AudioMgr.ceremony(null); return v; });
      await b.close(); },
    async () => { const { b, p } = await apri();
      await p.evaluate(c => (0, eval)(c), partita); await sleep(2500); R.campo = loud(await suona(p, 'campo', '1', 5000, { pulisci: false })).m_mediana;
      await p.evaluate(() => AudioMgr.tifoFase('matchday')); await sleep(2000); R.dentro = loud(await suona(p, 'dentro', '1', 4000, { pulisci: false })).m_mediana;
      await p.evaluate(() => { AudioMgr.tifoFase('playing'); AudioMgr.ambiente('spogliatoio', true); }); await sleep(2000); R.spogliatoio = loud(await suona(p, 'spogliatoio', '1', 3000, { pulisci: false })).m_mediana;
      await p.evaluate(() => { AudioMgr.ambiente('spogliatoio', false); AudioMgr.inno(true); }); await sleep(900); R.inno = await p.evaluate(() => { const v = __CPM_REGIA3493().crowd; AudioMgr.inno(false); return v; });
      /* C */ await sleep(2500); R.letto = canali(await suona(p, 'letto', '1', 5000, { pulisci: false }));
      await b.close(); },
    async () => { const { b, p } = await apri();
      for (const [k, x] of [['sinistra', -1], ['destra', 1]]) R[k] = canali(await suona(p, k, `AudioMgr.enterMatch(77);AudioMgr.hushMatch();AudioMgr.setOn('crowd',false);if(AudioMgr.dove)AudioMgr.dove(()=>${x});for(let i=0;i<5;i++)setTimeout(()=>AudioMgr.campo('compagno'),i*400)`, 2600)).diff;
      /* D */ R.temi = {}; for (const k of ['riunione', 'notte']) { await p.evaluate(k => AudioMgr.tema(k, true), k); await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: rosso ? 2500 : 15000 }).catch(() => {}); R[k] = await p.evaluate(() => { const s = __CPM_TEMA2696(); return s.suona ? s.file : null; }); await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(300); }
        for (const k of ['vigilia', 'vittoria', 'sconfitta', 'vita']) { R.temi[k] = []; for (let i = 0; i < 2; i++) { await p.evaluate(k => AudioMgr.tema(k, true), k);
        await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: 15000 }).catch(() => {}); R.temi[k].push(await p.evaluate(() => { const s = __CPM_TEMA2696(); return s.suona ? s.file || 'uno' : null; }));
        await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(300); } }
      await b.close(); },
    ...[AMB.slice(0, 5), AMB.slice(5)].map(L => async () => { const { b, p } = await apri();/* B */ R.amb = R.amb || {};
      await p.evaluate(() => { AudioMgr.scene('loading')/* [giro 3585] nel menu ora si sente solo la musica */; AudioMgr.setOn('music', false); });
      for (const k of L) { const v = loud(await suona(p, 'amb-' + k, `AudioMgr.ambiente('${k}',true)`, 4500, { pulisci: false }), { salta: 1.8 }).m_mediana;
        await p.evaluate(k => AudioMgr.ambiente(k, false), k); await sleep(2200); const a = await p.evaluate(() => __CPM_REGIA3493().amb); R.amb[k] = { db: v, chiuso: !a.aperti.length }; }
      await b.close(); }),
  ];
  for (let i = 0; i < lavori.length; i += 5) await Promise.all(lavori.slice(i, i + 5).map(f => f()));
  srv.close(); return R;
}
const v = await braccio(false), r = await braccio(true);
const G = {
  'A1 ritorno dalla pausa senza scoppio': x => x.pausa == null || x.pausa <= x.colpo - 3,
  'A2 fermato dal telefono riparte da solo': x => x.telefonata === 'running',
  'A3 musica riaccesa si sente subito': x => x.riaccesa != null && x.riaccesa > -45,
  'A4 fanfara e inno davanti al resto': x => x.fanfara <= -8 && x.inno <= -6,
  'A5 negli spogliatoi lo stadio e\' lontano': x => x.dentro <= x.campo - 5 && x.spogliatoio <= x.campo - 5,
  'B ambienti: si sentono e si chiudono': x => AMB.every(k => x.amb[k].db != null && x.amb[k].db > -52 && x.amb[k].db < -24 && x.amb[k].chiuso),
  'C1 il colpo esce dal lato del pallone': x => x.sinistra >= 3 && x.destra <= -3,
  'C2 pubblico largo': x => x.letto.cor < 0.8,
  'D temi a turno': x => Object.values(x.temi).every(l => l[0] && l[1] && l[0] !== l[1]),
  'D2 vigilia coi tamburi, diversi da quelli della riunione appena sentita': x => x.temi.vigilia[0] === 'vigilia-b' && x.temi.vigilia[1] === 'vigilia-c'/* [giro 3586] prima si sente «notte», ora coi tamburi vigilia-c */,
  'D3 riunione coi tamburi, notte con gli altri tamburi'/* [giro 3586] via il brano solenne */: x => x.riunione === 'vigilia-b' && x.notte === 'vigilia-c',
};
const st = []; for (const [n, f] of Object.entries(G)) { let a = false, c = true; try { a = f(v); } catch (e) { a = false; } try { c = f(r); } catch (_e) { c = false; } st.push([n + ' · verde', a]); st.push([n + ' · il rosso si vede', !c]); }
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri, cred = fs.readFileSync(path.join(ROOT, 'src/17-menu-creazione-pannelli.jsx'), 'utf8'), guai = [];
const DIRA = path.join(ROOT, 'assets/audio/sfx/ambiente'); for (const f of [...fs.readdirSync(DIRA).map(f => 'sfx/ambiente/' + f), ...['vigilia-b', 'vigilia-c', 'vittoria-b', 'vita-b'].flatMap(k => ['ogg', 'mp3'].map(e => `music/temi/2696-${k}.${e}`))]) {
  const q = reg[f], s = q && q.sorgente; if (!q || q.cc0 !== true || !(s ? s.licenza && s.autore : q.licenza && q.generatore) || fs.statSync(path.join(ROOT, 'assets/audio', f)).size !== q.byte[f.slice(-3)]) guai.push(f); else if (/temi/.test(f) && !cred.includes(`«${q.titolo}»`)) guai.push(f + ' crediti'); }
st.push(['registro e crediti ' + guai.join(), !guai.length]); st.push(['pagine senza errori ' + [...v.errs, ...r.errs].join(), ![...v.errs, ...r.errs].length]);
console.log('MISURE dopo  ' + JSON.stringify(v)); console.log('MISURE prima ' + JSON.stringify(r));
st.forEach(([n, o]) => console.log((o ? '✓ ' : '✗ ') + n)); const male = st.filter(x => !x[1]).length;
if (!CAMP) fs.rmSync(TMP, { recursive: true, force: true });
console.log(male ? `ROSSO regia-3493: ${male} su ${st.length}` : `VERDE regia-3493: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
