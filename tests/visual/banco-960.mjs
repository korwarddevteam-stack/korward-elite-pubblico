#!/usr/bin/env node
/* [giro 960 — PO-884 + PO-892] GUARDIANO «IL BANCO FEDELE DA' IL MOTORE ALLE SCENE FORZATE». Rosso __CPM_NO_G960 (src/15, in __CPM_FORCE_SIT).
   Perche': sul banco le scene forzate non avevano il motore: i ventidue li muoveva lo scrittore di scena e i portieri il vecchio ciclo, mentre
   in partita vera li muove B3 (`scenaMuovi`) da dove li ha lasciati il ponte di due minuti (giro 683: «lavoro grande»; giro 688: gi86 portiere
   a y 72 sul banco contro ~51 in partita). Ora `openMatch(..., {banco960:true})` aspetta la nascita del motore e ogni forzatura fa il ponte
   (44 passi del motore, ventidue messi dove il motore li porta, motore fermo per la scena). Opt-in: il banco di prima resta il default.
     VERDE (fedele): motore nato alla prima forzatura · un ponte per scena · nessun errore · portiere ospite di gi86 in [47,55] (partita vera 49-52).
     VERDE (vecchio, senza banco960): motore NON nato e nessun ponte: il banco di prima non cambia.
     ROSSO (fedele + __CPM_NO_G960): il motore c'e' ma nessun ponte → il guardiano deve uscire rosso.
   Uso: node banco-960.mjs · CPM_SOLO=fedele|vecchio|rosso · CPM_SCENE=86,62,13,31 */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { pagina960 } from './misura-960.mjs';
const SOLO = process.env.CPM_SOLO || ''; const SCENE = (process.env.CPM_SCENE || '86,62,13,31').split(',').map(Number);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 0; const righe = [];
const BRACCI = [{ nome: 'fedele', fedele: true, flags: '' }, { nome: 'vecchio', fedele: false, flags: '' }, { nome: 'rosso', fedele: true, flags: '__CPM_NO_G960' }];
for (const B of BRACCI) { if (SOLO && SOLO !== B.nome) continue; const motivi = [];
  const R = await pagina960(b, port, { scene: SCENE, fedele: B.fedele, flags: B.flags, nome: 'Banco960' });
  const ponti = R.righe.length ? (R.righe[R.righe.length - 1].p960 ? R.righe[R.righe.length - 1].p960.ponti : 0) : 0;
  const g86 = R.righe.find(r => r.gi === 86);
  console.log(`[${B.nome}] motore alla prima forzatura ${R.prima.mot} · ponti ${ponti}/${SCENE.length} · errori ${R.errori.length} · gi86 portiere ospite y ${g86 ? g86.gkO : 'n.d.'}`);
  console.log('   ' + R.righe.map(r => `gi${r.gi}:gkO${r.gkO}/mv${r.mv}/ax${r.ax}`).join(' '));
  if (R.errori.length) motivi.push('errori di pagina: ' + R.errori[0]);
  if (R.righe.length < SCENE.length) motivi.push(`non giudicato: ${R.righe.length} scene su ${SCENE.length}`);
  else if (B.nome === 'fedele') {
    if (!R.prima.mot) motivi.push('il motore non c\'e\' alla prima forzatura');
    if (ponti !== SCENE.length) motivi.push(`ponti ${ponti} su ${SCENE.length} scene`);
    if (R.righe.some(r => r.p960 && r.p960.err)) motivi.push('errore nel ponte: ' + R.righe.find(r => r.p960 && r.p960.err).p960.err);
    if (!g86 || g86.gkO == null || g86.gkO < 47 || g86.gkO > 55) motivi.push(`portiere di gi86 a y ${g86 && g86.gkO} fuori da [47,55]`);
  } else if (B.nome === 'vecchio') {
    if (R.prima.mot) motivi.push('il banco di prima ha il motore nato alla prima forzatura (doveva restare senza)');
    if (ponti) motivi.push(`il banco di prima ha fatto ${ponti} ponti`);
  } else {
    if (!R.prima.mot) motivi.push('non giudicato: col rosso il motore non e\' nato');
    else if (ponti > 0) motivi.push(`il rosso non riproduce: ${ponti} ponti fatti`);
  }
  righe.push(motivi.length ? `✗ braccio ${B.nome}: ${motivi.join(' · ')}` : `✓ braccio ${B.nome}: ${B.nome === 'fedele' ? 'motore nato, un ponte per scena, portiere come in partita' : B.nome === 'vecchio' ? 'il banco di prima non cambia' : 'senza il ponte il banco non e\' fedele (rosso riprodotto)'}`);
  if (motivi.length) esito = 1; }
console.log('\n' + righe.join('\n')); console.log(esito ? '\n❌ banco-960 ROSSO' : '\n✅ banco-960 VERDE');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); srv.close(); setTimeout(() => process.exit(esito), 200);
