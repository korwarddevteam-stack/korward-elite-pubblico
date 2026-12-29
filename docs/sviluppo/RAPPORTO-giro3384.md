# Giro 3384 · PO-3611 — Due controlli ciechi riparati, pelle dell'eroe agli autografi guardata

Nessuna modifica al gioco: solo `tests/visual`.

**`felpa-seduti-3130`.** Il braccio rosso dava 0 punti scuri: non riconosceva piu' il difetto. Causa trovata per bisezione sulle versioni passate del gioco e poi spegnendo un giro alla volta: la posa raccolta
delle gambe (giro 3123) tiene gia' l'ovale del grembo lontano dall'orlo della felpa. Il rosso ora spegne anche quella posa: 12 e 33 punti, gli stessi numeri del giro 3130; verde 0 e 0.

**`braccia-1875`.** Due guasti del controllo.
- Verde: scatto di 32-33 gradi in un passo (massimo 25) nell'avambraccio di chi porta il secchio alla festa. L'apertura della scena ha un ritardo variabile e la finestra a volte
  prendeva l'alzata del secchio. Nei fotogrammi guardati lo scatto non si vede: la mano sta dietro il secchio. Ora quel compagno si misura fino a quando comincia ad alzarlo
  (mano salita di 2 cm); gli altri come prima. Scatto massimo 6,5-8.
- Rosso: chiedeva un polso oltre 75 gradi in assoluto, le pose corrette dopo lo tengono a 74,5. Ora chiede che lo stesso polso sia almeno 30 gradi piu' piegato senza la correzione:
  misurato 39,9-40,8 (tifoso degli autografi, 34,6 contro 74,5). Le soglie del verde non cambiano.
- Girato quattro volte (una con finestra allungata a 7,5 s, per prendere sempre l'alzata): quattro verdi.

**Pelle dell'eroe agli autografi (nessuna modifica).** Tre eroi, luminosita' mediana confrontata con le altre due scene di giorno:

| | viso, contro scuola calcio | viso, contro spot | braccia, contro scuola calcio | braccia, contro spot |
|---|---|---|---|---|
| Kevin Diallo | -12% | -16% | -14% | -14% |
| Luca Bassi | -5% | -8% | -11% | -10% |
| Marco Ferrante | -2% | -7% | -15% | -14% |

Agli autografi l'eroe e' quindi un po' piu' scuro. Guardate le foto affiancate di due dei tre (Bassi, e Diallo che ha lo scarto maggiore sul viso): sembra la stessa persona con un'altra luce.
La sua pelle agli autografi e' anche la piu' vicina alla figurina delle tre: schiarirla la allontanerebbe. Lasciata com'e': e' un giudizio a occhio, non una misura.

**Controlli girati, verdi.** `felpa-seduti-3130`, `braccia-1875`. **Non girati:** gate, partita-vera, sentinelle (il gioco non cambia).
