/* [giro 3555 · PO-3782] L'avversario ti salta, highlight normale: la camera gira subito dietro l'eroe che rincorre e guarda verso la nostra porta; prima partiva col riquadro dell'esito,
   due secondi dopo, e gli girava attorno di 120-170 gradi per prenderlo di fianco o in viso, con la tribuna dietro.
   Film a passo fisso (film-1700, seme 61, gi138 e gi155, azione fallita, 4 s), un braccio verde e uno rosso, sulla camera DISEGNATA. Dal secondo 2,2 alla fine: quota di fotogrammi con la
   camera dalla parte del campo rispetto all'eroe e lo sguardo entro 65 gradi dalla retta eroe-nostra porta, con l'eroe nel quadro. Verde >= 0,85, rosso (window.__CPM_NO_G3555) <= 0,4.
   [giro 3533] Dalla 797 in gi138 l'avversario torna indietro e la vecchia camera lo prende bene da sola (0,63): li' si giudica solo il verde, il rosso su gi155 (0). */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['138', '155'];
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3555-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  ok(SCENE.map(gi => { const F = (S[gi] || []).slice(66); if (F.length < 45) return null;
    const bene = f => { const gx = -48.6 - f.hw[0], gz = -f.hw[1], D = Math.hypot(gx, gz) || 1, L = Math.hypot(f.dir[0], f.dir[1]) || 1, cx = f.hw[0] - f.c[0], cz = f.hw[1] - f.c[2]; return (f.dir[0] * gx + f.dir[1] * gz) / D / L > .42 && (cx * gx + cz * gz) > 0 && dentro(f.hh); };
    return { gi, fotogrammi: F.length, dietro: +(F.filter(bene).length / F.length).toFixed(2) }; })); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3555')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; v.forEach((a, k) => { const b = r[k], gi = 'gi' + SCENE[k]; if (!a || !b) return E.push(gi + ': non giudicato'); if (a.dietro < .85) E.push(`${gi} verde: dietro l'eroe solo ${a.dietro}`); if (SCENE[k] === '155' && b.dietro > .4) E.push(`${gi} rosso: CIECO ${b.dietro}`); });
console.log(E.length ? '❌ saltato-spalle-3555: ' + E.join(' · ') : '✅ saltato-spalle-3555'); process.exit(E.length ? 1 : 0);
