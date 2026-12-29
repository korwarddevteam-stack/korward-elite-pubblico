/* [giro 3558 · PO-3785] Nessuno fa un giro su se stesso per voltarsi di poco. L'angolo del corpo si sommava a ogni voltata senza tornare dentro un giro e la formula del verso piu' breve,
   oltre un giro, dava il verso lungo: 325 gradi per voltarsi di 35, quasi fermi sul posto.
   Film a passo fisso (film-1700, seme 61, gi138 e gi33, azione fallita, 2 s). Il difetto si provoca (__CPM_OST3558): all'inizio dell'esito ogni corpo ha gia' due giri interi sommati, il disegno
   non cambia. L'eroe non si giudica: insegue il pallone e a volte gira davvero in tondo. Per ogni altro corpo: gradi girati nello stesso verso in 30 fotogrammi. Verde: nessun giocatore oltre 270 e angoli mai oltre 6,3. Rosso (window.__CPM_NO_G3558): almeno 4 oltre 270. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['138', '33'], P2 = 2 * Math.PI;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3558-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '2', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0,__CPM_OST3558' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const r = { corpi: 0, giravolte: [], angolo: 0 };
  for (const gi of SCENE) { const F = (S[gi] || []).filter(f => f.ph === 'hl_result').slice(1); if (F.length < 45) return ok(null); const A = {};
    for (const f of F) for (const b of f.corpi) if (b[2] !== 'E') (A[b[2]] = A[b[2]] || []).push(b[3]);
    for (const k in A) { const L = A[k], c = [0]; if (L.length < 20) continue; r.corpi++; for (let i = 1; i < L.length; i++) { const d = L[i] - L[i - 1]; c.push(c[i - 1] + d - P2 * Math.round(d / P2)); }
      r.angolo = Math.max(r.angolo, ...L.map(Math.abs)); const m = Math.max(...c.map((v, i) => Math.abs(c[Math.min(i + 30, c.length - 1)] - v))) * 57.3; if (m > 270) { r.giravolte.push(`gi${gi}/${k}:${Math.round(m)}`); if (!flag) console.log(`traccia gi${gi}/${k} (gradi sommati@angolo):`, c.map((g, i) => Math.round(g * 57.3) + '@' + Math.round(L[i] * 57.3)).join(' ')); } } }
  ok(r); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3558')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (!v || !r || v.corpi < 12 || r.corpi < 12) E.push('non giudicato'); else { if (v.giravolte.length) E.push('verde: giravolte ' + v.giravolte); if (v.angolo > 6.3) E.push('verde: angolo ' + v.angolo); if (r.giravolte.length < 4) E.push('rosso: CIECO ' + r.giravolte.length); }
console.log(E.length ? '❌ giravolta-3558: ' + E.join(' · ') : '✅ giravolta-3558'); process.exit(E.length ? 1 : 0);
