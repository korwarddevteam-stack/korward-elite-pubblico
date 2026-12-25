/* [giro 2592] nessuno scatto nelle scene del presidente: orologio finto a 1/30 s (braccia-passi-1610) e lettura di fluidita-2224.
   SCATTO = mano, testa, busto o piede che in un passo fa 5 cm piu' dei passi vicini. Usata da presidente-2588 (parte H); da sola: node fluida-2588.mjs */
import { SCENE } from './zfight-scene-1241.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { conta, leggi } from './fluidita-2224.mjs';
const CLUB = SCENE.spogliatoio[1].club, D = { frase1: 'Siamo secondi, con 34 punti.', frase2: 'Riposatevi.', frase: 'Siamo secondi, con 34 punti.', parole: 'Riposatevi.', brindisi: 'A noi!', chi: 'Il presidente', capRuolo: 'Il presidente', capNome: 'presidente|prova1241', ids: [], vr: 1, scelte: null };
const io = { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map(n => ({ name: 'A. ' + n })) };
SCENE.pres2588 = ['DiscorsoStage2588', { ...io, dati: { ...D, tipo: 'grazie', luogo: 'trattoria', testata: 'Il grazie del club' } }, 915];
SCENE.conf2588 = ['Spogliatoio854', { ...io, tipo: 'sconfitta', dopo: { ...D, tipo: 'conforto', f2588: true, testata: 'Il club vi è vicino' } }, 915];
export async function scatti(b, porta, scena, traccia) { let W = null;
  await apri(b, porta, scena, { conta, sec: 17, eti: 'f2588', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W24).catch(() => null); return k(); }; } });
  const cop = (W && W.cop) || [], R = leggi((W && W.L) || {}); if (traccia) traccia(W);
  return { corpi: R.length, sc: R.flatMap(r => r.sc.filter(q => !cop.some(t => q[2] >= t - 0.001 && q[2] < t + 0.05)).map(q => [r.n, ...q])) }; }
if (process.argv[1] && process.argv[1].endsWith('fluida-2588.mjs')) { const { startServer, launchBrowser } = await import('./lib/harness.mjs'); const srv = await startServer(), b = await launchBrowser();
  await Promise.all(['pres2588', 'conf2588'].map(async s => console.log(s, JSON.stringify(await scatti(b, srv.address().port, s))))); await b.close(); srv.close(); }
