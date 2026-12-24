# Giri 1968-1969 (PO-2195, PO-2196)

## 1968: infortuni delle partite simulate col seme del giocatore (scelta di Antonio 24/12 «Seme col giocatore, carriere nuove»)
- Riprodotto con due giocatori nuovi, firmati dalla schermata delle offerte (sonda misura-primavera-1601, poi misura-racconti-1480, 2 stagioni):
  Marco Bellini (Italia) e Ivan Kostic (Serbia), tutti e due alle Zebre. Si fanno male la stessa settimana (S.2 sett. 13) con lo stesso
  infortunio (contusione, 1 settimana). I risultati simulati invece sono quasi tutti diversi (7 partite uguali su circa 45).
- Causa: `simInjuryRoll` (src/18) usa il seme della settimana simulata, `standingsSeed(club, stagione, settimana)`, e il giocatore non c'entra.
- Correzione: CreateScreen (src/17) scrive `seme1968:1` nel giocatore nuovo. Per quel giocatore `simInjuryRoll` mescola nel seme
  `hashStr("inf1968|"+nome)`. Un salvataggio senza il campo non cambia. Rosso `__CPM_NO_G1968`.
- Guardiano `npm run testi-1968`, su 400 semi con fatica alta:
  - col campo, i due nomi danno esiti diversi su 72 semi;
  - senza il campo, 0 semi diversi;
  - il campo resta dopo il caricamento, e CreateScreen lo scrive;
  - col rosso, 0 semi diversi.

## 1969: cammini-950, carriera3-94, classifica-919 firmano col tasto ACCETTA
Prima c'era l'aggancio `acceptOffer` (stessa causa del giro 1966). Misurato prima della modifica:
- cammini-950 doveva riprovare 2 firme su 8;
- carriera3-94 non controllava che la firma fosse avvenuta.

Ora tutti e tre premono il tasto della scheda `[data-cpm="offerta1247-azioni"]`; se il tasto non c'è, usano l'aggancio come prima.
- cammini-950 firma sempre al primo colpo (8 su 8), verde e rosso come atteso.
- carriera3-94 ha un controllo nuovo, «la firma c'è stata», verde.
- classifica-919 è verde, 32 ok.

## Controlli girati
- Verdi: testi-1968, career-invariants, save-compat, test:logic, infortunio-263, acquisti-281, fisico-439 (stampa il suo braccio rosso, esce 0).
- bilancio-310 esce rosso al braccio «A rosso», ma è rosso anche sulla punta di prima, senza questa modifica: è un difetto che c'era già, non è nato qui.
