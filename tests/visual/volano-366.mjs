#!/usr/bin/env node
/* GUARDIANO volano-366 (giro 366 PO-649, riscritto a passo fisso col giro 3750 PO-3977): I DIFENSORI IN GUARDIA TENGONO I PIEDI SUL PRATO.
   Difetti: (366) la posa di guardia aveva il bacino inchiodato e piegando le gambe salivano i piedi (rosso __CPM_NO_G366); (3750) venendo dalla corsa il bacino
   scendeva di colpo mentre le gambe si piegavano in mezzo secondo, e i piedi finivano fino a 0,28 u sotto l'erba (rosso __CPM_NO_G3750).
   Perche' riscritto: la versione a orologio leggeva la posa ancora mescolata, in momenti diversi a ogni giro, e il braccio rosso oscillava fra 0,11 e 0,17.
   Ora film-1700 a passo fisso, seme 61, cinque scene fallite, partenza fissa: a ogni fotogramma la suola (testimone __CPM_VOLA366, vertice piu' basso dei piedi disegnati)
   di chi e' in guardia a posa piena (peso >= 0,97), contro il prato a quota 0.
   (A) clip: testimone __CPM_T366. Verde riparata e massimo <= 0,02 altezze-corpo; rosso 366 non riparata e >= 0,12.
   (B) corpi disegnati. Verde: ogni lettura entro 0,10 u dal prato, sopra e sotto. Rosso 366: mediana >= 0,15. Rosso 3750: minimo <= -0,20 e almeno il 20% sotto -0,08.
   Meno di 40 letture o 5 corpi = NON GIUDICATO = rosso. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `(function(){function s(){requestAnimationFrame(s);try{const L=window.__V66;if(!L||!/^hl_/.test(window.__CPM_PHASE()))return;
  if(!L.length)L.push({clip:(window.__CPM_T366||{})['mx-defend-ready']||null,errore:(window.__CPM_T366||{}).errore||null});
  for(const c of window.__CPM_VOLA366().corpi){if(!c.vis||c.su==null||c.gk||c.arb||c.eroe||c.r[1]>0.02)continue;const m=/mx-defend-ready:([0-9.]+)/.exec(c.cl||'');if(m&&+m[1]>=0.97)L.push([+window.__CPM_SCENET.toFixed(2),c.i,c.su])}}catch(e){}}requestAnimationFrame(s)})()`;
const film = fl => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'v366-'));
  execFile('node', ['film-1700.mjs'], { cwd: import.meta.dirname, maxBuffer: 1 << 26, env: { ...process.env, CPM_OUT: d, CPM_CASO: '1', CPM_SEME: '61', CPM_GI: '67,93,16,65,103', CPM_ESITO: 'fail', CPM_SEC: '2.5', CPM_OGNI: '0', CPM_INIT: INIT, CPM_ARRAY: '__V66',
    CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0,__CPM_NO_G3748' + fl } }, () => { /* il 3748 (chi si rialza ad azione finita) spento in tutti i bracci: qui serve gente in guardia */
    let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); if (!Array.isArray(A)) A = A.__V66 || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const t = A.find(x => !Array.isArray(x)) || {}, L = A.filter(Array.isArray), S = L.map(x => x[2]).sort((a, b) => a - b);
    ok({ clip: t.clip, errore: t.errore, n: S.length, corpi: new Set(L.map(x => x[1])).size, min: S[0], med: S[S.length >> 1], max: S[S.length - 1], sotto: S.filter(x => x < -0.08).length / (S.length || 1) }); }); });
const [v, a] = await Promise.all([film(''), film(',__CPM_NO_G366')]); const b = await film(',__CPM_NO_G3750');
const dire = (n, r) => console.log(`${n}: ${r.n} letture, ${r.corpi} corpi · suola minima ${r.min} · mediana ${r.med} · massima ${r.max} · sotto l'erba ${(r.sotto * 100).toFixed(0)}% · clip ${r.clip ? `prima ${r.clip.primaMax}${r.clip.riparata ? ` dopo ${r.clip.dopoMax}` : ' non riparata'}` : 'assente'}`);
dire('verde', v); dire('rosso 366', a); dire('rosso 3750', b);
const M = []; for (const [n, r] of [['verde', v], ['rosso 366', a], ['rosso 3750', b]]) { if (r.n < 40 || r.corpi < 5 || !r.clip) M.push(`${n}: NON GIUDICATO`); if (r.errore) M.push(`${n}: ${r.errore}`); }
if (!M.length) {
  if (!(v.clip.riparata && v.clip.dopoMax <= 0.02)) M.push('verde: la clip alza ancora i piedi');
  if (v.max > 0.10) M.push(`verde: un corpo sta ${v.max} u sopra il prato`); if (v.min < -0.10) M.push(`verde: un corpo affonda di ${-v.min} u`);
  if (a.clip.riparata || a.clip.primaMax < 0.12 || a.med < 0.15) M.push('rosso 366: il difetto non si riproduce');
  if (b.min > -0.20 || b.sotto < 0.20) M.push('rosso 3750: il difetto non si riproduce'); }
console.log(M.length ? '❌ volano-366: ' + M.join(' · ') : '✅ volano-366: i difensori in guardia tengono i piedi sul prato (verde + due rossi)'); process.exit(M.length ? 1 : 0);
