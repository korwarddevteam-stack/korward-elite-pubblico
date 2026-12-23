# Giro 1466 · PO-1693 — riga «compilazione grafica» nel riepilogo 📊

Seguito dei giri 1463 e 1465: sia all'avvio della partita (prova del primo fotogramma, 3,3 s col 161) sia al rientro (sala stampa,
16 programmi in tre fotogrammi, 2,4 s) il filo fermo piu' lungo e' la compilazione dei programmi grafici dentro `renderer.render`. Sul
banco la scheda e' simulata: il costo vero si legge solo sul telefono.

## Cosa cambia

Solo con la misura accesa (Opzioni › «📊 Misura», `?misura=1`): l'involucro del renderer che c'era gia' (Misura1075, src/19) conta i
programmi prima e dopo ogni `render`. Se un fotogramma ne aggiunge, registra per momento (`chiave()`: menu, scena 3D, partita · fase)
quanti programmi, in quanti fotogrammi, il tempo totale e il fotogramma piu' lungo. Nuova riga del riepilogo:
«compilazione grafica: partita · walkout 10 programmi in 1 fotogrammi, totale 1.1 s, max 1100 ms · scena 3D …».
Con la misura spenta non cambia niente (l'involucro esiste solo dopo l'accensione). Rosso `__CPM_NO_G1466`.

## Guardiano

`npm run compila-1466`: misura accesa, una scena con due materiali disegnata due volte → riga «scena 3D 2 programmi in 1 fotogrammi»
(il secondo fotogramma non compila e non conta), pixel identici alla stessa scena disegnata a misura spenta. Rosso: niente programmi
nella riga. Riga MAPPA src/19 e riga del suo file. Verdi anche pixel-1461, misura-1250, misura-1075 (verde), test:logic 81/81.

## Per Antonio (quando gioca col 📊 acceso)

La riga dice se sul telefono la compilazione all'avvio e nella sala stampa pesa davvero: se sotto i 300 ms, si lascia com'e'.
