# Giro 3095 · PO-3322 — Due stagioni giocate coi tocchi veri

Antonio, 27/12: «Spingi». Solo correzioni.

**Come**: un giocatore automatico tocca i pulsanti che si vedono (nessuna scorciatoia di codice): dalla stagione 2 alla 4 a 384x758,
stagione 6 e apertura della 7 a 360x640 con testo grande. Si leggono testi e schermate, si corregge, si rigioca.

**Il presidente ricorda**: rigiocato senza cambiare squadra. Stagione 2 «Posso fare anche di più» (obiettivo 12°), squadra 13ª,
stagione 3: «Un anno fa mi hai promesso più di quanto ti chiedessi. Poi siamo arrivati al 13° posto. Le parole grosse si pagano.»

## Difetti corretti
1. Apertura su telefono piccolo: sopra cinque passi restava una striscia di sfondo. Ora il disegno o il volto c'e' sempre, la testata non ripete lo stadio.
2. Tabellino: assist all'8', all'88' e simili perdevano il nome («Gol 88'»).
3. Procuratore: «non ricevi spazio» dopo una sola partita.
4. Procuratore: «la squadra gira» con la squadra in fondo (terzo basso, da cinque giornate).
5. Ritiro: «punto fermo» detto da un mister con fiducia bassa.
6. Rivale in casa: disegno della fascia da capitano.
7. «Saga di mercato» del club in cui si e' appena arrivati ancora in Home.
8. Dopo la firma l'episodio della settimana citava la classifica del club lasciato.
9. Dopo la firma il post da scrivere era sulla partita del club lasciato.
10. «L'Offerta della Notte» a chi era in prestito o appena arrivato.
11. Presidente muto sull'impegno al rientro da un prestito.
12. Presidente che dopo la retrocessione apre con «Semplice: lavora, segna, vinci». Vale anche per la promozione.
13. «La salvezza e' matematica, abbiamo sofferto» chiesto a chi e' terzo.
14. «Benvenuto a FC…», «1 settimane», «accordo di sponsorizzazione»: testi.
15. Pulsante fisso che copriva l'ultima riga.
16. Presidente che dopo una coppa europea vinta apre con «non puo' permettersi stagioni mediocri».

## Guardiano
`npm run carriera-3095` (verde + rosso `__CPM_NO_G3095`, cade in A, B e C). Riga `src/18-|src/10-` della MAPPA.

## Verdi
presidente-3087, viso-3093, viso-3094, immagini-3088, quadro-2797, coerenza-2943, home-opening, presidente-724, domande-2850,
design-system, test:logic, save-compat, mappa-unica, stab-nat-trigger e i 13 passi di career-critical. fischio-2990: braccio verde; il rosso
non e' finito nei 560 s.

## Non girato
Gate completo, partita-vera, telefono vero.
