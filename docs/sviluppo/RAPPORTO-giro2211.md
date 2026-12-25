# Giro 2211 (PO-2438): fasce-364 non conta piu' lo scatto d'apertura del pallone

Solo prove: il gioco non cambia.

## Il rosso
Col giro 2208 (gambe), `fasce-364` sul braccio verde bocciava 1-2 cross su 14 per un «salto del pallone» di 18-38 u (ws0).
Su main 696 i cross bocciati erano 0. Il salto compariva solo nella sequenza completa del controllo, mai nelle stesse scene giocate da sole.

## La causa misurata
Il salto avviene in `hl_intro`, a 0,1 s di scena, prima della scelta. Il pallone parte da dove era finito nella scena
precedente e in un fotogramma va sul punto di partenza (esempio: da 48,9/-1,5 a 22/23,1). E' lo scatto voluto del giro 1565
(src/12, scrittore `velo1565`): nell'introduzione, uno scarto oltre 12 u si chiude d'un colpo.
Nella sequenza il pallone arriva dalla scena prima; su pagina nuova parte gia' vicino, ed e' per questo che da solo non compare.
Che capiti o no dipende dal punto in cui finisce la scena precedente. Il thread dei tiri ha visto lo stesso salto (34,8 u a 0,1 s)
anche sulla versione precedente ai suoi giri.

## Si vede in una partita vera?
Seme 1, highlight 2, film a 30 fps (film-1700): lo scatto c'e' (35,4 u, testimone `__CPM_G1565`), ma i primi fotogrammi
dell'introduzione sono neri pieni (ingresso dal gioco fluido). Sul banco la scena forzata non ha quel nero: i primi due
fotogrammi hanno `cut` 0, e il passo sembrava un salto. Difetto della sonda, non del gioco.

## La correzione
`misura-364.mjs`, metrica dei salti: un passo oltre 12 u in `hl_intro` non e' un salto (stessa regola del gioco).
Rosso: `CPM_NO_G2211=1` torna alla metrica di prima.

## Misure
- Prima: verde 2208 rosso 2 corse su 2 (2 su 14 per salto), ramo intero 3 su 4.
- Dopo: due corse verdi. In una non e' stato bocciato nessun cross (VERDE). Nell'altra 1 su 14, per la regola «ricevente nel quadro 59% del volo», non per un salto.
  Braccio rosso `__CPM_NO_G364` giusto (14 su 14 bocciati).

## Residuo dichiarato (non mio)
sx «Cross sul secondo palo» (seme 7): il ricevente e' nel quadro per il 61% del volo anche su main 696, con soglia 60%.
Su una corsa del mio ramo e' 59%: un fotogramma. E' l'inquadratura della regia, non le gambe; soglia non toccata.
