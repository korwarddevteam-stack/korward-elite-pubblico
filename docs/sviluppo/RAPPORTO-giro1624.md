# Giro 1624 · PO-1851 — il tiro sbagliato vola come un pallone

Antonio 23/12: «i tiri sbagliati li vedo sempre un po' irreali e sbilenchi».

**Cosa vede il giocatore.** Il tiro fuori parte veloce, scende con una curva sola e tira dritto oltre la linea fino al cartellone; il tiro alto passa il
muretto e finisce sui gradoni; il rasoterra resta a terra; il tiro toccato dal difensore cambia direzione senza accelerare.

**Elenco dei difetti** (15 conclusioni sbagliate registrate fotogramma per fotogramma, 66 ms, corpi accesi):
1. traiettoria a gobba, con salita e discesa non da pallone: quasi tutte; 2. frenata sulla linea di porta e tiri alti che cadono di colpo: tutti i
tiri alti e i tiri a giro; 3. angolo secco e accelerazione dopo il tocco del difensore; 4. testa: l'eroe si stacca col pallone già partito (giro 1625).
Il «salto» dell'immagine all'uscita del pannello NON è un difetto: è lo scorrimento voluto di 0,32 s (giro 96B) che l'orologio finto del banco accorciava.

**Causa.** Volo con pancia fissa e tempo fisso; dopo l'arco una frenata dura e la presa a terra del riposo (6/s) che tirava giù il pallone.
**Correzione.** `src/12`, blocco `_f1624`: gravità vera (pancia 1,35·t²), 24/22/20 u/s, quota d'arrivo dal gesto; velocità misurata da fotogramma a
fotogramma e tenuta oltre la linea; presa a terra spenta in volo. `src/15` passa `hlRaso1624`. Le probabilità di gol non cambiano.
**Guardiano.** `npm run volo-fuori-1624` (~3 min, 5 scene, 5 misure): verde; col rosso `__CPM_NO_G1624` falliscono tutte e cinque.
**Controllo corretto.** `misura-346`/`tiro-346`: contava come pallone che «torna indietro da solo» anche la corsa del difensore che lo raccoglie
(scrittore 63, giro 1263). Il conto si ferma quando il pallone è suo; soglia 12 u invariata, rosso 6 su 6.
**Prove.** Gate 14/14 (00001505), tiri-367, tiro-346, fuori-1165, alto-1165, tiro-portiere-1621, portiere-calcio-1623, punizione-fuori-1442,
punizione-746, deviazione-628, portiere-223, mappa-unica verdi. Non girati: partita-vera, catena carriera.
**Aperto.** Punizione «Tiro rasoterra» che può uscire alta (`altoFuori1165` non guarda il gesto). `prestacco-422` gi48: scatto della testa in 2 scene su 7
con le correzioni e 1 su 7 senza (campione piccolo): da capire.
