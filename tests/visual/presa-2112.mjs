#!/usr/bin/env node
/* [giro highlights credibili 21/12, numero dal treno] GUARDIANO «la parata comoda e' una presa».
   Partita vera (notte, seme 555, 15'): riga «Tiro debole, para comodo», il portiere fa il riflesso col corpo e il pallone rotola a 6 u
   davanti a lui per tutta la scena. Per ogni scena: tiro forzato «parato» (misura-367, corpi accesi, pagina nuova), riga a schermo e
   pallone a fine scena misurato sulle mesh contro il portiere (testimone __CPM_GK229).
     verde: almeno 2 tiri con riga «comodo»/«parata facile»; su ognuno il pallone a fine scena entro 0,9 u dal portiere e sopra 0,5 di quota
            (in mano) e le due mani a non piu' di 0,2 u dal suo centro (testimone __CPM_M2112, IK delle braccia); nessun errore di pagina.
     rosso (__CPM_NO_G2112C, parata di prima): almeno 1 tiro con quella riga e il pallone a piu' di 2 u dal portiere.
   Pezzo 5: anche il RIGORE comodo (gi58) e' una presa (prima il pallone tornava a 8-10 u, sul dischetto); stesso rosso.
   Uso: node presa-2112.mjs  (CPM_ARMI=verde,rosso · CPM_SCENE=gi:ai:fam,… · CPM_PAR=3) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer } = await import('./lib/harness.mjs');
const { tiro } = await import('./misura-367.mjs');
const SC = (process.env.CPM_SCENE || '8:0:tiro-da-fuori,11:0:tiro-da-fuori,165:0:tiro-potenza,62:1:di-prima,0:0:uno-contro-uno,12:0:a-giro,0:2:pallonetto,169:1:pallonetto,58:2:rigore,58:1:rigore'/* [pezzo 5] + due rigori comodi (gi58, col portiere sulla linea: __CPM_PRESENT) *//* le otto scene con riga comoda su 14 di misura-367 (misurato: col rosso 8 su 8 a 3,7-6,4 u dal portiere) */).split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; });
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(','), PAR = +(process.env.CPM_PAR || 3);
const srv = await startServer(); /* le scene di tiro */ const port = srv.address().port;
const lavori = []; for (const arm of ARMI) for (const sc of SC) lavori.push({ arm, sc });
const ris = []; let nx = 0;
await Promise.all(Array.from({ length: PAR }, async () => { while (nx < lavori.length) { const L = lavori[nx++];
  const opz = { kind: 'saved', bandiera: [L.arm === 'rosso' ? '__CPM_NO_G2112C' : null, L.sc.fam === 'rigore' ? '__CPM_PRESENT' : null].filter(Boolean).join(',') || null };/* [pezzo 5] sul rigore il portiere si giudica sulla linea: col teatro spento sul banco e' in viaggio dalla scena prima */
  let o = await tiro(null, port, L.sc, opz); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, L.sc, opz);
  if (L.arm === 'verde' && o.m2112 && o.m2112.w < 1) o = await tiro(null, port, L.sc, opz);/* [giro 3761] misura presa mentre le mani arrivano (peso in salita, 0,25 s): si rifa' una volta. A regime sempre 0,17 (6 scene seguite per fotogramma) */
  const t = (o.testo || []).join(' | '), R = o.R || [], Z = R[R.length - 1] || null;
  const comodo = /comodo|parata facile/i.test(t);
  const d = Z && Z.gx != null ? Math.hypot(Z.bx - Z.gx, Z.bz - Z.gz) : null;
  const M = o.m2112 || null; const r = { arm: L.arm, sc: L.sc, M, skip: o.skip || (!o.glb ? 'corpi GLB non accesi' : null), t, comodo, d, by: Z ? Z.by : null, errs: o.errs || [] };
  ris.push(r);
  console.log(`  ${L.arm.padEnd(5)} gi${L.sc.gi} a${L.sc.ai} ${L.sc.fam.padEnd(15)} ` + (r.skip ? 'NON GIUDICATO: ' + r.skip : `fine: pallone a ${d == null ? '—' : d.toFixed(2)} u dal portiere, quota ${Z ? (+Z.by).toFixed(2) : '—'}, mani ${M ? M.dl + '/' + M.dr + ' peso ' + M.w : '—'}`) + ` · «${t.slice(0, 80)}»`);
} }));
srv.close();
const g = [];
/* [giro 3591 PO-3818] IL CUCCHIAIO LETTO DAL PORTIERE: la riga dice «raccoglie il pallone»; prima il pallone cadeva e rotolava fino a chi aveva tirato. Tasto vero del rigore (film-1700, CPM_SP),
   passo fisso. Verde: 1,2 s dopo l'arrivo il pallone e' in mano (entro 0,9 u, quota sopra 0,5) fino a fine scena. Rosso __CPM_NO_G3591: a piu' di 2 u. */
