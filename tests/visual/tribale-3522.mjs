#!/usr/bin/env node
/* [giro 3522 · PO-3749] GUARDIANO della tribal house — `npm run tribale-3522` (verde e rosso insieme, ~1 minuto e mezzo). Vuole dist-web fresca.
   Antonio 28/12: «musica tribal house con bonghetti per qualche scena?» e «tribal più sofisticata e moderna». Scene vere, montate nella pagina:
   A. vacanza, preparazione estiva e casa al mare aprono con «Terrazza» (file terrazza), la palestra con «Notte» (file bonghi); chiusa la scena, silenzio.
   B. la festa nello spogliatoio parte con «Notte» e alla seconda volta cambia brano.
   C. sul pullman scoperto (premiazioni vere del campione) suona «Notte» e il brano della cerimonia tace; scesi dal pullman torna lui, da solo.
   D. i due file girano senza buchi, a -20 LUFS, partono subito e non si scaricano all'avvio. Rosso __CPM_NO_G3522: le musiche di prima. */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { sito, apriSito, loud, sleep, ROOT } from './lib/audio-172.mjs';
const SCENE = { vacanza: ['EstateScena2950', { k: 'vacanza', variante: 0 }], preparazione: ['EstateScena2950', { k: 'preparazione', variante: 0 }], casamare: ['VitaScena2570', { k: 'casamare' }], palestra: ['StaffScena2576', { tipo: 'trainer', liv: 2 }] };
const VUOLE = { vacanza: 'terrazza', preparazione: 'terrazza', casamare: 'terrazza', palestra: 'bonghi' };
async function braccio(rosso) {
  const { srv, url } = sito(), R = { scene: {}, errs: [], avvio: 0 }, extra = rosso ? () => { window.__CPM_NO_G3522 = true; } : null;
  const apri = async () => { const s = await apriSito(url, { extra }), q = []; s.p.on('request', r => { if (/2696-(terrazza|bonghi)/.test(r.url())) q.push(r.url()); }); R.errs.push(...s.errs); return { ...s, q }; };
  const stato = () => { const t = __CPM_TEMA2696(), a = __CPM_AUDIO161(); return { file: t.suona ? t.file : null, cer: a.musica, brano: a.brano }; };
  await Promise.all([
    (async () => { const { b, p, q } = await apri(); await sleep(1500); R.avvio = q.length;
      for (const [k, [comp, sc]] of Object.entries(SCENE)) { const { b, p, errs } = await apri();/* pagina nuova: la prima scelta, non il turno */
        await p.evaluate(([c, sc]) => { AudioMgr.scene('loading'); const f = (0, eval)(c), e = document.createElement('div'); e.id = 'g3522'; document.body.appendChild(e); window.__r22 = ReactDOM.createRoot(e); window.__r22.render(React.createElement(f, { sc, player: { name: 'Marco Prova', season: 3, week: 1, avatarId: 1, stats: { velocità: 60, tecnica: 60, fisico: 60, mentalità: 60, tiro: 60, passaggio: 60, dribbling: 60, posizionamento: 60 }, ovr: 60, club: CLUBS[0], life: {} }, onFine() {} })); }, [comp, sc]);
        await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: 12000 }).catch(() => {}); const a = await p.evaluate(stato); await p.evaluate(() => window.__r22.unmount()); await sleep(400);
        R.scene[k] = { file: a.file, dopo: (await p.evaluate(stato)).file }; R.errs.push(...errs); await b.close(); }
      R.festa = await p.evaluate(async () => { const w = t => new Promise(r => setTimeout(r, t)), L = []; AudioMgr.scene('loading'); for (let i = 0; i < 2; i++) { AudioMgr.festa882(true); for (let j = 0; j < 60 && !window.__CPM_FES882A.src; j++) await w(150); L.push(window.__CPM_FES882A.src ? window.__CPM_FES882A.f || '429' : null); AudioMgr.festa882(false); await w(300); } return L.concat(window.__CPM_FES882A.src ? 'ACCESA' : 'spenta'); });
      await b.close(); })(),
    (async () => { const { b, p, errs } = await apri();
      R.corteo = await p.evaluate(async () => { const w = t => new Promise(r => setTimeout(r, t)), S = () => { const t = __CPM_TEMA2696(), a = __CPM_AUDIO161(); return { file: t.suona ? t.file : null, mus: a.musica }; }, o = {};
        AudioMgr.scene('career'); AudioMgr.ceremony('premiazioni'); for (let i = 0; i < 60 && !S().mus; i++) await w(150); await w(300); o.prima = S();
        const e = document.createElement('div'); document.body.appendChild(e); const r = ReactDOM.createRoot(e); r.render(React.createElement(ParataCompleta198, { club: CLUBS[0], nome: 'Marco Prova' }));
        for (let i = 0; i < 80 && !S().file; i++) await w(150); await w(300); o.sul = S(); r.unmount(); await w(900); o.giu = S(); AudioMgr.ceremony(null); await w(400); o.fine = S();
        AudioMgr.corteo2757(true, 'x'); AudioMgr.ceremony('premiazioni'); for (let i = 0; i < 40 && !S().file; i++) await w(150); await w(300); o.ordine = S(); AudioMgr.corteo2757(false); AudioMgr.ceremony(null); return o; });/* nel gioco il pullman si monta un attimo PRIMA che la cerimonia si dichiari */ R.errs.push(...errs); await b.close(); })(),
  ]); srv.close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]), st = [], ok = (n, c, i = '') => st.push([n, !!c, i]);
