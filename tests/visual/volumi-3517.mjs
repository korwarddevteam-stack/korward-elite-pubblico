#!/usr/bin/env node
/* [giro 3517 · PO-3744] GUARDIANO dei volumi e delle dissolvenze — `npm run volumi-3517` (verde e rosso insieme, ~1 minuto e mezzo). Vuole dist-web fresca.
   Registra l'uscita vera del gioco:
   A. altoparlante del telefono (solo sopra 350 Hz): i tamburi della vigilia si sentono, almeno 6 dB piu' del rosso; in cuffia il volume resta entro 3 dB.
   B. l'apertura della presentazione sale di almeno 2,5 dB.
   C. un secondo e mezzo dopo lo spegnimento la musica del menu sta ancora sfumando; nel rosso e' gia' tagliata. Dopo 3 s c'e' silenzio in tutti e due.
   D. il brusio della Home di carriera sta almeno 2 dB sotto la musica del menu.
   Il rosso (__CPM_NO_G3517) deve fallire in ogni riga. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { sito, apriSito, registra, aMp3, loud, sleep } from './lib/audio-172.mjs';
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'volumi-3517-'));
const telefono = f => { const o = f.replace('.mp3', '-tel.mp3'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-af', 'highpass=f=350,highpass=f=350', o]); return loud(o).lufs; };
async function braccio(rosso) {
  const { srv, url } = sito(), { b, p, errs } = await apriSito(url, { extra: rosso ? () => { window.__CPM_NO_G3517 = true; } : null }), R = { errs };
  const m = async (n, cod, ms, o) => { const f = aMp3(await registra(p, cod, ms, { pulisci: false }), path.join(T, `${rosso ? 'r' : 'v'}-${n}.mp3`)); return { f, ...loud(f, o) }; };
  const zitto = async () => { await p.evaluate(() => { AudioMgr.ceremony(null); AudioMgr.scene('loading'); }); await sleep(4500); };
  try {
    await p.evaluate(() => AudioMgr.scene('home')); await sleep(3000); R.home = (await m('home', '1', 4000)).m_mediana;
    const pcm = f => { const x = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }); return new Float32Array(x.buffer, x.byteOffset, x.length >> 2); };
    const c = pcm((await m('coda', `AudioMgr.scene('loading')`, 4000)).f), db = (a, z) => { let s = 0, n = 0; for (let i = a * 48000 | 0; i < z * 48000 && i < c.length; i++) { s += c[i] * c[i]; n++; } return +(10 * Math.log10(s / n + 1e-12)).toFixed(1); };
    R.coda = db(1.35, 1.75); R.silenzio = db(3.2, 3.8); await zitto();
    const tema = async (k, n) => { await p.evaluate(k => AudioMgr.tema(k, true), k); if (!await p.waitForFunction(() => __CPM_TEMA2696().suona, null, { timeout: 15000 }).then(() => 1).catch(() => 0)) return null; await sleep(800);
      const x = await m(n, '1', 6500); await p.evaluate(k => AudioMgr.tema(k, false), k); await sleep(2300); return x; };
    const v = await tema('vigilia', 'vigilia'); if (v) { R.tamburi = v.lufs; R.tamburiTel = telefono(v.f); } R.tenera = (await tema('tenera', 'tenera'))?.lufs;
    await p.evaluate(() => AudioMgr.ceremony('presentazione')); await sleep(1500); R.presentazione = (await m('presentazione', '1', 6000)).lufs; await zitto();
    await p.evaluate(() => AudioMgr.scene('career')); await sleep(6000); R.carriera = (await m('carriera', '1', 4000)).m_mediana;
  } finally { await b.close(); srv.close(); } return R;
}
const [v, r] = [await braccio(false), await braccio(true)], st = [], num = (...a) => a.every(x => typeof x === 'number' && isFinite(x));
const C = x => num(x.coda, x.silenzio) && x.coda > -75 && x.silenzio < -75, D = x => num(x.home, x.carriera) && x.home - x.carriera >= 2;
st.push(['A tamburi: +6 dB sull\'altoparlante, cuffia entro 3 dB', num(v.tamburiTel, r.tamburiTel, v.tamburi, r.tamburi) && v.tamburiTel - r.tamburiTel >= 6 && Math.abs(v.tamburi - r.tamburi) <= 3]);
for (const k of ['presentazione'])/* [giro 3586] il tema tenero ora parte subito forte: non gli serve la salita */ st.push([`B apertura «${k}» piu' forte di almeno 2,5 dB`, num(v[k], r[k]) && v[k] - r[k] >= 2.5]);
for (const [n, f] of [['C la musica del menu finisce di sfumare', C], ['D Home di carriera sotto il menu', D]]) st.push([n, f(v)], [n.slice(0, 1) + ' · il rosso si vede', !f(r)]);
st.push(['nessun errore di pagina', !v.errs.length]);
console.log('MISURE dopo  ' + JSON.stringify(v)); console.log('MISURE prima ' + JSON.stringify(r)); st.forEach(([n, o]) => console.log((o ? '✓ ' : '✗ ') + n));
const male = st.filter(x => !x[1]).length; if (!process.env.CPM_TIENI) fs.rmSync(T, { recursive: true, force: true }); else console.log('campioni in ' + T);
console.log(male ? `ROSSO volumi-3517: ${male} su ${st.length}` : `VERDE volumi-3517: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
