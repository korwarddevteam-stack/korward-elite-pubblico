#!/usr/bin/env node
/* [giro 740 PO-986] GUARDIANO «sul tiro del compagno fuori il portiere non si tuffa, sul palo si tuffa a meta' volo ed e' battuto».
   [giro 3886 PO-4113] prima giocava partite vere in cerca di sei tiri (misura-740): sul runner 32 minuti e «servono 2, ne ho visto 1». Ora i tiri sono provocati (__CPM_SPRECA174) a passo
   fisso con film-1700, corpi accesi, in quattro cross del catalogo (gi14, gi16, gi84, gi96: il ramo in cui il tuffo si armava presto). Testimone __CPM_W735: uGk = primo punto del
   volo (0-1) col gesto del portiere armato, uGw = primo con la clip di tuffo visibile, gwMax = peso massimo della clip.
     verde: fuori = nessun gesto e clip sempre sotto 0,05 · palo = tuffo in ogni tiro, mai prima di 0,4 del volo;
     rosso (__CPM_NO_G740, comportamento del giro 735): tuffo gia' armato a inizio volo (<= 0,2) in tutti gli otto tiri.
   Quattro tiri per esito e braccio, o non giudicato = rosso. Se l'esito mostrato e' quello deciso lo dice tiri-726. misura-740.mjs resta come sonda per le partite vere.   (~60 s) */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const gira = (esito, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'td740-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '14,16,84,96', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '256', CPM_H: '505', CPM_DSF: '0.5', CPM_ARRAY: '__CPM_W735', CPM_FLAGS: `__CPM_REC=1,__CPM_CONTA2178=0,__CPM_SPRECA174=${esito}${flag}` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.filter(q => q.m === esito)); }); });
const R4 = '__CPM_NO_G740', B = {}; for (const e of ['wide', 'post']) [B[e], B[e + 'R']] = await Promise.all([gira(e, ''), gira(e, ',' + R4)]);
const g = [], dice = L => L.map(q => `gi${q.k % 1000} gesto ${q.uGk ?? 'mai'} clip ${q.uGw ?? 'mai'} peso ${(+q.gwMax || 0).toFixed(2)}`).join(' · ');
for (const [k, L] of Object.entries(B)) { console.log(`${k.endsWith('R') ? 'rosso' : 'verde'} ${k.startsWith('wide') ? 'fuori' : 'palo'}: ${dice(L)}`); if (L.length !== 4) g.push(`${k}: ${L.length} tiri su 4, non giudicato`); }
for (const q of B.wide) if (q.uGk != null || q.gwMax >= 0.05) g.push(`verde: gi${q.k % 1000} tiro fuori col portiere in tuffo`);
for (const q of B.post) { if (q.uGk == null) g.push(`verde: gi${q.k % 1000} palo senza tuffo`); else if (q.uGk < 0.4 || (q.uGw != null && q.uGw < 0.4)) g.push(`verde: gi${q.k % 1000} tuffo sul palo a ${q.uGk} del volo (minimo 0,4)`); }
for (const q of [...B.wideR, ...B.postR]) if (!(q.uGk <= 0.2)) g.push(`rosso: gi${q.k % 1000} il difetto non si vede (${q.uGk ?? 'mai'})`);
if (g.length) { console.log('❌ tuffo-740'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ tuffo-740 (verde + rosso)');
