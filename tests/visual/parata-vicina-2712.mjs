#!/usr/bin/env node
/* [giro 2712 · PO-2939] GUARDIANO: IL TIRO DEL COMPAGNO PARATO ARRIVA FORTE E TOCCA LE MANI DEL PORTIERE. Dalla seconda caccia larga (caccia-2543, semi 811-818).
   gi41 e gi80, azione 2: tiro da meno di 5 u (dal giro 2762 il compagno tira da piu' lontano: qui si accendono i punti di prima, il tiro ravvicinato resta possibile) · gi24 e gi25, azione 0: tiro da 15 u (giro 3512: prima gi57 e gi60, dove oggi il pallone passa per caso a 0,28 dalla mano anche nel rosso). Testimone __CPM_W2712, scritto nel fotogramma della respinta:
   d = distanza del tiro, T = durata del volo, mano = distanza fra il pallone e la mano piu' vicina delle ossa disegnate.
   Verde: mano entro 0,65 u in tutte (0,2 di mano + 0,22 di pallone + margine) e, da vicino, almeno 8,5 u/s.
   Rosso (__CPM_NO_G2712): mano oltre 0,75 in tutte (misurato 0,82-1,93) e, da vicino, meno di 8 u/s (6,8-7,2). Una scena senza dato = rosso.
   Il tempo e' quello finto di film-1700: il risultato non dipende dal carico del banco. Uso: node parata-vicina-2712.mjs · CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'pv2712-'));
const film = (nome, gi, az, flags) => new Promise(ok => { const out = path.join(TMP, nome); fs.mkdirSync(out);
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: 'ignore', env: { ...process.env, CPM_OUT: out, CPM_GI: gi, CPM_AZ: String(az), CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_ARRAY: '__CPM_W2712', CPM_FLAGS: '__CPM_FORCE_KIND=chance' + flags } });
  const t = setTimeout(() => p.kill(), 240000); p.on('exit', () => { clearTimeout(t); try { ok(JSON.parse(fs.readFileSync(path.join(out, 'array.json')))); } catch (e) { ok([]); } }); });
const una = async br => {
  const fl = br === 'rosso' ? ',__CPM_NO_G2712' : '', [V, L] = await Promise.all([film(br + 'v', '41,80', 2, fl + ',__CPM_NO_G2762'), film(br + 'l', '24,25', 0, fl)]);
  const di = (A, gi) => A.find(x => +x.k % 10000 === gi), R = [41, 80].map(g => di(V, g)).concat([24, 25].map(g => di(L, g)));
  const giud = R.every(x => x && x.mano < 50 && x.T > 0), v = giud ? R.map(x => x.d / x.T) : [];
  const ok = giud && (br === 'verde' ? R.every(x => x.mano <= 0.65) && Math.min(v[0], v[1]) >= 8.5 : R.every(x => x.mano >= 0.75) && Math.max(v[0], v[1]) < 8);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + [41, 80, 24, 25].map((g, i) => R[i] ? `gi${g} mano ${R[i].mano} u, ${(R[i].d / R[i].T).toFixed(1)} u/s` : `gi${g} senza dato`).join(' · ') + (giud ? '' : ' · NON GIUDICATO'));
  return ok;
};
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
fs.rmSync(TMP, { recursive: true, force: true });
console.log(ko ? '❌ parata-vicina-2712 ROSSO' : '✅ parata-vicina-2712: il tiro parato arriva forte e tocca le mani'); process.exit(ko ? 1 : 0);
