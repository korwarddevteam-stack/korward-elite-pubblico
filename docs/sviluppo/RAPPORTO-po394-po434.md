# Rapporto — PO-394 (salvezza come storia) e PO-434 (capitano per merito)

Ramo `claude/project-thread-f9cjsg` · numero di giro: lo assegna il treno.

## Scelte di Antonio (questionario del 21/12, da registrare in DECISIONI.md dal treno)
- 21/12 09:05, PO-394: «Sì, falla» — la lotta per non retrocedere come storia: conferenze tese, tifosi preoccupati,
  partite «dentro o fuori» segnate in calendario, scena speciale se la salvezza arriva all'ultima giornata.
- 21/12 09:09, PO-434: «Sì, falla» — capitano per merito: anni nel club, presenze, voti e rapporto coi compagni
  fanno salire nella gerarchia della fascia (scheda Club); quando diventi capitano, consegna della fascia nello
  spogliatoio con scena 3D.

## PO-394 — commit 407e151
- `lottaSalvezza394` / `dentroOFuori394` (src/08): lotta attiva in zona o a 2 posti e 4 punti dalla zona, solo in
  prima divisione, da 6 giornate giocate; umore: contestazione / preoccupati / fiato sospeso.
- Calendario: etichetta «Dentro o fuori» (scontri diretti, ultime tre giornate). Notizie: voce dei tifosi.
  Conferenza: 6 domande «salvezza». Salvezza all'ultima giornata: riquadro «SALVI!» che apre la festa 3D
  dello spogliatoio (scena «cerchio» del giro 882), diario con foto, morale +6.
- Guardiano `salvezza-394` 7/7 verde, rosso `__CPM_NO_G394` cade su calendario, tifosi, memoria e riquadro.
  Test logic 7/7. Foto in `docs/sviluppo/po394/`.

## PO-434 — commit 4a8cbde
- Merito dell'eroe (`meritoEroe434`) e dei compagni (`meritoCompagno434`), scala (`scalaFascia434`), promozione
  (`promozione434`: 2+ anni nel club, fiducia mister ≥ 55, non in prestito né sul mercato, merito oltre il capitano).
  Nessun campo nuovo obbligatorio nel salvataggio (campo pigro `fascia434`), la regola del 10% resta solo col rosso.
- Rosa: riquadro «La fascia» (capitano, vice, «Sei N° nella gerarchia…», chip Anni/Presenze/Voti/Spogliatoio).
  Coerente con la gerarchia rigoristi PO-416 (stessa rosa della scheda Club).
- Home: «NUOVO CAPITANO» → spogliatoio 3D (12 s): il capitano uscente parla con la fascia al braccio, ti alzi,
  stacco sulla fascia sul tuo braccio sinistro, lui ti applaude alla tua destra, i compagni seduti applaudono.
- Misure (fascia-434 verde): momenti 0-4, fine a 12,0 s, fascia sempre sull'osso del braccio (scarto 0),
  piedi fermi (0 scivolate), spalle 146 su tutti i fotogrammi, alzata dell'eroe 0,54. Rosso `__CPM_NO_G434`
  cade su scala, fascia e riquadro. Test logic 5/5. Foto a 412 px in `docs/sviluppo/po434/`.
- Correzione dopo le foto: il capitano uscente teneva la fascia piegata in mano fuori dal palmo e poi applaudiva
  sopra la testa di un compagno seduto; ora porta la fascia al braccio fino allo stacco e applaude alla tua destra.

## Controlli girati
test:logic 69/69 · save-compat 15/15 · mappa-unica · spogliatoio-879 · festa-387 · salvezza-394 · fascia-434.
Non girati qui (al treno su GitHub Actions): gate completo, partita-vera, mappa intera.

## Voci nuove
Nessuna.
