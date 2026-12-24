/* [giro 1955 · PO-2182] Guardiano della qualita' automatica (giro 1632) senza browser: la regola di src/11 gira in node su telefoni
   simulati (fps in 'piena' e in 'ridotta' dichiarati, highlight da 4 e 8 s di scena, 20 s di gioco fluido fra l'uno e l'altro).
   A: su un telefono lento (15/20 fps) scende a 'ridotta' entro 20 s di highlight e non risale.
   B: il livello non cambia MAI dentro un highlight (solo fra un'azione e l'altra).
   C: niente altalena: con 22/48 fps (ridotta molto piu' leggera) al massimo 3 cambi in 30 highlight.
   D: un telefono buono (28/60) resta 'piena'.
   Rosso: window.__CPM_NO_G1955 (regola del 1632) -> C deve cadere. CPM_ROSSO1955=1 giudica solo il rosso. */
import fs from 'fs';
import { fileURLToPath } from 'url';
const src = fs.readFileSync(fileURLToPath(new URL('../../src/11-ui-kit-highlight.jsx', import.meta.url)), 'utf8');
const a = src.indexOf('const Q1632='), b = src.indexOf('(function(){try{if(typeof window===\'undefined\'||!window.location)return;const q=new URLSearchParams', a);
if (a < 0 || b < 0) { console.log('❌ FAIL qualita-1955: regola del 1632 non trovata in src/11'); process.exit(1); }
const codice = src.slice(a, b);
function corsa(fpsP, fpsR, hl, n, rosso) {
  const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: k => { delete mem[k]; } };
  globalThis.window = rosso ? { __CPM_NO_G1955: 1 } : {}; globalThis._CPM_TEST = false;
  const f = new Function(codice + ';return {Q1632,passo1632,inizio1632};')(); f.inizio1632();
  let now = 0, hlT = 0, primo = null, dentro = 0;
  for (let i = 0; i < n; i++) {
    let t = 0, liv0 = null;
    while (t < hl) { const dt = 1000 / (f.Q1632.scena === 'piena' ? fpsP : fpsR); now += dt; t += dt / 1000; hlT += dt / 1000; f.passo1632(now, 'hl_choose', i);
      if (liv0 == null) liv0 = f.Q1632.scena; else if (f.Q1632.scena !== liv0) dentro++; }
    for (let g = 0; g < 20; g += 0.033) { now += 33; f.passo1632(now, 'playing', -1); }
    if (primo == null && f.Q1632.scena === 'ridotta') primo = +hlT.toFixed(1);
  }
  return { cambi: f.Q1632.cambi.length, fine: f.Q1632.scena, primaRiduzioneS: primo, dentro };
}
const SOLO_R = process.env.CPM_ROSSO1955 === '1';
const V = {}; let ok = true;
if (!SOLO_R) {
  for (const H of [4, 8]) {
    V['lento' + H] = corsa(15, 20, H, 30); V['altalena' + H] = corsa(22, 48, H, 30); V['buono' + H] = corsa(28, 60, H, 30);
    ok = ok && V['lento' + H].fine === 'ridotta' && V['lento' + H].primaRiduzioneS <= 20 && V['lento' + H].cambi === 1
      && V['altalena' + H].cambi <= 3 && V['buono' + H].cambi === 0
      && [V['lento' + H], V['altalena' + H], V['buono' + H]].every(r => r.dentro === 0);
  }
}
const R = corsa(22, 48, 8, 30, true); const okR = R.cambi >= 6;
console.log(JSON.stringify({ verde: V, rosso: R }));
console.log(`qualita-1955: verde ${SOLO_R ? '(saltato)' : ok ? '✅' : '❌'} · rosso ${okR ? '✅ (altalena: ' + R.cambi + ' cambi)' : '❌ (il rosso non oscilla: il guardiano non vede)'}`);
const esito = (SOLO_R || ok) && okR; console.log(esito ? '✅ PASS qualita-1955' : '❌ FAIL qualita-1955'); process.exit(esito ? 0 : 1);
