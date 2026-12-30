#!/usr/bin/env node
/* [giro 996 PO-948 «sulla parata del portiere, inquadratura piu' vicina alla porta per qualche istante»] GUARDIANO: sul tiro del compagno
   parato il fotogramma disegnato stringe sul portiere per qualche istante e poi torna la regia. Gira misura-710 con le parate PROVOCATE
   (CPM_PARATA=1, come parata-710), CORPI ACCESI (il busto del portiere nel tuffo sta fino a 3 u davanti alla radice: a corpi spenti il
   difetto «portiere fuori dal quadro» non si vede), schermo 412x915, semi 1234 e 99, braccio verde (gioco) e rosso (__CPM_NO_G948).
   Dal testimone __CPM_W710 (fotogramma disegnato) legge sul fotogramma del contatto e nei 5 dopo: altezza apparente del CORPO del
   portiere (busto riportato sulla radice disegnata) e sua posizione nel quadro; e se il peso dello stringere torna a 0 (la regia).
     verde: almeno 3 parate col contatto visto · altezza apparente mediana >= 0,15 · busto dentro il quadro (|x|,|y| <= 0,9) in tutti i
            fotogrammi giudicati · regia tornata (peso 0 dopo il contatto) in almeno meta' delle parate;
     rosso: altezza mediana < 0,09 (la parata lontana, come prima: misurato 0,063).
   Misurato: vedi docs/sviluppo/RAPPORTO-giro996.md.   Uso: node parata-948.mjs [CPM_ARMI=verde,rosso] */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(',');
const med = (v) => { v = v.slice().sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : null; };
const g = [];
for (const arm of ARMI) {
  const js = `/tmp/parata-948-${arm}-${process.pid}.json`;
  const env = { ...process.env, CPM_PARATA: '1', CPM_GLB: '1', CPM_JSON: js, CPM_SEMI: process.env.CPM_SEMI || '1234,99', CPM_FLAG: arm === 'rosso' ? '__CPM_NO_G948,__CPM_NO_G1807'/* [giro 2658] dal giro 1807 sul tiro del compagno stringe anche la sua camera: col solo 948 spento la parata restava vicina */ : '' };
  const viste = o => (o || []).reduce((n, q) => n + q.W.filter(S => S.ok === 'chance' && !(S.m298 && S.m298 !== 'saved') && S.f.some(x => x[1] !== 'assist_shot')).length, 0);
  const r = spawnSync(process.execPath, [new URL('./misura-710.mjs', import.meta.url).pathname], { env, encoding: 'utf8', maxBuffer: 64 << 20 });
  let out = null; try { out = JSON.parse(fs.readFileSync(js, 'utf8')); fs.unlinkSync(js); } catch (e) {}
  /* [giro 3762] sul runner nelle due partite capitano a volte solo 2 parate del compagno: se ne gioca una terza (seme 7), una volta sola */
  if (out && viste(out) < 3 && !process.env.CPM_SEMI) { const j2 = js + '.2'; spawnSync(process.execPath, [new URL('./misura-710.mjs', import.meta.url).pathname], { env: { ...env, CPM_JSON: j2, CPM_SEMI: '7' }, encoding: 'utf8', maxBuffer: 64 << 20 });
    try { out = out.concat(JSON.parse(fs.readFileSync(j2, 'utf8'))); fs.unlinkSync(j2); console.log(arm + ': terza partita giocata (seme 7)'); } catch (e) {} }
  if (!out) { g.push(arm + ': sonda senza dati (uscita ' + r.status + ') ' + String(r.stderr || '').slice(-300)); continue; }
  const H = [], fuori = [], torna = []; let n = 0;
  for (const o of out) for (const S of o.W) {
    if (S.ok !== 'chance' || (S.m298 && S.m298 !== 'saved')) continue; const f = S.f; const iC = f.findIndex(x => x[1] !== 'assist_shot'); if (iC < 0) continue;
    const w = f.slice(iC, iC + 6).filter(x => x.length >= 20); if (!w.length) continue; n++;
    H.push(med(w.map(x => x[19])));
    for (const x of w) if (!(Math.abs(x[17]) <= 0.9 && Math.abs(x[18]) <= 0.9)) fuori.push(o.sd + '/' + S.k + ' ' + x[17] + ',' + x[18]);
    torna.push(f.slice(iC).some(x => x[16] === 0) ? 1 : 0);
  }
  const m = med(H);
  console.log(arm + ': parate col contatto ' + n + ' · altezza del portiere al contatto ' + JSON.stringify(H) + ' mediana ' + m + ' · busto fuori quadro ' + fuori.length + ' · regia tornata ' + torna.reduce((a, x) => a + x, 0) + '/' + torna.length);
  if (arm === 'verde') {
    if (n < 3) g.push('verde: solo ' + n + ' parate col contatto visto (pavimento 3): non giudicato');
    else {
      if (!(m >= 0.15)) g.push('verde: altezza apparente del portiere al contatto, mediana ' + m + ' (pavimento 0,15)');
      if (fuori.length) g.push('verde: busto del portiere fuori dal quadro in ' + fuori.length + ' fotogrammi: ' + fuori.slice(0, 4).join(' · '));
      if (torna.reduce((a, x) => a + x, 0) * 2 < torna.length) g.push('verde: la regia torna solo in ' + torna.reduce((a, x) => a + x, 0) + ' parate su ' + torna.length);
    }
  } else {
    if (n < 2) g.push('rosso: solo ' + n + ' parate col contatto visto: non giudicato');
    else if (!(m < 0.09)) g.push('rosso: il difetto non si vede (mediana ' + m + ', attesa < 0,09)');
  }
}
if (g.length) { console.log('❌ parata-948'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ parata-948 (' + ARMI.join(' + ') + ')');
