#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 10:15 «giocatori o personaggi 3D che si muovono sul posto senza alcun senso»] GUARDIANO DEI PASSI
   SUL POSTO NEGLI HIGHLIGHTS. Lancia due volte la sonda passi-partita-1029.mjs (partita vera, corpi accesi, 412x915): braccio verde e
   braccio rosso (__CPM_NO_G1029P, la clip «idle» di prima), in parallelo, CPM_T1029 secondi reali ciascuno (default 150 = tre highlights).
   Grandezza: secondi-corpo «sul posto» (bacino fermo entro 0,15 in 1,5 s, un piede che fa piu' di 0,25 o si alza due volte, corpo sullo
   schermo) diviso secondi-corpo misurati, nella fase di SCELTA (hl_choose), dove tutti aspettano fermi.
   VERDE: quota <= 5% con almeno 60 secondi-corpo misurati (meno = non giudicato = rosso), nessun errore di pagina, clip calmata almeno
   una volta. ROSSO: quota >= 12% (il difetto torna). Misurato alla nascita: verde 1,4-1,5%, rosso 21%. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const T = process.env.CPM_T1029 || '150';
const corri = rosso => new Promise(ok => { const p = spawn(process.execPath, [new URL('./passi-partita-1029.mjs', import.meta.url).pathname, T], { env: { ...process.env, ...(rosso ? { CPM_ROSSO1029: '1' } : {}) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', c => ok({ c, o })); });
const [v, r] = await Promise.all([corri(false), new Promise(ok => setTimeout(() => corri(true).then(ok), 4000))]);
const leggi = f => { try { return JSON.parse(fs.readFileSync(new URL('./out/passi-1029/' + f, import.meta.url))); } catch (e) { return null; } };
const V = leggi('partita.json'), R = leggi('partita-rosso.json');
const q = X => X && X.tot && X.tot.hl_choose ? { mis: +X.tot.hl_choose.toFixed(1), quota: +(((X.flag && X.flag.hl_choose) || 0) / X.tot.hl_choose).toFixed(3) } : { mis: 0, quota: null };
const qv = q(V), qr = q(R);
const ok = { misurato: qv.mis >= 60, quota: qv.quota != null && qv.quota <= 0.05, errori: !!V && V.pageerror.length === 0, calmata: !!(V && V.idle1029 && V.idle1029.some(n => n > 0)) };
const rossoOk = qr.mis >= 60 && qr.quota >= 0.12;
console.log(JSON.stringify({ verde: { ...qv, idle1029: V && V.idle1029, esito: V && V.flag, pageerror: V && V.pageerror }, rosso: { ...qr, esito: R && R.flag }, uscite: [v.c, r.c] }));
if (v.c || r.c) console.log(v.o.slice(-600), r.o.slice(-600));
console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? 'ok' : 'NON ROSSO');
const tutti = Object.values(ok).every(Boolean) && rossoOk;
console.log(tutti ? `✅ passi-1029 VERDE: sul posto in scelta ${(qv.quota * 100).toFixed(1)}% (rosso ${(qr.quota * 100).toFixed(1)}%)` : '❌ passi-1029 ROSSO');
process.exit(tutti ? 0 : 1);
