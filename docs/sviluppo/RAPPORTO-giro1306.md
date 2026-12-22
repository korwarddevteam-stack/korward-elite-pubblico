# Giro 1306 · PO-1533 — finestre-150: l'intervista dopo la partita al PC non è più un falso rosso

**Solo guardiano, il gioco non cambia.**

`finestre-150` era rosso anche su main (verificato col file di gioco di origin/main): «ivPost» al PC (1366/1440/1920) con «velo debole,
riduzione −15%». Foto alla mano il velo c'è (la home dietro è nera): il guardiano sceglieva come «pannello» il riquadro più grande con
sfondo opaco, cioè la **scena 3D della sala stampa** (805x540 a sinistra), e la striscia «di home» a destra cadeva sulla finestra delle
risposte, più chiara del nero di prima → riduzione negativa.

Correzione: con una scena in pagina (`[data-cpm-scena]`) il pannello non è mai la scena né un riquadro che la contiene.
Ritorno alla scelta di prima: `F150_NO_G1306=1` (riprodotto: ivPost pc1366 di nuovo rosso, riduzione −0,15).

Dopo: verde 36/36 in regola (ivPost pc1366 riduzione 0,866), rosso `__CPM_NO_G150` cade su 27/30 misure PC/tablet come prima.
