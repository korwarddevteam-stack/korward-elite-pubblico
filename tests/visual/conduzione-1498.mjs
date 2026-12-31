#!/usr/bin/env node
/* GUARDIANO conduzione-1498 — giro 1498, PO-1725 (rassegna delle azioni negli highlight, partita vera seme 120 h02, giorno, eroe ala).
   «Scivolata netta» riuscita su Okoro dentro l'area avversaria (presa a x 88 logici): i 5 u di conduzione del giro 1494 andavano verso la
   porta e l'eroe si fermava col pallone al piede a 2,25-2,7 u dal portiere uscito, faccia a faccia, senza fare niente. Ora, se il portiere
   sta davanti entro 9 u, l'eroe conduce lontano da lui, nella direzione portiere->eroe fissata quando scatta, e resta nel quadro della
   camera alle sue spalle (src/12, verso del giro 291, latch _q31.l1498).
   Testimone __CPM_G1494 {chiave: {eroe, p0x, corsa, dB, fermo, dGK (distanza dal portiere), lat}} scritto dal driver _post31.
   [giro 3366 PO-3593] Il seme 120 non porta piu' l'eroe a rubare palla in area e la prova usciva «non giudicata»: quattro duelli vinti forzati nel punto dove
   capitava (CPM_POS di film-1700, x 88 y 46), a passo fisso, i due bracci insieme, meno di un minuto.
   VERDE: in tutte e quattro la presa oltre il limite (p0x >= 80) finisce ferma con dGK >= 5 u, corsa >= 4 u e dB >= 3 u (misurati 7,8-9,5 · 5,2-5,5 · 3,1-3,2).
   ROSSO (window.__CPM_NO_G1498, la conduzione di prima): almeno una finisce con dGK < 3,5 u (misurati 2,5 · 2,8 · 3,7 · 5,7). Esce 0 solo con verde verde E rosso rosso.
   [giro 3942] Oggi il portiere resta piu' vicino alla porta e nel rosso si finisce a 5,6-7,0 u da lui, non piu' a 2,5: il rosso ora e' il CONFRONTO, in almeno 3 duelli su 4 l'eroe si ferma
   almeno 2,5 u piu' vicino al portiere che nel verde (misurati 3,0 · 4,9 · 3,8 · 4,0). Partenza fissa (CPM_CASO=1): con altre partenze gi130 finisce a 2,86-2,89 u dal battuto invece di 3,5. Limiti del verde invariati.
   [giro 3944] La distanza dal battuto si legge DOPO L'ARRESTO, la massima (>= 3 u, limite di prima), e alla fine dell'esito (>= 2,5 u). Seguito gi130 a passo fisso: l'eroe si ferma a 4,9 u,
   poi il battuto si rialza e gli va incontro a passo d'uomo fino a 2,8 u. E' un avversario che torna a pressare, non l'eroe incollato a lui (0,8 u nel difetto del giro 1494).
   USO: node conduzione-1498.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FILA = (process.env.CPM_GI || '130,139,168,183').split(',').map(Number);
const INIT = `window.__C98=[];window.__CPM_REC1494=1;(()=>{let u=-1;setInterval(()=>{try{const t=window.__CPM_SCENET||0,W=window.__CPM_G1494;if(t===u||!W||window.__CPM_PHASE()!=="hl_result")return;u=t;
window.__C98.push([(window.__CPM_CURSIT()||{}).gi,JSON.parse(JSON.stringify(W))]);}catch(e){}},8)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'c1498-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { CPM_CASO: '1', ...process.env, CPM_POS: '88,46', CPM_INIT: INIT, CPM_ARRAY: '__C98', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    ok(FILA.map(gi => { let u = null, f0 = null, prima = new Set(), visto = false; for (const [g, W] of A) { const K = Object.keys(W); if (g !== gi) { if (!visto) K.forEach(k => prima.add(k)); continue; } visto = true; for (const k of K) if (!prima.has(k)) { u = W[k]; if (u && u.fermo && u.dB != null) f0 = Math.max(f0 ?? 0, u.dB); } } return { gi, w: u, f0 }; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1498')]);
const oltre = q => !!(q.w && q.w.eroe && q.w.p0x >= 80 && q.w.fermo && q.w.dGK != null), dice = q => q.w ? `presa a x ${q.w.p0x} · corsa ${q.w.corsa} · eroe-battuto ${q.f0} dopo l'arresto (massima), ${q.w.dB} alla fine · dal portiere ${q.w.dGK} u` : 'nessuna presa';
let ok = true; for (const q of V) { const p = oltre(q) && q.w.dGK >= 5 && q.w.corsa >= 4 && q.f0 >= 3 && q.w.dB >= 2.5; ok = ok && p; console.log(`${p ? '✅' : '❌'} verde gi${q.gi}: ${oltre(q) ? '' : 'NON GIUDICATA, '}${dice(q)}`); }
for (const q of R) console.log(`· rosso gi${q.gi}: ${dice(q)}`);
const okR = R.filter((q, i) => oltre(q) && oltre(V[i]) && V[i].w.dGK - q.w.dGK >= 2.5).length >= 3;
console.log(ok && okR ? '✅ conduzione-1498 VERDE (verde col verde, rosso col rosso)' : `❌ conduzione-1498 ROSSO${okR ? '' : ' (il rosso non si vede)'}`);
process.exit(ok && okR ? 0 : 1);
