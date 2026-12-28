/* [giro 3556 · PO-3783] «Porta palla nell'angolo» e le altre conduzioni: il pallone resta ai piedi di chi lo porta. Prima l'eroe lo scaricava 7 u indietro a due compagni e correva da solo:
   sullo schermo il pallone c'era in un fotogramma su quattro.
   Film a passo fisso (film-1700, seme 61, gi140 e gi123, azione 0), riuscita e fallita, un braccio verde e uno rosso (window.__CPM_NO_G3556).
   - corsa (primi 1,2 s; riuscita: tutta la scena): distanza massima eroe-pallone, verde <= 2,5 u, rosso >= 5 u;
   - riuscita: pallone sullo schermo, verde >= 0,95; · fallita: a 4 s il pallone perso resta entro 10 u (non un lancio all'indietro di 20).
   Scritte: chi tiene il pallone non legge i testi del recupero difensivo (funzione pura di src/05), la riconquista vera si'. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['140', '123'], E = [];
const riga = (fs.readFileSync(new URL('../../src/05-cronaca-stadi-formazioni.jsx', import.meta.url), 'utf8').match(/^function _tiene3556\(.*$/m) || [''])[0];
const tiene = riga && new Function(riga + ';return _tiene3556;')();
if (!tiene) E.push('scritte: regola non trovata'); else for (const [l, a] of [["🔥 Porta palla nell'angolo", true], ['↩️ Passaggio sicuro laterale', true], ['🏃 Avanza col pallone e conserva', true], ['🌀 Riconquista e conserva', false], ['💪 Stacco difensivo deciso', false]]) if (tiene('recovery', true, l) !== a) E.push('scritte: ' + l);
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const film = (esito, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3556-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: esito, CPM_SEC: '4', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let S = {}; try { S = JSON.parse(fs.readFileSync(out + '/scene.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  ok(SCENE.map(gi => { const F = S[gi] || []; if (F.length < 100) return null; const d = f => Math.hypot(f.bw[0] - f.hw[0], f.bw[2] - f.hw[1]), m = L => +Math.max(...L.map(d)).toFixed(1);
    return { gi, corsa: m(F.slice(0, 36)), tutta: m(F), schermo: +(F.filter(f => dentro(f.b)).length / F.length).toFixed(2) }; })); }); });
const coppia = async e => { const [v, r] = await Promise.all([film(e, ''), film(e, '__CPM_NO_G3556')]); console.log(e, 'verde', JSON.stringify(v)); console.log(e, 'rosso', JSON.stringify(r));
  v.forEach((a, k) => { const b = r[k], n = `gi${SCENE[k]} ${e}`; if (!a || !b) return E.push(n + ': non giudicato');
    if (a.corsa > 2.5) E.push(`${n} verde: pallone a ${a.corsa} u durante la corsa`); if (b.corsa < 5) E.push(`${n} rosso: CIECO ${b.corsa}`);
    if (e === 'success' && (a.tutta > 2.5 || a.schermo < .95)) E.push(`${n} verde: distanza ${a.tutta}, sullo schermo ${a.schermo}`); if (e === 'fail' && a.tutta > 10) E.push(`${n} verde: pallone perso a ${a.tutta} u`); }); };
await coppia('success'); await coppia('fail');
console.log(E.length ? '❌ porta-palla-3556: ' + E.join(' · ') : '✅ porta-palla-3556'); process.exit(E.length ? 1 : 0);
