# Giro 2583 · PO-2810 · La squadra sotto la curva

Richiesta (Antonio, 25/12): «Sarebbe pure carino, dopo una vittoria importante o una sconfitta fragorosa, che la squadra va sotto la curva
a scusarsi o a festeggiare con i tifosi.» Numeri usati: solo 2583 / PO-2810 (2584-2587 e PO-2811-2814 liberi).

## Com'era
- Dopo una vittoria importante c'era la festa leggera `bigwin` (burst, abbraccio, saltelli davanti alla curva); dopo una sconfitta, niente.
- Le premiazioni e le finali hanno gia' la loro scena: non si toccano.

## Cosa cambia
- **Quando** (`sottoCurva2583`, src/15, funzione pura dai fatti della partita, nessun sorteggio):
  - festa: vinta e (salvezza matematica appena presa · derby · rimonta da due gol sotto o da sotto dopo il 75' · peso della partita 7+);
  - scuse: persa e (retrocessione matematica · derby · quattro gol di scarto, tre in casa · peso 7+ persa di due);
  - la curva fischia se in casa lo scarto e' di quattro o piu', se il derby e' perso di due o piu', se il patto con la curva e' rotto; altrimenti applaude.
  - Mai: provini, finali, pareggi, eroe espulso, riserva 2D, partita finita simulata, sconfitta con lo scambio di maglia.
- **Come** (src/12, ramo `kind==="curva"`, `_pose2583`): undici in fila sotto i PROPRI tifosi (stadio girato e trasferta compresi). Festa: corsa, mani
  unite (IK sui palmi), inchino, salti insieme, saluto. Scuse: cammino (clip `walk`), testa bassa, mani alzate o giunte, applauso alla curva.
  Tre-quattro riprese, 9,5 s, «Salta». Durata uguale alla festa di prima.
- **Tempo vero:** la scena avanza con l'orologio, non col tempo tagliato a 0,05 s per fotogramma: sotto 20 fotogrammi al secondo si fermava a meta' (sul banco 3,2 s su 9,5; ora 9,8-10).
- **Ombre:** sul telefono la mappa (512) copriva 144 u e da vicino si vedevano i quadretti; nella scena inquadra solo la fila (±15 u), all'uscita torna com'era.
- **Folla** (src/11, uniform `uQ`): la propria tifoseria applaude o fischia. In festa resta la festa sugli spalti del giro 2473.
- **Regia delle scene:** se c'e' `puo2593` (giro 2593) derby, salvezza e retrocessione si vedono sempre, gli altri casi non prima di quattro settimane. Senza quel giro funziona lo stesso, senza limite.
- Il big match vinto (peso 9+) che apriva `bigwin` ora va sotto la curva; `bigwin` resta per finali e prestazioni super.

Rosso: `__CPM_NO_G2583` (torna tutto com'era).

- **Gambe e piedi:** partenza in rampa e posa a ogni fotogramma, dal thread «gambe e piedi»: vedi RAPPORTO-giro2614 (PO-2841, rosso `__CPM_NO_G2614`).

- **Braccia nelle scuse:** ognuno parte coi suoi tempi (fino a 0,95 s di scarto) e alza le mani alla sua altezza.

## Misure
- Distanza minima fra due corpi 0,73-0,78 u; scarto fra i palmi uniti al massimo 0,12 u; salto 0,24 u.
- Costo nella scena: 178 disegni e 89.310 triangoli per fotogramma, contro i tetti di budget-1631 (274 e 185.746). Nessun oggetto o trama nuovi.

## Controlli
Sulla sessione (codice finale, giro 2614 compreso):
- `sotto-curva-2583` verde 20 su 20, rosso «difetto visto»; `curva-gambe-2614` verde, rosso visto; `mappa-unica` verde.
- `festa-537` braccio verde: 16 partite, 0 difetti, 0 non giudicate (braccio rosso non rifatto, codice prima del 2614).
Su Actions («Guardiano singolo», commit e0ad5c4c, prima del 2614): verdi breve-2238, maglia-868, festa-composta, save-compat, dopo-partita-539, festa-spalti-2473 (anche in sessione).
- ROSSO li' `sotto-curva-2583` 19 su 20: su una macchina a meno di 4 fotogrammi al secondo la festa si fermava a 4,15 s su 9,5. Causa: tetto di 0,25 s per fotogramma. Portato a 0,9 dopo i primi 0,3 s.
  Rifatto li' sul codice nuovo (6aa6cca1): verde 20 su 20, festa 8,42 s.
- ROSSO li' `budget-1631` per 4 tempi JS (gi14, gi50). Rifatto fianco a fianco: main 0d2ffe1a ROSSO con 23 sfori, questo ramo 6aa6cca1 VERDE con 6 scene su 6 (e il suo rosso bocciato). E' la velocita' della macchina, non il giro.
- verdi anche festa-537 (verde e due rossi) e career-critical.
- ROSSO `memoria-938`, ma uguale su main (stesse macchine, stessa ora): alla terza partita main 0d2ffe1a 811 MB, questo ramo c4a1be6e 807 MB (tetto 400).
  Oggetti 3D 15.675 → 29.417 → 43.053: la scena della partita prima non viene liberata. Non nasce da questo giro; il 12/12 erano 322 MB. **Voce nuova** da assegnare.
- ROSSO `pelle-240`, uguale su main: «premiazione non giudicata, corpi con figurina 0» (solo main, braccio verde) e «rosso630 metro non giudicato» (tutti e due). Su questo ramo il gioco com'e' non ha visi sbagliati nella seconda corsa; nella prima due visi della festa sopra 12.
- Dopo l'unione di main e lo sfalsamento delle braccia: rifatti `sotto-curva-2583` (20 su 20, rosso visto) e `mappa-unica`; il resto no.
- Trenino del giro: 24 guardiani NON GIUDICATI (nessun posto libero, treno in corsa), nessun rosso nuovo ne' verde: li gioca il treno.

## Da sapere per l'unione
- buildFolla129 (src/11): anche il giro 2536 tocca `mk3d`; nella riga di `U` e in quella dei varying si tengono entrambe.
- `festa-537`: il ramo «scuse» e' atteso solo su una partita persa; «persa → nessuna cerimonia» vale per tutte le altre.
- `film-curva-2583.mjs` e' una sonda (film e foto), non giudica.

## Aperto
- Lo stesso ordine di gesti ogni volta: cambiano solo i giocatori, i gesti assegnati e i tempi.
