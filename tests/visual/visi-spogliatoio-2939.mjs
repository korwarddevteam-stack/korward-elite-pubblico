/* [giro 2939 · PO-3166 «Cura tutte le scene 3d»] NELLO SPOGLIATOIO COMPAGNI ED EROE HANNO IL VISO DEL COLORE DELLA LORO FIGURINA.
   La regola dello spogliatoio (SPOG861) era tarata sulla bocca, in ombra: il giro 2619 l'aveva corretta solo per il mister, compagni ed eroe restavano slavati
   accanto a braccia e mani giuste.
   COME MISURA: la sonda del giro 1879 (camera vera, passi di scena fissi: stesso fotogramma nei due bracci) da' il colore reso del viso e la pelle della figurina.
   Il segno del difetto e' il PALLORE: blu diviso rosso del viso a schermo, rispetto alla figurina (1 = uguale). Compagni: mediana dei tre
   seduti nella ripresa d'apertura (di fronte, uno per carnagione); eroe: il valore piu' alto, perche' a testa china il viso e' in ombra e non dice niente.
   VERDE  compagni entro 1,08 ed eroe entro 1,16.   ROSSO (__CPM_NO_G2939) compagni oltre 1,08 ed eroe oltre 1,16.
   [30/12] La ripresa d'apertura coi tre compagni arriva prima (passi 20-50, si guardava da 80: «non giudicato») e dal giro 3601 l'eroe sta a testa alta: rimisurato 1,11 contro 1,21.
   Il limite dell'eroe scende da 1,24 a 1,16, cioe' piu' severo.
   Senza i tre compagni o senza l'eroe in un braccio = non giudicato = rosso. Uso: node visi-spogliatoio-2939.mjs. Uscita 0 = verde. */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const QUI = fileURLToPath(new URL('.', import.meta.url)), LIM = { compagno: 1.08, eroe: 1.16 }, TRE = ['Davide Conti', 'Paolo Greco', 'Andrea Riva'], PASSI = process.env.PASSI || '20,50,200,260,350';
const TESTE = 'Marco Ferrante,Luca Ferri,Marco Bassi,Davide Conti,Paolo Greco,Andrea Riva,Simone Leone,Matteo Sala,Nicola Testa,Fabio Neri,Enrico Villa';/* la rosa della sonda 1879 */
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (s[(n - 1) >> 1] + s[n >> 1]) / 2 : null; };
const braccio = rosso => new Promise(ok => { let t = ''; const p = spawn(process.execPath, ['viso-braccia-1879.mjs', 'spogliatoio'], { cwd: QUI, env: { ...process.env, DETT: '1', PASSI, PREPARA: TESTE, FL: rosso ? '__CPM_NO_G2939' : '', ETI: rosso ? '-r2939' : '-v2939' } });
  p.stdout.on('data', d => t += d); p.stderr.on('data', d => t += d); p.on('close', () => { const o = { compagno: {}, eroe: {} };
    for (const r of t.split('\n')) { const m = /^spogliatoio (\d+) (compagno|eroe) (.*?) #\d+\/\w+\/#?([0-9a-f]{6}) viso (\d+),(\d+),(\d+)/.exec(r); if (!m) continue; const f = [0, 2, 4].map(i => parseInt(m[4].slice(i, i + 2), 16)), pal = (m[7] / m[5]) / (f[2] / f[0]); (o[m[2]][m[3]] = o[m[2]][m[3]] || []).push(pal);
      console.log(`  ${rosso ? 'rosso' : 'verde'} passo ${m[1]} ${m[2]} ${m[3]} viso ${m[5]},${m[6]},${m[7]} figurina ${f} pallore ${pal.toFixed(2)}`); }
    ok({ compagno: TRE.every(n => o.compagno[n]) ? med(TRE.map(n => med(o.compagno[n]))) : null, eroe: o.eroe['Marco Ferrante'] ? Math.max(...o.eroe['Marco Ferrante']) : null }); }); });
/* un braccio alla volta, e una seconda volta (dichiarata) se un viso manca: la scena parte in tempo vero e i passi scivolano di uno o due secondi */
const basta = o => Object.keys(LIM).every(k => o[k] != null);
const giro = async rosso => { const o = await braccio(rosso); if (basta(o)) return o; console.log(`  ${rosso ? 'rosso' : 'verde'}: manca un viso, si ripete una volta`); return braccio(rosso); };
const v = await giro(false), r = await giro(true), er = [], dico = [];
for (const k in LIM) { const a = v[k], b = r[k]; if (a == null || b == null) { er.push(`${k} non giudicato (verde ${a}, rosso ${b})`); continue; }
  dico.push(`${k} ${a.toFixed(2)} contro ${b.toFixed(2)} (limite ${LIM[k]})`); if (a > LIM[k]) er.push(`verde: ${k} slavato`); if (b <= LIM[k]) er.push(`rosso: ${k} non separa`); }
console.log(`${er.length ? '❌' : '✅'} visi-spogliatoio-2939: pallore ${dico.join(' · ')}${er.length ? ' · ' + er.join(' · ') : ''}`); process.exit(er.length ? 1 : 0);
