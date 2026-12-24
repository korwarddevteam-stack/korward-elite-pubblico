# Giro 1748 / PO-1975 — la fascia da capitano

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Trovato.** In partita nessuno portava la fascia, e nella premiazione la coppa la ritirava il primo della lista, non il capitano.
**Ora.** Un giocatore per squadra porta la fascia sulla manica sinistra, con la C verso l'esterno: gialla, bianca o blu scuro, quella che stacca di piu' dalla maglia.
- Dalla nostra parte e' il capitano della Rosa (`fascia299`): l'eroe se lo e' diventato, altrimenti il compagno col ruolo, altrimenti il piu' anziano. Dalla loro, e in Nazionale, il piu' anziano dell'undici.
- Nella premiazione la coppa la ritira chi porta la fascia.
**Come.** `_FASCIA1748` (src/12) nello shader della maglia, `capitani1748` (src/15). Nessun campo nuovo nel salvataggio.
**Guardiano** `npm run fascia-1748`: due capitani, uno per lato; stacco minimo 161; la fascia copre l'8,2-10,4% del primo piano. Rosso `__CPM_NO_G1748`.
**Costo.** Nessuna trama e nessun triangolo in piu'; una variante di shader in piu', usata da due giocatori. Mai misurato su un telefono vero.
**Provati:** fascia-1748 e scritte-1742 (verde e rosso), test:logic 81/81, mappa-unica; foto in gi30 e nella premiazione. **Non girati:** gate completo, partita-vera, sentinelle, cerimonie-192; la Nazionale e l'eroe capitano non li ho fotografati.
**Limite.** Se il capitano viene sostituito la fascia non passa a un altro.
**Possibile conflitto:** la riga di `_cel` in src/12 (premiazione) se il ramo della premiazione l'ha toccata.
**Foto:** fascia-1748-412.jpg
