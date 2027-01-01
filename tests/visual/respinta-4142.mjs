/* [giro 4142 · PO-4369] L'AZIONE CONTINUA DOPO LA RESPINTA, E NON E' MAI DUE VOLTE LA STESSA.
   Scene forzate a passo fisso (film-1700), corpi accesi. Tre prove:
     P  sei parate di fila: il pallone respinto lo gioca qualcuno (difensore, compagno o eroe), mai lo stesso seguito due volte di fila, calcio al piede
        (<= 1 u) e il pallone non entra MAI in porta (il punteggio e' deciso altrove);
     F  ogni seguito imposto uno alla volta: esce quello chiesto;
     G  tre gol in ribattuta: combinazione diversa ogni volta, calcio al piede, pallone in rete.
   CPM_ROSSO=1 (o il braccio rosso in coda) spegne il giro con __CPM_NO_G4142: nessun seguito. Uso: npm run respinta-4142 */
import { spawn } from 'child_process'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const QUI = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(QUI, 'out/respinta-4142');
const film = (nome, gi, esito, flags) => new Promise(ok => { const o = path.join(OUT, nome); fs.rmSync(o, { recursive: true, force: true }); fs.mkdirSync(o, { recursive: true });
  const p = spawn('node', ['film-1700.mjs'], { cwd: QUI, stdio: ['ignore', 'ignore', 'pipe'], env: { ...process.env, CPM_OUT: o, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: esito, CPM_FLAGS: flags, CPM_SEC: '6', CPM_OGNI: '0', CPM_CASO: '1', CPM_ARRAY: '__CPM_G4142,__CPM_P4142' } });
  let er = ''; p.stderr.on('data', d => er += d); const t = setTimeout(() => p.kill(), 420000);
  p.on('close', () => { clearTimeout(t); try { ok({ w: JSON.parse(fs.readFileSync(o + '/array.json')).__CPM_G4142, s: JSON.parse(fs.readFileSync(o + '/scene.json')) }); } catch (e) { ok({ w: null, er: er.slice(0, 300) }); } }); });
const dentro = fr => fr.some(q => q.bw && q.bw[0] > 48.9 && Math.abs(q.bw[2]) < 3.6 && q.bw[1] < 2.3);
const S = '__CPM_FORCE_KIND=saved', R = '__CPM_NO_G4142'; let rossi = 0; const dice = (c, t) => { console.log((c ? '  ✓ ' : '  ❌ ') + t); if (!c) rossi++; };
const TIPI = ['lungo', 'fallo', 'porta', 'alto', 'compagno-largo', 'eroe-alto', 'eroe-largo', 'eroe-palo'];
if (process.env.CPM_ROSSO !== '1') {
  const [P, G] = await Promise.all([film('parate', '2,3,2,3,2,3', 'fail', S), film('gol', '2,3,8', 'success', '__CPM_RIB4142')]);
  if (!P.w || !G.w) { console.log('❌ respinta-4142 NON GIUDICATO', P.er || G.er); process.exit(1); }
  const capo = []; let uk = null; for (const q of P.w) if (q.k !== uk) { uk = q.k; capo.push(q); } /* il rinvio dopo il palo e' lo stesso seguito */
  dice(capo.length >= 5, `P · seguiti ${capo.length} su 6 parate: ${capo.map(q => q.tipo).join(' · ')}`);
  dice(capo.every((q, i) => !i || q.tipo !== capo[i - 1].tipo), 'P · mai lo stesso seguito due volte di fila');
  dice(P.w.every(q => q.piede == null || q.piede <= 1), `P · calcio al piede: ${P.w.map(q => q.piede).join(' ')}`);
  dice(Object.values(P.s).every(f => !dentro(f)), 'P · il pallone non entra in porta');
  dice(G.w.length === 3 && new Set(G.w.map(q => q.sig)).size === 3, `G · tre gol in ribattuta, tre combinazioni: ${G.w.map(q => q.sig).join(' · ')}`);
  dice(G.w.every(q => q.clip && q.piede <= 1), `G · calcio al piede: ${G.w.map(q => q.piede).join(' ')}`);
  dice(Object.values(G.s).every(dentro), 'G · il pallone finisce in rete');
  for (let i = 0; i < TIPI.length; i += 3) for (const [t, f] of await Promise.all(TIPI.slice(i, i + 3).map(async t => [t, await film('f-' + t, '3', 'fail', S + ',__CPM_VAR4142=seg:' + t)])))
    dice(!!f.w && f.w.length > 0 && f.w[0].tipo === t && !dentro(f.s[3]), `F · ${t}: ${f.w ? f.w.map(q => q.tipo).join('+') : 'non giudicato'}, pallone fuori dalla porta`);
}
const X = await film('rosso', '2,3', 'fail', S + ',' + R), rossoOk = !!X.w && X.w.length === 0 && Object.keys(X.s).length === 2;
console.log(rossoOk ? '  ✓ braccio rosso (giro spento): nessun seguito' : '  ❌ braccio rosso: atteso nessun seguito'); if (!rossoOk) rossi++;
console.log(rossi ? `❌ respinta-4142 ROSSO (${rossi})` : '✅ respinta-4142 VERDE'); process.exit(rossi ? 1 : 0);
