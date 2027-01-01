/* [giro 2155 · PO-2382] SUL PULLMAN DELLA PARATA OGNUNO HA LA SUA FIGURINA, ANCHE A CACHE FREDDA.
   La parata era l'unica scena coi corpi a non aspettare l'elenco dei volti: aperta per prima (pagina appena ricaricata) l'elenco non c'era ancora
   e tutti restavano con la pelle quasi bianca e la stessa testa. Qui la scena si apre su una pagina nuova e si contano, a scena in corso, i corpi con
   un nome (eroe, compagni, mister), quelli con la figurina e quelli con la tinta della pelle; e quanti volti diversi ci sono.
   Uso: npm run parata-figurine-2155 (verde + rosso __CPM_NO_G2155) */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser(), R = {};
for (const [n, flags] of [['verde', []], ['rosso', ['__CPM_NO_G2155', '__CPM_NO_G3227']]]) {
  let m = null;
  await apri(b, srv.address().port, 'parata', { sec: 20, dsf: 1, pagina: async p => {
    /* [giro 3231] dal 3013 la Home prepara i volti e l'elenco era gia' arrivato quando la parata si apriva: il braccio rosso non poteva piu' vedere il
       difetto. L'elenco si trattiene in tutti e due i bracci fino a 3,5 s dopo il montaggio della parata (la scena ne aspetta 4): cache fredda di nuovo.
       [giro 4040] I modelli della parata ora ci mettono piu' di 3,5 s (qui e su GitHub) e il rosso era di nuovo cieco: in tutti e due i bracci l'elenco arriva dopo 10 s e l'attesa della scena (4 s) non scade.
       [giro 4042] Il rosso spegne anche il 3227 (figurina data in ritardo ai corpi gia' montati): con quella rete accesa i corpi guarivano appena arrivava l'elenco. 10 s fissi non bastavano su GitHub (corpi montati dopo): l'elenco parte quando i 18 corpi ci sono gia' (rosso), o dopo 30 s se la scena lo sta aspettando (verde).
       [giro 4041] L'orologio del banco e' finto dopo il primo corpo: su un runner veloce 4 s di scena passavano prima dei 10 veri. Percio' l'attesa si allunga nella funzione stessa
       (voltiPronti225), e a fine corsa si va avanti a passi finche' i corpi ci sono. */
    p.waitForFunction(() => { if (typeof voltiPronti225 !== 'function') return false; const o = voltiPronti225; voltiPronti225 = (ms, s) => o(ms === 4000 ? 9e5 : ms, s); return true; }, null, { polling: 20, timeout: 90000 }).catch(() => {});
    await p.route('**/portraits/ai/indice.json*', async r => { await p.waitForFunction(() => !!document.getElementById('el1610'), null, { timeout: 60000 }).catch(() => {}); await p.waitForFunction(() => { let n = 0; const P = window.__P1610; if (P && P.s) P.s.traverse(k => { if (k.userData && k.userData.chi240) n++; }); return n >= 18; }, null, { timeout: +(process.env.CPM_RIT || 30000), polling: 50 }).catch(() => {}); await r.continue().catch(() => {}); });
    await p.addInitScript(f => { for (const k of f) window[k] = 1; window.__CPM_EROE23 = { nome: 'Prova Eroe', volto: null, avatarId: 3, ruolo: 'Attaccante' }; }, flags);
    const c = p.context(), chiudi = c.close.bind(c);
    c.close = async () => { await p.waitForFunction(() => { let n = 0; const P = window.__P1610; if (!P || !P.s) return false; if (P.passo) P.passo(33); P.s.traverse(k => { if (k.userData && k.userData.chi240) n++; }); return n >= 18; }, null, { timeout: 60000, polling: 100 }).catch(() => {}); await new Promise(q => setTimeout(q, 2000));/* [giro 4041] su un runner veloce si contava prima che i corpi fossero montati */ m = await p.evaluate(() => { const o = { corpi: 0, figurina: 0, tinta: 0, eroe: 0 }, volti = new Set(); window.__P1610.s.traverse(k => { const u = k.userData; if (!u || !u.chi240) return; o.corpi++; if (u.fig240) { o.figurina++; volti.add(u.fig240.n); if (u.chi240.ruolo === 'eroe') o.eroe++; } let t = false; k.traverse(q => { if (q.isMesh) for (const x of [].concat(q.material)) if (x && x.userData && x.userData.u225) t = true; }); if (t) o.tinta++; }); o.volti = volti.size; return o; }).catch(e => ({ errore: String(e).slice(0, 200) })); return chiudi(); };
  } });
  R[n] = m || {}; console.log(n, JSON.stringify(R[n]));
}
await b.close(); srv.close();
const buono = o => o.corpi >= 10 && o.figurina === o.corpi && o.tinta === o.corpi && o.eroe === 1 && o.volti >= Math.min(8, o.corpi - 2);
const v = buono(R.verde), r = R.rosso.corpi >= 10 && !buono(R.rosso);
console.log((v ? '✅' : '❌') + ' verde: ogni corpo ha figurina e tinta della pelle, volti diversi');
console.log((r ? '✅' : '❌') + ' rosso: senza attesa la prova deve fallire');
process.exit(v && r ? 0 : 1);
