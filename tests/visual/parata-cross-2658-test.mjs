#!/usr/bin/env node
/* [giro 2658 PO-2885] SUL CROSS PARATO IL PRIMO PIANO DEL PORTIERE GUARDA IL PORTIERE. Il primo piano (giro 948) restringeva l'ottica a 17 gradi, poi la camera del cross (giro 1281)
   riscriveva posizione e sguardo: ottica stretta sul pallone che rotola, portiere fuori dal quadro. Partita vera, seme 1234, parate provocate (misura-710, corpi accesi, 412x915).
   Testimone __CPM_W1200 (fotogramma disegnato): fotogrammi con lo stringere pieno (peso >= 0,9) e il bacino fuori dal 90% del quadro.
     verde: almeno 3 parate e nessun fotogramma fuori · rosso (__CPM_NO_G2658). Una parata cambia posto fra una corsa e l'altra: un braccio che non giudica si rifa' una volta.
   [giro 4042 PO-4269] Il braccio rosso non passa piu' dalla partita vera: su GitHub puo' non capitare una parata su cross con la camera del compagno (5 parate, 0 fuori). Ora sono due cross PROVOCATI
     (scena 46 dai punti 92,20 e 84,85, compagno parato): il portiere nel primo piano sta al centro (|x| fino a 0,07 del mezzo quadro), col difetto di lato (0,34-0,50). Verde: |x| sotto 0,15 in
     tutte e due, piu' la partita vera come prima. Rosso: |x| oltre 0,3 in tutte e due. Scena non vista (meno di 5 fotogrammi stretti) = non giudicato = rosso.
   Uso: node parata-cross-2658-test.mjs [CPM_BRACCIO=verde|rosso] */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const gira = (arm, semi = '1234') => new Promise(ok => { const js = `/tmp/parata-cross-${arm}-${process.pid}.json`;
  const p = spawn(process.execPath, ['misura-710.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_PARATA: '1', CPM_GLB: '1', CPM_W1200: '1', CPM_SEMI: semi, CPM_JSON: js, CPM_FLAG: arm === 'rosso' ? '__CPM_NO_G2658' : '' } });
  p.on('exit', () => { let o = []; try { o = JSON.parse(fs.readFileSync(js)); fs.unlinkSync(js); } catch (e) {}
    const S = o.flatMap(x => x.G1200 || []), F = S.flatMap(s => s.f).filter(x => x[17] >= 0.9 && x[15] != null), fuori = F.filter(x => !(Math.abs(x[15]) <= 0.9 && Math.abs(x[16]) <= 0.9));
    ok({ parate: S.length, stretti: F.length, fuori: fuori.length, max: fuori.length ? Math.max(...fuori.map(x => Math.abs(x[15]))) : 0 }); }); });
const buono = r => r.parate >= 3 && r.stretti >= 10 && r.fuori === 0;
const scena = (arm, pos) => new Promise(ok => { const dir = fs.mkdtempSync('/tmp/parata-cross-s-');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '46', CPM_POS: pos, CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '7', CPM_OGNI: '900',
    CPM_FLAGS: (arm === 'rosso' ? '__CPM_NO_G2658,' : '') + '__CPM_CONTA2178=1,__CPM_SPRECA174=saved', CPM_ARRAY: '__L2658', CPM_INIT: 'window.__CPM_W1200={get L(){return window.__L2658},set L(v){window.__L2658=v}};' } });
  p.on('exit', () => { let L = []; try { L = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const X = L.flatMap(q => q.f || []).filter(x => x[17] >= 0.9 && x[15] != null).map(x => Math.abs(x[15])); ok({ pos, stretti: X.length, x: X.length ? +Math.max(...X).toFixed(2) : null }); }); });
const scene = async arm => { const S = []; for (const q of ['92,20', '84,85']) { let r = await scena(arm, q); if (r.stretti < 5) r = await scena(arm, q);/* non giudicata: una ripetizione */ S.push(r); }
  const v = S.every(r => r.stretti >= 5 && (arm === 'rosso' ? r.x >= 0.3 : r.x <= 0.15)); console.log((v ? '✓ ' : '✗ ') + arm + ' cross provocati ' + JSON.stringify(S)); return v; };
const esito = async arm => { const sc = await scene(arm); if (arm === 'rosso') return sc; return (await partita(arm)) && sc; };
const partita = async arm => { let r = await gira(arm), n = 1; if (!buono(r) && r.parate < 3) { r = await gira(arm, '1234,77'); n = 2;/* [giro 4041] due partite: su GitHub una sola a volte non aveva una parata su cross (7 parate, 0 fuori) */ } const v = buono(r); console.log((v ? '✓ ' : '✗ ') + arm + ' ' + JSON.stringify({ ...r, giri: n })); return v; };
const E = await Promise.all((process.env.CPM_BRACCIO || 'verde,rosso').split(',').map(esito)), va = E.every(Boolean);
console.log(va ? '✅ parata-cross-2658 verde' : '❌ parata-cross-2658 ROSSO'); process.exit(va ? 0 : 1);
