#!/usr/bin/env node
/* [giro 2749 · PO-2976] GUARDIANO: DOPO IL GOL SI CORRE COME UOMINI. Dalla caccia larga (semi 811 h5 e 816 h3, gol del compagno): il compagno che frenava per la festa era
   mosso due volte nello stesso fotogramma (18 u/s, 65 km/h, attraverso la porta) e l'eroe correva a festeggiare a 13 u/s (47 km/h). Due partite vere col testimone
   __CPM_W2749 [fotogramma, corpo (-1 eroe), u/s].
   Verde: compagni che frenano mai oltre 10,5 u/s, eroe mai oltre 9,8. Rosso (__CPM_NO_G2749): un compagno oltre 13 e l'eroe oltre 11. Almeno 40 misure per l'eroe e 20 per i compagni.
   [giro 3302] Terzo filmato, per la corsa dell'eroe: gol forzato di gi2 e gi9 con la scivolata sotto la curva. Nelle due partite l'eroe ormai festeggia vicino (6,6 u/s anche senza
   la regola); qui la rincorsa vera c'e' (rosso misurato 17,6 e 14,9 u/s).
   Il tempo e' quello finto di film-1700: il risultato non dipende dal carico del banco. Uso: node festa-corsa-2749.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'fe2749-'));
const film = (nome, seme, hl, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_POLITICA: 'shot', CPM_HL: String(hl), CPM_OGNI: '9999', CPM_ARRAY: '__CPM_W2749', CPM_FLAGS: flags, ...(hl ? {} : { CPM_HL: undefined, CPM_GI: '2,9', CPM_AZ: '0', CPM_ESITO: 'success', CPM_CEL: 'knee_slide', CPM_HEAT: '3', CPM_SEC: '6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4' }) } });
  const t = setTimeout(() => p.kill(), 400000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { ok([]); } }); });
const una = async br => {
  const fl = br === 'rosso' ? '__CPM_NO_G2749' : '', L = (await Promise.all([[816, 3], [811, 5], [1, 0]].map(([s, h]) => film(br + s, s, h, fl)))).flat().filter(a => a[2] < 45); /* oltre 45: stacco di scena */
  if (process.env.CPM_DUMP) fs.writeFileSync(process.env.CPM_DUMP + br, JSON.stringify(L));
  const E = L.filter(a => a[1] < 0).map(a => a[2]), C = L.filter(a => a[1] >= 0).map(a => a[2]), e = Math.max(0, ...E), c = Math.max(0, ...C), n = E.length >= 40 && C.length >= 20;
  const ok = n && (br === 'verde' ? c <= 10.5 && e <= 9.8 : c >= 13 && e >= 11);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: compagni che frenano, massimo ${c} u/s (${C.length} misure) · eroe che corre a festeggiare, massimo ${e} u/s (${E.length} misure)${n ? '' : ' · NON GIUDICATO'}`);
  return ok;
};
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
fs.rmSync(TMP, { recursive: true, force: true });
console.log(ko ? '❌ festa-corsa-2749 ROSSO' : '✅ festa-corsa-2749: dopo il gol si corre a velocita\' umana'); process.exit(ko ? 1 : 0);
