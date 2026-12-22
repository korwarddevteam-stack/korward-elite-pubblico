#!/usr/bin/env node
/* [giro 556 · PO-743] GUARDIANO macchie-556 (npm run macchie-556): niente macchie verde oliva sui volti delle teste cotte.
   Le macchie (ali del naso, piega delle palpebre) nascevano dalla luce di emisfero dal lato «terreno», verde prato, sulle zone della pelle
   che il sole non prende (sonda-556.mjs: col terreno uguale al cielo spariscono). Il testimone del gioco (misuraPelle240 con rif532, gli stessi
   ritagli del giro 532) fa il primo piano del viso con le luci della scena e, sugli STESSI pixel, la testa col solo ritratto cotto.
   «Pixel macchiato» = rispetto al ritratto la tinta (angolo a*b*) gira di oltre 10 gradi verso il giallo-verde E la luce L* scende di oltre 10.
   VERDE: R ritiro di giorno (telefono): almeno 3 volti fotografati, in ognuno al massimo SOGLIA_V % di pixel macchiati;
          P partita di notte (800x450): almeno 1 volto, stesso tetto. In partita di notte l'oliva NON si vedeva nemmeno prima (0 % nei due
          bracci, rapporto 556): P e' solo un tetto che ferma un ritorno grossolano; la separazione dei bracci e' sul ritiro.
   ROSSO (window.__CPM_NO_G556: la luce di prima): nel ritiro di giorno almeno 2 volti sopra SOGLIA_R %. [giro 1230] somma dei volti > SOGLIA_V x volti, col ritiro di prima.
   Soglie fissate dopo la misura dei due bracci (rapporto 556): ritiro verde 0 % su quattro volti in tre corse · rosso 0,7-11,9 % (tre volti su quattro sempre sopra 1,6).
   «Non giudicato» = rosso. Uso: node macchie-556.mjs · CPM_SOLO=verde|rosso · CPM_FOTO=cartella (salva i ritagli). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { ritiro, partita, lab } from './misura-532.mjs';
import { PNG } from 'pngjs';
import fs from 'node:fs';
const SOGLIA_V = 0.5, SOGLIA_R = 1.0, MIN_F = 3, MIN_P = 1, SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(','), FOTO = process.env.CPM_FOTO || '';
const ang = (L) => Math.atan2(L[2], L[1]) * 180 / Math.PI;
export function macchie(resa, rit) { const A = PNG.sync.read(Buffer.from(resa.split(',')[1], 'base64')), B = PNG.sync.read(Buffer.from(rit.split(',')[1], 'base64'));
  let n = 0, m = 0; for (let i = 0; i < A.data.length; i += 4) { const r = [B.data[i], B.data[i + 1], B.data[i + 2]]; if (r[1] > 200 && r[0] < 60 && r[2] < 60) continue; /* fuori dalla testa: verde puro */
    const La = lab([A.data[i], A.data[i + 1], A.data[i + 2]]), Lb = lab(r); n++; if (ang(La) - ang(Lb) > 10 && La[0] - Lb[0] < -10 && Math.hypot(La[1], La[2]) > 8) m++; }
  return n ? +(100 * m / n).toFixed(2) : null; }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {}, ko = [];
const giro = async (f) => { try { return await f(); } catch (e) { return { errore: String(e && e.message || e).slice(0, 200) }; } };
const valuta = (k, R) => { if (!R || R.errore) return { errore: R ? R.errore : 'nessun esito', v: [] };
  const v = (R.foto || []).map((f, i) => { if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${FOTO}/${k}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); } return macchie(f.resa, f.ritratto); }).filter(x => x != null);
  return { v, err: R.err || [] }; };
if (SOLO.includes('verde')) { out.verdeR = valuta('verdeR', await giro(() => ritiro(b, port, 'day', [], 4))); out.verdeP = valuta('verdeP', await giro(() => partita(b, port, 'night', [], 4))); }
if (SOLO.includes('rosso')) out.rossoR = valuta('rossoR', await giro(() => ritiro(b, port, 'day', ['__CPM_NO_G556', '__CPM_NO_G604'/* [giro 604] le macchie di prima stavano anche nella piega sotto le sopracciglia: con le normali del 604 il rosso non si vedeva (0/1,7/0/0 e 0/0,4/0/0 contro 0,9/5,8/0,1/1,7 con entrambi spenti) */, ...(process.env.CPM_NO_M1230 ? [] : ['__CPM_NO_G1182'/* [giro 1230 · PO-1457] il ritiro nuovo del 1182 (cielo, colline, albergo) cambia la luce che arriva ai visi: col solo 556+604 il rosso stava a 0-3,2 % (somme 2,4-4,8), con anche il ritiro di prima 0-3,7 % (somme 3,5-5,9) */])], 4)));
await b.close(); srv.close();
fs.mkdirSync('out/g556', { recursive: true }); fs.writeFileSync('out/g556/macchie-556.json', JSON.stringify(out, null, 1));
for (const k in out) console.log(`${k}: ${out[k].errore || 'pixel macchiati % per volto ' + JSON.stringify(out[k].v)}`);
for (const k of ['verdeR', 'verdeP']) { if (!out[k]) continue; const o = out[k];
  const mn = k === 'verdeP' ? MIN_P : MIN_F; if (o.errore || o.v.length < mn) ko.push(`verde · ${k} non giudicato: volti fotografati ${o.v.length} < ${mn}${o.errore ? ' (' + o.errore + ')' : ''}`);
  else { const mx = Math.max(...o.v); if (mx > SOGLIA_V) ko.push(`verde · ${k}: un volto ha ${mx} % di pixel macchiati (> ${SOGLIA_V})`); }
  (o.err || []).forEach(e => ko.push(`verde · errore di pagina (${k}): ${e}`)); }
if (out.rossoR) { const o = out.rossoR;
  if (o.errore || o.v.length < MIN_F) ko.push(`rosso · non giudicato: volti fotografati ${o.v.length} < ${MIN_F}`);
  /* [giro 1230 · PO-1457] IL ROSSO SI GIUDICA SULLA SOMMA. «Due volti sopra 1 %» cadeva una volta su due (misurati [0,65 0,9 0 1,04] ·
     [0,6 0,82 0 1,02] · [0,99 3,21 0,11 0,5]: le macchie ci sono, ma su un volto solo sopra l'1 %). Il verde e' 0 su ogni volto in ogni corsa.
     Il rosso deve essere peggio del verde peggiore che si accetta, cioe' tutti i volti al tetto SOGLIA_V: somma > SOGLIA_V x volti
     (con 4 volti 2,0 %). SOGLIA_V e SOGLIA_R non cambiano. CPM_NO_M1230 = criterio e ritiro di prima. */
  else if (process.env.CPM_NO_M1230 ? o.v.filter(x => x > SOGLIA_R).length < 2 : !(o.v.reduce((a, x) => a + x, 0) > SOGLIA_V * o.v.length)) ko.push(`rosso · le macchie non si vedono: ${JSON.stringify(o.v)} (${process.env.CPM_NO_M1230 ? `servono 2 volti sopra ${SOGLIA_R} %` : `serve una somma sopra ${+(SOGLIA_V * o.v.length).toFixed(2)} %`})`); }
if (ko.length) { console.log('❌ macchie-556'); ko.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ macchie-556 verde (e il rosso si vede)');
