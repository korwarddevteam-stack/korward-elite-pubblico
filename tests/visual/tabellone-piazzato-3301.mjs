#!/usr/bin/env node
/* [giro 3301 · PO-3528] GUARDIANO: NEL RIGORE E NELLA PUNIZIONE IL TABELLONE ASPETTA IL PALLONE. Pulsante vero del piazzato (CPM_SP), esito imposto, passo fisso (film-1700).
   Verde: sul gol il punteggio sale fra l'ingresso del pallone (x oltre 48,6) e 0,3 s dopo, una volta sola; sull'errore il pannello esce solo quando il pallone e' arrivato
   (almeno 0,2 s dopo il calcio e a 6 u o meno dalla linea di porta, o respinto), e il punteggio non cambia. Rosso (__CPM_NO_G3301): il punteggio sale prima dell'ingresso.
   [giro 3592 PO-3819] IL TITOLO DICE LA STESSA COSA DELLA RIGA: rigore calciato alto (riga «Alta!») senza «Legno!», rigore sul palo (riga «Sul legno!», «PALO», «TRAVERSA») con «Legno!».
   Rosso (__CPM_NO_G3592): «Legno!» sopra «Alta!» e «Fallito» sopra «Sul legno!». Il seme 11 da' proprio quelle due righe; se cambiano, non giudicato = rosso.
   Scena senza calcio, senza ingresso o senza pannello = non giudicata = rosso. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const DT = 0.033, CASI = [['5', 'pen_power:goal'], ['5', 'pen_precise:saved'], ['5', 'pen_top:wide'], ['13', 'fk_curl:goal'], ['13', 'fk_curl:saved']];
const film = (gi, sp, flag, seme = '1') => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tp3301-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: '0', CPM_SP: sp, CPM_SEME: seme, CPM_OGNI: '0', CPM_SEC: '6', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine((S[gi] || []).filter(f => f.ph === 'hl_result' && f.bw && f.tab)); }); });
const misura = F => { if (F.length < 60) return null; const P = F.map(f => f.bw), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), s = i => i < 0 ? null : +(i * DT).toFixed(2), da = F[0].tab.home;
  const calcio = P.findIndex((p, i) => i > 3 && d(p, P[i - 1]) > 0.25), rete = P.findIndex(p => p[0] > 48.6 && Math.abs(p[2]) < 3.7), punto = F.findIndex(f => f.tab.home > da), esito = F.findIndex(f => f.tab.esito);
  return { calcio: s(calcio), rete: s(rete), punto: s(punto), esito: s(esito), gol: Math.max(...F.map(f => f.tab.home)) - da, xEsito: esito < 0 ? null : +P[esito][0].toFixed(1), xMax: esito < 0 ? null : +Math.max(...P.slice(0, esito + 1).map(p => p[0])).toFixed(1) }; };
const giusto = (sp, r) => { if (!r || r.calcio == null || r.esito == null) return false;
  return sp.endsWith('goal') ? r.rete != null && r.gol === 1 && r.punto >= r.rete - 0.04 && r.punto <= r.rete + 0.3 && r.esito >= r.rete - 0.04 : r.gol === 0 && r.esito >= r.calcio + 0.2 && r.xMax >= 42.6; };
const una = async br => { const casi = br === 'verde' ? CASI : CASI.filter(c => c[1].endsWith('goal')), R = [];
  for (let i = 0; i < casi.length; i += 2) R.push(...await Promise.all(casi.slice(i, i + 2).map(([g, s]) => film(g, s, br === 'rosso' ? '__CPM_NO_G3301' : ''))));
  const M = R.map(misura), ok = M.every((r, i) => br === 'verde' ? giusto(casi[i][1], r) : !!r && r.rete != null && r.punto != null && r.punto < r.rete - 0.1);
  casi.forEach(([g, s], i) => console.log(`  ${br} gi${g} ${s}: ${JSON.stringify(M[i]) || 'non giudicato'}`)); console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}`); return ok; };
const titoli = async br => { const T = await Promise.all(['pen_top:wide', 'pen_precise:post'].map(async sp => { const F = await film('5', sp, br === 'rosso' ? '__CPM_NO_G3592' : '', '11'); return (F.filter(f => f.tit && f.tab.esito).pop() || {}).tit || ''; }));
  const legno = T.map(t => /^\s*Legno!/i.test(t)), righe = /Alta!/i.test(T[0]) && /Sul legno!/i.test(T[1]), ok = righe && (br === 'verde' ? !legno[0] && legno[1] : legno[0] && !legno[1]);
  console.log(`  ${br} titoli: «${T[0].replace(/\s+/g, ' ').slice(0, 90)}» · «${T[1].replace(/\s+/g, ' ').slice(0, 90)}» ${righe ? ok ? 'ok' : 'KO' : 'non giudicato'}`); return ok; };
const E = []; for (const br of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'])) E.push(await titoli(br));
for (const br of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'])) E.push(await una(br)); const ko = !E.every(Boolean);
console.log(ko ? '❌ tabellone-piazzato-3301 ROSSO' : '✅ tabellone-piazzato-3301: punteggio ed esito aspettano il pallone'); process.exit(ko ? 1 : 0);
