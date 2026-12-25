# Giri 2758-2759 · PO-2985, PO-2986 · Tutte le scelte in testa alla Home

Antonio, 25/12: «Tutti gli eventi da decidere devono essere messi in testa altrimenti si perdono nella home.» Nella stessa foto l'avviso «💪 +1» copriva il tasto Gioca e non diceva a che cosa si riferiva.

## Che cosa c'era
Undici riquadri con una scelta stavano sparsi sotto la carta «Prossima»: presidente (brindisi, conforto, grazie), post per i seguaci, esame del nuovo mister, proposta del procuratore, preparazione fisica, ultimo contratto, il dopo carriera, addio alla Nazionale, storie della settimana (sponsor, spogliatoio, club).

## 2758 · «Da decidere»
- Tutti passano da `_dec2758(chiave,card)` e finiscono nella sezione `scelte199`, sopra la carta «Prossima», una riga ciascuno: titolo, una riga di contesto, «Scegli» (o «Apri» se il tasto è uno solo). Tocco = il riquadro di prima, intero, sotto la riga. **Chi aggiunge un riquadro con una scelta usa `_dec2758`.**
- La settimana non passa più da sola (giro 2731) con una scelta che scade; post e procuratore restano in elenco e non fermano niente.
- La barra «Gioca» fissa non sparisce più quando l'elenco ha cinque o più righe chiuse.
- Rosso `__CPM_NO_G2758`.

## 2759 · Avviso con le parole
- «La tua scelta: Fiducia del mister +2» invece di «🤝+2»; stesso formato per impulsi, colloquio e intervista.
- L'avviso non si posa più su Gioca, Simula, Vivi la settimana, Avanza. Rosso `__CPM_NO_G2759`.

## Prove
- `npm run decidere-2758` (384×758 e 360×640 col testo grande), verde e rosso.
- `settimana-2729`, parte Nazionale: rossa anche su main 7.999.721 (il salvataggio di prova apriva il primo incontro col procuratore nello stesso istante). Corretto il salvataggio di prova.
- `post-home-1310`: ora accetta il post dentro «Da decidere» al posto dell'avviso.
- Partita vera fuori dal banco: dalla settimana 17 alla sosta; alla 18 il brindisi è in testa con altre tre scelte.
