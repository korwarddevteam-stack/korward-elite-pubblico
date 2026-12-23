#!/usr/bin/env node
/* [giro 414 · PO-678] GUARDIANO dell'ATTACCATURA dei capelli: nei primi piani nessuna fascia chiara fra capelli e fronte.
   Gira la sonda misura-414 (ingresso in campo, GLB acceso, ora CONGELATA, 22 corpi con nome × 3 direzioni del viso) di NOTTE e di GIORNO,
   nel braccio verde e nel rosso (window.__CPM_NO_G414 = composizione della maschera del giro 240), due pagine alla volta.
   Per ogni scatto: ECCESSO = quota di pixel chiari (L* oltre la mediana della pelle interna + 10, giro 1040: era +15) nella fascia di pelle a ridosso dei
   capelli MENO la stessa quota nella pelle lontana dai capelli (riflessi veri della fronte, luce di lato).
   SOGLIA DICHIARATA (giro 414, prima di scrivere il guardiano): nessuno scatto verde con eccesso > 5 punti; ogni ora con 66/66 scatti
   giudicati (uno non giudicato = rosso). Il ROSSO deve mostrare il difetto: almeno uno scatto con eccesso > 5 punti per ora, altrimenti
   la misura e' cieca e il guardiano esce rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
/* [treno grande 51155370941, rosso attaccatura-414] lo stadio della taratura: dal giro 1239 (f26eb085, sagome nuove) la squadra della prova
   entra in un altro stadio e di NOTTE l'eroe (testa rasata, tre quarti a sinistra) passa da 0,3 a 7,2 punti. Foto affiancate: stessa
   testa, nessuna fascia; cambia la luce dall'alto sulla calotta. Come capelli-526 si misura nello stadio delle soglie (__CPM_NO_G1239,
   misura-414 legge CPM_FLAGS); CPM_STADIO_NUOVO=1 per lo stadio di oggi. */
const STADIO = process.env.CPM_STADIO_NUOVO ? (process.env.CPM_FLAGS || '') : ['__CPM_NO_G1239'].concat((process.env.CPM_FLAGS || '').split(',').filter(Boolean)).join(',');
const SOGLIA = 0.05, ATTESI = 66;
fs.mkdirSync('out/g414', { recursive: true });
const corsa = (tod, rosso) => new Promise(res => { const J = `out/g414/guardiano-${tod}-${rosso ? 'rosso' : 'verde'}.json`; try { fs.unlinkSync(J); } catch (e) {}
  const c = spawn(process.execPath, ['misura-414.mjs', ...(rosso ? ['--rosso'] : [])], { env: { ...process.env, CPM_TOD: tod, CPM_JSON: J, CPM_FLAGS: STADIO }, stdio: ['ignore', 'pipe', 'pipe'] }); let out = '';
  c.stdout.on('data', d => out += d); c.stderr.on('data', d => out += d);
  c.on('close', code => { let r = null; try { r = JSON.parse(fs.readFileSync(J, 'utf8')); } catch (e) {} res({ tod, rosso, code, r, out }); }); });
/* due pagine alla volta (notte, poi giorno). Con quattro insieme, nel giro del 26/11 aspetto-412 accanto e' uscito rosso due volte (Daniel White 193 cm, fuori ±3%); da solo, e accanto a questo guardiano a due pagine, verde */
const esiti = [...await Promise.all([corsa('night', false), corsa('night', true)]), ...await Promise.all([corsa('day', false), corsa('day', true)])];
let ok = true; const righe = [];
for (const e of esiti) {
  const nome = `${e.tod} ${e.rosso ? 'ROSSO' : 'verde'}`;
  if (!e.r || !e.r.righe) { ok = false; righe.push(`${nome}: NON GIUDICATO (sonda uscita ${e.code})\n${e.out.slice(-600)}`); continue; }
  const G = e.r.righe.filter(x => x.giudicato), ecc = G.map(x => ({ n: x.nome, a: x.ang, e: x.quota - x.quotaInt, q: x.quota }));
  const fuori = ecc.filter(x => x.e > SOGLIA), mx = ecc.reduce((m, x) => x.e > m.e ? x : m, { e: -1 });
  const msg = `${nome}: scatti giudicati ${G.length}/${e.r.righe.length} · eccesso massimo ${(mx.e * 100).toFixed(1)} punti (${mx.n} ${mx.a}) · scatti oltre ${SOGLIA * 100} punti: ${fuori.length}`;
  /* i tre scatti peggiori con le due quote (fascia, pelle lontana): sul runner il rosso di giorno arrivava a 4,2 punti contro 6-7 sul banco */
  righe.push(`  ${nome} peggiori: ` + [...ecc].sort((a, b) => b.e - a.e).slice(0, 3).map(x => `${x.n} ${x.a} ${(x.e * 100).toFixed(1)} (fascia ${(x.q * 100).toFixed(1)})`).join(' · '));
  if (G.length < ATTESI) { ok = false; righe.push(msg + ' — NON GIUDICATO: scatti mancanti'); continue; }
  if (!e.rosso && fuori.length) { ok = false; righe.push(msg + ' — ROSSO: fascia chiara all\'attaccatura ' + fuori.map(x => `${x.n} ${x.a} ${(x.e * 100).toFixed(1)}`).join(' · ')); continue; }
  /* [giro 1238, decisione del coordinatore 23/12] DI GIORNO IL ROSSO SI GIUDICA COL RAPPORTO SUL VERDE. Misurato sul solo scatto peggiore (Oscar Hayes, tre quarti 0, stadio __CPM_NO_G1239, stessa macchina): eccesso 7,1 punti col Chrome 158 (chromium-1243, il banco) e 2,9 col Chrome 161 (il browser del runner, 4,1 nel log 51330964416); il verde e' 0,9 su entrambi. Il difetto c'e' sempre, ma sul 161 la resa chiara della calotta di giorno e' piu' bassa e non arriva al 5. Il verde resta a 5 punti (nessuno scatto oltre); di notte il rosso resta a 5 (7,7 sul runner). Di giorno il rosso deve avere eccesso massimo >= 3 volte quello del verde e >= 2,5 punti: non e' stata ammorbidita la soglia del verde, e il verde e' misurato nella stessa corsa. */
  if (e.rosso && !fuori.length && e.tod === 'day') {
    const v = esiti.find(x => x.tod === 'day' && !x.rosso), Gv = v && v.r && v.r.righe ? v.r.righe.filter(x => x.giudicato) : [];
    const mv = Gv.reduce((m, x) => Math.max(m, x.quota - x.quotaInt), 0);
    if (Gv.length >= ATTESI && mx.e >= 0.025 && mx.e >= 3 * Math.max(mv, 0.003)) { righe.push(msg + ` — il rosso vede il difetto (di giorno col rapporto sul verde: ${(mx.e * 100).toFixed(1)} contro ${(mv * 100).toFixed(1)}, almeno 3 volte e almeno 2,5 punti)`); continue; }
  }
  if (e.rosso && !fuori.length) { ok = false; righe.push(msg + ' — il braccio rosso non mostra il difetto: misura CIECA'); continue; }
  righe.push(msg + (e.rosso ? ' — il rosso vede il difetto' : ' — verde'));
}
righe.forEach(r => console.log(r));
console.log(ok ? '✅ attaccatura-414 VERDE (verde pulito, rosso vede la fascia)' : '❌ attaccatura-414 ROSSO');
process.exit(ok ? 0 : 1);
