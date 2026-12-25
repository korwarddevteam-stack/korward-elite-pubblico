#!/usr/bin/env node
// [giro 2203 PO-2430] GOL DEL COMPAGNO SUL TUO CROSS, MARCATORE FUORI DAL QUADRO: SI PASSA PRIMA AL FINALE. Banco a passo fisso (film-1700.mjs, gi96 e gi46 riusciti, corpi accesi, 384x758).
// Testimone __CPM_W2203 [scena, secondi dal pallone in rete, marcatore fuori dal quadro]: si scrive finche' la camera non passa al finale con l'eroe, quindi l'ultimo tempo e' quanto si e' guardato il portiere a terra.
// Verde: al massimo 0,8 s. Rosso (__CPM_NO_G2203): almeno 1,05 s. In entrambi il marcatore dev'essere fuori dal quadro negli ultimi 5 campioni e i gol due, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [96, 46];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2203-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W2203', CPM_FLAGS: rosso ? '__CPM_NO_G2203' : '' } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const [k, f, o] of W) (S[k] = S[k] || []).push([f, o]);
    ok(Object.values(S).filter(v => v[v.length - 1][0] > 0).map(v => ({ n: v.length, fuori: v.slice(-5).every(q => q[1]), attesa: v[v.length - 1][0] }))); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const pieni = L => L.length === GI.length && L.every(g => g.n >= 10 && g.fuori), okV = pieni(V) && V.every(g => g.attesa <= 0.8), okR = pieni(R) && R.every(g => g.attesa >= 1.05);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ assist-subito-2203 verde' : '❌ assist-subito-2203 ROSSO')); process.exit(okV && okR ? 0 : 1);
