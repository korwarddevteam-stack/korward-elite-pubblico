#!/usr/bin/env node
/* [giro 2402 · PO-2629] GUARDIANO: LA COREOGRAFIA NON HA BUCHI. Un ingresso vero (catalogo di coreografie-244, «diagonali», due anelli): in ogni fila il
   vuoto piu' largo fra due cartoncini e' una scala (<= 2,2 u), nessuna posizione rotta, un disegno solo. Prima i posti vuoti lasciavano strisce nere
   nell'anello di sopra. CPM_ROSSO=1 gira con __CPM_NO_G2402 e deve uscire 1. */
import { spawn } from 'node:child_process'; import os from 'node:os'; import path from 'node:path';
const r = await new Promise(ok => { const p = spawn(process.execPath, ['coreografie-244.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_CATALOGO: 'diagonali', CPM_TIPO: 'big', CPM_TAG: 'g2402', CPM_FOTO_DIR: path.join(os.tmpdir(), 'g2402'), CPM_NO: process.env.CPM_ROSSO === '1' ? '__CPM_NO_G2402' : '' } });
  let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', () => { const l = o.split('\n').find(x => x.startsWith('{')); try { ok(JSON.parse(l)); } catch (e) { ok({ errore: o.slice(-200) }); } }); });
const W = r.W || {}, B = W.buco, guai = []; console.log(JSON.stringify({ accesa: r.accesa, W }));
if (r.errore || r.err206 || (r.errori || []).length) guai.push('errore ' + (r.errore || r.err206 || r.errori[0])); if (!r.accesa || !B) guai.push('non giudicato: coreografia mai accesa');
if (B && B[1] > 0) guai.push(`${B[1]} vuoti oltre la larghezza di una scala, il piu' largo ${B[0]} u`); if (B && B[2]) guai.push('cartoncini con posizione rotta'); if (W.pezzi !== 1) guai.push(`${W.pezzi} disegni`);
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE');
