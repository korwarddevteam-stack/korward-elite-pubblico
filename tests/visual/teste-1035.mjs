#!/usr/bin/env node
/* [giro 1035 · PO-1228] GUARDIANO (sul runner il ritratto letto da una tela willReadFrequently NON era identico: la tela 2D
   accelerata rimpicciolisce diversamente, quindi quella parte e' stata tolta; resta il margine) teste-1035: le teste 3D si cuociono col margine nuovo (solo sui texel vuoti) e restano IDENTICHE bit per bit a quelle del percorso di prima. Due corse di teste-rapide-misura
   (10 figurine, lettura + cottura): verde = margine nuovo usato (>= 10 cotture) e impronte di lettura e cottura uguali, figurina
   per figurina, a quelle della corsa col rosso __CPM_NO_G1035T; il rosso deve NON usarlo (margine 0), altrimenti il guardiano e' cieco. */
import { execFileSync } from 'node:child_process';
const corsa = rosso => { const out = execFileSync(process.execPath, ['teste-rapide-misura.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_GIRI: '1', ...(rosso ? { CPM_ROSSO: '__CPM_NO_G1035T' } : {}) }, encoding: 'utf8', maxBuffer: 1 << 24 });
  const imp = {}; let T = null, tot = '';
  for (const l of out.split('\n')) { if (l.startsWith('{')) { const d = JSON.parse(l); imp[d.n] = d.impLettura + '/' + d.impCottura; } else if (l.startsWith('T1035 ')) T = JSON.parse(l.slice(6)); else if (l.startsWith('TOTALE')) tot = l; }
  return { imp, T, tot }; };
const V = corsa(false), R = corsa(true);
const n = Object.keys(V.imp).length, uguali = Object.keys(V.imp).filter(k => V.imp[k] === R.imp[k]).length;
console.log('verde', JSON.stringify(V.T), V.tot); console.log('rosso', JSON.stringify(R.T), R.tot);
const nuovi = V.T && V.T.margine >= 10, vecchi = R.T && R.T.margine === 0;
let esito;
if (n < 10) esito = `NON GIUDICATO: ${n} figurine su 10`;
else if (!vecchi) esito = 'ROSSO: il percorso di prima usa ancora i percorsi nuovi (guardiano cieco)';
else if (!nuovi) esito = 'ROSSO: i percorsi nuovi non sono stati usati';
else if (uguali < n) esito = `ROSSO: ${n - uguali} figurine diverse dal percorso di prima`;
else esito = `VERDE: ${uguali}/${n} figurine identiche bit per bit, margine a lista in ${V.T.margine} cotture`;
console.log('teste-1035 ' + esito); process.exit(/^VERDE/.test(esito) ? 0 : 1);
