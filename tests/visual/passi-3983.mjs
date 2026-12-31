/* [giro 3983 · Antonio 31/12 00:15 «il portiere avversario non e' stato mostrato, era in background rispetto al nome della sua squadra»]
   Guardiano: la sigla delle formazioni mostra TUTTI i passi anche con un fermo del telefono lento (2,5 s) mentre c'e' il titolo
   degli avversari. Prima la sigla in ritardo saltava i passi e il portiere avversario non compariva mai.
   Due bracci in parallelo sulla sonda partite-vere-3838 (telefono 360x640, Nazionale, regia accesa):
   verde = ogni reparto delle due squadre mostrato; rosso (__CPM_NO_G3983 + __CPM_NO_G3983R, passi corti di prima) = almeno un reparto saltato. */
import { spawn } from 'node:child_process';
const corri = (rosso) => new Promise(ok => {
  const env = { ...process.env, REGIA: '1', HOLD: '40000', TIPO: 'national', W: '360', H: '640', OUT: 'out/passi-3983', BLOCCA: '2500', ...(rosso ? { NO3983: '1', NO3983R: '1' } : {}) };
  const p = spawn('node', ['partite-vere-3838.mjs'], { env }); let out = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('close', () => { const m = out.match(/passi mostrati (\d+) (.*)/); ok(m ? m[2].trim().split(/\s+/) : null); });
});
/* ogni passo reparto si scrive r<indice>/<reparti della squadra>, con * per gli avversari: la squadra e' completa se li ha tutti */
const giudica = ps => { if (!ps) return null; const rep = s => ps.filter(x => x[0] === 'r' && x.endsWith('*') === s).map(x => x.replace('*', '').slice(1).split('/').map(Number));
  const pieno = v => v.length > 0 && v.length === v[0][1] && new Set(v.map(x => x[0])).size === v[0][1]; return pieno(rep(false)) && pieno(rep(true)); };
const [v, r] = await Promise.all([corri(false), corri(true)]);
console.log('verde:', v ? v.join(' ') : 'nessun dato'); console.log('rosso:', r ? r.join(' ') : 'nessun dato');
const gv = giudica(v), gr = giudica(r);
if (gv === null || gr === null) { console.log('ROSSO: non giudicato (la sonda non ha dato i passi)'); process.exit(1); }
if (!gv) { console.log('ROSSO: con un fermo del telefono la sigla salta un reparto'); process.exit(1); }
if (gr) { console.log('ROSSO: il braccio rosso non salta nessun reparto (il guardiano non vede il difetto)'); process.exit(1); }
console.log('VERDE: tutti i reparti delle due squadre mostrati anche col fermo; rosso visto (reparto saltato)');
