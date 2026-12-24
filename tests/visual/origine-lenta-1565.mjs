// [giro 1565 PO-1792] Guardiano: a telefono lento (CPU x6) il pallone del cross/angolo sta sul crossatore gia' nella scelta.
// Prima del rimedio sotto il velo dell'intro l'inseguitore lo portava a 1,7 u per fotogramma e in scelta era a 76 u
// (rosso del runner, Chrome 161). Gira cross-origine col processore rallentato; braccio rosso: CPM_ROSSO=1 (__CPM_NO_G1565),
// che deve uscire ROSSO (questo script esce 0 se il braccio scelto da' l'esito atteso).
import { spawnSync } from 'node:child_process';
const rosso = !!process.env.CPM_ROSSO;
const env = { ...process.env, CPM_CPU_LENTO: process.env.CPM_CPU_LENTO || '6' };
delete env.CPM_ROSSO; /* cross-origine ha un suo CPM_ROSSO (__CPM_NO_ORIG26) */
if (rosso) env.CPM_FLAGS = [env.CPM_FLAGS, '__CPM_NO_G1565'].filter(Boolean).join(',');
const r = spawnSync(process.execPath, ['cross-origine-test.mjs'], { env, encoding: 'utf8', cwd: new URL('.', import.meta.url).pathname });
process.stdout.write(r.stdout || ''); process.stderr.write(r.stderr || '');
const verde = r.status === 0;
console.log(rosso ? (verde ? '❌ FAIL origine-lenta-1565 (rosso): il braccio senza rimedio non e\' rosso' : '✅ PASS origine-lenta-1565 (rosso atteso)')
  : (verde ? '✅ PASS origine-lenta-1565' : '❌ FAIL origine-lenta-1565'));
process.exit(rosso ? (verde ? 1 : 0) : (verde ? 0 : 1));
