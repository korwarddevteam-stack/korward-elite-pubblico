# Giro 3134 · PO-3361: il piede in volo non «scivola» (prova del colpo di testa)

**Nota di versione:** nessuna novità per il giocatore: corretta la misura di un controllo automatico.

## Il rosso
`prestacco-422`, corsa GitHub 52047503389, braccio lento, gi48: «piede a terra che scivola 0,69 u», limite 0,60. Sul banco la stessa scena dà 0,08-0,40 u.

## La causa trovata
La prova contava come «a terra» ogni piede entro 0,07 u dalla quota minima, anche col corpo ancora in aria: negli ultimi fotogrammi del salto
(corpo a 0,035 -> 0,007 u) ogni fotogramma aggiungeva 0,11-0,12 u, cioè quanto avanza il corpo in volo (0,107). Il totale dipendeva da quanti
fotogrammi cadevano in quel punto, quindi dalla macchina.

Correzione in `testa-342.mjs`, usata anche da `prestacco-422.mjs`: contano solo i passi col corpo a terra (quota <= 0,02, la soglia dell'atterraggio che
la prova usa già). Limite invariato; lo scivolo nel caricamento e dopo l'atterraggio resta giudicato.

## Cosa non è provato
Lo 0,69 esatto del runner non si è riprodotto sul banco: che venga tutto da qui è la spiegazione più probabile, non una misura. Per questo, oltre
0,4 u la prova stampa ora in quali istanti il piede ha scivolato.
