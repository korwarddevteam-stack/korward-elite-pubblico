#!/usr/bin/env node
/* [giro 2472 · PO-2699] GUARDIANO: NIENTE BUCA I CARTONCINI. L'ingresso vero di una partita di carriera, coreografia «pali», di giorno, corpi spenti:
   nella zona dei cartoncini si contano i punti che si staccano dal colore attorno (bandierine, braccia, fessure). VERDE: al massimo 8% e cartoncini
   al loro posto. CPM_ROSSO=1 gira con __CPM_NO_G2472 e deve uscire 1. */
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', OUT = process.env.CPM_USCITA || fs.mkdtempSync(path.join(os.tmpdir(), 'g2472-')), guai = [];
const r = spawnSync(process.execPath, ['film-ingresso-2471.mjs'], { cwd: import.meta.dirname, encoding: 'utf8', timeout: 400000, env: { ...process.env, CPM_OUT: OUT, CPM_GLB: '0', CPM_PNG: '1', CPM_DA: '12.6', CPM_PASSO: '0.6', CPM_TOD: 'day', CPM_TIPO: 'big', CPM_COREO: 'pali', CPM_CASA: '1', CPM_NO: R ? '__CPM_NO_G2472,__CPM_NO_G2536' : '' } });
console.log((r.stdout || '').trim().slice(-600)); if (/errore|THREE|shader/i.test(r.stdout || '')) guai.push('errori di pagina o di shader');
const F = fs.readdirSync(OUT).filter(f => /\.png$/.test(f) && +f.split('-')[1].slice(0, -4) < 14.3).sort(), V = [];
if (F.length < 2) guai.push('non giudicato: ' + F.length + ' foto'); else { const b = await launchBrowser(), p = await b.newPage();
  for (const f of F) V.push(await p.evaluate(async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const q = k.getContext('2d'); q.drawImage(i, 0, 0);
    /* anello di sotto, dai cartoncini a destra della prima scala: rosso o bianco pieno contro tutto il resto */
    const x0 = 375, x1 = 435, y0 = 225, y1 = 325, D = q.getImageData(0, 0, i.width, i.height).data, W = i.width; let sp = 0, n = 0, pieni = 0;
    const L = (x, y) => { const o = (y * W + x) * 4; return D[o] * 0.3 + D[o + 1] * 0.59 + D[o + 2] * 0.11; };
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const v = []; for (let k = -4; k <= 4; k++) v.push(L(x + k, y)); v.sort((a, c) => a - c); n++; if (Math.abs(L(x, y) - v[4]) > 22) sp++; const o = (y * W + x) * 4; if (D[o] > 130 && D[o + 1] < 70) pieni++; }
    return [+(sp / n * 100).toFixed(1), +(pieni / n * 100).toFixed(1)]; }, fs.readFileSync(path.join(OUT, f)).toString('base64')));
  await b.close(); const m = V.map(v => v[0]).sort((a, c) => a - c)[V.length >> 1], c = V.map(v => v[1]).sort((a, c) => a - c)[V.length >> 1]; console.log('schegge % e cartoncini % per foto', JSON.stringify(V));
  if (m > 8) guai.push(`schegge sul ${m}% della coreografia`); if (c < 40) guai.push(`cartoncini solo sul ${c}% della zona`); }
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE');
