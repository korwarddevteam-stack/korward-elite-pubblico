#!/usr/bin/env node
/* [giro 2706 · PO-2933] GUARDIANO: ANCHE LE SAGOME DEI TELEFONI LENTI HANNO I COLORI DEL CLUB. Stessa gradinata di giorno, folla a sagome, tifo
   granata e bianco: a) le maglie non si slavano in rosa (quota di pixel rosa chiaro quasi a zero); b) nessun errore di pagina.
   VERDE: rosa sotto l'1% del quadro. CPM_ROSSO=1 gira con __CPM_NO_G2706 e deve uscire 1. */
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { launchBrowser } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', OUT = `/tmp/sagome-2706-${R ? 'r' : 'v'}`, guai = [];
const g = spawnSync('node', ['foto-1670.mjs'], { cwd: new URL('.', import.meta.url).pathname, encoding: 'utf8', timeout: 240000, env: { ...process.env, CPM_FORMA: 'sagome', CPM_REAZ: '1,1,0,0,0,0', CPM_USCITA: OUT, CPM_CASI: 'inglese:30000', CPM_LUCI: 'day', CPM_VISTE: 'gradinata', CPM_VP: '384x758', CPM_DSF: '1', CPM_NO: R ? '__CPM_NO_G2706' : '' } });
if (/ERRORI/.test(g.stdout || '')) guai.push('errori di pagina: ' + g.stdout.split('ERRORI')[1].slice(0, 160));
const f = `${OUT}/inglese-day-gradinata.jpg`; if (g.status !== 0 || !fs.existsSync(f)) guai.push('foto non fatta: ' + String(g.stderr).slice(-200)); else {
  const b = await launchBrowser(), p = await b.newPage(), M = await p.evaluate(async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const D = x.getImageData(0, 0, c.width, c.height).data; let rosa = 0, club = 0; for (let k = 0; k < D.length; k += 4) { const [r, v, l] = [D[k], D[k + 1], D[k + 2]]; if (r > 190 && v > 80 && v < 150 && l > 95 && l < 170 && r - v > 60) rosa++; if (r > 105 && r < 190 && v < 85 && l < 105 && r - v > 60) club++; } const n = D.length / 4; return { rosa: +(100 * rosa / n).toFixed(2), club: +(100 * club / n).toFixed(2) }; }, 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64'));
  await b.close(); console.log('percento del quadro', JSON.stringify(M)); if (M.rosa > 1) guai.push(`maglie slavate in rosa sul ${M.rosa}% del quadro`); if (M.club < 5) guai.push('tifosi coi colori del club non visti'); }
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
