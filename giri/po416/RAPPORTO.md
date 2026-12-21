# PO-416 · Chi batte rigori e punizioni (gerarchia dei tiratori)

**Scelta di Antonio:** 21/12/2026 alle 09:01 (Roma), questionario delle 28 idee parcheggiate, scheda PO-416: «Sì, falla».
La gerarchia va nella scheda Club e vale anche in partita; l'eroe la scala con buone prestazioni e quando è primo tira lui.
Numero di giro: da assegnare dal treno.

## Cosa vede il giocatore
- **Club › Rosa › Tiratori:** «Rigori 1° Nome · 2° Nome», «Punizioni Nome» e una riga sull'eroe
  («Nei rigori sei 2°: ci sei quasi… Si sale con tiro, voti e fiducia del mister» oppure «Rigori e punizioni li calci tu»).
- **In partita:** rigore al primo della gerarchia; se il primo è fuori (cambio, espulsione) al secondo, eroe compreso.
  Con l'eroe primo il rigore è la sua scena interattiva, senza patto col mister. Punizioni vicino all'area: al primo della gerarchia.
- **Lotteria dopo il pareggio:** calciano gli undici in campo nell'ordine della gerarchia (prima erano gli ultimi nove della rosa,
  quasi tutti panchinari). L'eroe primo o secondo calcia il 1° o il 2° rigore; più in basso resta l'ultimo della serie come prima.
  Esiti e sequenza della serie invariati.

## Come funziona (src/14 `gerarchia416`, una regola sola per Club, motore e lotteria)
- I compagni hanno lo **stesso punteggio di prima** (giro 257 / giro PUN): il primo compagno non cambia, si sposta solo l'eroe.
- Punteggio dell'eroe: tiro (tecnica per le punizioni), mentalità, media voto delle ultime 8 partite, fiducia del mister, forma.
  A parità resta davanti il compagno. Patto col mister: primo comunque. Nazionale e provino: invariati (tira l'eroe).
- Nessun campo nuovo nel salvataggio. Rosso: `window.__CPM_NO_G416` (tutto come prima).

## Misure (equilibrio, 252 club pro con le rose vere)
| eroe | primo rigorista | primo punizioni |
|---|---|---|
| appena arrivato (tiro 66, senza voti) | 0% (2°-4°) | 0% |
| buon titolare (tiro 84, voti 7,1, fiducia 75) | 17,9% | 0% |
| campione (tiro 90, voti 7,5, fiducia 85) | 100% | 40,9% |

## Controlli
- `npm run rigoristi-416` (nuovo, riga src/14 della MAPPA): verde e rosso su A scheda Club a 412 px, B equilibrio, C partita vera
  (salvataggio S12 ovr 93, senza patto: rigore al 30' = scena dell'eroe; rosso: lo calcia SPENCER, il compagno designato).
- `test:logic` 57/57 (nuovo `rigoristi-416.test.mjs`: primo compagno invariato, scalata monotona, patto, Nazionale, motore sul dischetto col secondo).
- `punizioni-pun` verde. `rigorista-257`: la sua partita C2 ora gira con `CPM_NO416` (il campione S12 ora calcia lui, giudicato da rigoristi-416).
- `mappa-unica` verde. Non girati qui (al treno su GitHub Actions): gate completo, partita-vera, career-critical, save-compat.

## Limiti dichiarati
- Nella lotteria il 3D sceglie il corpo del compagno per indice, non per nome (come prima): il nome sul tabellone è quello della gerarchia.
- La gerarchia si ricalcola dalle prestazioni: un eroe al confine può perdere o riprendere il posto dopo un periodo di voti bassi o alti.

Foto: `giri/po416/tiratori-prima-dopo-campione-412.jpg` (prima · dopo · campione).
