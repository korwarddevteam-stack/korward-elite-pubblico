/* [giro 3429 · PO-3656] Il compagno che abbraccia il marcatore a braccia al cielo ha due braccia vere: gomiti piegati e omero dentro i limiti di un braccio (lib/braccio-vero.mjs).
   Prima: gomiti a 7-15 gradi e omero destro girato di 150-161 gradi (limite 80). Partita vera, esultanza «arms_up», 20 secondi, misurata da braccia-partita-3197.mjs; verde e rosso insieme.
   Rosso: window.__CPM_NO_G3429. Un tentativo senza abbraccio (compagno arrivato tardi) si ripete, al massimo 3 volte; mai arrivato = non giudicato = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs';
const giro = (eti, flag) => new Promise(ok => { const dir = `out/g3429-${eti}`; const p = spawn(process.execPath, ['braccia-partita-3197.mjs', 'arms_up', dir, '20'], { env: { ...process.env, CPM_FLAG: flag } }); let t = ''; p.stdout.on('data', d => { t += d; }); p.stderr.on('data', d => { t += d; });
  p.on('close', () => { const r = t.trim().split('\n').reverse().find(x => x.startsWith('{')); let T = {}; try { T = JSON.parse(r); } catch (e) {} let gom = null; try { const C = JSON.parse(fs.readFileSync(`${dir}/arms_up.json`)); const L = C.flat().filter(o => o.i !== 0 && o.g === 'abbraccio577' && o.u > 0.4).flatMap(o => [o.x.l.gom, o.x.r.gom]).sort((a, b) => a - b); gom = L.length ? +L[L.length >> 1].toFixed(0) : null; } catch (e) {} ok({ q: T['altri abbraccio577'] || null, gom, err: /^ERR/m.test(t) }); }); });
const prova = async (eti, flag) => { for (let i = 0; i < 3; i++) { const r = await giro(eti, flag); if (r.q && r.q.n >= 6 && r.gom != null) return { ...r, tentativi: i + 1 }; } return null; };
const [v, r] = await Promise.all([prova('verde', ''), prova('rosso', '__CPM_NO_G3429')]);
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const mv = !v ? 'non giudicato' : v.err ? 'errore di pagina' : v.q.ko ? 'braccio fuori dai limiti' : v.gom < 30 ? 'braccia tese' : '', mr = !r ? 'non giudicato' : r.q.ko && r.gom < 30 ? '' : 'CIECO';
console.log(`verde: ${mv || 'a posto'} · rosso: ${mr || 'braccio girato e teso, come prima'}`); console.log(mv || mr ? '❌ abbraccio-gol-3429' : '✅ abbraccio-gol-3429'); process.exit(mv || mr ? 1 : 0);
