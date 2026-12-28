#!/usr/bin/env node
/* [7.999.62 guardiano — taccuino PO #78 «punizione fuori: il portiere non si tuffa»] Dal 5.83.0 il portiere non reagiva ai tiri
   fuori, compresa la punizione che esce di poco. Ora sul piazzato vicino ai pali (e sul rigore fuori) si tuffa, corto.
   [giro 3508] La prova aspettava 3,5 s veri dopo il tocco e sul banco lento leggeva l'esito prima del tiro (dal giro 3211 c'e' la rincorsa):
   0 punizioni giudicate su 16. Ora due punizioni «Bordata potente» col pulsante vero e l'esito fuori imposto, a tempo di scena (film-1700).
   VERDE → mentre il pallone e' in volo il portiere si sposta di almeno 0,3 u verso il lato del tiro, in tutte e due le scene;
   ROSSO → con __CPM_NO_FKGK62 resta fermo (meno di 0,05 u) in tutte e due. Scena senza tiro fuori = non giudicata = rosso.
   Uso: node punizione-fuori-62.mjs   ·   CPM_SOLO=verde|rosso */
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const GI = ['13', '161'], base = fs.mkdtempSync(path.join(os.tmpdir(), 'pf62-'));
const gira = rosso => new Promise(ok => { const dir = path.join(base, rosso ? 'r' : 'v');
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI.join(), CPM_AZ: '0', CPM_SP: 'fk_power:wide', CPM_OGNI: '0', CPM_SEC: '5', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_FKGK62' : '' } })
    .on('close', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(path.join(dir, 'scene.json'))); } catch (e) {}
      ok(GI.map(gi => { const F = S[gi] || [], b0 = F[0] && F[0].bw, gk = f => (f.corpi || []).find(c => String(c[2]).startsWith('G') && c[0] > 40);
        const fine = b0 ? F.findIndex(f => f.bw[0] >= 48.5) : -1; /* il pallone arriva al fondo */
        if (fine < 0 || Math.abs(F[fine].bw[2]) <= 3.7) return { gi, no: 'nessun tiro fuori' };
        const g0 = gk(F[0]); if (!g0) return { gi, no: 'portiere non letto' };
        const lato = Math.sign(F[fine].bw[2] - g0[1]); let sp = 0;
        for (const f of F.slice(0, fine + 1)) { const g = gk(f); if (g) sp = Math.max(sp, (g[1] - g0[1]) * lato); }
        return { gi, z: F[fine].bw[2], sp }; })); }); });
let bene = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const L = await gira(br === 'rosso'), giud = L.every(o => !o.no);
  const v = giud && L.every(o => br === 'verde' ? o.sp >= 0.3 : o.sp < 0.05); bene = bene && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ` + L.map(o => `gi${o.gi} ` + (o.no || `pallone fuori a z ${o.z.toFixed(1)}, portiere ${o.sp.toFixed(2)} u verso il pallone`)).join(' · '));
}
fs.rmSync(base, { recursive: true, force: true });
console.log(fin.join('\n')); console.log(bene ? '✅ punizione-fuori-62 verde (e il rosso si vede)' : '❌ punizione-fuori-62 ROSSO'); process.exit(bene ? 0 : 1);
