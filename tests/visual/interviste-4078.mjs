#!/usr/bin/env node
/* Guardiano interviste-4078 (giro 4078 · PO-4305, Antonio 01/01 «Cerca di variare sempre le interviste pre-partita, post-partita e in
   generale. Sono sempre le stesse domande e le stesse risposte»). Gioca 3 stagioni da professionista in un club GRANDE con gli handler
   veri (sonda interviste-varieta.mjs) e giudica:
     VERDE: domande ripetute in carriera <= 12% (tutte) e <= 15% (pre partita) · TV o radio del club provocate nelle settimane 4-34:
            fra 5 e 20 su 31 nel club grande, 0 in un club piccolo, con nome «<club> TV» o «Radio <club>» · nessun {n}/{ex} lasciato nel testo · nessun errore di pagina.
     ROSSO (__CPM_NO_G4078, comportamento di prima): deve uscire senza TV del club e con ripetute >= 15%, o il guardiano e' cieco.
   Misure di partenza (4 stagioni): 42% di ripetute (pre partita 74%). Rosso del guardiano: CPM_NO_G4078=1 (solo il braccio rosso). */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const gira = rosso => { const r = spawnSync(process.execPath, [new URL('./interviste-varieta.mjs', import.meta.url).pathname, '--stagioni', '3', '--grande'],
  { env: { ...process.env, ...(rosso ? { CPM_ROSSO: '1' } : {}) }, encoding: 'utf8', timeout: 420000 });
  process.stdout.write(r.stdout || ''); if (r.status) { process.stdout.write(r.stderr || ''); return null; }
  return JSON.parse(fs.readFileSync(new URL(`./out/interviste-varieta-${rosso ? 'rosso' : 'verde'}.json`, import.meta.url), 'utf8')); };
const giudica = o => { const R = k => o.righe.find(x => x.tipo === k); const m = [];
  if (R('tutte').quotaRip > 12) m.push(`ripetute ${R('tutte').quotaRip}% > 12%`);
  if (R('pre').quotaRip > 15) m.push(`pre partita ripetute ${R('pre').quotaRip}% > 15%`);
  const tv = o.reg.filter(x => x.tv).map(x => x.tv).concat(o.tvG.nomi);
  if (o.tvG.n < 5 || o.tvG.n > 20) m.push(`TV/radio del club in ${o.tvG.n} settimane su 31 (atteso 5-20)`);
  if (o.tvP.n) m.push(`TV/radio anche in un club piccolo (${o.tvP.n})`);
  if (tv.some(x => !/ TV$|^Radio /.test(x))) m.push('nome TV/radio sbagliato');
  if (o.vuoti) m.push(`${o.vuoti} testi con {n}/{ex} non riempiti`); if (o.errori.length) m.push(`${o.errori.length} errori di pagina`);
  return m; };
const soloRosso = !!process.env.CPM_NO_G4078;
const v = gira(soloRosso);
if (!v) { console.log('interviste-4078: ROSSO (la sonda non e\' finita)'); process.exit(1); }
const mv = giudica(v);
if (soloRosso) { console.log(`interviste-4078 [rosso richiesto]: ${mv.length ? 'ROSSO — ' + mv.join(' · ') : 'VERDE'}`); process.exit(mv.length ? 1 : 0); }
const r = gira(true);
const cieco = r && (r.reg.some(x => x.tv) || r.tvG.n > 0 || r.righe.find(x => x.tipo === 'tutte').quotaRip < 15);
console.log(`braccio rosso: ${r ? `TV ${r.reg.filter(x => x.tv).length} · ripetute ${r.righe.find(x => x.tipo === 'tutte').quotaRip}%` : 'non finito'}`);
if (!r || cieco) { console.log('interviste-4078: ROSSO — il braccio rosso non si distingue (guardiano cieco)'); process.exit(1); }
console.log(`interviste-4078: ${mv.length ? 'ROSSO — ' + mv.join(' · ') : 'VERDE'}`); process.exit(mv.length ? 1 : 0);
