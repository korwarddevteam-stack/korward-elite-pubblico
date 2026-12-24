# Giro 1991 / PO-2218: la porta non si disegna più sopra ai giocatori

**Antonio, 24/12 14:18:** «Occhio c'ha la porta in testa» (sulla foto del giro 1844).

**Nel gioco vero, non solo nella foto.** Sulla camera del gioco, scena 0 dopo il tiro: 243 punti di porta su 5405 stampati sopra ai corpi (il palo copriva la testa del difensore). Anche scene 13 e 14.

**Causa:** pali e traversa avevano `depthTest:false` (7.8.11), messo perché in uno stadio inglese la porta lontana spariva. Il giro 1705 rimetteva la profondità solo nel primo piano dell'eroe.

**Correzione (src/11, src/12):** profondità vera sempre. Il resto è invariato (passata trasparente, ordine 21: davanti ai cartelloni). Rosso `__CPM_NO_G1991`.

**La porta lontana non sparisce:** 18 modelli di stadio su 18, quattro camere di prova ciascuno (due alte dalla tribuna, una bassa, una lunga): 0 punti coperti dallo stadio. Resta coperta solo quando la camera è dietro la porta e in mezzo c'è un cartellone, com'è giusto.

**Prove:** `porta-1991` nuovo, nella MAPPA (verde 0 punti sopra ai corpi; rosso 4530). Verdi: `luce-1705`, `legno-rete-1761`, `mappa-unica`. Misurato di giorno, senza neve.

**Non girati:** gate completo, partita-vera, sentinelle.
