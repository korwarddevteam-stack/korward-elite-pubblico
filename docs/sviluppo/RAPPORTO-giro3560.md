# Giro 3560 · PO-3787 — «📊 Misura» dice quanto si aspetta ogni scena 3D

Richiesta (Antonio, 28/12): «il caricamento è molto lento, a volte diversi secondi.»

## Perché
I tempi delle scene si conoscono solo dal banco, che ha la scheda video simulata. Nessuno è mai stato misurato su un telefono vero.

## Cosa cambia (src/19)
Con «📊 Misura» accesa dalle Opzioni, il riepilogo ha una riga nuova: `attesa delle scene 3D: firma 0.5 s gia' pronta · …`, dalla più lenta. Per ogni scena: secondi da quando la tela compare a quando il velo si alza, il massimo, quante volte, quante già preparate. Le scene nascoste in preparazione e quelle interrotte mandando l'app in sottofondo non contano. Con la misura spenta non gira nulla. Rosso `window.__CPM_NO_G3560`.

## Prove
attese-3560 verde (0,5 s nel riepilogo, 0,31 s cronometrati da fuori, tolleranza 0,6) e rosso; misura-1250; mappa-unica.

## Limite
Il tempo parte da quando la tela compare, non dal tocco. Non girati: gate completo, partita-vera, mappa intera.
