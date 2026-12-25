# Giro 2476 / PO-2703 — La città dietro gli spalti non è più un ritaglio di carta

Guardati sette stadi (vela, ferro, inglese, quattro, collina, catino, bowl) da cinque punti, di giorno, al tramonto e di notte. Il difetto più visibile stava sopra
gli spalti: un duomo marrone tutto piatto con due torri da minareto, nove barre blu al posto dei grattacieli, cinque «T» grigie al porto, ovali grigi per il paese.

**Cosa cambia** (`fondale2476`, src/11, chiamata da src/12):
- duomo: cupola a spicchi con tamburo, lanterna e rosone, navata, un campanile solo; di notte è illuminato dal basso;
- grattacieli: 15 torri di vetro raccolte in un centro, teste diverse, finestre, luci rosse in cima;
- porto: mare, nave, container, gru vere, vele, faro acceso;
- paese (anche sotto le montagne): case col tetto rosso, alberi, chiesa col campanile e l'orologio.

Si dipinge una volta sola nella tela del cielo che c'era già: oggetti della scena uguali (1.541 e 1.541), nessuna texture o programma nuovo.
Interruttore `__CPM_NO_G2476`. Foto: `foto-giro2476/prima-dopo.jpg`.

**Controlli.** Nuovo `fondale-2476`: stacchi di colore nella fascia dei monumenti, dopo e prima: duomo 3.057 e 1.965, grattacieli 60.006 e 32.913, porto 9.986 e 2.357,
paese 10.028 e 2.091. Verdi anche mappa-unica, test:logic, stadi-1239, cielo-1673, stadi-70, budget-1631 di giorno.
`fondo-89` è rosso (riguarda il pallone nelle scene difensive, non lo sfondo): stesso esito (25 campioni su 25) sulla versione di prima, quindi non viene da qui. Voce nuova: riparare o rivedere fondo-89.
Non girati: sentinelle, gate completo, budget di notte e con la pioggia, telefono vero.