const A = x => Object.entries(VUOLE).every(([k, f]) => x.scene[k].file === f), S = x => Object.values(x.scene).every(q => q.file && q.dopo === null);
const B = x => /bonghi/.test(x.festa[0]) && x.festa[1] && x.festa[1] !== x.festa[0] && x.festa[2] === 'spenta', C = x => { const c = x.corteo; return /^cer:/.test(c.prima.mus || '') && c.sul.file === 'bonghi' && !c.sul.mus && c.giu.file === null && c.giu.mus === c.prima.mus && !c.fine.mus && !c.fine.file && c.ordine.file === 'bonghi' && !c.ordine.mus; };
ok('A ogni scena col suo brano', A(v), JSON.stringify(v.scene)); ok('A chiusa la scena, silenzio', S(v)); ok('A · il rosso si vede', !A(r) && S(r), JSON.stringify(r.scene));
ok('B festa: «Notte», poi si cambia', B(v), v.festa.join(' · ')); ok('B · il rosso si vede', !B(r), r.festa.join(' · ')); ok('C sul pullman «Notte» da sola, poi torna la cerimonia', C(v), JSON.stringify(v.corteo)); ok('C · il rosso si vede', !C(r), JSON.stringify(r.corteo));
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri;
for (const n of ['terrazza', 'bonghi']) for (const e of ['ogg', 'mp3']) { const k = `music/temi/2696-${n}.${e}`, f = path.join(ROOT, 'assets/audio', k), b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }), x = new Float32Array(b.buffer, b.byteOffset, b.length >> 2);
  let buchi = 0; for (let i = 0; i + 4800 < x.length; i += 4800) { let m = 0; for (let j = i; j < i + 4800; j++) m = Math.max(m, Math.abs(x[j])); if (m < 0.01) buchi++; } let inizio = 0; while (inizio < x.length && Math.abs(x[inizio]) < 0.02) inizio++;
  const l = loud(f).lufs; ok(`D ${k}: nessun buco, parte subito, -20 LUFS, nel registro`, !buchi && inizio < 9600 && Math.abs(l + 20) < 0.7 && reg[k] && reg[k].cc0 && reg[k].byte[e] === fs.statSync(f).size, `buchi ${buchi} · ${(inizio / 48).toFixed(0)} ms · ${l}`); }
ok('D niente di piu\' all\'avvio', v.avvio === 0); ok('pagine senza errori', ![...v.errs, ...r.errs].length, [...v.errs, ...r.errs].slice(0, 3).join());
st.forEach(([n, o, i]) => console.log((o ? '✓ ' : '✗ ') + n + (i ? ' — ' + i : ''))); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO tribale-3522: ${male} su ${st.length}` : `VERDE tribale-3522: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
