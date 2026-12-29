#!/usr/bin/env node
/* [giro 735 PO-980] GUARDIANO «sul tiro murato del compagno il portiere non finisce un tuffo partito prima, e il difensore arriva sul
   pallone». Gira misura-735 con i tiri del compagno MURATI provocati (CPM_ESITO=blocked), partite vere S12, semi 7 e 2021, corpi accesi
   (GLB), braccio verde e rosso in parallelo.
     verde: almeno 4 tiri murati in scena · nessuno col portiere in tuffo (gesto armato nel volo o clip di tuffo a peso >= 0,05) ·
            murati mostrati come murati (rimbalzo addosso al difensore) >= 85%;
     rosso (__CPM_NO_G735 + __CPM_NO_G735B, comportamento del giro 726): almeno 2 tiri murati col portiere in tuffo.
   Misurato (giro 735): vedi docs/sviluppo/RAPPORTO-giro735.md.   Uso: node muro-735.mjs [CPM_ARMI=verde,rosso] */
import { spawn } from 'node:child_process';
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(',');
const corri = (arm, semi) => new Promise((res) => {
  const env = { ...process.env, CPM_GLB: '1', CPM_ESITO: 'blocked', CPM_SEMI: semi || process.env.CPM_SEMI || '7,2021', CPM_FLAG: (arm === 'rosso' ? '__CPM_NO_G735,__CPM_NO_G735B,' : '') + (process.env.CPM_NO_FASCIA1125 ? '' : '__CPM_TIPO_OCC=fascia') };/* [giro 1125] il tuffo T3 vale per il colpo di testa del compagno su cross: con le occasioni a rotazione le due partite ne davano 1-2 (runner: rosso «1 su 6»), con le occasioni di fascia 5 su 7 come al giro 735. Stesse azioni nei due bracci; ritirata CPM_NO_FASCIA1125=1 */
  const p = spawn(process.execPath, [new URL('./misura-735.mjs', import.meta.url).pathname], { env }); let out = '', err = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => err += d); p.on('close', (c) => res({ arm, c, out, err }));
});
const g = [];
const risultati1325 = []; 
/* [giro 3430] ALLUNGO DICHIARATO: due partite danno 4-5 tiri murati sul banco e 3 sul runner di GitHub (misurato: verde 3, rosso 3 con un tuffo solo).
   Se i casi non bastano per giudicare si giocano altre due partite, una volta, e si SOMMANO: soglie invariate, un difetto visto resta visto. */
const leggi = r => { const L = r.out.split('\n'), a = L.find(l => l.startsWith('RIEPILOGO ')), t = L.find(l => l.startsWith('TUFFI735 ')); return a && t ? { R: JSON.parse(a.slice(10)), T: JSON.parse(t.slice(9)) } : null; };
const pochi = (arm, q) => { const b = q.R.perEsito.blocked; return arm === 'verde' ? q.T.murati < 4 || b.n < 4 : q.T.murati < 3 || q.T.conTuffo < 2; };
for (const a of ARMI) { const r = await corri(a); r.q = leggi(r);
  if (r.q && pochi(a, r.q)) { console.log(`${a}: solo ${r.q.T.murati} tiri murati (${r.q.T.conTuffo} col tuffo), gioco altre due partite e sommo`); const q2 = leggi(await corri(a, '11,803'));
    if (q2) { const T = r.q.T, b = r.q.R.perEsito.blocked, c = q2.R.perEsito.blocked; T.murati += q2.T.murati; T.conTuffo += q2.T.conTuffo; T.gwMax = Math.max(T.gwMax, q2.T.gwMax); T.tag = T.tag.concat(q2.T.tag); b.n += c.n; b.visti += c.visti; } }
  risultati1325.push(r); }/* giro 1325: un braccio alla volta (quattro pagine insieme sul runner tagliavano le partite prima dei tiri murati: 1-2 invece di 4) */
for (const r of risultati1325) {
  if (!r.q) { g.push(r.arm + ': sonda senza riepilogo (uscita ' + r.c + ') ' + r.err.slice(-300)); continue; }
  const { R, T } = r.q; const b = R.perEsito.blocked;
  console.log(r.arm + ': tiri murati in scena ' + T.murati + ' · col portiere in tuffo ' + T.conTuffo + ' (peso massimo clip ' + T.gwMax + ', armamenti ' + JSON.stringify(T.tag) + ') · mostrati come murati ' + b.visti + ' su ' + b.n);
  if (r.arm === 'verde') {
    if (T.murati < 4 || b.n < 4) g.push('verde: solo ' + T.murati + ' tiri murati in scena (servono 4): non giudicato');
    else {
      if (T.conTuffo > 0) g.push('verde: ' + T.conTuffo + ' tiri murati col portiere in tuffo');
      if (b.visti / b.n < 0.85) g.push('verde: mostrati come murati ' + b.visti + ' su ' + b.n + ' (pavimento 85%)');
    }
  } else {
    if (T.murati < 3) g.push('rosso: solo ' + T.murati + ' tiri murati in scena: non giudicato');
    else if (T.conTuffo < 2) g.push('rosso: il difetto non si vede (' + T.conTuffo + ' tiri murati col portiere in tuffo, servono 2)');
  }
}
if (g.length) { console.log('❌ muro-735'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ muro-735 (' + ARMI.join(' + ') + ')');
