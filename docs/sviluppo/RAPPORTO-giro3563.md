# Giro 3563 · PO-3790 — Al trasferimento la scena della scelta si prepara una volta sola, col club nuovo

Antonio, 28/12: «Spingi tutta la notte!»

## Che cosa succedeva (misurato)
Con un'offerta aperta e una scelta della settimana in attesa, accettando l'offerta:
- la scelta era stata montata col club di prima e la firma della scena cambia col club: il lavoro si buttava, e nel frattempo si rimontava sotto la firma rubando il posto alle visite;
- l'arrivo al club e' una schermata, non una finestra: la fila non la vedeva e la scelta partiva li' sotto, senza preparazione. Finito l'arrivo si apriva fredda, davanti alla finestra della storia.

## Che cosa cambia
- `src/18`: al cambio di club la copia vecchia si butta e la scena si rimonta col giocatore nuovo, passate firma e visite; mentre c'e' l'arrivo la scena aspetta, e quel tempo non conta nei 40 s dopo i quali si rinuncia.
- `src/18` e `src/16`: a firma aperta le visite, e a visite aperte l'arrivo, cominciano a montarsi 0,3 s dopo che il velo si e' alzato (prima 1,5).
- Rosso `__CPM_NO_G3563`.

## Misure (banco, CPU x2)
Scena della scelta dopo l'arrivo al club: 2,0 s -> 0,2 s. Telefono vero non misurato.

## Che cosa resta
Chi accetta, salta la firma e salta le visite in un secondo aspetta ancora 5-6 s in tutto (CPU x4): le scene si caricano a quel punto, non c'e' un prima in cui prepararle.
Il profilo dice che li' comanda il lavoro della scheda grafica, simulata sul banco. La pittura degli abiti (3 s nel profilo) NON e' un costo vero: compare solo sul banco senza `__CPM_DISCO3034`.

## Controllo
`npm run pronta-3563`, verde e `:rosso`.
