# Chiedi al procuratore: squadra del cuore ed esperienza all'estero

Voce nuova: «Chiedi al procuratore», due domande che parti tu dal tab Agente (richieste di Antonio del 14/12 «All'agente devo poter
chiedere se fattibile di andare a giocare nella squadra del cuore» e dell'11/12 «voglio fare un'esperienza all'estero, se sì dove,
prova a cercarmi qualche squadra»). Numero di giro e PO li assegna il treno.

## Cosa c'era prima (misurato nel codice)
- Il procuratore ti parla solo quando decide lui: il «confronto» ogni 16-20 settimane con quattro risposte fisse (src/06,
  `AGENT_CHECKIN_OPTS`). Nessuna domanda partiva da te, nessuna parlava di una squadra precisa o dell'estero.
- La squadra del cuore **non esiste nei dati**: c'è solo il «club del cuore» calcolato a fine carriera dallo storico (src/17,
  per il discorso d'addio). Soluzione più semplice: **la scegli tu** la prima volta che lo chiedi, da un menu con tutti i club
  divisi per campionato; resta salvata (`cuoreClub`) e si può cambiare («Ho sbagliato squadra»).
- `generateTransferOffer` aveva già una preferenza «club» ma solo dentro la fascia di prestigio casuale: non garantiva il club.

## Cosa cambia
- **src/06** (logica pura, provabile): `valutaClubAgente(p, club)` risponde con quattro esiti e una frase del procuratore:
  - `gia` (ci giochi già) · `no` (Primavera, prestito, ritiro annunciato, anno fermo)
  - `nonora`: livello insufficiente secondo la regola che il mercato usa già (`transferCredibility`: valutazione, stagioni da
    pro, presenze contro prestigio del club), con la valutazione che servirebbe («quando arrivi intorno a 79…»); oppure il tuo
    cartellino supera le casse stimate del club (stima nuova `cassaClubAg`: prestigio 90 ≈ 137 M, 75 ≈ 65 M, 60 ≈ 23 M) e allora
    «diventa possibile a parametro zero» (contratto in scadenza o svincolato).
  - `si`: fattibile; se il club è 8+ punti sotto il tuo lo dice («passo indietro sportivo»).
  - `legheEsteroAg`: le prime divisioni con bandiera diversa dal tuo club (8 dall'Italia). `proposteEsteroAg`: al massimo 3 club
    del campionato scelto, prima i fattibili e i più vicini al tuo livello; se nessuno è fattibile e c'è una seconda divisione,
    propone quella.
  - `contattoClubAgente`: l'offerta vera nasce da `generateTransferOffer` con la pista `forza` sul club (stesso stipendio, tipo,
    minuti e regole del giro 351 di tutte le altre offerte). Nessun secondo mercato.
- **src/18**: nel tab Agente (pro, con procuratore) la fisarmonica «Chiedi al procuratore» con i due tasti; il dialogo è nella
  cornice standard (Modal). A mercato aperto e ricerca non ancora usata: «📞 Chiamali adesso» apre l'offerta (consuma la ricerca
  della finestra, come «Fai girare il nome»). A mercato chiuso, o se oggi non è fattibile: resta una **pista** (`pistaAgente`),
  visibile in cima alla fisarmonica con «Avvia il contatto» quando la finestra apre, e «Lascia perdere». La scelta finisce nella
  memoria del procuratore come «esplora» (così il procuratore non «forza» col tuo nome sui giornali, regola del giro 769).
- Campi nuovi `cuoreClub`, `pistaAgente`: opzionali e additivi, **nessun SAVE bump**.
- Rosso `window.__CPM_NO_GCUORE`: niente riquadro, niente pista forzata (comportamento di prima).

## Cosa NON cambia
Probabilità delle offerte casuali, finestre di mercato, «Richiedi cessione», il confronto periodico, `GAME_VERSION`, main,
docs/governo. La pista **non** orienta le offerte casuali: il contatto lo avvii tu (scelta voluta per non avere lo stesso club
in ogni offerta dopo un rifiuto).

## Controlli
| Controllo | Esito |
|---|---|
| `npm run agente-cuore` (nuovo) | ✅ verde: roma `si`, juve `nonora` (serve 79), proprio club `gia`, prestito `no`, cartellino caro `nonora`→ svincolato `si`; 30/30 offerte dal club scelto; 8 campionati esteri; 3 proposte; schermata dalla domanda all'offerta di FC Capitale, errori 0. Rosso `__CPM_NO_GCUORE` bocciato (0 contatti, nessuna domanda) |
| `mappa-unica` (riga in src/18) | ✅ |
| `test:logic` | ✅ |
| `save-compat` | ✅ 15/15 |
| `design-system` | ✅ |
| `agente-198` (scheda Agente) | ✅ |
| `career-critical` | ✅ (11 passi, uscita 0) |
| Gate 14/14, `partita-vera`, catena completa | **non girati**: non tocco motore né partita; li gira il treno |

Foto (412×915): `agente-cuore-esito.png`, `agente-cuore-offerta.png`, `agente-estero-leghe.png`, `agente-estero-proposte.png`.

## Aperto / da notare
- La stima delle casse del club è nuova e tarata a occhio sulla scala di `calcMarketValue`: non posso confermare che sia
  bilanciata su carriere lunghe. Si cambia in una riga (`cassaClubAg`).
- src/06 non ha una riga nella MAPPA del treno (già prima di questo lavoro): toccarlo fa girare il treno completo.

## Proposte (non implementate)
1. **«Voglio restare qui a vita»**: il procuratore tratta un rinnovo lungo con clausola bandiera (meno stipendio, più popolarità
   e fiducia), in linea col finale di carriera «bandiera».
2. **«Torno a casa»**: a fine carriera, il rientro nel club dove sei cresciuto (Primavera) o nel club del cuore, con contratto
   breve e una serata d'accoglienza.
3. **«Voglio giocare la Champions»**: il procuratore cerca solo club qualificati in Europa (il dato c'è già: `posti722`).
4. **«Fammi giocare di più»**: prestito mirato a un club dove saresti titolare, per chi è riserva.
5. **«Seguimi un sogno da lontano»**: il procuratore ti avvisa quando il club del cuore cambia allenatore o cerca un attaccante
   (la pista diventa più facile per una finestra).
6. **Trattativa col club del cuore**: rinunciare a una parte dello stipendio per far quadrare i conti quando il cartellino è caro.
