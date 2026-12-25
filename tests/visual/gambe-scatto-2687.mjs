#!/usr/bin/env node
/* [giro 2687 · PO-2914] GUARDIANO «pressing e chiamata oltre 5 u/s si fanno sullo scatto». Copia di gesto-corsa-2617 che giudica solo i
   fotogrammi del gesto col corpo sopra 5 u/s (testimone __CPM_G2617, campi n5/sc5), con rosso __CPM_NO_G2687 (gesto sulla corsetta del 2617).
   Seguono le note del 2617.
   [giro 2617 · PO-2844] «chi chiama palla o fa pressing correndo forte muove le gambe alla sua velocita'».
   Misurato (partite vere semi 61-73): pressing582 e chiamata582 hanno per base la corsetta e giravano a ritmo fisso (2,42 = 7,3 passi/s)
   a qualunque velocita' del corpo: gambe all'impazzata a 3-4 u/s, piede che striscia a 9,5 u/s. Testimone del gioco __CPM_G2617 (solo banco):
   per ogni fotogramma di questi gesti, scarto = |velocita' del corpo - velocita' naturale della corsetta x timeScale del gesto| (gambe troppo lente o troppo svelte).
   Due bracci sulle stesse partite: verde e rosso (window.__CPM_NO_G2617).
   GIUDICA: scarto medio, verde <= 0,5 x rosso. Meno di 40 fotogrammi di gesto in un braccio = non giudicato.
   USO: node gambe-scatto-2687.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SEMI = (process.env.CPM_SEMI || '72:2:shot:success:night,73:1:last:fail:dusk,62:2:shot:fail:dusk').split(',');
function film(seme, flags) {
  const [s, hl, pol, es, tod] = seme.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/gambe-scatto-2687-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_LEGGI: '__CPM_G2617', CPM_OUT: out, CPM_SEME: s, CPM_HL: hl, CPM_POLITICA: pol,
        CPM_ESITO: es, CPM_TOD: tod, CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '320', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'indice.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags.includes('2687') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const I = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true });
      let W = null; for (const x of I) { const w = x && x.v && x.v.__CPM_G2617; if (w && (!W || w.n >= W.n)) W = w; } res(W ? { n: W.n5 || 0, sc: W.sc5 || 0, max: W.max || 0, v: W.v || 0 } : { n: 0, sc: 0, max: 0, v: 0 }); });
  });
}
console.log("[gambe-scatto-2687] pressing e chiamata oltre 5 u/s: gesto sullo scatto, partita vera");
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2687')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const T = [{ n: 0, sc: 0, v: 0, max: 0 }, { n: 0, sc: 0, v: 0, max: 0 }];
SEMI.forEach((s, j) => { const v = bracci[2 * j], r = bracci[2 * j + 1];
  [v, r].forEach((b, i) => { T[i].n += b.n; T[i].sc += b.sc; T[i].v += b.v; T[i].max = Math.max(T[i].max, b.max); });
  const m = b => b.n ? (b.sc / b.n).toFixed(2) : '-';
  console.log(`  seme ${s}: verde ${b2(v)} | rosso ${b2(r)}`); function b2(b) { return `${b.n} fotogrammi, scarto medio ${m(b)} max ${(+b.max).toFixed(1)}`; } });
if (T[0].n < 25 || T[1].n < 25) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di gesto (verde ${T[0].n}, rosso ${T[1].n})`); process.exit(2); }
const mV = T[0].sc / T[0].n, mR = T[1].sc / T[1].n, ok = mV <= 0.5 * mR;
console.log(`  scarto medio verde ${mV.toFixed(2)} · rosso ${mR.toFixed(2)} u/s (verde <= 0,5 x rosso: ${ok ? 'si' : 'NO'})`);
console.log(ok ? 'VERDE' : 'ROSSO'); process.exit(ok ? 0 : 1);
