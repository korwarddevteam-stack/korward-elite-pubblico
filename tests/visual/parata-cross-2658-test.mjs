#!/usr/bin/env node
/* [giro 2658 PO-2885] SUL CROSS PARATO IL PRIMO PIANO DEL PORTIERE GUARDA IL PORTIERE. Il primo piano (giro 948) restringeva l'ottica a 17 gradi, poi la camera del cross (giro 1281)
   riscriveva posizione e sguardo: ottica stretta sul pallone che rotola, portiere fuori dal quadro. Partita vera, seme 1234, parate provocate (misura-710, corpi accesi, 412x915).
   Testimone __CPM_W1200 (fotogramma disegnato): fotogrammi con lo stringere pieno (peso >= 0,9) e il bacino fuori dal 90% del quadro.
     verde: almeno 3 parate e nessun fotogramma fuori · rosso (__CPM_NO_G2658): almeno 5 fotogrammi fuori. Una parata cambia posto fra una corsa e l'altra: un braccio che non giudica si rifa' una volta.
   Uso: node parata-cross-2658-test.mjs [CPM_BRACCIO=verde|rosso] */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const gira = (arm, semi = '1234') => new Promise(ok => { const js = `/tmp/parata-cross-${arm}-${process.pid}.json`;
  const p = spawn(process.execPath, ['misura-710.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_PARATA: '1', CPM_GLB: '1', CPM_W1200: '1', CPM_SEMI: semi, CPM_JSON: js, CPM_FLAG: arm === 'rosso' ? '__CPM_NO_G2658' : '' } });
  p.on('exit', () => { let o = []; try { o = JSON.parse(fs.readFileSync(js)); fs.unlinkSync(js); } catch (e) {}
    const S = o.flatMap(x => x.G1200 || []), F = S.flatMap(s => s.f).filter(x => x[17] >= 0.9 && x[15] != null), fuori = F.filter(x => !(Math.abs(x[15]) <= 0.9 && Math.abs(x[16]) <= 0.9));
    ok({ parate: S.length, stretti: F.length, fuori: fuori.length, max: fuori.length ? Math.max(...fuori.map(x => Math.abs(x[15]))) : 0 }); }); });
const buono = (arm, r) => r.parate >= 3 && r.stretti >= 10 && (arm === 'rosso' ? r.fuori >= 5 : r.fuori === 0);
const esito = async arm => { let r = await gira(arm), n = 1; if (!buono(arm, r) && (arm === 'rosso' || r.parate < 3)) { r = await gira(arm, '1234,77'); n = 2;/* [giro 4041] due partite: su GitHub una sola a volte non aveva una parata su cross (7 parate, 0 fuori) */ } const v = buono(arm, r); console.log((v ? '✓ ' : '✗ ') + arm + ' ' + JSON.stringify({ ...r, giri: n })); return v; };
const E = await Promise.all((process.env.CPM_BRACCIO || 'verde,rosso').split(',').map(esito)), va = E.every(Boolean);
console.log(va ? '✅ parata-cross-2658 verde' : '❌ parata-cross-2658 ROSSO'); process.exit(va ? 0 : 1);
