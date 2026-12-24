#!/usr/bin/env node
/* GUARDIANO giro 2033 (PO-2260) — sul palo il portiere si tuffa anche se il pallone entra nella sua portata MENTRE vola.
   Gioca portiere-223 (stesse misure, stesse soglie) su quattro tiri a giro sul palo (gi17, volo 1,4 s), col portiere messo all'armo a 6,3 u di lato
   dal pallone (gancio __CPM_LAT295): al calcio e' ancora fuori portata (circa 5,2 u), ma camminando verso il suo punto ci arriva.
     verde: si tuffa 4 volte su 4, nessun difetto di portiere-223;   rosso (__CPM_NO_G2033): non si tuffa almeno 3 volte su 4.
   Uso: node palo-volo-2033.mjs   (CPM_SOLO=verde|rosso)   ~2 min */
import { spawnSync } from 'node:child_process';
const SCENE = Array(4).fill('17:2:giro::' + (process.env.CPM_LAT || 6.3)).join(','), SOLO = process.env.CPM_SOLO || '';
const gioca = (rosso) => {
  const env = { ...process.env, CPM_KINDS: 'post', CPM_SCENE: SCENE }; delete env.CPM_NO1623; delete env.CPM_NO2033; delete env.CPM_ROSSO; if (rosso) env.CPM_NO2033 = '1';
  const r = spawnSync(process.execPath, ['portiere-223.mjs'], { env, encoding: 'utf8', cwd: new URL('.', import.meta.url).pathname, maxBuffer: 1 << 26 });
  const o = r.stdout || '';
  console.log(`— braccio ${rosso ? 'ROSSO (__CPM_NO_G2033)' : 'VERDE'}`); for (const l of o.split('\n')) if (/^  · |nessun gesto|corpo parte|===/.test(l)) console.log(l.slice(0, 260));
  const m = o.match(/=== (\d+) tiri sbagliati giudicati · (\d+) con un gesto/);
  return { uscita: r.status, giud: m ? +m[1] : 0, gesti: m ? +m[2] : 0, fermo: (o.match(/portiere FERMO su un pallone/g) || []).length };
};
const g = [];
if (SOLO !== 'rosso') { const v = gioca(false); if (v.giud < 4) g.push(`verde: ${v.giud} tiri giudicati su 4`); if (v.gesti < v.giud || v.uscita !== 0) g.push(`verde: ${v.gesti} gesti su ${v.giud}, portiere-223 uscita ${v.uscita}`); }
if (SOLO !== 'verde') { const r = gioca(true); if (r.giud - r.gesti < 3) g.push(`rosso: portiere senza tuffo ${r.giud - r.gesti} volte su ${r.giud}, attese almeno 3`); }
console.log(g.length ? `❌ palo-volo-2033 ROSSO — ${g.join(' · ')}` : `✅ palo-volo-2033 VERDE${SOLO ? ' (solo ' + SOLO + ')' : ' (verde e rosso)'}`);
process.exit(g.length ? 1 : 0);