if (!process.env.CPM_SCENE) {
  const { spawn } = await import('node:child_process');
  const cucchiaio = rosso => new Promise(ok => { const dir = fs.mkdtempSync('/tmp/presa3591-'); const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '5', CPM_SP: 'pen_chip:saved', CPM_SEME: '11', CPM_OGNI: '0', CPM_SEC: '6', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_GK229', CPM_FLAGS: '__CPM_REC229' + (rosso ? ',__CPM_NO_G3591' : '') } });
    p.on('exit', () => { let r = null; try { const A = JSON.parse(fs.readFileSync(dir + '/array.json')), L = (Array.isArray(A) ? A : Object.values(A)).flat(9).filter(q => q && q.bx != null && q.gx != null), f = L.map(q => q.at).lastIndexOf(1), D = L.slice(f + 1).filter(q => q.ck - L[f].ck > 1.2); r = { n: D.length, max: +Math.max(...D.map(q => Math.hypot(q.bx - q.gx, q.bz - q.gz))).toFixed(2), by: +Math.min(...D.map(q => q.by)).toFixed(2) }; } catch (_e) { } fs.rmSync(dir, { recursive: true, force: true }); ok(r); }); });
  const [cv, cr] = await Promise.all([cucchiaio(false), cucchiaio(true)]); console.log('cucchiaio · verde', JSON.stringify(cv), '· rosso', JSON.stringify(cr));
  if (!cv || !cr || cv.n < 10 || cr.n < 10) g.push('cucchiaio: non giudicato');
  else { if (cv.max > 0.9 || cv.by < 0.5) g.push(`cucchiaio: il portiere non tiene il pallone (${cv.max} u, quota ${cv.by})`); if (cr.max < 2) g.push('cucchiaio rosso: il difetto non si vede'); }
}
for (const arm of ARMI) {
  const R = ris.filter(r => r.arm === arm && !r.skip && r.d != null), C = R.filter(r => r.comodo), err = ris.filter(r => r.arm === arm && r.errs.length).length;
  const tenuti = C.filter(r => r.d <= 0.9 && r.by >= 0.5).length, mani = C.filter(r => r.M && r.M.k === 2 && r.M.dl <= 0.2 && r.M.dr <= 0.2).length, lontani = C.filter(r => r.d > 2).length;
  console.log(`${arm}: giudicati ${R.length} · riga comoda ${C.length} · in mano ${tenuti} · con le due mani ${mani} · a piu' di 2 u ${lontani} · pagine con errori ${err}`);
  if (arm === 'verde') {
    if (C.length < 2) g.push(`verde: solo ${C.length} tiri con riga comoda (servono 2): non giudicato`);
    else { if (tenuti < C.length) g.push(`verde: ${C.length - tenuti} parate comode senza il pallone in mano`); if (mani < C.length) g.push(`verde: ${C.length - mani} parate comode senza le due mani sul pallone (entro 0,2 u)`); }
    if (err) g.push(`verde: ${err} pagine con errori`);
  } else if (C.length < 1) g.push('rosso: nessun tiro con riga comoda: non giudicato');
  else if (lontani < 1) g.push('rosso: il difetto non si vede (nessuna parata comoda col pallone lontano)');
}
if (g.length) { console.log('❌ presa-2112'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ presa-2112 (' + ARMI.join(' + ') + ')');
