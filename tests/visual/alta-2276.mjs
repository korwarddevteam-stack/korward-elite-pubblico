#!/usr/bin/env node
// [giro 2276 PO-2503] ESULTANZA: CHI CORRE ACCANTO ALLA CAMERA NON LA TIENE ALTA. Gol al banco a passo fisso (film-1700.mjs, gi1, corpi accesi, 384x758), braccia al cielo. [giro 2819] Nella partita vera di prima (seme 1) dalla 7.999.734 non corre piu' nessuno: il compagno in corsa accanto alla camera e' provocato nei due bracci (__CPM_OST2276).
// Il giro 2204 alza la camera a 3,5 u finche' c'e' un corpo da scavalcare; un compagno in corsa accanto a lei la teneva su per tutta l'esultanza.
// Testimone __CPM_G1700W (camera disegnata): quota mediana della camera da 1,6 s dopo l'inizio dell'esultanza. Verde: sotto 1,9 u. Rosso (__CPM_NO_G2276): almeno 3 u. Meno di 12 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2276-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '1', CPM_AZ: '0', CPM_SEC: '5', CPM_ESITO: 'success', CPM_TOD: 'night', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0',
    CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G1700W', CPM_FLAGS: '__CPM_OST2276,__CPM_NO_G2971'/* [giro 3118] il 2971 non disegna il compagno provocato accanto alla camera, e il 2276 non lo vedeva piu' */ + (rosso ? ',__CPM_NO_G2276' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const Y = W.filter(q => q.t >= 1.6 && q.z).map(q => q.cy).sort((a, b) => a - b); ok({ n: Y.length, quota: Y.length ? +Y[Y.length >> 1].toFixed(2) : null }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 12 && V.quota < 1.9, okR = R.n >= 12 && R.quota >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ alta-2276 verde' : '❌ alta-2276 ROSSO')); process.exit(okV && okR ? 0 : 1);
