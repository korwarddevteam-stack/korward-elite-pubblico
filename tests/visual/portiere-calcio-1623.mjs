#!/usr/bin/env node
/* GUARDIANO giro 1623 (PO-1850) — il portiere giudica se il pallone gli passa a portata da dove SARA' al calcio, non da dove sta all'armo.
   Gioca portiere-223 (stesse misure, stesse soglie) su quattro tiri sul palo, col portiere messo all'armo a 4,8 u di lato dal pallone
   (gancio __CPM_LAT295): appena oltre la portata (4,5 + 0,25), ma in corsa verso il suo punto, quindi a 4,1-4,3 u quando il pallone parte.
     verde: si tuffa 4 volte su 4, nessun difetto di portiere-223;   rosso (__CPM_NO_G1623): resta fermo a portata almeno 3 volte su 4.
   Uso: node portiere-calcio-1623.mjs   (CPM_SOLO=verde|rosso)   ~2 min */
import { spawnSync } from 'node:child_process';
const SCENE = '1:0:volee::4.8,88:0:volee::4.8,1:0:volee::4.8,88:0:volee::4.8', SOLO = process.env.CPM_SOLO || '';
const gioca = (rosso) => {
  const env = { ...process.env, CPM_KINDS: 'post', CPM_SCENE: SCENE }; delete env.CPM_NO1623; delete env.CPM_ROSSO; if (rosso) env.CPM_NO1623 = '1';
  const r = spawnSync(process.execPath, ['portiere-223.mjs'], { env, encoding: 'utf8', cwd: new URL('.', import.meta.url).pathname, maxBuffer: 1 << 26 });
  const o = r.stdout || '';
  console.log(`— braccio ${rosso ? 'ROSSO (__CPM_NO_G1623)' : 'VERDE'}`); for (const l of o.split('\n')) if (/^  · |nessun gesto|corpo parte|===/.test(l)) console.log(l.slice(0, 260));
  const m = o.match(/=== (\d+) tiri sbagliati giudicati · (\d+) con un gesto/);
  return { uscita: r.status, giud: m ? +m[1] : 0, gesti: m ? +m[2] : 0, fermo: (o.match(/portiere FERMO su un pallone/g) || []).length };
};
const g = [];
if (SOLO !== 'rosso') { const v = gioca(false); if (v.giud < 4) g.push(`verde: ${v.giud} tiri giudicati su 4`); if (v.gesti < v.giud || v.uscita !== 0) g.push(`verde: ${v.gesti} gesti su ${v.giud}, portiere-223 uscita ${v.uscita}`); }
if (SOLO !== 'verde') { const r = gioca(true); if (r.fermo < 3) g.push(`rosso: portiere fermo a portata ${r.fermo} volte su ${r.giud}, attese almeno 3`); }
console.log(g.length ? `❌ portiere-calcio-1623 ROSSO — ${g.join(' · ')}` : `✅ portiere-calcio-1623 VERDE${SOLO ? ' (solo ' + SOLO + ')' : ' (verde e rosso)'}`);
process.exit(g.length ? 1 : 0);
