#!/usr/bin/env node
/* [giro 2146, PO-2373] GUARDIANO — SUL DUELLO PERSO IN ATTACCO IL DIFENSORE SCIVOLA SOLO SE IL TESTO LO DICE.
   Test critico del 25/12 (partite vere, 7.999.700): quattro duelli persi su quattro col difensore in scivolata e poi disteso, anche con
   «legge il cambio di passo e ti porta via il pallone». Ora l'intervento e' il contrasto in piedi (clip contrasto582) e, finita la clip,
   la scivolata di ripiego di opp_tackle non riparte; se la frase d'esito nomina la scivolata, la scivolata resta.
   Banco gi30 («Dribbling centrale e conduci»), azione 0, esito fail. Tre bracci, ~1 minuto l'uno:
   - verde: un corpo suona contrasto582, nessuno suona slide-tackle;
   - testo: con __CPM_TX2146 «entra in scivolata…» un corpo suona slide-tackle;
   - rosso (__CPM_NO_G2146): un corpo suona slide-tackle.
   CPM_SOLO=verde|testo|rosso per un braccio solo. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const BR = [['verde', ''], ['testo', '__CPM_TX2146=entra in scivolata e ti porta via il pallone'], ['rosso', '__CPM_NO_G2146']];
const solo = process.env.CPM_SOLO; let ok = true;
for (const [nome, fl] of BR) {
  if (solo && solo !== nome) continue;
  const OUT = 'out/duello-piedi-2146-' + nome;
  const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: '30:0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_FLAGS: fl } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log(`❌ [${nome}] SONDA FALLITA`); ok = false; continue; }
  const F = (JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8')) || {})['30:0'] || [];
  const clip = new Set(); for (const f of F) for (const m of (f.mate || [])) if (m.clip) clip.add(m.clip);
  const sc = clip.has('slide-tackle'), co = clip.has('contrasto582');
  console.log(`[${nome}] clip dei corpi non eroe: ${[...clip].join(', ') || 'nessuna'}`);
  if (!clip.size) { console.log(`❌ [${nome}] NON GIUDICATO: nessun difensore ha fatto l'intervento`); ok = false; continue; }
  if (nome === 'verde') { if (co && !sc) console.log('✅ [verde] contrasto in piedi, nessuna scivolata'); else { console.log('❌ [verde] il difensore scivola ancora'); ok = false; } }
  else if (sc) console.log(`✅ [${nome}] scivolata`); else { console.log(`❌ [${nome}] la scivolata attesa non c'e'`); ok = false; }
}
process.exit(ok ? 0 : 2);
