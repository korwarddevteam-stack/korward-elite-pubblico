/* [giro 3557 · PO-3784] Vicino alla nostra porta la camera non guarda dall'alto in basso: la curva la ferma a pochi metri dall'eroe e l'altezza era quella pensata per una distanza doppia
   (41 gradi in giu' contro i 29 delle altre scene, solo prato vuoto fino a un secondo dopo la scelta).
   Film a passo fisso (film-1700, seme 7, gi33 e gi44, azione riuscita, primi 0,6 s dell'esito), un braccio verde e uno rosso, sulla camera DISEGNATA: mediana dell'inclinazione verso l'eroe
   nei primi 13 fotogrammi, col viso e i piedi nel quadro in ogni fotogramma. Verde <= 32 gradi, rosso (window.__CPM_NO_G3557) >= 37. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['33', '44'], N = 13;
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3557-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '0.6', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  ok(SCENE.map(gi => { const F = (S[gi] || []).slice(0, N); if (F.length < N) return null;
    const g = F.map(f => Math.atan2(f.c[1] - 1, Math.hypot(f.c[0] - f.hw[0], f.c[2] - f.hw[1])) * 57.3).sort((a, b) => a - b);
    return { gi, gradi: +g[N >> 1].toFixed(1), quadro: F.every(f => dentro(f.hh) && dentro(f.hf)) }; })); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3557')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; v.forEach((a, k) => { const b = r[k], gi = 'gi' + SCENE[k]; if (!a || !b) return E.push(gi + ': non giudicato'); if (a.gradi > 32) E.push(`${gi} verde: camera inclinata di ${a.gradi} gradi`); if (!a.quadro) E.push(`${gi} verde: eroe fuori dal quadro`); if (b.gradi < 37) E.push(`${gi} rosso: CIECO ${b.gradi}`); });
console.log(E.length ? '❌ camera-difesa-3557: ' + E.join(' · ') : '✅ camera-difesa-3557'); process.exit(E.length ? 1 : 0);
