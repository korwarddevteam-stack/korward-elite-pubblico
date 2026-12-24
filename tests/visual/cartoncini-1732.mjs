#!/usr/bin/env node
/* [giro 1732 · PO-1959] GUARDIANO: LA COREOGRAFIA LA FANNO I TIFOSI. Gioca due ingressi veri (salvataggio, partita, ingresso) col catalogo di
   coreografie-244: «sigla» e «gira». Pretende: coreografia accesa, un disegno solo per curva, almeno 300 cartoncini (uno per posto occupato),
   «gira» che si muove, nessun errore di scena o di pagina. CPM_ROSSO=1 gira con __CPM_NO_G1732 (superficie unica) e deve uscire 1. */
import { spawn } from 'node:child_process'; import os from 'node:os'; import path from 'node:path';
const gira = id => new Promise(ok => { const p = spawn(process.execPath, ['coreografie-244.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_CATALOGO: id, CPM_TIPO: 'big', CPM_TAG: 'g1732', CPM_FOTO_DIR: path.join(os.tmpdir(), 'g1732'), CPM_NO: process.env.CPM_ROSSO === '1' ? '__CPM_NO_G1732' : '' } });
  let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', () => { const r = o.split('\n').find(l => l.startsWith('{')); try { ok(JSON.parse(r)); } catch (e) { ok({ errore: o.slice(-200) }); } }); });
const ID = ['sigla', 'gira'], R = await Promise.all(ID.map(gira)), guai = [];
R.forEach((r, i) => { const W = r.W || {}; console.log(ID[i], JSON.stringify({ accesa: r.accesa, simuove: r.simuove, W, err: r.err206 || r.errore || (r.errori || [])[0] || null }));
  if (r.errore || r.err206 || (r.errori || []).length) guai.push(ID[i] + ': errore ' + (r.errore || r.err206 || r.errori[0]));
  if (!r.accesa) guai.push(ID[i] + ': non giudicato, coreografia mai accesa'); if (W.id !== ID[i]) guai.push(ID[i] + ': in scena c\'e\' ' + W.id);
  if (!(W.cartoncini >= 300)) guai.push(`${ID[i]}: ${W.cartoncini | 0} cartoncini`); if (W.pezzi !== 1) guai.push(`${ID[i]}: ${W.pezzi} disegni per la curva`); });
if (!R[1].simuove) guai.push('«gira» e\' ferma');
if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE');
